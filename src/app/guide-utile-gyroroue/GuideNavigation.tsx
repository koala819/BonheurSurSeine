'use client'

import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react'
import { type ReactNode } from 'react'

import Link from 'next/link'

import useGuideNavigation from '@/src/components/molecules/useGuideNavigation'

type Theme = {
  id: string
  title: string
  color: 'purple' | 'brown' | 'olive' | 'mist' | 'pink'
  description: string
  icon: ReactNode
  content: ReactNode
}

const linkStyle =
  'rounded-lg font-semibold text-slate-800 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700 dark:text-slate-200'

const colors = {
  purple: {
    accent: 'from-purple-500 to-purple-700',
    icon: 'bg-purple-200 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
    banner:
      'from-purple-100 via-purple-50 to-purple-200 dark:from-slate-900 dark:via-purple-950 dark:to-purple-950',
    hover: 'hover:border-purple-500 dark:hover:border-purple-400',
  },
  brown: {
    accent: 'from-[#783e19] to-brown-500',
    icon: 'bg-brown-200 text-[#783e19] dark:bg-brown-900 dark:text-brown-300',
    banner:
      'from-brown-100 via-brown-50 to-brown-200 dark:from-slate-900 dark:via-[#3a261c] dark:to-[#2b1d17]',
    hover: 'hover:border-brown-800 dark:hover:border-brown-300',
  },
  olive: {
    accent: 'from-olive-500 to-lime-500',
    icon: 'bg-olive-200 text-olive-700 dark:bg-olive-900 dark:text-olive-300',
    banner:
      'from-olive-50 via-lime-50 to-olive-100 dark:from-slate-900 dark:via-olive-900 dark:to-lime-950',
    hover: 'hover:border-olive-500 dark:hover:border-olive-400',
  },
  pink: {
    accent: 'from-pink-500 to-pink-700',
    icon: 'bg-pink-200 text-pink-800 dark:bg-pink-900 dark:text-pink-300',
    banner:
      'from-pink-50 via-white to-pink-100 dark:from-slate-900 dark:via-pink-950 dark:to-pink-900',
    hover: 'hover:border-pink-500 dark:hover:border-pink-400',
  },
  mist: {
    accent: 'from-mist-700 to-mist-500',
    icon: 'bg-mist-200 text-mist-900 dark:bg-mist-700 dark:text-mist-200',
    banner:
      'from-mist-300 via-mist-100 to-mist-200 dark:from-mist-950 dark:via-mist-900 dark:to-mist-800',
    hover: 'hover:border-mist-700 dark:hover:border-mist-300',
  },
} satisfies Record<
  Theme['color'],
  Record<'accent' | 'icon' | 'banner' | 'hover', string>
>

