import { NextResponse } from 'next/server'

export const revalidate = 86400

type YouTubeChannelResponse = {
  items?: Array<{
    contentDetails?: {
      relatedPlaylists?: {
        uploads?: string
      }
    }
  }>
}

type YouTubePlaylistResponse = {
  items?: Array<{
    contentDetails?: {
      videoId?: string
      videoPublishedAt?: string
    }
    snippet?: {
      title?: string
      publishedAt?: string
      resourceId?: {
        videoId?: string
      }
      thumbnails?: Record<string, { url?: string }>
    }
  }>
  nextPageToken?: string
}

type ChannelVideo = {
  id: string
  title: string
  publishedAt: string
  thumbnailUrl: string
  url: string
}

async function fetchYouTubeData<T>(
  resource: string,
  parameters: Record<string, string>,
  apiKey: string,
): Promise<T> {
  const url = new URL(`https://www.googleapis.com/youtube/v3/${resource}`)
  for (const [key, value] of Object.entries(parameters)) {
    url.searchParams.set(key, value)
  }
  url.searchParams.set('key', apiKey)

  const response = await fetch(url, { next: { revalidate: 86400 } })
  if (!response.ok) {
    throw new Error(`YouTube Data API returned HTTP ${response.status}.`)
  }

  return (await response.json()) as T
}

export async function GET() {
  const apiKey = process.env.YOUTUBE_API_KEY
  if (!apiKey) {
    return NextResponse.json(
      { error: 'La liste complète des vidéos n’est pas configurée.' },
      { status: 503 },
    )
  }

  try {
    const channelData = await fetchYouTubeData<YouTubeChannelResponse>(
      'channels',
      {
        part: 'contentDetails',
        forHandle: 'BonheurSurSeine',
      },
      apiKey,
    )
    const uploadsPlaylistId =
      channelData.items?.[0]?.contentDetails?.relatedPlaylists?.uploads

    if (!uploadsPlaylistId) {
      throw new Error('The YouTube channel uploads playlist was not found.')
    }

    const videos: ChannelVideo[] = []
    let pageToken: string | undefined

    do {
      const parameters: Record<string, string> = {
        part: 'snippet,contentDetails',
        playlistId: uploadsPlaylistId,
        maxResults: '50',
      }
      if (pageToken) parameters.pageToken = pageToken

      const playlistData =
        await fetchYouTubeData<YouTubePlaylistResponse>(
          'playlistItems',
          parameters,
          apiKey,
        )

      for (const item of playlistData.items ?? []) {
        const videoId =
          item.contentDetails?.videoId ?? item.snippet?.resourceId?.videoId
        const title = item.snippet?.title
        const publishedAt =
          item.contentDetails?.videoPublishedAt ?? item.snippet?.publishedAt
        const thumbnails = item.snippet?.thumbnails
        const thumbnailUrl =
          thumbnails?.maxres?.url ??
          thumbnails?.standard?.url ??
          thumbnails?.high?.url ??
          thumbnails?.medium?.url ??
          thumbnails?.default?.url ??
          `https://i.ytimg.com/vi/${encodeURIComponent(
            videoId ?? '',
          )}/hqdefault.jpg`

        if (
          !videoId ||
          !title ||
          title === 'Deleted video' ||
          title === 'Private video' ||
          !publishedAt
        ) {
          continue
        }

        videos.push({
          id: videoId,
          title,
          publishedAt,
          thumbnailUrl,
          url: `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`,
        })
      }

      pageToken = playlistData.nextPageToken
    } while (pageToken)

    videos.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    return NextResponse.json({ videos })
  } catch (error) {
    console.error('Failed to retrieve the YouTube channel videos.', error)
    return NextResponse.json(
      { error: 'Impossible de récupérer les vidéos de la chaîne YouTube.' },
      { status: 502 },
    )
  }
}
