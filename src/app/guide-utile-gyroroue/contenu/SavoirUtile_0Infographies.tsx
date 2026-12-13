import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'

import EUC1_fonctionnement from '@/public/4.guide/BSS_infographie1.png'
import EUC2_coupure from '@/public/4.guide/BSS_infographie2.png'

function Infographie({
  titre,
  image,
}: {
  titre: string
  image: StaticImageData
}) {
  return (
    <article className="min-w-0">
      <Link
        href={image.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ouvrir l’infographie « ${titre} » en grand dans un nouvel onglet`}
        className="flex h-full items-center gap-3 rounded-xl border border-amber-200 bg-white p-2 shadow-sm transition-shadow hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 dark:border-amber-800 dark:bg-slate-900 sm:flex-col sm:items-stretch"
      >
        <Image
          src={image}
          alt=""
          sizes="(min-width: 640px) 50vw, 40vw"
          className="h-auto w-2/5 shrink-0 rounded-lg border border-slate-200 bg-white dark:border-slate-600 sm:w-full"
        />
        <span className="min-w-0 px-1 pb-1">
          <strong className="block text-sm leading-snug sm:text-base">
            {titre}
          </strong>
          <span className="mt-1 block text-xs font-semibold text-amber-800 dark:text-amber-300">
            Ouvrir en grand ↗
          </span>
        </span>
      </Link>
    </article>
  )
}

export default function InfographiesSection() {
  return (
    <div className="scroll-mt-24" id="infocles">
      <div className="grid gap-3 sm:grid-cols-2">
        <Infographie
          titre="Comment fonctionne une gyroroue ?"
          image={EUC1_fonctionnement}
        />

        <Infographie
          titre="Quand la roue atteint ses limites…"
          image={EUC2_coupure}
        />
      </div>
    </div>
  )
}
