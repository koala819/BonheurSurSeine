'use client'

import { Tooltip } from '@heroui/react'
import { PrismicRichText } from '@prismicio/react'
import {
  ChangeEvent,
  Children,
  ReactNode,
  cloneElement,
  isValidElement,
  useMemo,
  useState,
} from 'react'
import { FaCity, FaMagic, FaRoad, FaTools, FaTrophy } from 'react-icons/fa'
import { SiSpringCreators } from 'react-icons/si'

import Image from 'next/image'
import Link from 'next/link'

import { BonheurScoreProps } from '@/src/types/models'

import logo from '@/public/BonheurSurSeine_logo.png'
import { asText } from '@prismicio/client'
import moment from 'moment'
import 'moment/locale/fr'

const categoryOrder = ['Centre-Ville', 'Agglomération', 'Loisir']

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function highlightText(text: string, term: string): ReactNode {
  const trimmed = term.trim()
  if (!trimmed || !text) return text

  const regex = new RegExp(`(${escapeRegExp(trimmed)})`, 'gi')
  const parts = text.split(regex)

  return parts.map((part, index) =>
    part.toLowerCase() === trimmed.toLowerCase() ? (
      <mark key={index} className="rounded-xs bg-yellow-200 px-0.5 text-black">
        {part}
      </mark>
    ) : (
      part
    ),
  )
}

function highlightNodes(node: ReactNode, term: string): ReactNode {
  const trimmed = term.trim()
  if (!trimmed || node == null || typeof node === 'boolean') return node

  if (typeof node === 'string') {
    return highlightText(node, trimmed)
  }

  if (Array.isArray(node)) {
    return Children.map(node, (child) => highlightNodes(child, trimmed))
  }

  if (isValidElement<{ children?: ReactNode }>(node) && node.props.children) {
    return cloneElement(node, {
      children: highlightNodes(node.props.children, trimmed),
    })
  }

  return node
}

