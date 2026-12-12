import type { Metadata } from 'next'
import Image from 'next/image'

import image_idées from '@/public/5.boite-a-idées/boite-a-idees-illustration(light).jpg'
import { BoiteAIdees } from '@/src/app/boite-a-idees/contenu/Boite_à_Idées'

export const metadata: Metadata = {
  title: 'Bonheur Sur Seine - Boîte à idées',
  description:
    'Propose un sujet de vidéo autour de la gyroroue et vote pour les prochaines vidéos.',
  alternates: {
    canonical: `${process.env.CLIENT_URL}/boite-a-idees`,
  },
}

export default function Page() {
  return (
    <div className="py-10 px-2 sm:px-4 md:px-6 lg:px-8">
      {/***********************************************************************/}
      {/* HEADER PARTICULIER POUR IMAGE */}
      <header className="mx-auto max-w-5xl text-left">
        <div className="w-full items-center gap-2 md:gap-10 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(220px,0.65fr)] ">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
              Participe à la vie de la chaîne
            </p>
            <h1>Boîte à idées</h1>
            <p className="max-w-2xl">
              Quel sujet aimerais-tu voir en vidéo&nbsp;? <br />
              Propose ton idée et/ou vote pour les thèmes qui
              t&apos;intéressent. Les propositions qui obtiennent le plus de
              votes pourront se transformer en vidéo Bonheur Sur Seine.
            </p>
          </div>
          <Image
            alt=""
            aria-hidden="true"
            className="mx-auto h-auto w-full max-w-[280px] md:max-w-[320px]"
            height={260}
            priority
            src={image_idées}
            width={360}
          />
        </div>
      </header>

      {/***********************************************************************/}
      <div className="mt-8">
        <BoiteAIdees />
      </div>
    </div>
  )
}
