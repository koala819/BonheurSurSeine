import type { Metadata } from 'next'

import YouTubeSubscribeButton from '@/src/components/molecules/Boutton_abonnement'
import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

import { VideosYoutube } from '@/src/app/videos-youtube/contenu/VideosYoutube'

export const metadata: Metadata = {
  title: 'Bonheur Sur Seine - Mes Vidéos YouTube',
  description:
    'Retrouvez les vidéos YouTube de Bonheur Sur Seine classées par date, avec recherche par titre et filtre par période.',
  alternates: {
    canonical: `${process.env.CLIENT_URL}/videos-youtube`,
  },
}

export default function Page() {
  return (
    <div className="py-10 px-2 sm:px-4 md:px-6 lg:px-8">
      {/* TITRE */}
      <TitrePageHeader eyebrow="La chaîne en vidéo" title="Vidéos YouTube" />

      <div className="mx-auto max-w-5xl text-left mb-8 flex w-full flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <div className="min-w-0">
          <p>
            Retrouve toutes les vidéos publiées sur la chaîne, et retrouve
            facilement un sujet grâce à la recherche.
          </p>
        </div>
        <div className="shrink-0">
          <YouTubeSubscribeButton channelUrl="https://www.youtube.com/@BonheurSurSeine?sub_confirmation=1" />
        </div>
      </div>

      {/* LISTE YOUTUBE */}
      <div className="mx-auto">
        <VideosYoutube />
      </div>
    </div>
  )
}