export function BonheurScore2({
  gyroroues,
}: {
  gyroroues: BonheurScoreProps[]
}) {
  moment.locale('fr')

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedBrand, setSelectedBrand] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  const uniqueBrands = useMemo(
    () =>
      Array.from(
        new Set(
          gyroroues
            .map((gyroroue) => gyroroue.data.constructeur)
            .filter((brand): brand is string => Boolean(brand)),
        ),
      ).sort((a, b) => a.localeCompare(b, 'fr')),
    [gyroroues],
  )

  const uniqueCategories = useMemo(
    () =>
      Array.from(
        new Set(
          gyroroues
            .map((gyroroue) => gyroroue.data.profil)
            .filter((profile): profile is string => Boolean(profile)),
        ),
      ).sort((a, b) => {
        const indexA = categoryOrder.indexOf(a)
        const indexB = categoryOrder.indexOf(b)
        if (indexA === -1 && indexB === -1) return a.localeCompare(b, 'fr')
        if (indexA === -1) return 1
        if (indexB === -1) return -1
        return indexA - indexB
      }),
    [gyroroues],
  )

  // Pré-calcul du texte indexable par gyroroue (marque, modèle, profil, commentaire)
  const searchableGyroroues = useMemo(
    () =>
      gyroroues.map((gyroroue) => {
        const commentText = gyroroue.data.commentaire_new
          ? asText(gyroroue.data.commentaire_new)
          : ''

        const searchableText = [
          gyroroue.data.constructeur,
          gyroroue.data.modele,
          gyroroue.data.profil,
          commentText,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()

        return { gyroroue, searchableText }
      }),
    [gyroroues],
  )

  const normalizedQuery = searchTerm.trim().toLowerCase()

  const filteredGyroroues = useMemo(
    () =>
      searchableGyroroues
        .filter(({ gyroroue, searchableText }) => {
          const matchesBrand =
            !selectedBrand || gyroroue.data.constructeur === selectedBrand
          const matchesCategory =
            !selectedCategory || gyroroue.data.profil === selectedCategory
          const matchesSearch =
            !normalizedQuery || searchableText.includes(normalizedQuery)

          return matchesBrand && matchesCategory && matchesSearch
        })
        .map(({ gyroroue }) => gyroroue),
    [searchableGyroroues, selectedBrand, selectedCategory, normalizedQuery],
  )

  const hasActiveFilters = Boolean(
    searchTerm.trim() || selectedBrand || selectedCategory,
  )

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value)
  }

  const handleResetFilters = () => {
    setSearchTerm('')
    setSelectedBrand('')
    setSelectedCategory('')
  }

  const renderComment = (
    field: BonheurScoreProps['data']['commentaire_new'],
  ) => {
    const trimmed = searchTerm.trim()

    if (!trimmed) {
      return <PrismicRichText field={field} />
    }

    return (
      <PrismicRichText
        field={field}
        components={{
          paragraph: ({ children }) => (
            <p>{highlightNodes(children, trimmed)}</p>
          ),
          heading1: ({ children }) => (
            <h1>{highlightNodes(children, trimmed)}</h1>
          ),
          heading2: ({ children }) => (
            <h2>{highlightNodes(children, trimmed)}</h2>
          ),
          heading3: ({ children }) => (
            <h3>{highlightNodes(children, trimmed)}</h3>
          ),
          heading4: ({ children }) => (
            <h4>{highlightNodes(children, trimmed)}</h4>
          ),
          heading5: ({ children }) => (
            <h5>{highlightNodes(children, trimmed)}</h5>
          ),
          heading6: ({ children }) => (
            <h6>{highlightNodes(children, trimmed)}</h6>
          ),
          listItem: ({ children }) => (
            <li>{highlightNodes(children, trimmed)}</li>
          ),
          oListItem: ({ children }) => (
            <li>{highlightNodes(children, trimmed)}</li>
          ),
          strong: ({ children }) => (
            <strong>{highlightNodes(children, trimmed)}</strong>
          ),
          em: ({ children }) => <em>{highlightNodes(children, trimmed)}</em>,
        }}
      />
    )
  }

  return (
    <section className="mx-auto pb-8 scroll-mt-28" id="liste-tests">
      <section
        aria-labelledby="gyroroue-search-title"
        className="relative my-5 overflow-hidden rounded-2xl border border-cyan-200 bg-gradient-to-br from-cyan-50 to-white  shadow-md dark:border-slate-700 dark:from-slate-900 dark:to-slate-800 p-2 sm:p-3 md:p-4"
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-600 to-sky-700"
        />
        <div className="mb-1 md:mb-3 flex flex-wrap items-end justify-between gap-2 border-b border-cyan-200/80 pb-1 md:pb-3 dark:border-slate-700">
          <div className="">
            <h2
              className="m-0 text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100"
              id="gyroroue-search-title"
            >
              Découvre tous mes essais
            </h2>
          </div>
          <p
            aria-live="polite"
            className="m-0 rounded-full border border-cyan-200 bg-white px-3 py-1 text-sm font-bold text-cyan-950 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          >
            {filteredGyroroues.length}{' '}
            {filteredGyroroues.length === 1 ? 'modèle' : 'modèles'}
          </p>
        </div>
        {/**************************************************************************/}
        {/* Barre de recherche et remise à zéro */}
        <div className="my-2 flex items-center justify-between gap-5 border-cyan-200/80 pb-1 md:pb-3 dark:border-slate-700">
          <label className="relative block min-w-0 flex-1">
            <span className="sr-only">
              Rechercher un modèle, une marque ou un mot…
            </span>
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute left-2 md:left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 4.5 4.5" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Modèle, marque, etc…"
              className="w-full rounded-xl border border-slate-300 bg-white py-1.5 md:py-2.5 pl-8 md:pl-11 pr-4 text-sm text-slate-900 shadow-sm outline-none placeholder:text-slate-500 focus:border-cyan-700 focus:ring-2 md:focus:ring-4 focus:ring-cyan-700/15 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-cyan-400"
            />
          </label>
          <button
            type="button"
            disabled={!hasActiveFilters}
            onClick={handleResetFilters}
            className={`shrink-0 whitespace-nowrap rounded-lg border px-1 md:px-2.5 lg:px-4 py-1.5 md:py-2 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 disabled:cursor-not-allowed ${
              hasActiveFilters
                ? 'border-slate-300 bg-white text-slate-800 shadow-sm hover:border-cyan-400 hover:bg-cyan-50 hover:text-cyan-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-cyan-700 dark:hover:bg-cyan-950/60 dark:hover:text-cyan-100'
                : 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-500'
            }`}
          >
            Effacer les filtres
          </button>
        </div>
        {/**************************************************************************/}
        {/* Filtres : marques et catégories */}
        <div className="flex justify-between items-center">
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
              className="mt-1 w-full rounded-md border border-slate-300 bg-white p-1 md:p-1.5 text-left text-sm text-slate-900 shadow-sm hover:border-slate-400 focus:border-cyan-700 focus:outline-none focus:ring-1 focus:ring-cyan-700/25 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-600 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/25"
            >
              <option value="">Toutes les marques</option>
              {uniqueBrands.map((constructeur) => (
                <option key={constructeur ?? ''} value={constructeur ?? ''}>
                  {constructeur}
                </option>
              ))}
            </select>
          </div>

          <div className="flex min-w-0 flex-col">
            <label
              htmlFor="category-filter"
              className="text-right text-xs font-medium text-slate-700 dark:text-slate-300"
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
              className="mt-1 w-full rounded-md border border-slate-300 bg-white p-1 md:p-1.5 text-right text-sm text-slate-900 shadow-sm hover:border-slate-400 focus:border-cyan-700 focus:outline-none focus:ring-1 focus:ring-cyan-700/25 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-600 dark:focus:border-cyan-400 dark:focus:ring-cyan-400/25"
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
        <div className="space-y-4">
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

            return (
              <article
                className="relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-900"
                key={`${gyroroue.data.constructeur}-${gyroroue.data.modele}-${index}`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-fuchsia-600 to-violet-500"
                />
                <header className="flex items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
                  <div className="min-w-0">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-600 to-cyan-800"
                    />
                    <h3 className="m-0 break-words font-bold text-slate-900 dark:text-slate-100">
                      {highlightText(
                        gyroroue.data.constructeur ?? '',
                        searchTerm,
                      )}{' '}
                      {highlightText(gyroroue.data.modele ?? '', searchTerm)}
                    </h3>
                    <p className="mb-0 mt-0.5 text-slate-500 dark:text-slate-400 sm:text-xs">
                      {moment(gyroroue.data.date).format('DD MMMM YYYY')}
                    </p>
                  </div>
                  <Link
                    className="flex min-h-8 min-w-40 shrink-0 items-center justify-center rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-1 text-center font-semibold leading-tight text-cyan-950 hover:bg-cyan-100 dark:border-slate-600 dark:bg-cyan-900 dark:text-slate-200 dark:hover:bg-cyan-700 md:min-w-36 lg:min-w-40"
                    href="/choisir-gyroroue#marche"
                  >
                    {gyroroue.data.profil}
                  </Link>
                </header>
                {/**************************************************************************/}
                <div className="grid gap-1 border-b border-slate-100 bg-slate-50/50 px-3 py-1 dark:border-slate-800 dark:bg-slate-800/20 sm:grid-cols-[260px_minmax(0,1fr)]">
                  <aside className="flex items-center justify-center">
                    <div className="relative aspect-square w-40 shrink-0 sm:w-44 md:w-48 lg:w-52">
                      <Image
                        priority={true}
                        src={gyroroue.data.photo.url!}
                        alt={gyroroue.data.photo.alt ?? 'Gyroroue Image'}
                        width={gyroroue.data.photo.dimensions?.width}
                        height={gyroroue.data.photo.dimensions?.height}
                        className="h-full w-full rounded-full border border-slate-200 bg-white object-cover object-center dark:border-slate-700 dark:bg-slate-800"
                      />{' '}
                      {/*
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
                      </span>*/}
                    </div>
                  </aside>
                  {/**************************************************************************/}
                  <div className="mx-auto flex w-full min-w-0 max-w-3xl flex-col justify-center gap-2 px-1 sm:px-0 md:px-0 lg:px-4">
                    <div className="flex items-stretch gap-2 md:gap-x-4 lg:gap-x-6">
                      <div className="relative flex min-h-12 min-w-0 flex-1 flex-col justify-center gap-2 rounded-xl border border-cyan-200 bg-cyan-50 px-2 py-2 dark:border-slate-700 dark:bg-slate-800">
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
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -bottom-1.5 -right-2.5 z-10 block h-8 w-8 overflow-hidden rounded-full border-2 border-white bg-white shadow-sm dark:border-slate-800"
                        >
                          <Image
                            alt=""
                            className="object-cover"
                            fill
                            sizes="32px"
                            src={logo}
                          />
                        </span>
                      </div>
                      {/**************************************************************************/}
                      <div className="flex shrink-0 items-center justify-center">
                        <Link
                          className="relative z-10 inline-flex min-h-[45px] items-center justify-center gap-2 rounded-xl border border-red-400/40 bg-[#f00000] px-2 py-0 text-xs font-semibold uppercase tracking-widest text-white shadow-sm shadow-red-950/30 transition hover:bg-[#e00000] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:border-white/20 dark:bg-red-700 dark:text-red-50 dark:hover:bg-red-600"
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
                    {/**************************************************************************/}
                    <div className="mx-auto flex w-full max-w-xl flex-1 items-center rounded-xl border border-slate-300 bg-slate-100 p-2 dark:border-slate-700 dark:bg-slate-800">
                      <div className="grid w-full grid-cols-3 items-center gap-2">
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
                {/**************************************************************************/}
                <section
                  aria-label={`Avis sur ${gyroroue.data.constructeur ?? ''} ${gyroroue.data.modele ?? ''}`}
                  className="px-3 py-3 sm:px-4"
                >
                  <div className="text-xs text-slate-800 dark:text-slate-300 sm:text-sm [&_p]:my-0.5 [&_p:first-child]:mt-0 [&_p:last-child]:mb-0 [&_strong]:font-bold [&_strong]:text-cyan-700 dark:[&_strong]:text-cyan-400">
                    {renderComment(gyroroue.data.commentaire_new)}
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
