import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

import NavigationAchat from './contenu/0Navigation'
import AchatNeuf from './contenu/1AchatNeuf'
import GuideOccasion from './contenu/2GuideOccasion'
import Checklist from './contenu/3Checklist'

import illustrationAchat from '@/public/3.acheter/illustration-achat.webp'

export const metadata: Metadata = {
  title: 'Gyroroue – Acheter sa monoroue électrique, neuve ou d’occasion',
  description:
    'Magasin, achat en ligne, garantie ou occasion : les points à vérifier avant d’acheter une gyroroue, avec une checklist à emporter.',
  alternates: {
    canonical: `${process.env.CLIENT_URL}/acheter-gyroroue`,
  },
}

const parcours = [
  {
    href: '#acheter-neuf',
    icone: '🛒',
    titre: 'J’achète neuf',
    texte: 'Vendeur, garantie, magasin ou en ligne.',
  },
  {
    href: '#acheter-occasion',
    icone: '🔎',
    titre: 'En occasion',
    texte: 'De l’annonce à la vente, en 5\u00a0étapes.',
  },
  {
    href: '#acheter-checklist-occasion',
    icone: '📋',
    titre: 'La checklist',
    texte: 'Aide mémoire pour l’achat d’occasion.',
  },
]

export default function Page() {
  return (
    <div
      id="guide-occasion"
      className="w-full space-y-6 px-2 py-10 sm:px-4 md:px-6 lg:px-8 print:p-0"
    >
      <div className="space-y-5 print:hidden">
        <TitrePageHeader
          eyebrow="Les points à vérifier"
          eyebrowColor="brown"
          title="Acheter sa gyroroue"
        />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border-l-4 border-brown-500 bg-gradient-to-br from-brown-100 via-brown-50 to-white p-5 shadow-sm dark:border-brown-400 dark:from-brown-950 dark:via-slate-900 dark:to-slate-900">
            <p className="mb-2 mt-0">
              Choisir sa roue n&apos;est pas simple, alors autant que
              l&apos;achat se passe bien&nbsp;! Surtout que c&apos;est souvent
              un budget conséquent (avec des prix allant de{' '}
              <strong className="text-brown-900 dark:text-brown-200">
                500-600€ à 3&nbsp;000€
              </strong>{' '}
              pour certains modèles).
            </p>
            <p className="mb-0">
              💡 Voici{' '}
              <strong className="text-brown-900 dark:text-brown-200">
                les points à connaître
              </strong>
              , que tu achètes une roue neuve auprès d&apos;un professionnel ou
              une roue d&apos;occasion.
            </p>
          </div>
          <div className="relative min-h-52 overflow-hidden rounded-2xl shadow-sm">
            <Image
              src={illustrationAchat}
              alt="Futur wheeler qui réfléchit à l’achat d’une gyroroue"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-center"
              priority
            />
          </div>
        </div>

        {/* Les 3 parcours */}
        <nav aria-labelledby="par-ou-commencer">
          <h2
            id="par-ou-commencer"
            className="mb-3 text-xl font-bold text-brown-900 dark:text-brown-200 md:text-2xl"
          >
            Par où commencer&nbsp;?
          </h2>
          <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-3">
            {parcours.map(({ href, icone, titre, texte }) => (
              <li key={href}>
                <a
                  href={href}
                  className="group flex h-full flex-col gap-2 rounded-2xl border border-brown-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-brown-500 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown-700 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-brown-900 dark:bg-slate-900 dark:hover:border-brown-500"
                >
                  <span className="flex w-full items-center gap-1">
                    <span aria-hidden="true" className="text-2xl">
                      {icone}
                    </span>
                    <span className="text-base font-bold text-brown-900 dark:text-brown-200 md:text-lg">
                      {titre}
                    </span>
                    <span
                      aria-hidden="true"
                      className="ml-auto text-xl text-brown-700 transition-transform group-hover:translate-x-1 motion-reduce:transition-none dark:text-brown-300"
                    >
                      →
                    </span>
                  </span>
                  <span className="text-sm text-slate-600 dark:text-slate-300">
                    {texte}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mb-0 mt-3 text-center text-sm md:text-base">
            Ta roue n&apos;est pas encore choisie&nbsp;?{' '}
            <Link
              href="/choisir-gyroroue"
              className="link-style font-semibold whitespace-nowrap"
            >
              Commence par bien choisir ta gyroroue
            </Link>
            .
          </p>
        </nav>
      </div>

      <NavigationAchat />

      <AchatNeuf />

      <GuideOccasion />

      <Checklist />

      {/* Fin de page : étape suivante */}
      <Link
        href="/debuter-gyroroue"
        className="group flex flex-col gap-3 rounded-2xl border border-brown-200 border-l-4 border-l-brown-500 bg-gradient-to-br from-brown-100 via-brown-50 to-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brown-500 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown-700 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-brown-900 dark:border-l-brown-400 dark:from-brown-950 dark:via-slate-900 dark:to-slate-900 dark:hover:border-brown-500 sm:flex-row sm:items-center sm:gap-5 print:hidden"
      >
        <span className="flex items-center gap-4">
          <span aria-hidden="true" className="text-4xl">
            🛡️
          </span>
          <span className="flex flex-col">
            <span className="text-lg font-bold text-brown-900 dark:text-brown-200 md:text-xl">
              Et après l&apos;achat&nbsp;?
            </span>
            <span className="text-sm text-slate-600 dark:text-slate-300 md:text-base">
              Déballage, réglages, assurance, Code de la route, entretien&nbsp;:
              les indispensables à connaître pour bien rouler avec ta nouvelle
              roue.
            </span>
          </span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-2 self-end rounded-full bg-brown-700 px-4 py-2 text-sm font-semibold text-white dark:bg-brown-300 dark:text-brown-950 sm:ml-auto sm:self-center">
          <span className="text-sm">L&apos;essentiel à savoir</span>
          <span
            aria-hidden="true"
            className="text-base transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
          >
            →
          </span>
        </span>
      </Link>

      <p className="mb-0 text-xs text-gray-500 dark:text-gray-300 print:hidden">
        rédigé par{' '}
        <Link
          href="https://linktr.ee/fabien.wheel"
          target="_blank"
          rel="noopener noreferrer"
          className="link-style"
        >
          Fabien.Wheel
        </Link>
        <br />
        dernière mise à jour : décembre 2026
      </p>
    </div>
  )
}
