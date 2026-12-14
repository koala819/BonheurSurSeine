import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

import image_idées from '@/public/4.dico/Image_dico (light).jpg'
import Practical_Dico from '@/src/app/le-petit-dico-bonheur/contenu/LePetitDico_1'

export const metadata: Metadata = {
  title: "Le p'tit Dico du Bonheur - Lexique de la gyroroue",
  description:
    'Retrouve les définitions des termes et expressions fréquemment utilisés dans l’univers de la gyroroue.',
  alternates: {
    canonical: `${process.env.CLIENT_URL}/le-petit-dico-bonheur`,
  },
}

export default function Page() {
  return (
    <main className="py-10 px-2 sm:px-4 md:px-6 lg:px-8">
      {/***********************************************************************/}
      <TitrePageHeader
        eyebrow="savoir utile"
        eyebrowColor="cyan"
        title="Le p'tit Dico du Bonheur"
      />

      {/***********************************************************************/}
      <section className="mx-auto max-w-5xl space-y-8">
        {/* Image avec citation -  Contenu en 2 colonnes */}
        <div className="mb-4 flex flex-col sm:flex-row items-center gap-2">
          {/* Colonne de gauche */}
          <aside className="sm:w-2/3 md:w-3/5 space-y-4">
            <p className="text-left">
              Découvre des{' '}
              <strong className="text-cyan-700 dark:text-cyan-300">
                explications{' '}
              </strong>
              simples et concises de quelques expressions et{' '}
              <strong className="text-cyan-700 dark:text-cyan-300">
                mots fréquemment utilisés{' '}
              </strong>
              par les wheelers ou dans l&apos;univers de la roue électrique.
            </p>
            <div className="blueBlockDico">
              <b>
                📖 Pour décrypter le langage des wheelers&nbsp;: 1&nbsp;mot
                juste vaut 1&nbsp;000 explications&nbsp;!
              </b>
            </div>
          </aside>
          {/* Colonne de droite */}
          <aside className="sm:w-1/3 md:w-2/5 text-center text-xs mt-1 mb-1 place-items-center">
            <Image
              src={image_idées}
              alt="Image_dico"
              className="rounded-lg w-80 sm:w-80"
              priority
            />
          </aside>
        </div>
      </section>
      {/***********************************************************************/}

      <Practical_Dico />

      {/***********************************************************************/}
      {/* notes de fin et crédits */}
      <p className="text-gray-500 dark:text-gray-300 mt-4 text-xs mb-4">
        Dictionnaire mis à jour en juin 2026, <br />
        avec{' '}
        <Link
          href="https://discord.com/invite/Jhgw7C96Jf"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-cyan-700 underline-offset-2 hover:underline dark:text-cyan-300"
        >
          l&apos;aimable participation des membres du Discord
        </Link>
        &nbsp;: Fabien.wheel, N1c0, Coup de cross, DonDiego.euc, LéoF,
        Dr.Malcom, FabWheel, MaxCzl et Nelson.
      </p>
    </main>
  )
}
