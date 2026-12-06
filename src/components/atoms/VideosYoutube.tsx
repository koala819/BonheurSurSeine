'use client'

import { useEffect, useMemo, useState } from 'react'

import Image from 'next/image'

type ChannelVideo = {
  id: string
  title: string
  publishedAt: string
  thumbnailUrl: string
  url: string
}

type VideoDateRange = {
  minMonth: number
  maxMonth: number
  yearCounts: { year: number; count: number }[]
}

type PeriodPreset = 'all' | 'five-years' | 'twelve-months' | 'custom'

const inputClassName =
  'w-full rounded-lg border border-transparent bg-slate-100 px-4 py-2.5 text-sm text-slate-900 transition-colors focus:border-cyan-500 focus:outline-none dark:bg-slate-800 dark:text-slate-100'

const periodButtonClassName = (active: boolean) =>
  `rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
    active
      ? 'border-cyan-600 bg-cyan-600 text-white'
      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
  }`

function getPublishedMonth(publishedAt: string) {
  const timestamp = Date.parse(publishedAt)
  if (Number.isNaN(timestamp)) return null

  const date = new Date(timestamp)
  return date.getUTCFullYear() * 12 + date.getUTCMonth()
}

function formatMonth(monthIndex: number) {
  const year = Math.floor(monthIndex / 12)
  const month = monthIndex - year * 12

  return new Intl.DateTimeFormat('fr-FR', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month, 1)))
}

function getCurrentMonth() {
  const today = new Date()
  return today.getUTCFullYear() * 12 + today.getUTCMonth()
}

