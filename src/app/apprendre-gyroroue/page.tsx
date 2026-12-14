import type { Metadata } from 'next'
import Link from 'next/link'

import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

import Cestquoi from '@/src/app/apprendre-gyroroue/contenu/Apprendre_0Cestquoi'
import Apprendre from '@/src/app/apprendre-gyroroue/contenu/Apprendre_1Apprendre'

export const metadata: Metadata = {
  title: 'Gyroroue – Tutoriel pour apprendre la monoroue électrique',
  description:
    'Comment apprendre la gyroroue ? Découvrez ma méthode progressive, mes conseils pratiques et des vidéos tutorielles pour débuter sereinement : conseils, astuces, vidéo, initiation, apprentissage, erreurs à éviter, méthode simple. Apprendre la monoroue électrique n’a jamais été aussi simple !',
  alternates: {
    canonical: `${process.env.CLIENT_URL}/apprendre-gyroroue`,
  },
}

const Page = () => {
  return (
    <div className="py-10 px-2 sm:px-4 md:px-6 lg:px-8 space-y-8">
      <TitrePageHeader
        eyebrow="Découvrir & apprendre"
        eyebrowColor="blue"
        title="Apprendre la gyroroue"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-2 gap-y-0 items-center max-w-6xl mx-auto">
        {/* Texte gauche */}
        <div>
          <p>
            Tu t&apos;intéresses à la gyroroue ou tu envisages
            d&apos;apprendre&nbsp;?
            <strong className="text-blue-700 dark:text-blue-400">
              Bravo&nbsp;! Tu es au bon endroit.{' '}
            </strong>
            <br />
            Cette page t&apos;est entièrement dédiée : profite des tutoriels
            vidéo, d&apos;une méthode progressive et de conseils pratiques pour
            te lancer en toute confiance.
          </p>
        </div>
        {/* Bloc bleu à droite */}
        <div className="rounded-lg bg-gradient-to-br from-blue-100 via-sky-100 to-blue-200 p-4 shadow-md transition-[box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none dark:from-slate-900 dark:via-sky-950 dark:to-blue-900 md:ml-2 md:mr-2">
          <h4 className="text-center mt-0 mb-0">
            ❤️ &laquo;&nbsp;Et c&apos;est parti&nbsp;!&nbsp;&raquo;
          </h4>
        </div>
      </div>

      {/* C'est quoi une gyroroue ? */}
      <Cestquoi />

      {/* BLOCK MA FORMATION */}
      <div
        className="apprendre-gyroroue__formation-block scroll-mt-72"
        id="mes_formations"
      >
        <p className="font-semibold mt-0 mb-3 text-base md:text-lg">
          Si tu veux apprendre la roue électrique mais que tu as peur de te
          lancer, je propose des{' '}
          <strong className="text-rose-800 dark:text-white">
            sessions de formation et d&apos;initiation
          </strong>{' '}
          <u>théorique et pratique</u>
          &nbsp;pour t&apos;accompagner et dédramatiser.&nbsp;😊
          <br />
          En seulement 1h🕐, tu auras un autre regard sur
          l&apos;objet.&nbsp;😎👍
        </p>
        <h4 className="mt-0 mb-0">
          ➡️ <strong>Demande un rendez-vous</strong>&nbsp;:{' '}
          <Link
            href={'mailto:bonheursurseine@gmail.com'}
            className="underline font-bold text-rose-800 dark:text-white"
          >
            bonheursurseine@gmail.com
          </Link>
        </h4>
      </div>

      {/*Apprendre la gyroroue*/}
      <Apprendre />

      {/* Bloc de conclusion */}
      <div className="mt-4 rounded-lg bg-gradient-to-br from-blue-100 via-sky-100 to-blue-200 p-4 shadow-md transition-[box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none dark:from-slate-900 dark:via-sky-950 dark:to-blue-900 md:ml-2 md:mr-2 md:mt-0">
        <h3>
          🥰 Et si tu croises un autre passionné,{' '}
          <strong>n&apos;oublie pas de le saluer&nbsp;!</strong>
        </h3>
      </div>
    </div>
  )
}

export default Page
