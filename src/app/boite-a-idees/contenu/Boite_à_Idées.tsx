'use client'

import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { FaRegThumbsUp, FaThumbsUp } from 'react-icons/fa'

type Suggestion = {
  id: number
  title: string
  description: string
  createdAt: string
  votes: number
  hasVoted: boolean
  completed: boolean
}

type SortOrder = 'votes' | 'newest'

const inputClassName =
  'w-full rounded-lg border border-transparent bg-slate-100 px-4 py-2.5 text-sm text-slate-900 transition-colors focus:border-cyan-500 focus:outline-none dark:bg-slate-800 dark:text-slate-100'

export function BoiteAIdees() {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([])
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

    fetch('/api/page-idees/suggestions')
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

  const highestVoteCount = useMemo(
    () =>
      suggestions.reduce(
        (highest, suggestion) => Math.max(highest, suggestion.votes),
        1,
      ),
    [suggestions],
  )

  async function submitSuggestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setFeedback('')
    setSubmitting(true)

    try {
      const website = new FormData(event.currentTarget).get('website')
      const response = await fetch('/api/page-idees/suggestions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, website }),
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
      const response = await fetch(
        `/api/page-idees/suggestions/${suggestion.id}/vote`,
        { method: 'POST' },
      )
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

  return (
    <section className="flex flex-col items-center px-4 pb-10 pt-0 sm:px-6 lg:px-8">
      {/*--------------------------------*/}
      {/*   FORMULAIRE DE PROPOSITION    */}
      {/*--------------------------------*/}
      <div className="w-full max-w-4xl rounded-lg border border-gray-100 bg-white p-4 shadow-md shadow-gray-400 transition-[box-shadow,border-color] duration-300 hover:border-cyan-700 hover:shadow-lg dark:border-cyan-800 dark:bg-cyan-900/40 dark:shadow-neutral-900 dark:hover:border-cyan-600 dark:hover:shadow-neutral-950">
        <form
          className="space-y-4 scroll-mt-36"
          onSubmit={submitSuggestion}
          id="proposition"
        >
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

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              className="rounded-lg bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={submitting}
              type="submit"
            >
              {submitting ? 'Envoi en cours…' : 'Envoyer la proposition'}
            </button>
            <span className="text-xs text-slate-600 dark:text-slate-400">
              Les propositions sont vérifiées avant publication.
            </span>
          </div>
        </form>
      </div>

      <div
        aria-live="polite"
        className="my-4 min-h-8 w-full max-w-4xl text-center"
      >
        {error ? (
          <p
            role="alert"
            className="text-center text-xs font-medium text-red-600 dark:text-red-400"
          >
            {error}
          </p>
        ) : feedback ? (
          <p
            role="status"
            className="text-center text-xs font-medium text-emerald-600 dark:text-emerald-400"
          >
            {feedback}
          </p>
        ) : null}
      </div>

      {/*--------------------------------*/}
      {/* LISTE DES SUJETS DEJA SUGGERES */}
      {/*--------------------------------*/}
      <section
        className="mx-auto w-full max-w-4xl space-y-4 scroll-mt-36"
        id="parcourir"
      >
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">
          Sujets déjà suggérés ({suggestions.length})
        </h2>
        <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
          <label className="block min-w-0">
            <span className="sr-only">Rechercher un sujet</span>
            <input
              className={`${inputClassName} w-full`}
              placeholder="Rechercher un sujet…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <label
            htmlFor="sort-suggestions"
            className="flex w-full shrink-0 items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300 sm:w-auto sm:justify-start"
          >
            <span className="text-xs font-medium whitespace-nowrap">Trier</span>
            <select
              id="sort-suggestions"
              className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              value={sortOrder}
              onChange={(event) =>
                setSortOrder(event.target.value as SortOrder)
              }
            >
              <option value="votes">Votes</option>
              <option value="newest">Plus récents</option>
            </select>
          </label>
        </div>

        {loading ? (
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
                    {suggestion.completed && (
                      <span className="mb-2 inline-flex rounded-full border border-sky-300 bg-sky-100 px-2.5 py-1 text-xs font-semibold text-sky-900 dark:border-sky-700 dark:bg-sky-950 dark:text-sky-100 md:text-xs">
                        Réalisée
                      </span>
                    )}
                    <p className="text-sm whitespace-pre-wrap text-slate-600 dark:text-slate-300">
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
                    disabled={suggestion.hasVoted || votingId === suggestion.id}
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
        )}
      </section>
    </section>
  )
}
