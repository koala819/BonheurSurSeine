'use client'

import { Accordion, AccordionItem } from '@heroui/react'
import { useEffect, useState } from 'react'

import Link from 'next/link'

import { BonheurScoreProps } from '@/src/types/models'

import moment from 'moment'
import 'moment/locale/fr'

export function BonheurScore1({
  gyroroues,
}: {
  gyroroues: BonheurScoreProps[]
}) {
  moment.locale('fr')

  const [animationDone, setAnimationDone] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationDone(true)
    }, 5000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="pt-5 pb-2 max-w-5xl mx-auto">
      {/*----------------------------------------------*/}
      {/*-------3 CAPSULES D'INTRODUCTION--------------*/}
      <div className="grid md:grid-cols-3 gap-2 lg:gap-x-4">
        {/* Bloc 1 */}
        <div
          className="bg-blue-50 dark:bg-cyan-900 rounded-2xl pt-1 py-2 px-3
          shadow-md hover:shadow-lg transition-shadow
          dark:shadow-neutral-900 dark:hover:shadow-neutral-950"
        >
          <h2 className="text-xl font-semibold text-fuchsia-700 dark:text-violet-400 mb-2">
            🔍 Quel modèle choisir&nbsp;?
          </h2>
          <p className="text-sm">
            Le{' '}
            <strong className="text-fuchsia-700 dark:text-violet-400">
              BonheurScore
            </strong>{' '}
            t&apos;aide à découvrir en un clin d&apos;œil ce que j&apos;ai pensé
            des{' '}
            <strong className="text-fuchsia-700 dark:text-violet-400">
              meilleures gyroroues
            </strong>{' '}
            du marché&nbsp;: notes,{' '}
            <Link
              href="https://www.youtube.com/c/BonheursurSeine"
              target="_blank"
              className="link-style font-bold text-fuchsia-700 dark:text-violet-400"
            >
              vidéos YouTube
            </Link>
            , usages, forces et faiblesses, praticité, équipements…
          </p>
          <p className="text-sm"></p>
        </div>

        {/* Bloc 2 */}
        <div
          className="bg-blue-50 dark:bg-cyan-900 rounded-2xl pt-1 py-2 px-3
          shadow-md hover:shadow-lg transition-shadow
          dark:shadow-neutral-900 dark:hover:shadow-neutral-950"
        >
          <h2 className="text-xl font-semibold text-fuchsia-700 dark:text-violet-400 mb-2">
            💬 Ton avis compte !
          </h2>
          <p className="text-sm">
            L&apos;objectif de mes tests est de t&apos;aider à trouver{' '}
            <strong className="text-fuchsia-700 dark:text-violet-400">
              la roue qui te conviendra le mieux
            </strong>
            , selon tes envies et ton usage.
          </p>
          <p className="mt-1 text-sm">
            Tu souhaites me partager ton ressenti&nbsp;?
          </p>
          <Link href="https://forms.office.com/r/5k7QAax6Xu" target="_blank">
            <button
              className="mt-2 px-4 py-2 text-white text-sm rounded-lg
                bg-fuchsia-700 hover:bg-fuchsia-800
                dark:bg-violet-700 dark:hover:bg-violet-800"
            >
              ✍️ Donne ton avis
            </button>
          </Link>
        </div>

        {/* Bloc 3 : Derniers ajouts ça se met à jour automatiquement*/}
        <div
          className="bg-blue-50 dark:bg-cyan-900 rounded-2xl pt-1 py-2 px-3
          shadow-md hover:shadow-lg transition-shadow
          dark:shadow-neutral-900 dark:hover:shadow-neutral-950"
        >
          <h2 className="text-xl font-semibold text-fuchsia-700 dark:text-violet-400 mb-2">
            📅 Derniers ajouts
          </h2>
          <ul className="list-disc ml-4 text-sm">
            {gyroroues
              .filter((g) => g.data.date)
              .sort(
                (a, b) =>
                  new Date(b.data.date!).getTime() -
                  new Date(a.data.date!).getTime(),
              )
              .slice(0, 3)
              .map((g) => (
                <li
                  key={g.data.constructeur || `${g.data.modele}-${g.data.date}`}
                  className="text-sm"
                >
                  {g.data.constructeur}&nbsp;
                  {g.data.modele} &ndash;{' '}
                  {moment(g.data.date).format('MMMM YYYY')}
                </li>
              ))}
          </ul>
          <p className="mt-1 text-sm">
            🆙 Ce comparatif est mis à jour lors de mes essais. Pour découvrir
            toutes les gyroroues que je teste,{' '}
            <Link href="/game-euc">
              <strong
                className={
                  animationDone
                    ? 'text-fuchsia-700 dark:text-violet-400 underline'
                    : 'animated-gradient-text'
                }
              >
                reviens régulièrement
              </strong>
            </Link>
            .
          </p>
        </div>
      </div>

      {/*----------------------------------------------*/}
      {/*--------CAPSULES NOTATION BONHEURSCORE--------*/}
      <div className="mt-5 px-0 md:px-7 lg:px-14">
        <div
          className="mt-3 px-2 bg-blue-50 dark:bg-cyan-900 rounded-xl
          shadow-md transition-shadow duration-300
          border border-gray-200 dark:border-gray-600
          shadow-gray-400 hover:shadow-gray-400
          dark:shadow-neutral-900 dark:hover:shadow-neutral-950
          hover:shadow-lg
          hover:border-sky-700 dark:hover:border-sky-600
          hover:-translate-y-[1px]"
        >
          <Accordion isCompact>
            <AccordionItem
              key="1"
              aria-label="À propos du BonheurScore"
              title={
                <h4 className="ml-2 font-bold mt-3 mb-0">
                  📢 À propos du BonheurScore&nbsp;?
                </h4>
              }
              indicator={
                <strong className="transition-transform">
                  <svg
                    className="mx-4 w-7 h-7"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </strong>
              }
              classNames={{
                indicator: 'data-[open=true]:rotate-180 transition-transform',
              }}
            >
              <div className="max-w-6xl mx-auto px-2 mb-1">
                <p className="text-left text-base mb-1">
                  Les notes du BonheurScore reflètent uniquement{' '}
                  <strong className="text-fuchsia-700 dark:text-violet-400">
                    ma vision
                  </strong>
                  ,{' '}
                  <strong className="text-fuchsia-700 dark:text-violet-400">
                    mon usage
                  </strong>{' '}
                  et{' '}
                  <strong className="text-fuchsia-700 dark:text-violet-400">
                    ma sensibilité
                  </strong>
                  . Je réalise mes tests terrain avec rigueur, centré sur
                  l&apos;expérience utilisateur en mobilité urbaine.
                </p>
                <ul className="compactlist2 ml-4 mb-1">
                  <li className="">
                    Mes notes ne sont pas une vérité en soi : elles illustrent
                    du mieux possible{' '}
                    <strong className="text-fuchsia-700 dark:text-violet-400">
                      mon avis et mes ressentis
                    </strong>
                    .
                  </li>
                  <li className="">
                    Dans toutes mes vidéos, je donne{' '}
                    <strong className="text-fuchsia-700 dark:text-violet-400">
                      librement mon avis
                    </strong>
                    , et j&apos;identifie au mieux les usages pour lesquels la
                    roue excelle.
                  </li>
                  <li className="">
                    Chaque roue, même la moins bien notée, m&apos;a offert de
                    vraies sensations de liberté.
                  </li>
                </ul>
                <p className="mt-1">
                  Pour en savoir plus sur comment je fais ma{' '}
                  <span className="text-fuchsia-700 dark:text-violet-400">
                    <strong>notation</strong>
                  </span>
                  , tu peux consulter{' '}
                  <Link
                    href="https://www.youtube.com/watch?v=-oyKpFbDgR8"
                    target="_blank"
                    className="link-style text-fuchsia-700 dark:text-violet-400"
                  >
                    <strong>cette vidéo</strong> 🎥
                  </Link>
                </p>
              </div>
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      {/*--------------------------------------------------*/}
      {/*------------------REMERCIEMENTS-------------------*/}
      <div className="mt-4 px-0 md:px-7 lg:px-14">
        <div
          className="mt-2 mb-4 bg-stone-50/80 dark:bg-zinc-700/50 rounded-lg shadow-md px-3 py-1
          hover:shadow-lg transition-shadow
          dark:shadow-neutral-900 dark:hover:shadow-neutral-950"
        >
          <p className="italic text-gray-900 dark:text-gray-300 text-center">
            <span className="mx-1 text-xs md:text-sm ">
              Je remercie chaleureusement tous mes contributeurs et partenaires
              (ponctuels ou réguliers, passés, présents ou futurs). Grâce à ton
              soutien, je peux vivre cette belle aventure et réaliser ces tests
              avec enthousiasme et passion.
            </span>
          </p>
          <p className="text-center">
            (
            <a
              href="https://fr.tipeee.com/bonheur-sur-seine"
              target="_blank"
              rel="noopener noreferrer"
              className="underline italic text-gray-900 dark:text-gray-300 text-xs md:text-sm"
            >
              Ne clique pas ici
            </a>
            )
          </p>
        </div>
      </div>
    </section>
  )
}
