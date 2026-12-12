'use client'

import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react'
import { type ReactNode, useEffect, useRef, useState } from 'react'

type Theme = {
  id: string
  title: string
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

  return (
    <div ref={guide} className="mx-auto max-w-6xl">
      <div>{introduction}</div>
      <h2 id="guide-sommaire" className="mb-2 mt-8 scroll-mt-24">
        À explorer à ton rythme
      </h2>
      <div
        hidden={navigation !== null && navigation.theme !== null}
        className="space-y-8"
      >
        <nav aria-label="Sommaire du guide">
          <p className="mb-4 text-slate-600 dark:text-slate-300">
            Choisis un thème ou découvre d&apos;abord les{' '}
            <a href="#infocles" className={`${linkStyle} underline`}>
              infographies sur le fonctionnement de la roue
            </a>
            .
          </p>
          <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {themes.map(({ id, title, description, icon }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="relative flex h-full min-h-28 gap-4 overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:border-amber-500 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-amber-400 motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-500 to-orange-600" />
                  <span
                    className="self-start rounded-xl bg-amber-100 p-3 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                    aria-hidden="true"
                  >
                    {icon}
                  </span>
                  <span className="flex flex-1 flex-col gap-1">
                    <strong className="text-lg">{title}</strong>
                    <span className="text-sm text-slate-600 dark:text-slate-300">
                      {description}
                    </span>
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
        <section aria-labelledby="guide-infographies">
          <h2 id="guide-infographies">Comprendre sa gyroroue en images</h2>
          {infographies}
        </section>
        <div>{conclusion}</div>
      </div>

      {themes.map((theme, index) => {
        const previous = themes[index - 1]
        const next = themes[index + 1]
        return (
          <article
            key={theme.id}
            id={theme.id}
            data-guide-theme={theme.id}
            hidden={navigation !== null && navigation.theme !== theme.id}
            className="scroll-mt-24"
            aria-labelledby={`guide-titre-${theme.id}`}
            tabIndex={-1}
          >
            <div className="sticky top-[4.5rem] z-30 flex items-center justify-between gap-2 rounded-xl border border-amber-200 bg-white/95 p-2 shadow-md backdrop-blur dark:border-amber-800 dark:bg-slate-900/95 md:top-[5.5rem]">
              <a
                href="#guide-sommaire"
                className={`${linkStyle} inline-flex min-h-10 items-center gap-1 px-2`}
              >
                <ArrowLeft size={17} aria-hidden="true" /> Tous les thèmes
              </a>
              <details className="relative">
                <summary
                  aria-label="Changer de thème"
                  className={`${linkStyle} flex min-h-10 cursor-pointer list-none items-center gap-1 px-2`}
                >
                  Changer <span className="hidden sm:inline">de thème</span>
                  <ChevronDown size={17} aria-hidden="true" />
                </summary>
                <nav
                  aria-label="Changer de thème"
                  className="absolute right-0 top-full z-40 w-56 rounded-xl border border-amber-200 bg-white p-2 shadow-lg dark:border-amber-800 dark:bg-slate-900"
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
                      className="block rounded-lg px-3 py-2 text-sm text-slate-800 hover:bg-amber-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-700 aria-[current=location]:font-bold dark:text-slate-100 dark:hover:bg-amber-950"
                    >
                      {item.title}
                    </a>
                  ))}
                </nav>
              </details>
            </div>

            <header className="mt-4 rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 p-5 dark:border-amber-800 dark:from-amber-950 dark:via-slate-900 dark:to-orange-950">
              <div className="flex items-center gap-3">
                <span
                  className="rounded-xl bg-amber-100 p-3 text-amber-800 dark:bg-amber-900 dark:text-amber-200"
                  aria-hidden="true"
                >
                  {theme.icon}
                </span>
                <div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    Guide pratique
                  </p>
                  <h2 id={`guide-titre-${theme.id}`} className="mb-0">
                    {theme.title}
                  </h2>
                </div>
              </div>
              <p className="mb-0 mt-3 text-slate-700 dark:text-slate-200">
                {theme.description}
              </p>
            </header>

            <nav
              aria-label={`Dans la rubrique ${theme.title}`}
              className="mt-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900"
            >
              <p className="mb-2 font-semibold">Dans cette rubrique</p>
              <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-2 p-0">
                {theme.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className={`${linkStyle} underline`}
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {theme.content}

            <nav
              aria-label={`Navigation après ${theme.title}`}
              className="mt-4 flex flex-wrap justify-between gap-3"
            >
              <a
                href={previous ? `#${previous.id}` : '#guide-sommaire'}
                className={`${linkStyle} inline-flex min-h-11 items-center gap-2 border border-amber-200 bg-white px-4 py-2 dark:border-amber-800 dark:bg-slate-900`}
              >
                <ArrowLeft size={17} aria-hidden="true" />
                {previous ? `Précédent : ${previous.title}` : 'Tous les thèmes'}
              </a>
              <a
                href={next ? `#${next.id}` : '#guide-sommaire'}
                className={`${linkStyle} inline-flex min-h-11 items-center gap-2 border border-amber-200 bg-white px-4 py-2 dark:border-amber-800 dark:bg-slate-900`}
              >
                {next ? `Suivant : ${next.title}` : 'Tous les thèmes'}
                <ArrowRight size={17} aria-hidden="true" />
              </a>
            </nav>
          </article>
        )
      })}
    </div>
  )
}
