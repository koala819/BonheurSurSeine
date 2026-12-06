import { NextResponse } from 'next/server'

import {
  claimChannelVideoRefresh,
  readCachedChannelVideos,
  refreshChannelVideoCache,
  releaseChannelVideoRefresh,
} from '@/src/lib/youtube-video-cache'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    let cached = await readCachedChannelVideos()

    if (!cached) {
      const initialRefreshKey = 'initial'
      const claimed = await claimChannelVideoRefresh(initialRefreshKey)

      if (claimed) {
        try {
          await refreshChannelVideoCache()
        } catch (error) {
          await releaseChannelVideoRefresh(initialRefreshKey)
          throw error
        }
      }

      cached = await readCachedChannelVideos()
      if (!cached) {
        return NextResponse.json(
          { error: 'La liste des vidéos est en cours de chargement.' },
          {
            status: 503,
            headers: { 'Retry-After': '10' },
          },
        )
      }
    }

    return NextResponse.json(
      { videos: cached.videos, refreshedAt: cached.refreshedAt },
      {
        headers: {
          'Cache-Control': 'no-store',
        },
      },
    )
  } catch (error) {
    console.error('Failed to retrieve the cached YouTube channel videos.', error)
    return NextResponse.json(
      { error: 'Impossible de récupérer les vidéos de la chaîne YouTube.' },
      { status: 502 },
    )
  }
}
