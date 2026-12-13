'use client'

import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react'
import { type ReactNode, useEffect, useRef, useState } from 'react'

import Link from 'next/link'

type Theme = {
  id: string
  title: string
  color: 'rose' | 'blue' | 'olive' | 'sky' | 'violet'
  description: string
  icon: ReactNode
  content: ReactNode
  sections: { id: string; title: string }[]
}

type NavigationState = {
  hash: string
  theme: string | null
  focus: boolean
}

const linkStyle =
  'rounded-lg font-semibold text-amber-900 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 dark:text-amber-200'

const colors = {
  rose: {
    accent: 'from-rose-500 to-pink-400',
    icon: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300',
    banner:
      'from-rose-50 via-pink-50 to-rose-100 dark:from-slate-900 dark:via-rose-950 dark:to-pink-950',
    hover: 'hover:border-rose-500 dark:hover:border-rose-400',
  },
  blue: {
    accent: 'from-blue-500 to-cyan-400',
    icon: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
    banner:
      'from-blue-50 via-sky-50 to-cyan-100 dark:from-slate-900 dark:via-blue-950 dark:to-cyan-950',
    hover: 'hover:border-blue-500 dark:hover:border-blue-400',
  },
  olive: {
    accent: 'from-olive-500 to-lime-500',
    icon: 'bg-olive-100 text-olive-700 dark:bg-olive-900 dark:text-olive-300',
    banner:
      'from-olive-50 via-lime-50 to-olive-100 dark:from-slate-900 dark:via-olive-900 dark:to-lime-950',
    hover: 'hover:border-olive-500 dark:hover:border-olive-400',
  },
  sky: {
    accent: 'from-sky-500 to-teal-400',
    icon: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300',
    banner:
      'from-sky-50 via-cyan-50 to-teal-100 dark:from-slate-900 dark:via-sky-950 dark:to-teal-950',
    hover: 'hover:border-sky-500 dark:hover:border-sky-400',
  },
  violet: {
    accent: 'from-violet-500 to-indigo-400',
    icon: 'bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-300',
    banner:
      'from-violet-50 via-indigo-50 to-violet-100 dark:from-slate-900 dark:via-violet-950 dark:to-indigo-950',
    hover: 'hover:border-violet-500 dark:hover:border-violet-400',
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
  const guide = useRef<HTMLDivElement>(null)
  const [navigation, setNavigation] = useState<NavigationState | null>(null)
  const [lastVisited, setLastVisited] = useState<string | null>(null)
  const [shortcuts, setShortcuts] = useState({ return: false, travel: false })

  useEffect(() => {
    function updateNavigation(focus: boolean) {
      const hash = window.location.hash.slice(1)
      const target = Array.from(
        guide.current?.querySelectorAll('[id]') ?? [],
      ).find(
        (element) =>
          element.id === hash || encodeURIComponent(element.id) === hash,
      )
      const theme =
        target?.closest<HTMLElement>('[data-guide-theme]')?.dataset.guideTheme

      if (theme) setLastVisited(theme)
      setNavigation((previous) => {
        if (previous?.hash === hash) return previous
        return { hash, theme: theme ?? null, focus }
      })
    }

    updateNavigation(false)
    const onHashChange = () => updateNavigation(true)
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (!navigation?.hash) return
    const frame = requestAnimationFrame(() => {
      const target = Array.from(
        guide.current?.querySelectorAll<HTMLElement>('[id]') ?? [],
      ).find(
        (element) =>
          element.id === navigation.hash ||
          encodeURIComponent(element.id) === navigation.hash,
      )
      if (!target) return
      const scrollTarget = target.hasAttribute('data-guide-theme')
        ? document.getElementById('guide-entete') ?? target
        : target
      scrollTarget.scrollIntoView({ block: 'start', behavior: 'instant' })
      if (navigation.focus) {
        if (!scrollTarget.hasAttribute('tabindex'))
          scrollTarget.setAttribute('tabindex', '-1')
        scrollTarget.focus({ preventScroll: true })
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [navigation])

  useEffect(() => {
    if (!navigation?.theme) {
      setShortcuts({ return: false, travel: false })
      return
    }

    const article = Array.from(
      guide.current?.querySelectorAll<HTMLElement>('[data-guide-theme]') ?? [],
    ).find((element) => element.dataset.guideTheme === navigation.theme)
    const header = article?.querySelector('header')
    const footer = article?.querySelector('[data-guide-footer]')
    if (!article || !header || !footer) return

    let frame = 0
    const update = () => {
      frame = 0
      const navbar = guide.current?.closest('main')?.previousElementSibling
      const navbarBottom = Math.max(
        0,
        navbar?.getBoundingClientRect().bottom ?? 0,
      )
      const articleVisible =
        article.getBoundingClientRect().bottom > navbarBottom
      const headerPassed = header.getBoundingClientRect().bottom <= navbarBottom
      const footerBelow =
        footer.getBoundingClientRect().top >= window.innerHeight
      const next = {
        return: articleVisible && headerPassed,
        travel: articleVisible && headerPassed && footerBelow,
      }
      setShortcuts((previous) =>
        previous.return === next.return && previous.travel === next.travel
          ? previous
          : next,
      )
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [navigation])

  return (
    <div ref={guide} className="mx-auto max-w-6xl">
      <div>{introduction}</div>
      {/**************************************/}
      <section aria-labelledby="guide-infographies">
        <div className="mt-8 flex flex-wrap items-center justify-between gap-2">
          <p
            id="guide-infographies"
            className="mb-[0.3rem] text-xs font-extrabold uppercase tracking-[0.08em] text-amber-900 dark:text-amber-300"
          >
            À explorer en images
          </p>
          <a
            href="#guide-sommaire"
            className={`${linkStyle} inline-flex min-h-11 items-center gap-1 text-sm`}
          >
            Voir les 5 thèmes <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
        <p className="mb-3 text-sm text-slate-600 dark:text-slate-300">
          Sélectionne une infographie pour l&apos;ouvrir en grand dans un nouvel
          onglet.
        </p>
        {infographies}
        {navigation?.theme && (
          <a
            href={`#guide-titre-${navigation.theme}`}
            className={`${linkStyle} mt-2 inline-flex min-h-11 items-center gap-1 text-sm`}
          >
            Aller à la rubrique sélectionnée
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        )}
      </section>
      {/**************************************/}
      <section aria-labelledby="guide-sommaire">
        <div className="max-w-6xl mx-auto">
          <p
            id="guide-sommaire"
            className="mb-[0.3rem]  text-xs font-extrabold uppercase tracking-[0.08em] text-amber-900 dark:text-amber-300 mt-8 mx-auto scroll-mt-24"
          >
            À explorer à ton rythme
          </p>{' '}
        </div>
        <div
          hidden={navigation !== null && navigation.theme !== null}
          className="space-y-8"
        >
          <nav aria-label="Sommaire du guide">
            <p className="mb-4 text-slate-600 dark:text-slate-300">
              Choisis un thème. Un terme technique&nbsp;? Consulte{' '}
              <Link
                href="/le-petit-dico-bonheur"
                className="font-semibold text-amber-800 underline dark:text-amber-300"
              >
                Le P&apos;tit Dico du Bonheur
              </Link>
              .
            </p>
            <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {themes.map(({ id, title, description, icon, color }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={`relative flex h-full min-h-28 gap-4 overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 motion-reduce:transform-none motion-reduce:transition-none ${colors[color].hover} ${lastVisited === id ? 'border-amber-500 dark:border-amber-400' : ''}`}
                  >
                    <span
                      className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${colors[color].accent}`}
                    />
                    <span
                      className={`self-start rounded-xl p-3 ${colors[color].icon}`}
                      aria-hidden="true"
                    >
                      {icon}
                    </span>
                    <span className="flex flex-1 flex-col gap-1">
                      <strong className="text-lg">{title}</strong>
                      <span className="text-sm text-slate-600 dark:text-slate-300">
                        {description}
                      </span>
                      {lastVisited === id && (
                        <span className="text-xs font-bold text-amber-800 dark:text-amber-300">
                          Dernier thème consulté
                        </span>
                      )}
                    </span>
                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-amber-700 dark:text-amber-300"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
      {/**************************************/}
      <div>{conclusion}</div>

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
            aria-labelledby={`guide-titre-${theme.id}`}
            tabIndex={-1}
          >
            <header
              className={`rounded-t-2xl bg-gradient-to-br px-4 pb-4 pt-2 sm:px-8 ${palette.banner}`}
            >
              <span
                className={`-mx-4 -mt-2 mb-2 block h-1 rounded-t-2xl bg-gradient-to-r sm:-mx-8 ${palette.accent}`}
              />
              <div className="relative flex flex-wrap items-center justify-between gap-2">
                <a
                  href="#guide-sommaire"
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
                    className="inline-flex min-h-11 cursor-pointer list-none items-center gap-[0.35rem] rounded-lg text-[0.85rem] font-bold text-amber-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 dark:text-amber-200 [&::-webkit-details-marker]:hidden"
                  >
                    Changer de thème
                    <ChevronDown
                      size={17}
                      aria-hidden="true"
                      className="shrink-0 transition-transform duration-[180ms] group-open:rotate-180 motion-reduce:transition-none"
                    />
                  </summary>
                  <nav
                    aria-label="Changer de thème"
                    className="absolute right-0 top-[80%] z-40 mt-1 grid w-max max-w-[min(80vw,18rem)] rounded-lg border border-amber-200 bg-white p-1 shadow-[0_10px_28px_rgb(15_23_42_/_20%)] dark:border-amber-800 dark:bg-slate-800"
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
                        className="flex min-h-0 items-center justify-end rounded-md py-[0.2rem] pl-[0.45rem] pr-[0.625rem] text-left text-sm font-normal leading-tight text-slate-800 hover:bg-amber-50 hover:text-amber-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-700 aria-[current=location]:bg-amber-50 aria-[current=location]:text-amber-900 dark:text-slate-200 dark:hover:bg-amber-900 dark:hover:text-amber-100 dark:aria-[current=location]:bg-amber-900 dark:aria-[current=location]:text-amber-100"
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
                <h2
                  id={`guide-titre-${theme.id}`}
                  className="mb-0 scroll-mt-24"
                >
                  {theme.title}
                </h2>
              </div>
            </header>

            {theme.content}

            <nav
              aria-label={`Navigation après ${theme.title}`}
              data-guide-footer
              className="flex flex-wrap justify-between gap-3 border-t border-slate-200 px-4 py-4 dark:border-slate-700 sm:px-8"
            >
              <a
                href={previous ? `#${previous.id}` : '#guide-sommaire'}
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
                href={next ? `#${next.id}` : '#guide-sommaire'}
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
                    href="#guide-sommaire"
                    className={`${linkStyle} fixed left-2 top-[4.5rem] z-40 inline-flex min-h-11 items-center gap-1 rounded-lg border border-amber-200 bg-white px-3 shadow-md dark:border-amber-800 dark:bg-slate-900 md:top-[5.5rem]`}
                  >
                    <ArrowLeft size={17} aria-hidden="true" /> Tous les thèmes
                  </a>
                )}
                {shortcuts.travel && previous && (
                  <a
                    href={`#${previous.id}`}
                    aria-label={`Thème précédent : ${previous.title}`}
                    className={`${linkStyle} fixed bottom-4 left-2 z-40 inline-flex min-h-11 max-w-[45vw] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-lg dark:border-slate-700 dark:bg-slate-900`}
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
                    className={`${linkStyle} fixed bottom-4 right-2 z-40 inline-flex min-h-11 max-w-[45vw] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-right text-sm shadow-lg dark:border-slate-700 dark:bg-slate-900`}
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
    </div>
  )
}