export function VideosYoutube() {
  const [videos, setVideos] = useState<ChannelVideo[]>([])
  const [search, setSearch] = useState('')
  const [startMonth, setStartMonth] = useState<number | null>(null)
  const [endMonth, setEndMonth] = useState<number | null>(null)
  const [selectedPreset, setSelectedPreset] =
    useState<PeriodPreset>('twelve-months')
  const [loading, setLoading] = useState(true)
  const [copiedVideoId, setCopiedVideoId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [feedback, setFeedback] = useState('')

  useEffect(() => {
    let active = true

    fetch('/api/videos-youtube/affichage-videos')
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
      .then((loadedVideos) => {
        if (active) {
          setVideos(
            [...loadedVideos].sort(
              (a, b) =>
                new Date(b.publishedAt).getTime() -
                new Date(a.publishedAt).getTime(),
            ),
          )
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
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const videoDateRange = useMemo<VideoDateRange | null>(() => {
    const countsByYear = new Map<number, number>()
    const months: number[] = []

    for (const video of videos) {
      const month = getPublishedMonth(video.publishedAt)
      if (month === null) continue

      months.push(month)
      const year = Math.floor(month / 12)
      countsByYear.set(year, (countsByYear.get(year) ?? 0) + 1)
    }

    if (months.length === 0) return null

    const years = Array.from(countsByYear.keys())
    const firstYear = years.reduce(
      (minimum, year) => Math.min(minimum, year),
      Number.POSITIVE_INFINITY,
    )
    const minMonth = months.reduce(
      (minimum, month) => Math.min(minimum, month),
      Number.POSITIVE_INFINITY,
    )
    const latestVideoMonth = months.reduce(
      (maximum, month) => Math.max(maximum, month),
      Number.NEGATIVE_INFINITY,
    )
    const maxMonth = Math.max(latestVideoMonth, getCurrentMonth())
    const lastYear = Math.floor(maxMonth / 12)

    return {
      minMonth,
      maxMonth,
      yearCounts: Array.from(
        { length: lastYear - firstYear + 1 },
        (_, index) => {
          const year = firstYear + index
          return { year, count: countsByYear.get(year) ?? 0 }
        },
      ),
    }
  }, [videos])

  const currentMonth = getCurrentMonth()
  const defaultEndMonth = videoDateRange
    ? Math.max(
        videoDateRange.minMonth,
        Math.min(videoDateRange.maxMonth, currentMonth),
      )
    : 0
  const defaultStartMonth = videoDateRange
    ? Math.max(videoDateRange.minMonth, defaultEndMonth - 11)
    : 0
  const activeStartMonth = startMonth ?? defaultStartMonth
  const activeEndMonth = endMonth ?? defaultEndMonth

  const filteredVideos = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()
    return videos.filter((video) => {
      const month = getPublishedMonth(video.publishedAt)
      const matchesPeriod =
        month !== null && month >= activeStartMonth && month <= activeEndMonth
      const matchesSearch =
        !query || video.title.toLocaleLowerCase().includes(query)
      return matchesPeriod && matchesSearch
    })
  }, [activeEndMonth, activeStartMonth, search, videos])

  const periodVideoCount = useMemo(
    () =>
      videos.filter((video) => {
        const month = getPublishedMonth(video.publishedAt)
        return (
          month !== null && month >= activeStartMonth && month <= activeEndMonth
        )
      }).length,
    [activeEndMonth, activeStartMonth, videos],
  )

  const maximumYearCount =
    videoDateRange?.yearCounts.reduce(
      (maximum, item) => Math.max(maximum, item.count),
      0,
    ) ?? 0
  const monthSpan =
    (videoDateRange?.maxMonth ?? 0) - (videoDateRange?.minMonth ?? 0)
  const selectedStartPosition =
    monthSpan > 0
      ? ((activeStartMonth - (videoDateRange?.minMonth ?? 0)) / monthSpan) * 100
      : 0
  const selectedEndPosition =
    monthSpan > 0
      ? ((activeEndMonth - (videoDateRange?.minMonth ?? 0)) / monthSpan) * 100
      : 100

  function applyDateRange(
    nextStartMonth: number,
    nextEndMonth: number,
    preset: PeriodPreset = 'custom',
  ) {
    setStartMonth(nextStartMonth)
    setEndMonth(nextEndMonth)
    setSelectedPreset(preset)
  }

  function applyRecentPeriod(months: number, preset: PeriodPreset) {
    if (!videoDateRange) return

    const end = Math.max(
      videoDateRange.minMonth,
      Math.min(videoDateRange.maxMonth, currentMonth),
    )
    const start = Math.max(videoDateRange.minMonth, end - months + 1)

    applyDateRange(Math.min(start, end), end, preset)
  }

  const yearTicks: number[] = videoDateRange
    ? Array.from(
        new Set(
          Array.from({ length: 5 }, (_, index) => {
            const month =
              videoDateRange.minMonth + Math.round((monthSpan * index) / 4)
            return Math.floor(month / 12)
          }),
        ),
      )
    : []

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

  return (
    <section className="flex flex-col items-center">
      {/*--------------------------------*/}
      <div className="w-full max-w-4xl space-y-2">
        <label className="block min-w-0">
          <span className="sr-only">Rechercher une vidéo YouTube</span>
          <input
            className={inputClassName}
            placeholder="Rechercher une vidéo YouTube…"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        {videoDateRange && (
          <section
            aria-label="Filtrer les vidéos par période"
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-5"
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div className="w-full">
                <h2 className="m-0 flex w-full items-baseline justify-between gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
                  <span>Choisir une période</span>
                  <span
                    aria-live="polite"
                    className="shrink-0 text-sm font-semibold text-cyan-800 dark:text-cyan-200"
                  >
                    ({periodVideoCount}{' '}
                    {periodVideoCount > 1 ? 'vidéos' : 'vidéo'})
                  </span>
                </h2>
                <p
                  aria-live="polite"
                  className="mt-1 text-sm text-slate-600 dark:text-slate-300"
                >
                  {activeStartMonth === activeEndMonth ? (
                    <>
                      En{' '}
                      <span className="font-medium text-cyan-800 dark:text-cyan-200">
                        {formatMonth(activeStartMonth)}
                      </span>
                    </>
                  ) : (
                    <>
                      De{' '}
                      <span className="font-medium text-cyan-800 dark:text-cyan-200">
                        {formatMonth(activeStartMonth)}
                      </span>{' '}
                      à{' '}
                      <span className="font-medium text-cyan-800 dark:text-cyan-200">
                        {formatMonth(activeEndMonth)}
                      </span>
                    </>
                  )}
                </p>
              </div>
            </div>

            <div
              aria-label="Nombre de vidéos publiées par année"
              className="mt-5 flex h-14 items-end gap-1"
              role="img"
            >
              {videoDateRange.yearCounts.map(({ year, count }) => {
                const yearIsSelected =
                  year >= Math.floor(activeStartMonth / 12) &&
                  year <= Math.floor(activeEndMonth / 12)
                const height =
                  maximumYearCount > 0
                    ? Math.max(6, (count / maximumYearCount) * 100)
                    : 6

                return (
                  <span
                    key={year}
                    className={`min-w-[3px] flex-1 rounded-t-sm transition-colors ${
                      yearIsSelected
                        ? 'bg-cyan-600 dark:bg-cyan-400'
                        : 'bg-slate-300 dark:bg-slate-600'
                    }`}
                    style={{ height: `${height}%` }}
                    title={`${year} : ${count} vidéo${count > 1 ? 's' : ''}`}
                  />
                )
              })}
            </div>

            <div
              aria-label="Sélectionner les mois de début et de fin"
              className="relative mt-2 h-7"
              role="group"
            >
              <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-slate-200 dark:bg-slate-700" />
              <span
                className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-cyan-600 dark:bg-cyan-400"
                style={{
                  left: `${selectedStartPosition}%`,
                  right: `${100 - selectedEndPosition}%`,
                }}
              />
              <input
                aria-label="Début du mois"
                aria-valuetext={formatMonth(activeStartMonth)}
                className="youtube-date-range z-20"
                disabled={monthSpan === 0}
                max={videoDateRange.maxMonth}
                min={videoDateRange.minMonth}
                onChange={(event) =>
                  applyDateRange(
                    Math.min(Number(event.target.value), activeEndMonth),
                    activeEndMonth,
                  )
                }
                step={1}
                type="range"
                value={activeStartMonth}
              />
              <input
                aria-label="Fin du mois"
                aria-valuetext={formatMonth(activeEndMonth)}
                className="youtube-date-range z-10"
                disabled={monthSpan === 0}
                max={videoDateRange.maxMonth}
                min={videoDateRange.minMonth}
                onChange={(event) =>
                  applyDateRange(
                    activeStartMonth,
                    Math.max(Number(event.target.value), activeStartMonth),
                  )
                }
                step={1}
                type="range"
                value={activeEndMonth}
              />
            </div>

            <div
              aria-hidden="true"
              className="flex justify-between text-xs text-slate-500 dark:text-slate-400"
            >
              {yearTicks.map((year) => (
                <span key={year}>{year}</span>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                aria-pressed={selectedPreset === 'all'}
                className={periodButtonClassName(selectedPreset === 'all')}
                onClick={() =>
                  applyDateRange(
                    videoDateRange.minMonth,
                    videoDateRange.maxMonth,
                    'all',
                  )
                }
                type="button"
              >
                Tout l’historique
              </button>
              <button
                aria-pressed={selectedPreset === 'five-years'}
                className={periodButtonClassName(
                  selectedPreset === 'five-years',
                )}
                onClick={() => applyRecentPeriod(60, 'five-years')}
                type="button"
              >
                5 dernières années
              </button>
              <button
                aria-pressed={selectedPreset === 'twelve-months'}
                className={periodButtonClassName(
                  selectedPreset === 'twelve-months',
                )}
                onClick={() => applyRecentPeriod(12, 'twelve-months')}
                type="button"
              >
                12 derniers mois
              </button>
            </div>
          </section>
        )}

        {/*--------------------------------*/}
        {/*        Feedback messages       */}
        {/*--------------------------------*/}
        <div aria-live="polite" className="min-h-6 text-center">
          {error ? (
            <p
              role="alert"
              className="text-xs font-medium text-red-600 dark:text-red-400"
            >
              {error}
            </p>
          ) : feedback ? (
            <p
              role="status"
              className="text-xs font-medium text-emerald-600 dark:text-emerald-400"
            >
              {feedback}
            </p>
          ) : null}
        </div>
      </div>
      {/*--------------------------------*/}
      {/*          Video liste           */}
      {/*--------------------------------*/}
      <div className="w-full max-w-5xl space-y-2">
        {loading ? (
          <p
            role="status"
            className="text-center text-slate-600 dark:text-slate-400"
          >
            Chargement des vidéos YouTube…
          </p>
        ) : filteredVideos.length ? (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {filteredVideos.map((video) => (
              <li
                key={video.id}
                className="overflow-hidden rounded-xl border border-slate-200/60 bg-white shadow-sm dark:border-slate-700/60 dark:bg-slate-900"
              >
                <a
                  className="block overflow-hidden"
                  href={video.url}
                  rel="noreferrer"
                  target="_blank"
                  aria-label={`Regarder ${video.title} sur YouTube`}
                >
                  <Image
                    alt=""
                    className="aspect-video w-full object-cover transition-transform duration-200 hover:scale-105"
                    height={90}
                    loading="lazy"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    src={video.thumbnailUrl}
                    width={160}
                  />
                </a>

                <div className="p-3">
                  <a
                    className="line-clamp-2 text-sm font-semibold text-slate-900 hover:text-cyan-700 dark:text-slate-100 dark:hover:text-cyan-300"
                    href={video.url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {video.title}
                  </a>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {new Intl.DateTimeFormat('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    }).format(new Date(video.publishedAt))}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-center text-slate-600 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300              py-20">
            {videos.length
              ? 'Aucune vidéo ne correspond à ces critères.'
              : 'Aucune vidéo disponible sur la chaîne.'}
          </p>
        )}
      </div>

      {/*--------------------------------*/}
      <style jsx>{`
        .youtube-date-range {
          appearance: none;
          background: transparent;
          height: 24px;
          left: 0;
          margin: 0;
          pointer-events: none;
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 100%;
        }

        .youtube-date-range::-webkit-slider-runnable-track {
          background: transparent;
          height: 4px;
        }

        .youtube-date-range::-moz-range-track {
          background: transparent;
          height: 4px;
        }

        .youtube-date-range::-webkit-slider-thumb {
          appearance: none;
          background: #0891b2;
          border: 3px solid white;
          border-radius: 50%;
          box-shadow: 0 1px 4px #0f172a55;
          cursor: grab;
          height: 18px;
          margin-top: -7px;
          pointer-events: auto;
          width: 18px;
        }

        .youtube-date-range::-moz-range-thumb {
          background: #0891b2;
          border: 3px solid white;
          border-radius: 50%;
          box-shadow: 0 1px 4px #0f172a55;
          cursor: grab;
          height: 12px;
          pointer-events: auto;
          width: 12px;
        }

        .youtube-date-range:focus-visible::-webkit-slider-thumb {
          outline: 3px solid #67e8f9;
          outline-offset: 2px;
        }

        .youtube-date-range:focus-visible::-moz-range-thumb {
          outline: 3px solid #67e8f9;
          outline-offset: 2px;
        }

        .youtube-date-range:disabled::-webkit-slider-thumb,
        .youtube-date-range:disabled::-moz-range-thumb {
          cursor: not-allowed;
          opacity: 0.6;
        }
      `}</style>
    </section>
  )
}
