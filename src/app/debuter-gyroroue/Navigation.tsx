'use client'

import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

import useGuideNavigation from '@/src/components/molecules/useGuideNavigation'

import styles from './page.module.css'

type ChapterId =
  | 'deballage'
  | 'bonsens'
  | 'assurance'
  | 'code'
  | 'entretien'
  | 'asso'

export type Chapter = {
  id: ChapterId
  title: string
  description: string
  icon: ReactNode
  content: ReactNode
}

const colors: Record<
  ChapterId,
  Record<'accent' | 'icon' | 'banner' | 'hover', string>
> = {
  deballage: {
    accent: 'from-blue-500 to-cyan-400',
    icon: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300',
    banner:
      'from-blue-50 via-sky-50 to-cyan-100 dark:from-slate-900 dark:via-blue-950 dark:to-cyan-950',
    hover: 'hover:border-blue-500 dark:hover:border-blue-500',
  },
  bonsens: {
    accent: 'from-teal-500 to-cyan-400',
    icon: 'bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300',
    banner:
      'from-teal-50 via-cyan-50 to-teal-100 dark:from-slate-900 dark:via-teal-950 dark:to-cyan-950',
    hover: 'hover:border-teal-500 dark:hover:border-teal-500',
  },
  assurance: {
    accent: 'from-rose-500 to-pink-400',
    icon: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300',
    banner:
      'from-rose-50 via-pink-50 to-rose-100 dark:from-slate-900 dark:via-rose-950 dark:to-pink-950',
    hover: 'hover:border-rose-500 dark:hover:border-rose-500',
  },
  code: {
    accent: 'from-slate-500 to-sky-500',
    icon: 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-100',
    banner:
      'from-slate-100 via-slate-50 to-sky-100 dark:from-slate-900 dark:via-slate-800 dark:to-sky-950',
    hover: 'hover:border-slate-500 dark:hover:border-slate-500',
  },
  entretien: {
    accent: 'from-amber-600 to-orange-400',
    icon: 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300',
    banner:
      'from-amber-50 via-orange-50 to-amber-100 dark:from-slate-900 dark:via-amber-950 dark:to-orange-950',
    hover: 'hover:border-amber-600 dark:hover:border-amber-600',
  },
  asso: {
    accent: 'from-indigo-500 to-blue-400',
    icon: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300',
    banner:
      'from-indigo-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-indigo-950 dark:to-blue-950',
    hover: 'hover:border-indigo-500 dark:hover:border-indigo-500',
  },
}

const linkStyle =
  'rounded-lg font-bold text-emerald-800 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:text-emerald-200'

