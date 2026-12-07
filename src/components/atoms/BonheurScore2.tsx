'use client'

import { Tooltip } from '@heroui/react'
import { PrismicRichText } from '@prismicio/react'
import { useState } from 'react'
import { FaCity, FaMagic, FaRoad, FaTools, FaTrophy } from 'react-icons/fa'
import { SiSpringCreators } from 'react-icons/si'

import Image from 'next/image'
import Link from 'next/link'

import { BonheurScoreProps } from '@/src/types/models'

import logo from '@/public/BonheurSurSeine_logo.png'
import moment from 'moment'
import 'moment/locale/fr'

export function BonheurScore2({
  gyroroues,
}: {
  gyroroues: BonheurScoreProps[]
}) {
  moment.locale('fr')

  const [selectedBrand, setSelectedBrand] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const categoryOrder = ['Centre-Ville', 'Agglomération', 'Loisir']

  const uniqueBrands = Array.from(
    new Set(gyroroues.map((gyroroue) => gyroroue.data.constructeur).sort()),
  )
  const uniqueCategories = Array.from(
    new Set(
      gyroroues
        .map((gyroroue) => gyroroue.data.profil)
        .filter((profile): profile is string => profile !== null)
        .sort((a, b) => categoryOrder.indexOf(a) - categoryOrder.indexOf(b)),
    ),
  )

  const filteredGyroroues = gyroroues.filter(
    (gyroroue) =>
      (!selectedBrand || gyroroue.data.constructeur === selectedBrand) &&
      (!selectedCategory || gyroroue.data.profil === selectedCategory),
  )
  const hasActiveFilters = Boolean(selectedBrand || selectedCategory)

  return (
    <section className="mx-auto pb-8 scroll-mt-28" id="liste-tests">
      <section
        aria-label="Filtres des gyroroues"
        className="my-4 rounded-xl border border-slate-200/90 bg-slate-100/90 px-2 pb-2
        shadow-sm dark:border-slate-800 dark:bg-slate-900/75"
      >
        {/* Barre supérieure : compteur + réinitialisation */}
        <div className="flex flex-wrap items-center justify-between border-b border-slate-200 py-1 dark:border-slate-800">
          <p
            aria-live="polite"
            className="m-0 text-sm font-semibold text-slate-800 dark:text-slate-100
            rounded-md px-2 py-1"
          >
            {filteredGyroroues.length}{' '}
            {filteredGyroroues.length === 1
              ? 'gyroroue affichée'
              : 'gyroroues affichées'}
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setSelectedBrand('')
                setSelectedCategory('')
              }}
              className="rounded-md px-2 py-1 text-xs font-medium text-cyan-800 transition-colors hover:bg-cyan-50 hover:text-cyan-900 focus:outline-none focus:ring-2 focus:ring-cyan-700/40 dark:text-cyan-300 dark:hover:bg-slate-800 dark:hover:text-cyan-200"
            >
              Effacer les filtres
            </button>
          )}
        </div>

        {/* Filtres : marques et catégories */}
        <div className="mt-1 flex justify-between items-center">
          <div className="flex flex-col">
            <label
              htmlFor="brand-filter"
              className="text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Filtrer par{' '}
              <Link
                href="/choisir-gyroroue#marques"
                className="link-style font-semibold text-cyan-800 underline-offset-2 hover:underline dark:text-cyan-300"
              >
                marque
              </Link>{' '}
              :
            </label>
            <select
              id="brand-filter"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-1.5 py-1.5 text-sm text-slate-900 shadow-2xs hover:border-slate-400 focus:border-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-700/25 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-600 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/25"
            >
              <option value="">Toutes les marques</option>
              {uniqueBrands.map((constructeur) => (
                <option key={constructeur ?? ''} value={constructeur ?? ''}>
                  {constructeur}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="category-filter"
              className="text-xs font-medium text-slate-700 dark:text-slate-300 text-right"
            >
              Filtrer par{' '}
              <Link
                href="/choisir-gyroroue#marche"
                className="link-style font-semibold text-cyan-800 underline-offset-2 hover:underline dark:text-cyan-300"
              >
                catégorie
              </Link>{' '}
              :
            </label>
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-1.5 py-1.5 text-sm text-slate-900 shadow-2xs hover:border-slate-400 focus:border-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-700/25 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-600 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/25 text-right"
            >
              <option value="">Toutes les catégories</option>
              {uniqueCategories.map((profil) => (
                <option key={profil ?? ''} value={profil ?? ''}>
                  {profil}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/**************************************************************************/}
      {/*                          LES MODELES                                   */}
      {/**************************************************************************/}
      {filteredGyroroues.length ? (
        <div className="space-y-2">
          {filteredGyroroues.map((gyroroue, index) => {
            const criteria = [
              {
                icon: FaTrophy,
                label: 'Total Points',
                description: 'Total Points',
                value: gyroroue.data.points,
              },
              {
                icon: FaTools,
                label: 'Equipement',
                description: 'Design, matériaux, éclairage, écran',
                value: gyroroue.data.equipement,
              },
              {
                icon: FaMagic,
                label: 'Praticité',
                description: 'Trolley, discrétion, ergonomie, béquille',
                value: gyroroue.data.praticite,
              },
              {
                icon: FaCity,
                label: 'En Ville',
                description: 'Au quotidien, maniabilité et conduite',
                value: gyroroue.data.en_ville,
              },
              {
                icon: FaRoad,
                label: 'Sur Route',
                description: 'En loisir, fun et plaisir de conduite',
                value: gyroroue.data.sur_route,
              },
              {
                icon: SiSpringCreators,
                label: 'Suspension',
                description: 'Oui / Non',
                value: gyroroue.data.suspension ? 'Oui' : 'Non',
                muted: !gyroroue.data.suspension,
              },
            ]
            const scoreValue = Math.min(
              10,
              Math.max(0, Number(gyroroue.data.note ?? 0)),
            )

            /**********************************************************************/
            return (
              <article
                className="relative overflow-hidden rounded-xl border border-slate-200  bg-white shadow-sm transition-shadow hover:shadow-md dark:border-slate-700  dark:bg-slate-900"
                key={`${gyroroue.data.constructeur}-${gyroroue.data.modele}-${index}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-fuchsia-600 to-violet-500"
                />
                {/**********************************************************************/}
                <header className="flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
                  <div className="min-w-0">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-600 to-cyan-800"
                    />
                    <h3 className="m-0 break-words font-bold text-slate-900 dark:text-slate-100">
                      {gyroroue.data.constructeur} {gyroroue.data.modele}
                    </h3>
                    <p className="mb-0 mt-0.5 text-slate-500 dark:text-slate-400 sm:text-xs">
                      {moment(gyroroue.data.date).format('DD MMMM YYYY')}
                    </p>
                  </div>
                  <Link
                    className="flex min-h-8 min-w-32 md:min-w-36 lg:min-w-40 shrink-0 items-center justify-center rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-1 text-center font-semibold leading-tight text-cyan-950 hover:bg-cyan-100 dark:border-slate-600 dark:bg-cyan-900 dark:text-slate-200 dark:hover:bg-cyan-700"
                    href="/choisir-gyroroue#marche"
                  >
                    {gyroroue.data.profil}
                  </Link>
                </header>
                {/**********************************************************************/}
                <div className="grid gap-1 border-b border-slate-100 bg-slate-50/50 py-1 px-3 dark:border-slate-800 dark:bg-slate-800/20 sm:grid-cols-[260px_minmax(0,1fr)]">
                  <aside className="flex items-center justify-center">
                    <div className="relative aspect-square shrink-0 w-40 sm:w-44 md:w-48 lg:w-52">
                      <Image
                        priority={true}
                        src={gyroroue.data.photo.url!}
                        alt={gyroroue.data.photo.alt ?? 'Gyroroue Image'}
                        width={gyroroue.data.photo.dimensions?.width}
                        height={gyroroue.data.photo.dimensions?.height}
                        className="h-full w-full rounded-full border border-slate-200 bg-white object-cover object-center dark:border-slate-700 dark:bg-slate-800"
                      />
                      <span
                        aria-label="Logo Bonheur Sur Seine"
                        className="absolute -bottom-1 -right-1 block h-12 w-12 overflow-hidden rounded-full border-[3px] border-white bg-white shadow-md dark:border-slate-800"
                        role="img"
                      >
                        <Image
                          alt=""
                          className="object-cover"
                          fill
                          sizes="48px"
                          src={logo}
                        />
                      </span>
                    </div>
                  </aside>
                  {/**********************************************************************/}
                  <div className="mx-auto flex w-full min-w-0 max-w-3xl flex-col justify-center gap-2 px-1 sm:px-0 md:px-0 lg:px-6">
                    <div className="flex items-stretch gap-2">
                      <div className="flex min-h-12 min-w-0 flex-1 flex-col justify-center gap-2 rounded-xl border border-cyan-200 bg-cyan-50 px-2 py-2 dark:border-slate-700 dark:bg-slate-800">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300 sm:text-sm">
                            Note globale
                          </span>
                          <span className="whitespace-nowrap text-3xl font-black leading-none tracking-tight text-cyan-900 dark:text-slate-100">
                            {gyroroue.data.note}
                            <span className="ml-0.5 text-sm font-bold text-slate-500 dark:text-slate-400">
                              /10
                            </span>
                          </span>
                        </div>
                        <div
                          aria-label={`Jauge de note : ${scoreValue} sur 10`}
                          aria-valuemax={10}
                          aria-valuemin={0}
                          aria-valuenow={scoreValue}
                          className="h-1.5 overflow-hidden rounded-full bg-cyan-200 dark:bg-slate-600"
                          role="meter"
                        >
                          <div
                            className="h-full rounded-full bg-cyan-700 transition-[width] dark:bg-cyan-400"
                            style={{ width: `${scoreValue * 10}%` }}
                          />
                        </div>
                      </div>
                      <div className="shrink-0 flex items-center justify-center">
                        <Link
                          className="relative z-10 inline-flex min-h-[45px] items-center justify-center gap-2 rounded-xl border border-red-400/40 bg-[#f00000] px-2 py-0 text-xs font-semibold uppercase tracking-widest text-white shadow-sm shadow-red-950/30 transition hover:bg-[#e00000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:border-white/20 dark:bg-red-700/90 dark:text-red-50 dark:hover:bg-red-600"
                          href={
                            gyroroue.data.lien_video_youtube?.url ||
                            'https://dix31.com'
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span aria-hidden="true">
                            <svg
                              aria-hidden="true"
                              className="h-6 w-6 shrink-0"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
                            </svg>
                          </span>
                          la review
                        </Link>
                      </div>
                    </div>
                    {/**********************************************************************/}
                    <div className="flex flex-1 items-center rounded-xl border border-slate-300 bg-slate-100 p-2 dark:border-slate-700 dark:bg-slate-800">
                      <div className="mx-auto grid w-full max-w-xl grid-cols-3 items-center gap-2">
                        {criteria.map((criterion) => (
                          <Tooltip
                            key={criterion.label}
                            content={criterion.description}
                            className="max-w-[150px] rounded-lg bg-slate-900 px-2 py-1 text-center text-xs text-white shadow-lg dark:bg-slate-700"
                            offset={-17}
                          >
                            <div
                              className="flex min-h-12 flex-col items-center justify-center rounded-lg border border-slate-200 bg-white px-1 py-1 text-center dark:border-slate-700 dark:bg-slate-900"
                              title={criterion.description}
                            >
                              <span className="flex items-center gap-1">
                                <criterion.icon
                                  aria-hidden="true"
                                  className="text-lg text-slate-700 dark:text-slate-200"
                                />
                              </span>
                              <span className="text-center text-xs font-medium leading-tight text-slate-700 dark:text-slate-200">
                                {criterion.label}
                              </span>

                              <span
                                className={`text-sm font-bold leading-tight ${
                                  criterion.muted
                                    ? 'text-slate-500 dark:text-slate-500'
                                    : 'text-cyan-700 dark:text-cyan-400'
                                }`}
                              >
                                {criterion.value}
                              </span>
                            </div>
                          </Tooltip>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                {/**********************************************************************/}
                <section
                  aria-label={`Avis sur ${gyroroue.data.constructeur ?? ''} ${gyroroue.data.modele ?? ''}`}
                  className="px-3 py-3 sm:px-4"
                >
                  <div className="text-xs text-slate-800 dark:text-slate-300 sm:text-sm [&_p]:my-0.5 [&_p:first-child]:mt-0 [&_p:last-child]:mb-0 [&_strong]:font-bold [&_strong]:text-cyan-700 dark:[&_strong]:text-cyan-400">
                    <PrismicRichText field={gyroroue.data.commentaire_new} />
                  </div>
                </section>
              </article>
            )
          })}
        </div>
      ) : (
        <p className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          Aucune gyroroue ne correspond à ces filtres.
        </p>
      )}
    </section>
  )
}
