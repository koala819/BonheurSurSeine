'use client'

import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { FaRegThumbsUp, FaThumbsUp } from 'react-icons/fa'

import Link from 'next/link'

type Suggestion = {
  id: number
  title: string
  description: string
  createdAt: string
  votes: number
  hasVoted: boolean
}

type PublishedVideo = {
  id: string
  title: string
  url: string
  date: string | null
}

type VideoSuggestionsProps = {
  publishedVideos: PublishedVideo[]
}

type SortOrder = 'votes' | 'newest'
type Tab = 'suggestions' | 'videos'

const inputClassName =
  'w-full rounded-lg border border-transparent bg-slate-100 px-4 py-2.5 text-sm text-slate-900 transition-colors focus:border-cyan-500 focus:outline-none dark:bg-slate-800 dark:text-slate-100'

export function VideoSuggestions({ publishedVideos }: VideoSuggestionsProps) {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([])
  const [tab, setTab] = useState<Tab>('suggestions')
  const [sortOrder, setSortOrder] = useState<SortOrder>('votes')
  const [search, setSearch] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(true)
  const [votingId, setVotingId] = useState<number | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [feedback, setFeedback] = useState('')

  useEffect(() => {
    let active = true

    fetch('/api/suggestions')
      .then(async (response) => {
        if (!response.ok) {
          throw new Error('Impossible de charger les propositions.')
        }
        return response.json()
      })
      .then((data: { suggestions: Suggestion[] }) => {
        if (active) setSuggestions(data.suggestions)
      })
      .catch(() => {
        if (active) setError('Impossible de charger les propositions.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const filteredSuggestions = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()
    return suggestions
      .filter(
        (suggestion) =>
          !query ||
          `${suggestion.title} ${suggestion.description}`
            .toLocaleLowerCase()
            .includes(query),
      )
      .sort((a, b) =>
        sortOrder === 'votes'
          ? b.votes - a.votes || b.createdAt.localeCompare(a.createdAt)
          : b.createdAt.localeCompare(a.createdAt),
      )
  }, [search, sortOrder, suggestions])

  const filteredVideos = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()
    return publishedVideos.filter(
      (video) => !query || video.title.toLocaleLowerCase().includes(query),
    )
  }, [publishedVideos, search])
  const highestVoteCount = suggestions.reduce(
    (highest, suggestion) => Math.max(highest, suggestion.votes),
    1,
  )

  async function submitSuggestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setFeedback('')
    setSubmitting(true)

    try {
      const response = await fetch('/api/suggestions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          website: new FormData(event.currentTarget).get('website'),
        }),
      })
      const data: { error?: string; message?: string } = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'La proposition n’a pas pu être envoyée.')
      }

      setTitle('')
      setDescription('')
      setFeedback(data.message || 'Proposition envoyée.')
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'La proposition n’a pas pu être envoyée.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  async function vote(suggestion: Suggestion) {
    setError('')
    setFeedback('')
    setVotingId(suggestion.id)

    try {
      const response = await fetch(`/api/suggestions/${suggestion.id}/vote`, {
        method: 'POST',
      })
      const data: { error?: string } = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Le vote n’a pas pu être enregistré.')
      }

      setSuggestions((current) =>
        current.map((item) =>
          item.id === suggestion.id
            ? { ...item, votes: item.votes + 1, hasVoted: true }
            : item,
        ),
      )
    } catch (voteError) {
      setError(
        voteError instanceof Error
          ? voteError.message
          : 'Le vote n’a pas pu être enregistré.',
      )
    } finally {
      setVotingId(null)
    }
  }

  const activeCount =
    tab === 'suggestions' ? suggestions.length : publishedVideos.length

  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8 items-center flex-col flex">
      <header className="mx-auto max-w-3xl text-left mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
          Participe à la vie de la chaîne
        </p>
        <h1> Boîte à idées</h1>
        <p className="mx-auto max-w-2xl">
          Quel sujet autour de la roue électrique ou de la mobilité aimerais-tu
          voir en vidéo&nbsp;? Propose ton idée et/ou vote pour les thèmes qui
          t’intéressent. Les propositions qui obtiennent le plus de votes
          pourront se transformer{' '}
          <Link
            href="https://www.youtube.com/@BonheurSurSeine"
            className="link-style font-bold hover:text-cyan-700 dark:hover:text-cyan-200"
          >
            en vidéo Bonheur Sur Seine
          </Link>
          .
        </p>
      </header>

      {/* --- Zone du formulaire --- */}
      <div
        className="bg-white dark:bg-cyan-900/40 p-4 rounded-lg max-w-lg mx-auto md:max-w-2xl lg:max-w-4xl
        border border-gray-100 dark:border-cyan-800 w-full
        shadow-md hover:shadow-lg transition-shadow duration-300
      shadow-gray-400 hover:shadow-gray-400
      dark:shadow-neutral-900 dark:hover:shadow-neutral-950
      hover:border-sky-700    dark:hover:border-sky-600"
      >
        <form onSubmit={submitSuggestion}>
          <h2 className="m-0 text-xl font-bold text-slate-900 dark:text-white">
            Proposer un sujet
          </h2>
          <div>
            <label
              htmlFor="idea-title"
              className="mb-1 block font-medium text-slate-700 dark:text-slate-300"
            >
              Sujet
            </label>
            <input
              id="idea-title"
              className={inputClassName}
              placeholder="Ex. Comment choisir son premier équipement ?"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={120}
              minLength={5}
              required
            />
          </div>
          <div>
            <label
              htmlFor="idea-description"
              className="mb-1 block font-medium text-slate-700 dark:text-slate-300"
            >
              Description
            </label>
            <textarea
              id="idea-description"
              className={inputClassName}
              placeholder="Précise le contexte ou la question que tu aimerais voir traitée."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              maxLength={1000}
              minLength={10}
              rows={4}
              required
            />
          </div>
          <input
            aria-hidden="true"
            autoComplete="off"
            className="absolute -left-[10000px] h-px w-px"
            name="website"
            tabIndex={-1}
            type="text"
          />
          <button
            className="rounded-lg bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={submitting}
            type="submit"
          >
            {submitting ? 'Envoi en cours…' : 'Envoyer la proposition'}
          </button>
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
            Les propositions sont vérifiées avant publication.
          </p>
          {/* Le vote fonctionne sans compte et est limité à 1 vote par navigateur.*/}
        </form>
      </div>

      {/* --- Zone de feedback --- */}
      <div
        aria-live="polite"
        className="min-h-8 w-full max-w-2xl text-center my-4"
      >
        {error ? (
          <p
            role="alert"
            className="text-xs text-center font-medium text-red-600 dark:text-red-400"
          >
            {error}
          </p>
        ) : feedback ? (
          <p
            role="status"
            className="text-xs text-center font-medium text-emerald-600 dark:text-emerald-400"
          >
            {feedback}
          </p>
        ) : null}
      </div>

      {/* --- Zone de suggestions --- */}
      <section className="w-full space-y-4">
        <div className="space-y-3">
          <div
            className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-2 sm:grid-cols-2"
            aria-label="Contenu affiché"
            role="group"
          >
            <button
              aria-pressed={tab === 'suggestions'}
              className={`w-full rounded-lg border px-4 py-2 text-left text-sm font-medium transition-colors ${
                tab === 'suggestions'
                  ? 'border-cyan-600 bg-cyan-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
              onClick={() => setTab('suggestions')}
              type="button"
            >
              Sujets déjà suggérés ({suggestions.length})
            </button>
            <button
              aria-pressed={tab === 'videos'}
              className={`w-full rounded-lg border px-4 py-2 text-left text-sm font-medium transition-colors ${
                tab === 'videos'
                  ? 'border-cyan-600 bg-cyan-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
              onClick={() => setTab('videos')}
              type="button"
            >
              Vidéos existantes ({publishedVideos.length})
            </button>
          </div>

          <div
            className={`mx-auto grid w-full max-w-4xl gap-3 ${
              tab === 'suggestions'
                ? 'md:grid-cols-[minmax(0,1fr)_auto]'
                : 'grid-cols-1'
            }`}
          >
            <label className="block">
              <span className="sr-only">
                Rechercher parmi les {activeCount} éléments
              </span>
              <input
                className={inputClassName}
                placeholder="Rechercher un sujet ou une vidéo…"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </label>
            {tab === 'suggestions' && (
              <label className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300 md:justify-start">
                Trier
                <select
                  className="rounded-md border border-slate-200 bg-white px-2 py-1.5 text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 text-xs"
                  value={sortOrder}
                  onChange={(event) =>
                    setSortOrder(event.target.value as SortOrder)
                  }
                >
                  <option value="votes">Votes</option>
                  <option value="newest">Plus récents</option>
                </select>
              </label>
            )}
          </div>
        </div>

        {tab === 'suggestions' &&
          (loading ? (
            <p
              role="status"
              className="text-center text-slate-600 dark:text-slate-400"
            >
              Chargement des propositions…
            </p>
          ) : filteredSuggestions.length ? (
            <ul className="space-y-3">
              {filteredSuggestions.map((suggestion) => (
                <li
                  key={suggestion.id}
                  className="rounded-xl border border-slate-200/60 bg-white p-3 shadow-sm dark:border-slate-700/60 dark:bg-slate-900"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="mb-1 text-base font-semibold text-slate-900 dark:text-slate-100">
                        {suggestion.title}
                      </h3>
                      <p className="whitespace-pre-wrap text-sm text-slate-600 dark:text-slate-300">
                        {suggestion.description}
                      </p>
                    </div>
                    <button
                      aria-label={`Voter pour ${suggestion.title} (${suggestion.votes} votes)`}
                      aria-pressed={suggestion.hasVoted}
                      className={`flex min-w-14 shrink-0 items-center justify-center gap-2 rounded-lg border px-3 py-2 font-semibold transition-colors disabled:cursor-not-allowed ${
                        suggestion.hasVoted
                          ? 'border-cyan-600 bg-cyan-600 text-white'
                          : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                      } ${votingId === suggestion.id ? 'opacity-60' : ''}`}
                      disabled={
                        suggestion.hasVoted || votingId === suggestion.id
                      }
                      onClick={() => vote(suggestion)}
                      type="button"
                    >
                      {suggestion.hasVoted ? (
                        <FaThumbsUp aria-hidden="true" />
                      ) : (
                        <FaRegThumbsUp aria-hidden="true" />
                      )}
                      <span>{suggestion.votes}</span>
                    </button>
                  </div>
                  <div
                    aria-label={`${suggestion.votes} vote${
                      suggestion.votes > 1 ? 's' : ''
                    }`}
                    aria-valuemax={highestVoteCount}
                    aria-valuemin={0}
                    aria-valuenow={suggestion.votes}
                    className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-600"
                    role="progressbar"
                  >
                    <div
                      className="h-full rounded-full bg-cyan-600 transition-[width] duration-500"
                      style={{
                        width: `${(suggestion.votes / highestVoteCount) * 100}%`,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-center text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300">
              {suggestions.length
                ? 'Aucun sujet ne correspond à ta recherche.'
                : 'Pas encore de sujet publié. Tu peux être le premier à proposer une idée !'}
            </p>
          ))}

        {tab === 'videos' &&
          (filteredVideos.length ? (
            <ul className="grid gap-3 sm:grid-cols-2">
              {filteredVideos.map((video) => (
                <li
                  key={video.id}
                  className="rounded-xl border border-slate-200/60 bg-white p-3 shadow-sm dark:border-slate-700/60 dark:bg-slate-900"
                >
                  <a
                    className="font-semibold text-cyan-700 underline-offset-2 hover:underline dark:text-cyan-300"
                    href={video.url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {video.title}
                  </a>
                  {video.date && (
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {video.date}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-center text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300">
              Aucune vidéo ne correspond à ta recherche.
            </p>
          ))}
      </section>
    </section>
  )
}
