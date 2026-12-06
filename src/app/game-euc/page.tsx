import Link from 'next/link'

import RexEUC from '@/src/components/gameEUCBSS/gameEUC'
import Notifeucgame from '@/src/components/gameEUCBSS/notif-eucgame1'
import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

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
        Un petit jeu caché pour les curieux, à découvrir comme bonus du site.
      </p>
      {/***********************************************************************/}

      <div className="bg-gray-700 rounded-lg p-6">
        <div className="mb-4">
          <p
            className="mt-4 space-y-6 rounded-lg bg-yellow-500 p-4 shadow-md transition-shadow dark:bg-yellow-800 md:ml-2 md:mr-2 md:mt-0
           font-semibold ml-8 mr-8 text-center"
          >
            <span className="text-large"> 😁Bravo&nbsp;!😁 </span>
            <br />
            🎁<i>Tu as trouvé le petit contenu bonus de mon site&nbsp;!</i> 🎁
            <br />
            <span className="text-sm font-light italic">
              (Page non optimisée pour les mobiles et écrans tactiles)
            </span>
          </p>
        </div>

        <RexEUC />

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
        <div className="blueBlock ml-8 mr-8 text-small mt-2">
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
      <div className="bg-white dark:bg-cyan-800 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow dark:shadow-slate-600  max-w-lg mx-auto md:max-w-2xl lg:max-w-4xl">
        <Notifeucgame />
      </div>
    </div>
  )
}
