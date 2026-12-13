'use client'

import { RichText } from 'prismic-reactjs'
import { useEffect, useRef, useState } from 'react'

import Image from 'next/image'

import { createClient } from '@/prismicio'

//import { KeyTextField } from '@prismicio/types'

function normalizeSearch(text: string) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('fr')
    .replace(/\s+/g, ' ')
}

function highlightText(text: string, search: string) {
  if (!search) return text

  let normalized = ''
  let offset = 0
  const starts: number[] = []
  const ends: number[] = []

  for (const character of text) {
    const end = offset + character.length
    const part = normalizeSearch(character)
    if (!part || (part === ' ' && normalized.endsWith(' '))) {
      if (ends.length) ends[ends.length - 1] = end
    } else {
      normalized += part
      for (let index = 0; index < part.length; index++) {
        starts.push(offset)
        ends.push(end)
      }
    }
    offset = end
  }

  const parts: React.ReactNode[] = []
  let position = 0
  let match = normalized.indexOf(search)
  while (match !== -1) {
    const start = starts[match]
    const end = ends[match + search.length - 1]
    parts.push(text.slice(position, start))
    parts.push(
      <mark key={start} className="bg-yellow-200 text-black">
        {text.slice(start, end)}
      </mark>,
    )
    position = end
    match = normalized.indexOf(search, match + search.length)
  }
  parts.push(text.slice(position))
  return parts
}

