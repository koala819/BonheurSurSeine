import { NextResponse } from 'next/server'

import {
  claimChannelVideoRefresh,
  refreshChannelVideoCache,
  releaseChannelVideoRefresh,
} from '@/src/lib/youtube-video-cache'

export const dynamic = 'force-dynamic'

function getParisTime(date: Date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Paris',
    weekday: 'short',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)

  return Object.fromEntries(
    parts
      .filter((part) => part.type !== 'literal')
      .map((part) => [part.type, part.value]),
  )
}

export async function GET(request: Request) {
  const batchSecret = process.env.BATCH_LISTE_YTBE_SECRET
  if (!batchSecret) {
    console.error(
      'BATCH_LISTE_YTBE_SECRET is not configured for YouTube video refresh.',
    )
    return NextResponse.json(
      { error: 'La tâche de mise à jour n’est pas configurée.' },
      { status: 503 },
    )
  }

  if (request.headers.get('authorization') !== `Bearer ${batchSecret}`) {
    return NextResponse.json({ error: 'Non autorisé.' }, { status: 401 })
  }

  const parisTime = getParisTime(new Date())
  if (parisTime.weekday !== 'Fri' || parisTime.hour !== '22') {
    return NextResponse.json({
      refreshed: false,
      reason: 'outside-batch-time',
    })
  }

  const refreshKey = `${parisTime.year}-${parisTime.month}-${parisTime.day}`
  const claimed = await claimChannelVideoRefresh(refreshKey)
  if (!claimed) {
    return NextResponse.json({
      refreshed: false,
      reason: 'already-refreshed',
      refreshDate: refreshKey,
    })
  }

  try {
    const videos = await refreshChannelVideoCache()
    return NextResponse.json({
      refreshed: true,
      refreshDate: refreshKey,
      videoCount: videos.length,
    })
  } catch (error) {
    await releaseChannelVideoRefresh(refreshKey)
    console.error('YouTube video refresh batch failed.', error)
    return NextResponse.json(
      { error: 'La mise à jour des vidéos YouTube a échoué.' },
      { status: 502 },
    )
  }
}
