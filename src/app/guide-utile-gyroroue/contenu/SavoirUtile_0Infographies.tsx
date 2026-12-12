import Image from 'next/image'
import Link from 'next/link'

import EUC1_fonctionnement from '@/public/4.guide/BSS_infographie1.png'
import EUC2_coupure from '@/public/4.guide/BSS_infographie2.png'

export default function InfographiesSection() {
  return (
    <div className="scroll-mt-24" id="infocles">
      <p className="mb-3 text-slate-600 dark:text-slate-300">
        Sélectionne une image pour l&apos;ouvrir en grand dans un nouvel onglet.
        Un terme technique&nbsp;? Consulte{' '}
        <Link
          href="/le-petit-dico-bonheur"
          className="font-semibold text-amber-800 underline dark:text-amber-300"
        >
          Le P&apos;tit Dico du Bonheur
        </Link>
        .
      </p>
      <figure>
        <Link
          href={EUC1_fonctionnement.src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ouvrir l’infographie sur le fonctionnement dans un nouvel onglet"
          className="block rounded-lg border border-gray-200 bg-white p-2 shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 dark:border-gray-600"
        >
          <Image
            src={EUC1_fonctionnement}
            alt="Comment fonctionne une gyroroue : les trois chaînes fonctionnelles et leurs composants"
            className="h-auto w-full rounded-lg"
          />
        </Link>
        <figcaption className="mt-1 text-center text-xs italic text-gray-600 dark:text-gray-400 md:text-sm">
          Comment fonctionne une gyroroue&nbsp;?
          <br />
          Les 3 chaînes de perception, de commande et de puissance sont
          complémentaires et limitées par leur maillon le plus faible.
        </figcaption>
      </figure>

      <figure className="mt-4">
        <Link
          href={EUC2_coupure.src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ouvrir l’infographie sur les limites de la roue dans un nouvel onglet"
          className="block rounded-lg border border-gray-200 bg-white p-2 shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 dark:border-gray-600"
        >
          <Image
            src={EUC2_coupure}
            alt="Quand la gyroroue atteint ses limites : défaillance technique, surconduite et marge de sécurité"
            className="h-auto w-full rounded-lg"
          />
        </Link>
        <figcaption className="mt-1 text-center text-xs italic text-gray-600 dark:text-gray-400 md:text-sm">
          Quand la roue atteint ses limites…
          <br />
          Comprendre les causes des coupures, le cumul des facteurs de risque et
          l&apos;importance de conserver une marge de sécurité.
        </figcaption>
      </figure>
    </div>
  )
}