export default function GuideNavigation({
  themes,
  introduction,
  infographies,
  conclusion,
}: {
  themes: Theme[]
  introduction: ReactNode
  infographies: ReactNode
  conclusion: ReactNode
}) {
  const { guide, navigation, lastVisited, shortcuts } = useGuideNavigation({
    showTravelWithHeader: true,
  })

  return (
    <div ref={guide} className="mx-auto max-w-6xl">
      <div>{introduction}</div>
      {/**************************************/}
      <section aria-labelledby="guide-infographies">
        <div className="mt-8 flex flex-wrap items-center justify-between gap-2">
          <p
            id="guide-infographies"
            className="mb-[0.3rem] text-xs font-extrabold uppercase tracking-[0.08em] text-orange-700 dark:text-orange-300/80 scroll-mt-24"
          >
            À explorer en images
          </p>
        </div>
        <p className="mb-4 text-slate-600 dark:text-slate-300">
          Deux infographies pour mieux comprendre le fonctionnement et les
          limites de ta roue.
        </p>
        {infographies}
      </section>
      {/**************************************/}
      <section aria-labelledby="guide-sommaire-tuiles">
        <div className="max-w-6xl mx-auto">
          <p
            id="guide-sommaire-tuiles"
            className="mb-[0.3rem]  text-xs font-extrabold uppercase tracking-[0.08em] text-orange-700 dark:text-orange-300/80 mt-8 mx-auto scroll-mt-24"
          >
            À explorer à ton rythme
          </p>{' '}
        </div>
        <p className="mb-4 text-slate-600 dark:text-slate-300">
          Choisis un thème. Un terme technique&nbsp;? Consulte{' '}
          <Link
            href="/le-petit-dico-bonheur"
            className="font-semibold text-slate-800 underline dark:text-slate-300"
          >
            Le P&apos;tit Dico du Bonheur
          </Link>
          .
        </p>
        <div
          hidden={navigation !== null && navigation.theme !== null}
          className="space-y-8"
        >
          <nav aria-label="Sommaire du guide">
            <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {themes.map(({ id, title, description, icon, color }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={`group flex h-full min-h-28 overflow-hidden rounded-lg border border-slate-300 bg-white text-slate-900 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 motion-reduce:transition-none ${colors[color].hover} ${lastVisited === id ? 'border-slate-500 dark:border-slate-400' : ''}`}
                  >
                    <span
                      className={`grid w-16 shrink-0 place-items-center ${colors[color].icon}`}
                      aria-hidden="true"
                    >
                      {icon}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col justify-center gap-1 p-4">
                      <strong className="text-lg">{title}</strong>
                      <span className="text-sm text-slate-600 dark:text-slate-300">
                        {description}
                      </span>
                      {lastVisited === id && (
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-300">
                          Dernier thème consulté
                        </span>
                      )}
                    </span>
                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                      className="mr-3 shrink-0 self-center text-slate-600 transition-transform group-hover:translate-x-1 dark:text-slate-300 motion-reduce:transition-none motion-reduce:group-hover:transform-none"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
      {/**************************************/}
      {themes.map((theme, index) => {
        const previous = themes[index - 1]
        const next = themes[index + 1]
        const palette = colors[theme.color]
        return (
          <article
            key={theme.id}
            id={theme.id}
            data-guide-theme={theme.id}
            hidden={navigation !== null && navigation.theme !== theme.id}
            className="mb-8 min-w-0 scroll-mt-24 rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900"
            aria-label={theme.title}
            tabIndex={-1}
          >
            <header
              className={`rounded-t-2xl bg-gradient-to-br px-4 pb-4 pt-2 sm:px-8 ${palette.banner}`}
            >
              <span className="-mx-4 -mt-2 mb-2 block h-1 overflow-hidden sm:-mx-8">
                <span
                  className={`block h-4 rounded-t-2xl bg-gradient-to-r ${palette.accent}`}
                />
              </span>
              <div className="relative flex flex-wrap items-center justify-between gap-2">
                <a
                  href="#guide-sommaire-tuiles"
                  className={`${linkStyle} inline-flex min-h-11 items-center gap-[0.35rem] text-[0.85rem] font-bold`}
                >
                  <ArrowLeft size={17} aria-hidden="true" /> Tous les thèmes
                </a>
                <details
                  className="group relative ml-auto"
                  onKeyDown={(event) => {
                    if (event.key === 'Escape' && event.currentTarget.open) {
                      event.currentTarget.open = false
                      event.currentTarget.querySelector('summary')?.focus()
                    }
                  }}
                >
                  <summary
                    aria-label="Changer de thème"
                    className="inline-flex min-h-11 cursor-pointer list-none items-center gap-[0.35rem] rounded-lg text-[0.85rem] font-bold text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700 dark:text-slate-200 [&::-webkit-details-marker]:hidden"
                  >
                    Changer de thème
                    <ChevronDown
                      size={17}
                      aria-hidden="true"
                      className="shrink-0 transition-transform [transition-duration:180ms] group-open:rotate-180 motion-reduce:transition-none"
                    />
                  </summary>
                  <nav
                    aria-label="Changer de thème"
                    className="absolute right-0 top-[80%] z-40 mt-1 grid w-max max-w-[min(80vw,18rem)] rounded-lg border border-slate-200 bg-white p-1 shadow-[0_10px_28px_rgb(15_23_42_/_20%)] dark:border-slate-800 dark:bg-slate-800"
                    onClick={(event) =>
                      event.currentTarget.parentElement?.removeAttribute('open')
                    }
                  >
                    {themes.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        aria-current={
                          item.id === theme.id ? 'location' : undefined
                        }
                        className="flex min-h-0 items-center justify-end rounded-md py-[0.2rem] pl-[0.45rem] pr-[0.625rem] text-left text-sm font-normal leading-tight text-slate-800 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-700 aria-[current=location]:bg-slate-50 aria-[current=location]:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-900 dark:hover:text-slate-100 dark:aria-[current=location]:bg-slate-900 dark:aria-[current=location]:text-slate-100"
                      >
                        {item.title}
                      </a>
                    ))}
                  </nav>
                </details>
              </div>
              <div className="mt-1 flex items-center gap-3">
                <span
                  className={`rounded-xl p-3 ${palette.icon}`}
                  aria-hidden="true"
                >
                  {theme.icon}
                </span>
                <h2 className="mb-0 scroll-mt-24">{theme.title}</h2>
              </div>
            </header>

            {theme.content}

            <nav
              aria-label={`Navigation après ${theme.title}`}
              data-guide-footer
              className="flex flex-wrap justify-between gap-3 border-t border-slate-200 px-4 py-4 dark:border-slate-700 sm:px-8"
            >
              <a
                href={previous ? `#${previous.id}` : '#guide-sommaire-tuiles'}
                className={`${linkStyle} inline-flex min-h-11 items-center gap-2`}
              >
                <ArrowLeft size={17} aria-hidden="true" />
                <span>
                  <small className="block text-xs font-semibold text-slate-500 dark:text-slate-300">
                    {previous ? 'Thème précédent' : 'Retour au guide'}
                  </small>
                  {previous ? previous.title : 'Tous les thèmes'}
                </span>
              </a>
              <a
                href={next ? `#${next.id}` : '#guide-sommaire-tuiles'}
                className={`${linkStyle} ml-auto inline-flex min-h-11 items-center gap-2 text-right`}
              >
                <span>
                  <small className="block text-xs font-semibold text-slate-500 dark:text-slate-300">
                    {next ? 'Thème suivant' : 'Retour au guide'}
                  </small>
                  {next ? next.title : 'Tous les thèmes'}
                </span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </nav>
            {navigation?.theme === theme.id && (
              <nav aria-label={`Navigation rapide : ${theme.title}`}>
                {shortcuts.return && (
                  <a
                    href="#guide-sommaire-tuiles"
                    className={`${linkStyle} fixed left-[max(0.5rem,calc((100vw_-_72rem)_/_2_-_10rem))] top-[4.5rem] z-40 inline-flex min-h-11 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 shadow-md dark:border-slate-500 dark:bg-slate-900 md:top-[5.5rem]`}
                  >
                    <ArrowLeft size={17} aria-hidden="true" /> Tous les thèmes
                  </a>
                )}
                {shortcuts.travel && previous && (
                  <a
                    href={`#${previous.id}`}
                    aria-label={`Thème précédent : ${previous.title}`}
                    className={`${linkStyle} fixed bottom-4 left-[max(0.5rem,calc((100vw_-_72rem)_/_2_-_10rem))] z-40 inline-flex min-h-11 max-w-[45vw] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-lg dark:border-slate-500 dark:bg-slate-900`}
                  >
                    <ArrowLeft size={17} aria-hidden="true" />
                    <span className="sm:hidden">Préc.</span>
                    <span className="hidden sm:block">
                      <small className="block text-xs text-slate-500 dark:text-slate-300">
                        Précédent
                      </small>
                      {previous.title}
                    </span>
                  </a>
                )}
                {shortcuts.travel && next && (
                  <a
                    href={`#${next.id}`}
                    aria-label={`Thème suivant : ${next.title}`}
                    className={`${linkStyle} fixed bottom-4 right-[max(0.5rem,calc((100vw_-_72rem)_/_2_-_10rem))] z-40 inline-flex min-h-11 max-w-[45vw] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-right text-sm shadow-lg dark:border-slate-500 dark:bg-slate-900`}
                  >
                    <span className="sm:hidden">Suiv.</span>
                    <span className="hidden sm:block">
                      <small className="block text-xs text-slate-500 dark:text-slate-300">
                        Suivant
                      </small>
                      {next.title}
                    </span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </a>
                )}
              </nav>
            )}
          </article>
        )
      })}
      <div className="mt-6">{conclusion}</div>
    </div>
  )
}
