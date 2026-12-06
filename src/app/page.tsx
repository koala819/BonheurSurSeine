import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import Quote_Accueil_block_CTA from '@/src/components/molecules/Block_CallToAction'
import YouTubeSubscribeButton from '@/src/components/molecules/Boutton_abonnement'

import accueil2 from '@/public/BonheurSurSeine_accueil_logo.png'
import accueil1 from '@/public/BonheurSurSeine_accueil_photo.avif'

export const metadata: Metadata = {
  title: 'Bonheur Sur Seine - Vidéaste et Spécialiste Gyroroues',
  description:
    "Qu'est-ce qu'une gyroroue ? Comment apprendre la gyroroue ? Comment fonctionne la monoroue ? Découvrez le monde de la micromobilité, des monoroues, roues électriques avec Bonheur Sur Seine, expert à Paris : tests, reviews, essais, conseils, guide d'achat, actus, infos, expertise technique et réglementaire, vidéos Youtube et dernières nouveautés pour tout savoir sur la mobilité électrique (Electric unicycle reviews, EUC comparison, real-world tests and buying guides).",
  alternates: {
    canonical: `${process.env.CLIENT_URL}`,
  },
}
export default async function Page() {
  return (
    <section className="mx-auto max-w-2xl md:max-w-6xl lg:max-w-7xl px-2 sm:px-4 md:px-6 lg:px-8 text-gray-900 dark:text-white mb-8 space-y-4">
      {/*----------------------------------------------*/}
      {/*            TEXTE ACCUEIL +  PHOTO            */}
      {/*----------------------------------------------*/}

      <section className="mx-auto px-4 md:px-6 lg:px-8 mt-8 mb-2 sm:mb-4 md:mb-8 lg:mb-10">
        <div className="flex flex-wrap justify-between">
          <aside className="flex w-full md:w-5/12 lg:w-1/3 flex-col justify-center">
            <h1 className="text-3xl font-bold">Salut à toi !</h1>
            <div className="space-y-2">
              <p>
                Bienvenue dans le monde passionnant de{' '}
                <span className="font-bold">la mobilité électrique</span>, là où{' '}
                <span className="font-bold">gyroroues</span> et{' '}
                <span className="font-bold">monoroues électriques</span> sont
                les vedettes incontestées.
              </p>
              <p>
                <span className="font-bold">Je partage ici mon expérience</span>
                &nbsp;: mes reviews, mes tests, mes conseils pratiques et mes
                réflexions pour t&apos;aider à bien choisir et à rouler
                sereinement.
              </p>
              <p>
                Tu y découvriras des contenus complémentaires à{' '}
                <Link
                  href="https://www.youtube.com/@BonheurSurSeine"
                  className="link-style font-bold hover:text-cyan-700 dark:hover:text-cyan-200"
                >
                  ma chaine YouTube Bonheur sur Seine
                </Link>
                , et plein d&apos;autres informations exclusives difficiles à
                partager sur les réseaux !
              </p>
            </div>
            {/* Bouton S'abonner YouTube */}
            <div className="flex justify-center py-2">
              <YouTubeSubscribeButton channelUrl="https://www.youtube.com/@BonheurSurSeine?sub_confirmation=1" />
            </div>
          </aside>

          <aside className="mt-2 flex w-full relative md:w-7/12 lg:w-2/3 h-[200px] sm:h-[300px] md:h-[500px] lg:h-[400px]">
            {/* Image de Derrière */}
            <div className="absolute inset-0 lg:m-10 overflow-hidden rounded-lg shadow-lg w-full h-full lg:min-w-full">
              <Image
                src={accueil1}
                alt=""
                className="object-cover"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 66vw"
              />
            </div>

            {/* Image de Devant */}
            <div className="z-10 relative w-1/4 md:w-1/3 lg:w-1/6 aspect-square lg:ml-12 mt-auto mb-2">
              <Image
                src={accueil2}
                alt=""
                className="object-cover rounded-full"
                fill
                sizes="(max-width: 768px) 30vw, 20vw"
              />
            </div>
          </aside>
        </div>
      </section>

      {/*----------------------------------------------*/}
      {/*             BLOC MENUS                       */}
      {/*----------------------------------------------*/}
      <div className="px-4 lg:px-8 text-gray-900 dark:text-white">
        {/* BLOC MENUS */}
        <p className="mt-0">
          Le contenu de ce site s&apos;adresse aux{' '}
          <strong>curieux, aux débutants et aux passionnés</strong>.
        </p>
        <p className="mt-2 text-left font-bold">Que souhaites-tu faire ?</p>
        <div className="mt-3 mb-3 grid mx-3 grid-cols-2 sm:grid-cols-3 gap-3 text-center">
          <Link
            href="/apprendre-gyroroue"
            className="px-1 py-2 rounded-lg font-semibold bg-white hover:bg-cyan-200 dark:bg-cyan-800 shadow dark:hover:bg-cyan-700 transition-all duration-100 hover:scale-105 flex items-center justify-center"
          >
            Apprendre
          </Link>
          <Link
            href="/choisir-gyroroue"
            className="px-1 py-2 rounded-lg font-semibold bg-white hover:bg-cyan-200 dark:bg-cyan-800 shadow dark:hover:bg-cyan-700 transition-all duration-100 hover:scale-105 flex items-center justify-center"
          >
            Choisir
          </Link>
          <Link
            href="/BonheurScore"
            className="px-1 py-2 rounded-lg font-semibold bg-white hover:bg-cyan-200 dark:bg-cyan-800 shadow dark:hover:bg-cyan-700 transition-all duration-100 hover:scale-105 flex items-center justify-center"
          >
            Voir
            <br />
            mes reviews
          </Link>
          <Link
            href="/codes-promo"
            className="px-1 py-2 rounded-lg font-semibold bg-white hover:bg-cyan-200 dark:bg-cyan-800 shadow dark:hover:bg-cyan-700 transition-all duration-100 hover:scale-105 flex items-center justify-center"
          >
            Profiter
            <br />
            (codes promo)
          </Link>

          <Link
            href="/debuter-gyroroue"
            className="px-1 py-2 rounded-lg font-semibold bg-white hover:bg-cyan-200 dark:bg-cyan-800 shadow dark:hover:bg-cyan-700 transition-all duration-100 hover:scale-105 flex items-center justify-center"
          >
            Découvrir <br />
            l&apos;essentiel
          </Link>
          <Link
            href="/guide-utile-gyroroue"
            className="px-1 py-2 rounded-lg font-semibold bg-white hover:bg-cyan-200 dark:bg-cyan-800 shadow dark:hover:bg-cyan-700 transition-all duration-100 hover:scale-105 flex items-center justify-center"
          >
            Aller
            <br />
            plus loin
          </Link>
        </div>
        <Link
          href="/boite-a-idees"
          className="mx-3 flex items-center justify-center rounded-lg bg-white hover:bg-cyan-200 px-4 py-3 text-center font-semibold transition-colors
            dark:bg-cyan-800 shadow dark:hover:bg-cyan-700"
        >
          💡 Proposer des idées et voter
        </Link>
      </div>

      {/*----------------------------------------------*/}
      {/*            DICO + PLAN DU SITE               */}
      {/*----------------------------------------------*/}
      <section className="mx-auto max-w-2xl px-4 lg:max-w-7xl lg:px-8 text-gray-900 dark:text-white">
        {/*<FinishSection text={accueil.data.fin} />*/}
        <p className="mt-3">
          ➡️ <strong>Un terme trop technique&nbsp;?</strong> <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Découvre{' '}
          <Link
            href="/le-petit-dico-bonheur"
            className="link-style font-bold hover:text-cyan-700 dark:hover:text-cyan-200"
          >
            Le P&apos;tit Dico du Bonheur
          </Link>
          .
        </p>
        <p className="mt-3">
          💡{' '}
          <strong>À la recherche d&apos;un thème en particulier&nbsp;?</strong>
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Consulte{' '}
          <Link
            href="/plan-du-site"
            target="_blank"
            className="link-style font-bold hover:text-cyan-700 dark:hover:text-cyan-200"
          >
            Le Plan du Site
          </Link>
          .
        </p>
      </section>

      <Quote_Accueil_block_CTA />

      {/*----------------------------------------------*/}
      {/*            English content                   */}
      {/*----------------------------------------------*/}
      <section lang="English">
        <div className="bg-white dark:bg-cyan-900/40 border border-gray-100 dark:border-cyan-800 p-4 rounded-2xl shadow-lg text-center max-w-lg mx-auto md:max-w-2xl lg:max-w-4xl">
          {/* Title */}
          <h2 className="text-center text-medium md:text-lg lg:text-xl font-bold leading-relaxed">
            <strong>Electric Unicycle Reviews</strong> - EUC Tests and
            Comparisons
          </h2>
          {/* Google Translate Button */}
          <a
            href={`https://www-bonheursurseine-com.translate.goog/?_x_tr_sl=fr&_x_tr_tl=en&_x_tr_hl=fr&_x_tr_pto=wapp&_x_tr_hist=true`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-0 text-sm font-medium text-black bg-cyan-300  hover:bg-cyan-400 dark:bg-cyan-400 dark:hover:bg-cyan-300 px-4 py-2 rounded-lg transition-colors"
          >
            🇬🇧 Read the English Version
          </a>
          <p className="text-center text-xs mt-0 opacity-70">
            Automatic translation powered by Google Translate.
          </p>

          <p className="text-left mt-4">
            Bonheur Sur Seine is a French independent YouTuber focused on{' '}
            <strong>EUC honest reviews</strong>,{' '}
            <strong>real-world tests</strong>, and{' '}
            <strong>buying guides</strong>. The website is regularly updated
            with the newest EUC models and all tests are performed in real
            riding conditions.
          </p>
        </div>
      </section>

      {/*----------------------------------------------*/}
      {/*               bloc de fin de page            */}
      {/*----------------------------------------------*/}
      <div
        className="bg-white dark:bg-cyan-900/40 border border-gray-100 dark:border-cyan-800 p-4 rounded-2xl shadow-lg text-center max-w-lg mx-auto md:max-w-2xl lg:max-w-4xl"
        id="projet"
      >
        <h4 className="text-center font-medium mb-0">
          Ce site est entièrement gratuit.
        </h4>
        <p className="mt-2 text-xs sm:text-small">
          Ce site web est dédié à la{' '}
          <strong className="text-cyan-700 dark:text-cyan-200">gyroroue</strong>
          , aussi appelée{' '}
          <strong className="text-cyan-700 dark:text-cyan-200">
            monoroue, roue électrique
          </strong>
          , ou{' '}
          <strong className="text-cyan-700 dark:text-cyan-200">
            monocycle électrique
          </strong>
          . En anglais, elle est souvent désignée par l&apos;acronyme EUC, qui
          signifie <i>Electric Unicycle</i>.
        </p>
        <p className="mt-2 text-xs sm:text-small">
          Il ne contient{' '}
          <strong className="text-cyan-700 dark:text-cyan-200">
            aucune publicité
          </strong>{' '}
          et ne collecte{' '}
          <strong className="text-cyan-700 dark:text-cyan-200">
            aucune donnée personnelle
          </strong>{' '}
          afin de garantir une navigation fluide et sans distraction. Son
          contenu, rédigé manuellement au fil des années, a été conçu avec soin.
          Il s&apos;adresse à un large public, et est{' '}
          <strong className="text-cyan-700 dark:text-cyan-200">
            pensé d&apos;intérêt général
          </strong>
          , pour partager mon travail au plus grand nombre de manière simple et
          lisible.
        </p>
      </div>
    </section>
  )
}
