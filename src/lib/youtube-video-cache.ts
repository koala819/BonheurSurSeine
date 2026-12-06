import client from '@/src/lib/youtube-turso'

export type ChannelVideo = {
  id: string
  title: string
  publishedAt: string
  thumbnailUrl: string
  url: string
}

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

let dbReady: Promise<void> | null = null

export function ensureYouTubeVideoCacheDb() {
  if (!dbReady) {
    dbReady = (async () => {
      await client.execute(`
        CREATE TABLE IF NOT EXISTS youtube_video_cache (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          videos_json TEXT NOT NULL,
          refreshed_at TEXT NOT NULL
        )
      `)
      await client.execute(`
        CREATE TABLE IF NOT EXISTS youtube_video_refresh_runs (
          refresh_key TEXT PRIMARY KEY,
          started_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `)
    })()
  }

  return dbReady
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

  const response = await fetch(url, { cache: 'no-store' })
  if (!response.ok) {
    throw new Error(`YouTube Data API returned HTTP ${response.status}.`)
  }

  return (await response.json()) as T
}

export async function fetchAllChannelVideos(): Promise<ChannelVideo[]> {
  const apiKey = process.env.YOUTUBE_API_KEY
  if (!apiKey) {
    throw new Error('YOUTUBE_API_KEY is not configured.')
  }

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

    const playlistData = await fetchYouTubeData<YouTubePlaylistResponse>(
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
  return videos
}

export async function readCachedChannelVideos() {
  await ensureYouTubeVideoCacheDb()

  const result = await client.execute(
    'SELECT videos_json, refreshed_at FROM youtube_video_cache WHERE id = 1',
  )
  const row = result.rows[0]
  if (!row) return null

  return {
    videos: JSON.parse(String(row.videos_json)) as ChannelVideo[],
    refreshedAt: String(row.refreshed_at),
  }
}

export async function refreshChannelVideoCache() {
  await ensureYouTubeVideoCacheDb()

  const videos = await fetchAllChannelVideos()
  await client.execute({
    sql: `
      INSERT INTO youtube_video_cache (id, videos_json, refreshed_at)
      VALUES (1, ?, CURRENT_TIMESTAMP)
      ON CONFLICT (id) DO UPDATE SET
        videos_json = excluded.videos_json,
        refreshed_at = excluded.refreshed_at
    `,
    args: [JSON.stringify(videos)],
  })

  return videos
}

export async function claimChannelVideoRefresh(refreshKey: string) {
  await ensureYouTubeVideoCacheDb()

  const result = await client.execute({
    sql: `
      INSERT OR IGNORE INTO youtube_video_refresh_runs (refresh_key)
      VALUES (?)
    `,
    args: [refreshKey],
  })

  return result.rowsAffected > 0
}

export async function releaseChannelVideoRefresh(refreshKey: string) {
  await ensureYouTubeVideoCacheDb()

  await client.execute({
    sql: 'DELETE FROM youtube_video_refresh_runs WHERE refresh_key = ?',
    args: [refreshKey],
  })
}