const Practical_Dico = () => {
  const [activeLetter, setActiveLetter] = useState('A')
  const [searchTerm, setSearchTerm] = useState('')
  const searchInput = useRef<HTMLInputElement>(null)
  const [glossary, setGlossary] = useState<
    Record<string, { mot: string; definition: string; definition_new: any }[]>
  >({})
  const [isLoading, setIsLoading] = useState(true)
  const [totalWords, setTotalWords] = useState(0)

  // Alphabet pour la navigation
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
  // Charger les données de Prismic au montage
  useEffect(() => {
    const fetchGlossary = async () => {
      setIsLoading(true)
      const client = createClient()
      const dicoEntries = await client.getAllByType('dico')
      // Transformer les données en un objet structuré par lettre
      const structuredGlossary: Record<
        string,
        { mot: string; definition: string; definition_new: any }[]
      > = {}
      dicoEntries.forEach((entry) => {
        const letter = entry.data.Lettre?.toUpperCase() || 'A'
        if (!structuredGlossary[letter]) {
          structuredGlossary[letter] = []
        }
        structuredGlossary[letter].push({
          mot: entry.data.Mot ?? '',
          definition: entry.data.definition ?? '',
          definition_new: entry.data.Definition_new ?? [],
        })
      })
      setTotalWords(dicoEntries.length)
      setGlossary(structuredGlossary)
      setIsLoading(false)
    }

    fetchGlossary()
  }, [])

  // Liste de tous les mots
  const allWords = Object.values(glossary).flat()
  const search = normalizeSearch(searchTerm).trim()

  const handleLetterClick = (letter: string) => {
    setActiveLetter(letter)
    setSearchTerm('')
  }

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value)
  }

  // Filtrage des mots par recherche (dans mot et définition_new)
  const filteredWords = allWords
    .filter(
      (
        entry,
      ): entry is { mot: string; definition: string; definition_new: any } =>
        typeof entry === 'object' &&
        entry !== null &&
        'mot' in entry &&
        typeof entry.mot === 'string',
    )
    .filter((entry) => {
      const mot = normalizeSearch(entry.mot)
      const definitionText = Array.isArray(entry.definition_new)
        ? normalizeSearch(
            entry.definition_new
              .map((block) => (typeof block.text === 'string' ? block.text : ''))
              .join(' '),
          )
        : ''
      return mot.includes(search) || definitionText.includes(search)
    })

  // Sélection des mots à afficher
  const wordsToDisplay = (
    search === '' ? glossary[activeLetter] || [] : filteredWords
  )
    .slice() // on copie pour ne pas modifier l'original.
    .sort((a, b) => a.mot.localeCompare(b.mot)) // on trie par ordre alphabétique.

  // highlightRichText pour le champs DEFINITION_NEW
  const highlightRichText = (richText: any[], term: string) => {
    if (!term) return <RichText render={richText} />
    return (
      <>
        {richText.map((block: any, i: number) => {
          if (
            block.type === 'paragraph' ||
            block.type === 'heading1' ||
            block.type.startsWith('heading')
          ) {
            return (
              <p key={i} className="mb-2">
                {highlightText(block.text, term)}
              </p>
            )
          }
          // AJOUT IMPORTANT (pour afficher les images associé)
          else if (block.type === 'image') {
            return (
              <Image
                key={i}
                src={block.url}
                alt={block.alt || ''}
                width={600}
                height={400}
                className="rounded-lg my-2"
              />
            )
          }

          return null
        })}
      </>
    )
  }

  return (
    <section className="mx-auto my-8 w-full max-w-5xl space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between max-w-4xl mx-auto">
        <div className="relative w-full sm:max-w-xl">
          <label htmlFor="dico-recherche" className="sr-only">
            Rechercher un mot ou une définition
          </label>
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4.5 4.5" strokeLinecap="round" />
          </svg>
          <input
            id="dico-recherche"
            ref={searchInput}
            type="search"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Rechercher un mot ou une définition…"
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-24 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-cyan-600 focus:ring-4 focus:ring-cyan-600/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-cyan-400 [&::-webkit-search-cancel-button]:hidden"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm('')
                searchInput.current?.focus()
              }}
              className="absolute right-1 top-1/2 min-h-11 -translate-y-1/2 rounded-lg px-3 text-sm font-semibold text-cyan-700 hover:text-cyan-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-600 dark:text-cyan-300 dark:hover:text-cyan-100"
            >
              Effacer
              <span className="sr-only"> la recherche</span>
            </button>
          )}
        </div>
        <p className="m-0 text-sm text-slate-500 dark:text-slate-400 text-center">
          <strong className="font-semibold text-slate-800 dark:text-slate-200">
            {totalWords}
          </strong>{' '}
          {totalWords > 1 ? 'mots' : 'mot'} dans le lexique
        </p>
      </div>

      {/* Barre de navigation alphabétique */}
      <nav
        aria-label="Index alphabétique"
        className="rounded-xl border border-slate-200 bg-slate-50/70 px-1 py-3 md:py-4 dark:border-slate-700 dark:bg-slate-900/70 max-w-4xl mx-auto"
      >
        <div className="flex flex-wrap justify-center gap-1.5">
          {alphabet.map((letter) => {
            const isActive = !search && activeLetter === letter

            return (
              <button
                key={letter}
                aria-pressed={isActive}
                className={`flex h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 items-center justify-center rounded-lg border text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 disabled:cursor-not-allowed ${
                  isActive
                    ? 'border-cyan-700 bg-cyan-700 text-white shadow-sm dark:border-cyan-400 dark:bg-cyan-400 dark:text-slate-950'
                    : glossary[letter]
                      ? 'border-slate-300 bg-white text-slate-800 shadow-sm hover:border-cyan-400 hover:bg-cyan-50 hover:text-cyan-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-cyan-700 dark:hover:bg-cyan-950/60 dark:hover:text-cyan-100'
                      : 'border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-500'
                }`}
                disabled={!glossary[letter]}
                onClick={() => handleLetterClick(letter)}
                type="button"
              >
                {letter}
              </button>
            )
          })}
        </div>
      </nav>

      {/* Nombre de Mots pour la lettre sélectionnée */}
      <p
        aria-live="polite"
        className="m-0 text-sm text-slate-500 dark:text-slate-400"
      >
        {search
          ? `${wordsToDisplay.length} résultat${wordsToDisplay.length > 1 ? 's' : ''} pour « ${searchTerm.trim().replace(/\s+/g, ' ')} »`
          : `${wordsToDisplay.length} mot${wordsToDisplay.length > 1 ? 's' : ''} pour la lettre ${activeLetter}`}
      </p>

      {/* Tableau des mots et définitions */}
      {/* Desktop : tableau */}
      <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900 md:block">
        {isLoading ? (
          <p
            className="p-8 text-center text-sm text-slate-500 dark:text-slate-400"
            role="status"
          >
            Chargement du lexique…
          </p>
        ) : (
          <table className="w-full border-collapse text-sm">
            {/* Desktop : 1ère ligne */}
            <thead>
              <tr className="bg-cyan-200/50 text-left dark:bg-cyan-800">
                <th className="w-1/5 border-b border-cyan-200 px-4 py-3 text-sm font-bold uppercase tracking-wider dark:text-cyan-50 dark:border-cyan-800 text-cyan-950">
                  Mot
                </th>
                <th className="border-b border-cyan-400/20 px-4 py-3 text-sm font-bold uppercase tracking-wider dark:text-cyan-50 dark:border-cyan-800 text-cyan-950">
                  Définition
                </th>
              </tr>
            </thead>
            {/* Desktop : les mots */}
            <tbody>
              {wordsToDisplay.length ? (
                wordsToDisplay.map((entry, index) => (
                  <tr
                    key={index}
                    className="border-b border-gray-400 dark:border-gray-200 last:border-b-0
                     hover:bg-cyan-50/50 dark:hover:bg-slate-800/60"
                  >
                    <td className="px-4 py-3 align-top font-semibold text-base text-slate-900 dark:text-slate-100">
                      {highlightText(entry.mot, search)}
                    </td>
                    <td className="px-4 py-3 align-top text-slate-700 dark:text-slate-200">
                      {entry.definition_new ? (
                        highlightRichText(entry.definition_new, search)
                      ) : (
                        <span>Pas de définition.</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={2}
                    className="px-4 py-10 text-center text-sm text-slate-500 dark:text-slate-400"
                  >
                    {isLoading ? 'Chargement du lexique…' : 'Aucun mot trouvé.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* Mobile : cards */}
      <div className="space-y-2 md:hidden">
        {isLoading ? (
          <p
            className="p-8 text-center text-sm text-slate-500 dark:text-slate-400"
            role="status"
          >
            Chargement du lexique…
          </p>
        ) : wordsToDisplay.length ? (
          wordsToDisplay.map((entry, index) => (
            <article
              key={index}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900"
            >
              <h2 className="m-0 border-b border-slate-100 px-3 py-2.5 text-sm font-bold text-slate-900 dark:border-slate-700  dark:text-slate-100 bg-cyan-200/50 text-left dark:bg-cyan-800">
                {highlightText(entry.mot, search)}
              </h2>
              <div className="break-words px-3 py-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {entry.definition_new ? (
                  highlightRichText(entry.definition_new, search)
                ) : (
                  <span>Pas de définition.</span>
                )}
              </div>
            </article>
          ))
        ) : (
          <p className="rounded-xl border border-slate-200 bg-white px-4 py-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
            Aucun mot trouvé.
          </p>
        )}
      </div>
    </section>
  )
}

export default Practical_Dico
