'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { FaRegThumbsUp, FaThumbsUp } from 'react-icons/fa'

import Image from 'next/image'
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

type ChannelVideo = {
  id: string
  title: string
  publishedAt: string
  thumbnailUrl: string
  url: string
}

type VideoSuggestionsProps = {
  publishedVideos: PublishedVideo[]
}

type SortOrder = 'votes' | 'newest'
type Tab = 'suggestions' | 'allVideos'

const inputClassName =
  'w-full rounded-lg border border-transparent bg-slate-100 px-4 py-2.5 text-sm text-slate-900 transition-colors focus:border-cyan-500 focus:outline-none dark:bg-slate-800 dark:text-slate-100'

const tabButtonClassName = (active: boolean) =>
  `rounded-lg border px-4 py-2 text-left text-sm font-medium whitespace-nowrap transition-colors ${
    active
      ? 'border-cyan-600 bg-cyan-600 text-white'
      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
  }`

export function VideoSuggestions({ publishedVideos }: VideoSuggestionsProps) {
  void publishedVideos

  const [suggestions, setSuggestions] = useState<Suggestion[]>([])
  const [allVideos, setAllVideos] = useState<ChannelVideo[]>([])
  const [tab, setTab] = useState<Tab>('suggestions')
  const [sortOrder, setSortOrder] = useState<SortOrder>('votes')
  const [search, setSearch] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(true)
  const [allVideosLoading, setAllVideosLoading] = useState(false)
  const [allVideosLoaded, setAllVideosLoaded] = useState(false)
  const allVideosLoadedRef = useRef(false)
  const [copiedVideoId, setCopiedVideoId] = useState<string | null>(null)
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

  useEffect(() => {
    if (tab !== 'allVideos' || allVideosLoadedRef.current) return

    let active = true
    setAllVideosLoading(true)
    setError('')

    fetch('/api/youtube-videos')
      .then(async (response) => {
        const data: { videos?: ChannelVideo[]; error?: string } =
          await response.json()
        if (!response.ok) {
          throw new Error(
            data.error || 'Impossible de récupérer les vidéos de la chaîne.',
          )
        }
        return data.videos ?? []
      })
      .then((videos) => {
        if (active) {
          setAllVideos(videos)
          allVideosLoadedRef.current = true
          setAllVideosLoaded(true)
        }
      })
      .catch((loadError) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : 'Impossible de récupérer les vidéos de la chaîne.',
          )
        }
      })
      .finally(() => {
        if (active) setAllVideosLoading(false)
      })

    return () => {
      active = false
    }
  }, [tab])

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

  const filteredAllVideos = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()
    return allVideos.filter(
      (video) => !query || video.title.toLocaleLowerCase().includes(query),
    )
  }, [allVideos, search])

  const highestVoteCount = useMemo(
    () =>
      suggestions.reduce(
        (highest, suggestion) => Math.max(highest, suggestion.votes),
        1,
      ),
    [suggestions],
  )

  function handleTabChange(nextTab: Tab) {
    if (nextTab === tab) return
    setTab(nextTab)
    setSearch('')
  }

  async function submitSuggestion(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setFeedback('')
    setSubmitting(true)

    try {
      const website = new FormData(event.currentTarget).get('website')
      const response = await fetch('/api/suggestions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          description,
          website,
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

  async function copyVideoLink(video: ChannelVideo) {
    setError('')
    setFeedback('')

    try {
      await navigator.clipboard.writeText(video.url)
      setCopiedVideoId(video.id)
      setFeedback('Lien copié dans le presse-papiers.')
      window.setTimeout(() => {
        setCopiedVideoId((current) => (current === video.id ? null : current))
      }, 2000)
    } catch {
      setError('Impossible de copier le lien. Ouvre la vidéo depuis son titre.')
    }
  }

  const activeCount =
    tab === 'suggestions' ? suggestions.length : allVideos.length

  return (
    <section className="flex flex-col items-center px-4 py-10 sm:px-6 lg:px-8">
      <header className="mx-auto mb-8 max-w-3xl text-left">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
          Participe à la vie de la chaîne
        </p>
        <h1>Boîte à idées</h1>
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
      <div className="w-full max-w-4xl rounded-lg border border-gray-100 bg-white p-4 shadow-md shadow-gray-400 transition-[box-shadow,border-color] duration-300 hover:border-sky-700 hover:shadow-lg dark:border-cyan-800 dark:bg-cyan-900/40 dark:shadow-neutral-900 dark:hover:border-sky-600 dark:hover:shadow-neutral-950">
        <form className="space-y-4" onSubmit={submitSuggestion}>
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

      {/* --- Zone de feedback --- */}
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

      {/* --- Zone de suggestions et vidéos --- */}
      <section className="mx-auto w-full max-w-4xl space-y-4">
        <div
          className={`grid w-full grid-cols-1 gap-2 ${
            tab === 'suggestions'
              ? 'lg:grid-cols-[auto_auto_minmax(0,1fr)_auto]'
              : 'sm:grid-cols-[auto_auto_minmax(0,1fr)]'
          }`}
          aria-label="Contenu affiché"
          role="group"
        >
          <button
            aria-pressed={tab === 'suggestions'}
            className={tabButtonClassName(tab === 'suggestions')}
            onClick={() => handleTabChange('suggestions')}
            type="button"
          >
            Sujets déjà suggérés ({suggestions.length})
          </button>

          <button
            aria-pressed={tab === 'allVideos'}
            className={tabButtonClassName(tab === 'allVideos')}
            onClick={() => handleTabChange('allVideos')}
            type="button"
          >
            Toutes les vidéos (
            {allVideosLoaded ? allVideos.length : allVideosLoading ? '…' : '—'})
          </button>

          <label className="block min-w-0">
            <span className="sr-only">
              Rechercher parmi les {activeCount} éléments
            </span>
            <input
              className={`${inputClassName} w-full`}
              placeholder={
                tab === 'allVideos'
                  ? 'Rechercher une vidéo YouTube…'
                  : 'Rechercher un sujet…'
              }
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>

          {tab === 'suggestions' && (
            <label
              htmlFor="sort-suggestions"
              className="flex w-full shrink-0 items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300 lg:w-auto lg:justify-start"
            >
              <span className="text-xs font-medium whitespace-nowrap">
                Trier
              </span>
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
          )}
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

        {tab === 'allVideos' &&
          (allVideosLoading ? (
            <p
              role="status"
              className="text-center text-slate-600 dark:text-slate-400"
            >
              Chargement des vidéos YouTube…
            </p>
          ) : filteredAllVideos.length ? (
            <ul className="space-y-3">
              {filteredAllVideos.map((video) => (
                <li
                  key={video.id}
                  className="flex flex-col gap-3 rounded-xl border border-slate-200/60 bg-white p-3 shadow-sm dark:border-slate-700/60 dark:bg-slate-900 sm:flex-row"
                >
                  <a
                    className="block w-full shrink-0 sm:w-40"
                    href={video.url}
                    rel="noreferrer"
                    target="_blank"
                    aria-label={`Regarder ${video.title} sur YouTube`}
                  >
                    <Image
                      alt=""
                      className="aspect-video w-full rounded-lg object-cover sm:w-40"
                      height={90}
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, 160px"
                      src={video.thumbnailUrl}
                      width={160}
                    />
                  </a>
                  <div className="flex min-w-0 flex-col items-start">
                    <a
                      className="font-semibold text-slate-900 hover:text-cyan-700 dark:text-slate-100 dark:hover:text-cyan-300"
                      href={video.url}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {video.title}
                    </a>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {new Intl.DateTimeFormat('fr-FR', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      }).format(new Date(video.publishedAt))}
                    </p>
                    <button
                      aria-label={`Copier le lien de ${video.title}`}
                      className="mt-2 rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                      onClick={() => copyVideoLink(video)}
                      type="button"
                    >
                      {copiedVideoId === video.id
                        ? 'Lien copié'
                        : 'Copier le lien'}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-center text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300">
              {allVideos.length
                ? 'Aucune vidéo ne correspond à ta recherche.'
                : 'Aucune vidéo disponible sur la chaîne.'}
            </p>
          ))}
      </section>
    </section>
  )
}