export default function Navigation({
  chapters,
  introduction,
  conclusion,
}: {
  chapters: Chapter[]
  introduction: ReactNode
  conclusion: ReactNode
}) {
  const { guide, navigation, lastVisited, shortcuts } = useGuideNavigation()

  return (
    <div
      ref={guide}
      id="debuter-p6-page"
      className="text-slate-800 dark:text-slate-200"
    >
      {introduction}
      <div hidden={navigation !== null && navigation.theme !== null}>
        <nav
          id="debuter-p6-themes"
          aria-label="Choisir un thème"
          className="mx-auto max-w-6xl scroll-mt-24"
          tabIndex={-1}
        >
          <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {chapters.map(({ id, title, description, icon }) => (
              <li key={id} className="min-w-0">
                <a
                  href={`#${id}`}
                  className={`relative flex h-full min-h-24 items-start gap-[0.85rem] overflow-hidden rounded-[0.9rem] border border-slate-300 bg-white p-4 text-slate-900 shadow-sm transition duration-[180ms] hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-50 motion-reduce:transform-none motion-reduce:transition-none sm:min-h-36 sm:flex-col sm:gap-[0.7rem] sm:p-[1.2rem] ${colors[id].hover} ${lastVisited === id ? 'border-emerald-500 dark:border-emerald-500' : ''}`}
                >
                  <span
                    className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${colors[id].accent}`}
                  />
                  <span
                    className={`grid h-[2.8rem] w-[2.8rem] shrink-0 place-items-center rounded-[0.85rem] ${colors[id].icon}`}
                    aria-hidden="true"
                  >
                    {icon}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col gap-[0.3rem]">
                    <strong className="text-[1.3rem] font-[750] leading-[1.3]">
                      {title}
                    </strong>
                    <span className="text-[0.85rem] leading-[1.45] text-slate-600 dark:text-slate-300">
                      {description}
                    </span>
                    {lastVisited === id && (
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                        Dernier thème consulté
                      </span>
                    )}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        {conclusion}
      </div>

      <div className="mx-auto max-w-6xl">
        {chapters.map((chapter, index) => {
          const { id, title, icon, content } = chapter
          const previous = chapters[index - 1]
          const next = chapters[index + 1]
          const palette = colors[id]
          return (
            <article
              key={id}
              id={id}
              data-guide-theme={id}
              hidden={navigation !== null && navigation.theme !== id}
              aria-labelledby={`debuter-p6-${id}-titre`}
              className="mb-8 min-w-0 scroll-mt-24 rounded-2xl bg-white shadow-sm dark:bg-slate-900"
              tabIndex={-1}
            >
              <header
                className={`rounded-t-2xl bg-gradient-to-br px-4 pb-3 pt-2 max-[400px]:px-2 sm:px-8 ${palette.banner}`}
              >
                <span className="-mx-4 -mt-2 mb-2 block h-1 overflow-hidden max-[400px]:-mx-2 sm:-mx-8">
                  <span
                    className={`block h-4 rounded-t-2xl bg-gradient-to-r ${palette.accent}`}
                  />
                </span>
                <div className="relative flex flex-wrap items-center justify-between gap-2 max-[400px]:gap-x-0">
                  <a
                    href="#debuter-p6-themes"
                    className={`${linkStyle} inline-flex min-h-11 items-center gap-[0.35rem] text-[0.85rem] underline max-[400px]:gap-1 max-[400px]:text-xs`}
                  >
                    <ArrowLeft aria-hidden="true" size={17} /> Tous les thèmes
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
                    <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-[0.35rem] rounded-lg text-[0.85rem] font-bold text-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:text-emerald-200 max-[400px]:gap-1 max-[400px]:text-xs [&::-webkit-details-marker]:hidden">
                      Changer de thème
                      <ChevronDown
                        aria-hidden="true"
                        className="shrink-0 transition-transform duration-[180ms] group-open:rotate-180 motion-reduce:transition-none"
                        size={17}
                      />
                    </summary>
                    <nav
                      aria-label="Choisir un autre thème"
                      className="absolute right-0 top-[80%] z-40 mt-1 grid w-max max-w-[min(80vw,18rem)] rounded-lg border border-slate-300 bg-white p-1 shadow-[0_10px_28px_rgb(15_23_42_/_20%)] dark:border-slate-600 dark:bg-slate-800"
                      onClick={(event) =>
                        event.currentTarget.parentElement?.removeAttribute(
                          'open',
                        )
                      }
                    >
                      {chapters.map((item) => (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          aria-current={item.id === id ? 'location' : undefined}
                          className="flex min-h-0 items-center justify-end rounded-md py-[0.2rem] pl-[0.45rem] pr-[0.625rem] text-left text-sm font-normal leading-tight text-slate-800 hover:bg-emerald-50 hover:text-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-700 aria-[current=location]:bg-emerald-50 aria-[current=location]:text-emerald-800 dark:text-slate-200 dark:hover:bg-emerald-900 dark:hover:text-emerald-100 dark:aria-[current=location]:bg-emerald-900 dark:aria-[current=location]:text-emerald-100"
                        >
                          {item.title}
                        </a>
                      ))}
                    </nav>
                  </details>
                </div>
                <div className="flex items-center gap-[0.9rem] pt-1">
                  <span
                    className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl [&_svg]:h-7 [&_svg]:w-7 ${palette.icon}`}
                    aria-hidden="true"
                  >
                    {icon}
                  </span>
                  <h2
                    id={`debuter-p6-${id}-titre`}
                    className="m-0 scroll-mt-24 text-[clamp(1.5rem,3vw,2.15rem)] font-extrabold leading-[1.15] text-slate-900 dark:text-slate-50"
                  >
                    {title}
                  </h2>
                </div>
              </header>

              <div className="min-w-0 px-4 pb-6 pt-[0.9rem] sm:px-8 sm:py-4 sm:pb-8">
                <div className={`${styles.content} min-w-0 leading-[1.65]`}>
                  {content}
                </div>
              </div>

              <nav
                aria-label={`Après ${title}`}
                data-guide-footer
                className="flex flex-wrap justify-between gap-3 border-t border-slate-200 px-4 py-3 dark:border-slate-700 sm:px-8 sm:py-[0.9rem]"
              >
                <a
                  href={previous ? `#${previous.id}` : '#debuter-p6-themes'}
                  className={`${linkStyle} inline-flex min-h-11 items-center gap-2 leading-[1.3]`}
                >
                  <ArrowLeft aria-hidden="true" size={17} />
                  <span className="text-[0.9rem]">
                    <small className="block text-[0.7rem] font-semibold text-slate-500 dark:text-slate-300">
                      {previous ? 'Thème précédent' : 'Retour au guide'}
                    </small>
                    {previous ? previous.title : 'Tous les thèmes'}
                  </span>
                </a>
                <a
                  href={next ? `#${next.id}` : '#debuter-p6-themes'}
                  className={`${linkStyle} ml-auto inline-flex min-h-11 items-center gap-2 text-right leading-[1.3]`}
                >
                  <span className="text-[0.9rem]">
                    <small className="block text-[0.7rem] font-semibold text-slate-500 dark:text-slate-300">
                      {next ? 'Thème suivant' : 'Retour au guide'}
                    </small>
                    {next ? next.title : 'Tous les thèmes'}
                  </span>
                  <ArrowRight aria-hidden="true" size={17} />
                </a>
              </nav>
              {navigation?.theme === id && (
                <nav aria-label={`Navigation rapide : ${title}`}>
                  {shortcuts.return && (
                    <a
                      href="#debuter-p6-themes"
                      className={`${linkStyle} fixed left-2 top-[4.5rem] z-40 inline-flex min-h-11 items-center gap-1 rounded-lg border border-emerald-200 bg-white px-3 shadow-md dark:border-emerald-800 dark:bg-slate-900 md:top-[5.5rem]`}
                    >
                      <ArrowLeft aria-hidden="true" size={17} /> Tous les thèmes
                    </a>
                  )}
                  {shortcuts.travel && previous && (
                    <a
                      href={`#${previous.id}`}
                      aria-label={`Thème précédent : ${previous.title}`}
                      className={`${linkStyle} fixed bottom-4 left-2 z-40 inline-flex min-h-11 max-w-[45vw] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-lg dark:border-slate-700 dark:bg-slate-900`}
                    >
                      <ArrowLeft aria-hidden="true" size={17} />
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
                      <ArrowRight aria-hidden="true" size={17} />
                    </a>
                  )}
                </nav>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}
