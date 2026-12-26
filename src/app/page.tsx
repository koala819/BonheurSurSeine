import {
  BookOpenText,
  Compass,
  GraduationCap,
  Lightbulb,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingBag,
  Tags,
  Trophy,
} from 'lucide-react'

import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import Quote_Accueil_block_CTA from '@/src/components/molecules/Block_CallToAction'
import YouTubeSubscribeButton from '@/src/components/molecules/Boutton_abonnement'

import accueil2 from '@/public/BonheurSurSeine_accueil_logo.png'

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

      <section className="mx-auto mb-4 mt-8 px-4 md:mb-8 md:px-6 lg:px-8">
        <div className="grid items-center gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-8">
          <div className="min-w-0">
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
            <div className="flex justify-center pt-3 md:justify-start">
              <YouTubeSubscribeButton channelUrl="https://www.youtube.com/@BonheurSurSeine?sub_confirmation=1" />
            </div>
          </div>

          <div className="relative h-[200px] min-w-0 sm:h-[300px] md:h-[360px] lg:h-[400px]">
            {/* Image de Derrière */}
            <div className="absolute inset-0 overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/BonheurSurSeine_accueil_photo.avif"
                alt=""
                className="object-cover"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 66vw"
              />
            </div>

            {/* Image de Devant */}
            <div className="absolute bottom-3 left-3 z-10 aspect-square w-1/4 max-w-32">
              <Image
                src={accueil2}
                alt=""
                className="object-cover rounded-full"
                fill
                sizes="(max-width: 768px) 30vw, 20vw"
              />
            </div>
          </div>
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
        <nav
          aria-label="Accès rapides"
          className="mb-3 mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3"
        >
          <Link
            href="/apprendre-gyroroue"
            className="relative flex min-h-[90px] flex-col items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 text-center font-semibold leading-tight text-slate-900 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-500 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-blue-400 dark:focus-visible:outline-blue-300 motion-reduce:transform-none motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 to-blue-600"
            />
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300"
            >
              <GraduationCap size={21} />
            </span>
            <span className="w-full text-center leading-tight">Apprendre</span>
          </Link>
          <Link
            href="/choisir-gyroroue"
            className="relative flex min-h-[90px] flex-col items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 text-center font-semibold leading-tight text-slate-900 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-purple-500 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-purple-400 dark:focus-visible:outline-purple-300 motion-reduce:transform-none motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-500 to-purple-700"
            />
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300"
            >
              <Compass size={21} />
            </span>
            <span className="w-full text-center leading-tight">Choisir</span>
          </Link>
          <Link
            href="/acheter-gyroroue"
            className="relative flex min-h-[90px] flex-col items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 text-center font-semibold leading-tight text-slate-900 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-brown-500 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-brown-400 dark:focus-visible:outline-brown-300 motion-reduce:transform-none motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brown-500 to-brown-700"
            />
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brown-100 text-brown-800 dark:bg-brown-950 dark:text-brown-300"
            >
              <ShoppingBag size={21} />
            </span>
            <span className="w-full text-center leading-tight">
              Bien acheter
            </span>
          </Link>
          <Link
            href="/codes-promo"
            className="relative flex min-h-[90px] flex-col items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 text-center font-semibold leading-tight text-slate-900 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-lime-500 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-lime-400 dark:focus-visible:outline-lime-300 motion-reduce:transform-none motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-lime-500 to-lime-700"
            />
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-lime-100 text-lime-800 dark:bg-lime-950 dark:text-lime-300"
            >
              <Tags size={21} />
            </span>
            <span className="w-full text-center leading-tight tracking-tight">
              Profiter (codes&nbsp;promo)
            </span>
          </Link>
          <Link
            href="/debuter-gyroroue"
            className="relative flex min-h-[90px] flex-col items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 text-center font-semibold leading-tight text-slate-900 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-emerald-400 dark:focus-visible:outline-cyan-300 motion-reduce:transform-none motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-600"
            />
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
            >
              <ShieldCheck size={21} />
            </span>
            <span className="w-full text-center leading-tight">
              Découvrir l&apos;essentiel
            </span>
          </Link>
          <Link
            href="/guide-utile-gyroroue"
            className="relative flex min-h-[90px] flex-col items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 text-center font-semibold leading-tight text-slate-900 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-amber-500 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-amber-400 dark:focus-visible:outline-cyan-300 motion-reduce:transform-none motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-500 to-orange-600"
            />
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
            >
              <Rocket size={21} />
            </span>
            <span className="w-full text-center leading-tight">
              Aller plus loin
            </span>
          </Link>
        </nav>
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/BonheurScore"
            className="relative flex min-h-[90px] flex-col items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 text-center font-semibold leading-tight text-slate-900 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-cyan-500 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-cyan-400 dark:focus-visible:outline-cyan-300 motion-reduce:transform-none motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 to-cyan-700"
            />
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300"
            >
              <Trophy size={21} />
            </span>
            <span className="w-full text-center leading-tight">
              Voir mes reviews
            </span>
          </Link>
          <Link
            href="/boite-a-idees"
            className="relative flex min-h-[90px] flex-col items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 text-center font-semibold leading-tight text-slate-900 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-cyan-500 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-cyan-400 dark:focus-visible:outline-cyan-300 motion-reduce:transform-none motion-reduce:transition-none"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 to-cyan-700"
            />
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300"
            >
              <Lightbulb size={21} />
            </span>
            <span className="w-full text-center leading-tight">
              Proposer des idées
              <span className="hidden sm:inline"> et participer</span>
            </span>
          </Link>
        </div>
      </div>

      {/*----------------------------------------------*/}
      {/*            DICO + PLAN DU SITE               */}
      {/*----------------------------------------------*/}
      <section
        aria-label="Pour trouver une information"
        className="mx-auto grid gap-3 px-4 sm:grid-cols-2 lg:px-8"
      >
        <Link
          href="/le-petit-dico-bonheur"
          className="group relative flex min-h-[90px] items-center gap-3 overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-cyan-500 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-cyan-400 dark:focus-visible:outline-cyan-300 motion-reduce:transform-none motion-reduce:transition-none"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 to-cyan-700"
          />
          <span
            aria-hidden="true"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300"
          >
            <BookOpenText size={20} />
          </span>
          <p className="m-0 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            <strong>Un terme trop technique&nbsp;?</strong>
            <br />
            Découvre{' '}
            <span className="font-bold underline group-hover:text-cyan-700 dark:group-hover:text-cyan-300">
              Le P&apos;tit Dico du Bonheur
            </span>
            .
          </p>
        </Link>
        <Link
          href="/plan-du-site"
          target="_blank"
          className="group relative flex min-h-[90px] items-center gap-3 overflow-hidden rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-cyan-500 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-cyan-400 dark:focus-visible:outline-cyan-300 motion-reduce:transform-none motion-reduce:transition-none"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 to-cyan-700"
          />
          <span
            aria-hidden="true"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300"
          >
            <Search size={20} />
          </span>
          <p className="m-0 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            <strong>
              À la recherche d&apos;un thème en particulier&nbsp;?
            </strong>
            <br />
            Consulte{' '}
            <span className="font-bold underline group-hover:text-cyan-700 dark:group-hover:text-cyan-300">
              Le Plan du Site
            </span>
            .
          </p>
        </Link>
      </section>

      <Quote_Accueil_block_CTA />

      {/*----------------------------------------------*/}
      {/*            English content                   */}
      {/*----------------------------------------------*/}
      <section lang="en">
        <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-6">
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
        className="mx-auto max-w-4xl scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-6"
        id="projet"
      >
        <h2 className="mb-0 text-center text-lg font-semibold">
          Ce site est entièrement gratuit.
        </h2>
        <p className="mt-2 text-sm leading-relaxed">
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
        <p className="mt-2 text-sm leading-relaxed">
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
