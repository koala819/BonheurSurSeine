import Link from 'next/link'

import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

import RexEUC from '@/src/app/game-euc/contenu/gameEUC'
import Notifeucgame from '@/src/app/game-euc/contenu/notif-eucgame1'

// Ajuste le chemin si nécessaire
export const metadata = {
  title: 'Bonheur sur Seine - Jeu caché',
  robots: {
    index: false,
    follow: false,
  },
}
export default function GamePage() {
  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 space-y-8">
      <TitrePageHeader
        eyebrow="Contenu bonus"
        title="Bonheur Sur Seine vs. City Wild"
      />
      <p className="mx-auto max-w-5xl">
        Un petit jeu caché pour les curieux...
      </p>
      {/***********************************************************************/}

      <div className="bg-slate-400 dark:bg-slate-900 rounded-lg p-6">
        <div className="mb-4">
          <p className="mx-auto mt-4 rounded-2xl border border-blue-300/80 bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100/90 p-5 text-center font-semibold text-slate-900 shadow-md shadow-blue-950/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-lg dark:border-sky-400/30 dark:bg-gradient-to-br dark:from-slate-900 dark:via-blue-950/90 dark:to-indigo-950/80 dark:text-slate-100 dark:shadow-black/35 md:mx-2 md:mt-0">
            <span className="mb-1 text-xl font-extrabold tracking-wide text-yellow-600 dark:text-yellow-300">
              😁 Bravo&nbsp;! 😁
            </span>
            <br />
            🎁
            <span className="mt-1 text-base font-medium italic text-slate-800 dark:text-slate-100">
              Tu as trouvé le petit contenu bonus de mon site&nbsp;!
            </span>{' '}
            🎁
            <br />(
            <span className="mt-2 text-sm font-normal italic text-slate-600 dark:text-slate-400">
              Joue au clavier ou en touchant l’écran
            </span>
            )
          </p>
        </div>

        <div className="-mx-3 sm:mx-0">
          <RexEUC />
        </div>

        <p className="mt-4 text-white text-center mb-4">
          ▶️&nbsp;
          <i>
            <Link
              href="https://fr.tipeee.com/bonheur-sur-seine"
              target="_blank"
              className="link-style text-small"
            >
              Ne clique pas ici
            </Link>
          </i>
          &nbsp;◀️
        </p>
        <div className="mx-auto mt-2 rounded-lg bg-slate-200 p-4 text-small text-slate-900 shadow-md transition-shadow dark:bg-slate-800 dark:text-slate-100">
          😁 «&nbsp;
          <i>
            L&apos;abus de ce jeu n&apos;est pas dangereux pour la santé, à
            consommer sans modération
          </i>
          &nbsp;». <br />
          😁 «&nbsp;
          <i>
            La roue électrique comporte des risques&nbsp;: pertes d&apos;argent,
            addiction, conflits familiaux… Retrouvez tous mes conseils sur
            www.bonheursurseine.com
          </i>
          &nbsp;». <br />
          😁 «&nbsp;
          <i>
            Pour se protéger et protéger les autres, appliquons les gestes
            barrières&nbsp;: prudence, casque, gants, et vitesse maitrisée
          </i>
          &nbsp;».
        </div>
      </div>
      <div className="bg-white/90 dark:bg-slate-900 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow dark:shadow-slate-600  max-w-lg mx-auto md:max-w-2xl lg:max-w-4xl">
        <Notifeucgame />
      </div>
    </div>
  )
}
