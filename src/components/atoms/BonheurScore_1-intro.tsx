'use client'

import { Accordion, AccordionItem } from '@heroui/react'
import { CalendarDays, CornerDownRight, MessageCircle } from 'lucide-react'
import { useMemo } from 'react'

import Link from 'next/link'

import { BonheurScoreProps } from '@/src/types/models'

import moment from 'moment'
import 'moment/locale/fr'

moment.locale('fr')

export function BonheurScore1({
  gyroroues,
}: {
  gyroroues: BonheurScoreProps[]
}) {
  const datedGyroroues = useMemo(
    () =>
      gyroroues
        .filter((gyroroue) => gyroroue.data.date)
        .sort(
          (a, b) =>
            new Date(b.data.date!).getTime() - new Date(a.data.date!).getTime(),
        ),
    [gyroroues],
  )

  const latestAdditions = datedGyroroues.slice(0, 3)
  const latestDate = datedGyroroues[0]?.data.date

  return (
    <section className="mx-auto max-w-5xl space-y-3 pt-3 pb-1">
      <div className="grid gap-3 md:grid-cols-2">
        <article className="rounded-2xl border border-fuchsia-200 bg-white py-2 px-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/70 dark:text-fuchsia-300">
              <MessageCircle aria-hidden="true" size={19} />
            </span>
            <h2 className="m-0 text-lg font-bold text-slate-900 dark:text-slate-100">
              Ton avis compte
            </h2>
          </div>
          <p className="mb-0 mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-100">
            L&apos;objectif de mes tests est de t&apos;aider à trouver{' '}
            <strong className="font-semibold text-fuchsia-800 dark:text-fuchsia-300">
              la roue qui te conviendra le mieux
            </strong>
            , selon tes envies et ton usage. Tu as déjà roulé avec l&apos;un de
            ces modèles&nbsp;? Ton avis peut aider d&apos;autres wheelers.
          </p>
          <Link
            href="https://forms.office.com/r/5k7QAax6Xu"
            rel="noopener noreferrer"
            target="_blank"
          >
            <button
              className="mt-2 px-4 py-2 text-white text-sm font-semibold rounded-lg
              transition-colors items-center
              focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
              focus-visible:outline-fuchsia-700
                bg-fuchsia-600/90 hover:bg-fuchsia-700/90
                dark:bg-fuchsia-800 dark:hover:bg-fuchsia-700"
            >
              ✍️ Donne ton avis <span aria-hidden="true">↗</span>
            </button>
          </Link>
        </article>

        <article className="rounded-2xl border border-fuchsia-200 bg-white py-2 px-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/70 dark:text-fuchsia-300">
                <CalendarDays aria-hidden="true" size={19} />
              </span>
              <h2 className="m-0 text-lg font-bold text-slate-900 dark:text-slate-100">
                Derniers ajouts
              </h2>
            </div>
            <dl className="m-0 flex items-center gap-x-3 text-right">
              <div className="px-1 rounded-md text-right border border-fuchsia-200 bg-fuchsia-50 dark:bg-fuchsia-900/40 dark:border-slate-700">
                <dt className="text-[10px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Modèles testés
                </dt>
                <dd className="m-0 text-sm font-bold text-slate-900 dark:text-slate-100">
                  {gyroroues.length}
                </dd>
              </div>
              {latestDate && (
                <div className="px-1 rounded-md text-right border border-fuchsia-200 bg-fuchsia-50 dark:bg-fuchsia-900/40 dark:border-slate-700">
                  <dt className="text-[10px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Dernier ajout
                  </dt>
                  <dd className="m-0 text-sm font-bold capitalize text-slate-900 dark:text-slate-100">
                    {moment(latestDate).format('MMM YYYY')}
                  </dd>
                </div>
              )}
            </dl>
          </div>
          <ul className="mb-0 ml-4 mt-2 list-disc space-y-0.5 text-sm text-slate-700 dark:text-slate-100">
            {latestAdditions.map((gyroroue) => (
              <li
                key={`${gyroroue.data.constructeur}-${gyroroue.data.modele}-${gyroroue.data.date}`}
              >
                <span className="font-medium text-sm text-slate-900 dark:text-slate-100">
                  {gyroroue.data.constructeur}&nbsp;{gyroroue.data.modele}
                </span>{' '}
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  – {moment(gyroroue.data.date).format('MMMM YYYY')}
                </span>
              </li>
            ))}
          </ul>
          <p className="mb-0 mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-100">
            🆙 Ce comparatif s&apos;enrichie au fil de mes essais. Pour
            découvrir toutes les roues que je teste,{' '}
            <Link
              className="font-semibold decoration-fuchsia-300 underline-offset-2 hover:text-fuchsia-600 dark:hover:text-fuchsia-200
             text-fuchsia-800 dark:text-fuchsia-300"
              href="/game-euc"
            >
              reviens régulièrement
            </Link>
            .
          </p>
        </article>
      </div>

      {/*----------------------------------------------*/}
      {/*--------CAPSULES NOTATION BONHEURSCORE--------*/}
      <Accordion
        className="px-0"
        itemClasses={{
          base: 'overflow-hidden rounded-2xl border border-fuchsia-200/90 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm group hover:-translate-y-[1px] hover:border-fuchsia-300 hover:bg-fuchsia-50/80 hover:shadow-md dark:hover:border-fuchsia-800 dark:hover:bg-fuchsia-950/40',
          trigger: 'pl-4 pr-3 py-3 transition-colors',
          titleWrapper: 'text-left',
          indicator:
            'text-slate-700 transition-transform data-[open=true]:rotate-180 dark:text-slate-300',
          content:
            'border-t border-slate-200 px-4 py-4 dark:border-slate-700 sm:p-5',
        }}
      >
        <AccordionItem
          key="method"
          aria-label="À propos du BonheurScore"
          indicator={
            <strong className="transition-transform">
              <svg
                className="mx-4 h-7 w-7"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3.5"
                viewBox="0 0 24 24"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </strong>
          }
          subtitle={
            <span className="text-sm text-slate-700 dark:text-slate-300">
              Comment lire les notes et comprendre ce qu&apos;elles
              représentent.
            </span>
          }
          title={
            <span className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-slate-100">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/70 dark:text-fuchsia-300">
                <CornerDownRight aria-hidden="true" size={19} />
              </span>
              À propos du BonheurScore
            </span>
          }
        >
          <div className="grid gap-4 md:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
            <div className="text-sm leading-relaxed text-slate-800 dark:text-slate-100">
              <p className="mb-3 mt-0">
                Les notes du BonheurScore reflètent uniquement{' '}
                <strong className="font-semibold text-fuchsia-800 dark:text-fuchsia-300">
                  ma vision
                </strong>
                ,{' '}
                <strong className="font-semibold text-fuchsia-800 dark:text-fuchsia-300">
                  mon usage
                </strong>{' '}
                et{' '}
                <strong className="font-semibold text-fuchsia-800 dark:text-fuchsia-300">
                  ma sensibilité
                </strong>
                . Je réalise mes tests terrain avec rigueur, centrés sur
                l&apos;expérience utilisateur en mobilité urbaine.
              </p>
              <ul className="mb-0 ml-5 list-disc space-y-1.5">
                <li>
                  Mes notes ne sont pas une vérité en soi : elles illustrent du
                  mieux possible{' '}
                  <strong className="font-semibold text-fuchsia-800 dark:text-fuchsia-300">
                    mon avis et mes ressentis
                  </strong>
                  .
                </li>
                <li>
                  Dans toutes mes vidéos, je donne{' '}
                  <strong className="font-semibold text-fuchsia-800 dark:text-fuchsia-300">
                    librement mon avis
                  </strong>
                  , et j&apos;identifie au mieux les usages pour lesquels la
                  roue excelle.
                </li>
                <li>
                  Chaque roue, même la moins bien notée, m&apos;a offert de
                  vraies sensations de liberté.
                </li>
              </ul>
            </div>

            <div className="w-full self-center   ">
              <div className="aspect-video overflow-hidden rounded-xl border border-slate-200  bg-black shadow-sm dark:border-slate-700">
                <iframe
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                  referrerPolicy="strict-origin-when-cross-origin"
                  src="https://www.youtube.com/embed/-oyKpFbDgR8"
                  title="Comment est établie la notation du BonheurScore"
                />
              </div>
              <p className="text-xs sm:text-sm italic text-gray-600 dark:text-gray-400 text-center">
                Comment le BonheurScore a été construit
              </p>
            </div>
          </div>
        </AccordionItem>
      </Accordion>

      {/*--------------------------------------------------*/}
      {/*------------------REMERCIEMENTS-------------------*/}
      <div className="rounded-xl border-t-2 border-fuchsia-300 bg-slate-50 px-4 py-3 text-center dark:border-fuchsia-900 dark:bg-slate-900">
        <p className="mb-1 mt-0 text-xs italic leading-relaxed text-slate-700 dark:text-slate-300">
          Je remercie chaleureusement tous mes contributeurs et partenaires
          (ponctuels ou réguliers, passés, présents ou futurs). Grâce à ton
          soutien, je peux vivre cette belle aventure et réaliser ces tests avec
          enthousiasme et passion. (
          <a
            className="italic underline underline-offset-2 hover:text-fuchsia-800 dark:hover:text-fuchsia-300"
            href="https://fr.tipeee.com/bonheur-sur-seine"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ne clique pas ici
          </a>
          )
        </p>
      </div>
    </section>
  )
}
