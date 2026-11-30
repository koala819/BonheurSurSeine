import type { Metadata } from 'next'

import { VideoSuggestions } from '@/src/components/atoms/Idées_1Boite'

import { createClient } from '@/prismicio'

export const metadata: Metadata = {
  title: 'Boîte à idées vidéo - Bonheur Sur Seine',
  description:
    'Propose un sujet de vidéo autour de la gyroroue, découvre les idées déjà suggérées et vote pour les prochaines vidéos.',
  alternates: {
    canonical: `${process.env.CLIENT_URL}/boite-a-idees`,
  },
}

export default async function Page() {
  const prismicClient = createClient()
  const publishedVideos: {
    id: string
    title: string
    url: string
    date: string | null
  }[] = []

  let page = 1
  let hasMorePages = true

  while (hasMorePages) {
    const result = await prismicClient.getByType('gyroroue', {
      page,
      pageSize: 100,
    })

    for (const document of result.results) {
      const url = document.data.lien_video_youtube.url
      if (!url) continue

      const title = [document.data.constructeur, document.data.modele]
        .filter(Boolean)
        .join(' ')

      publishedVideos.push({
        id: document.id,
        title: title || 'Vidéo Bonheur Sur Seine',
        url,
        date: document.data.date,
      })
    }

    hasMorePages = result.next_page !== null
    page += 1
  }

  return <VideoSuggestions publishedVideos={publishedVideos} />
}
