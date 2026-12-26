'use client'

import { ChevronDown, Menu, Search, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { Button } from '@/components/ui/button'
import { ThemeSwitcher } from '@/src/components/util/ThemeSwitcher'

import logoAnim from '@/public/BonheurSurSeine_accueil_logo_anim.gif'
import logoStatic from '@/public/BonheurSurSeine_logo.png'

type NavigationItem = {
  label: string
  href: string
}

type NavigationGroup = {
  id: string
  label: string
  href: string
  items?: NavigationItem[]
}

//-----------------------------------------------------------
// Menus sur Desktop
const navigationGroups: NavigationGroup[] = [
  {
    id: 'videos-tests',
    label: 'Vidéos & Tests',
    href: '/BonheurScore',
    items: [
      { label: 'Le BonheurScore', href: '/BonheurScore' },
      { label: 'Mes reviews', href: '/BonheurScore#liste-tests' },
      { label: 'Toutes les vidéos YouTube', href: '/videos-youtube' },
    ],
  },
  {
    id: 'codes-promo',
    label: 'Codes Promo',
    href: '/codes-promo',
    items: [
      { label: 'Partenaires', href: '/codes-promo' },
      {
        label: 'Réductions exclusives',
        href: '/codes-promo#grille_partenaires',
      },
    ],
  },
  {
    id: 'tout-savoir',
    label: 'Tout savoir',
    href: '/tout-savoir-gyroroue',
    items: [
      { label: 'Accueil', href: '/tout-savoir-gyroroue' },
      { label: 'Apprendre', href: '/apprendre-gyroroue' },
      { label: 'Choisir sa roue', href: '/choisir-gyroroue' },
      {
        label: 'Acheter',
        href: '/acheter-gyroroue',
      },
      { label: "L'essentiel pour débuter", href: '/debuter-gyroroue' },
      { label: 'Aller plus loin', href: '/guide-utile-gyroroue' },
      { label: "Le p'tit Dico du Bonheur", href: '/le-petit-dico-bonheur' },
    ],
  },
  {
    id: 'boite-a-idees',
    label: 'Boîte à idées',
    href: '/boite-a-idees',
    items: [
      { label: 'Proposer une idée', href: '/boite-a-idees#proposition' },
      { label: 'Participer / voter', href: '/boite-a-idees#parcourir' },
    ],
  },
  {
    id: 'soutenir',
    label: 'Soutenir',
    href: '/mille-merci',
    items: [
      { label: 'Soutenir le projet', href: '/mille-merci#soutien' },
      { label: 'Donner ton avis', href: '/mille-merci#tonavis' },
      { label: 'Remerciements', href: '/mille-merci#copains' },
    ],
  },
]

//-----------------------------------------------------------
// Mobile navigation groups
const navigationGroupsMobile: NavigationGroup[] = [
  {
    id: 'videos-tests',
    label: 'Vidéos & Tests',
    href: '/BonheurScore',
    items: [
      { label: 'Le BonheurScore', href: '/BonheurScore' },
      { label: 'Mes reviews', href: '/BonheurScore#liste-tests' },
      { label: 'Toutes les vidéos YouTube', href: '/videos-youtube' },
    ],
  },
  {
    id: 'codes-promo',
    label: 'Codes Promo',
    href: '/codes-promo',
  },
  {
    id: 'tout-savoir',
    label: 'Tout savoir',
    href: '/tout-savoir-gyroroue',
    items: [
      { label: 'Accueil', href: '/tout-savoir-gyroroue' },
      { label: 'Apprendre la gyroroue', href: '/apprendre-gyroroue' },
      { label: 'Choisir sa gyroroue', href: '/choisir-gyroroue' },
      {
        label: 'Acheter une gyroroue',
        href: '/acheter-gyroroue',
      },
      { label: "L'essentiel pour débuter", href: '/debuter-gyroroue' },
      { label: 'Aller plus loin', href: '/guide-utile-gyroroue' },
      { label: "Le p'tit Dico du Bonheur", href: '/le-petit-dico-bonheur' },
    ],
  },
  {
    id: 'boite-a-idees',
    label: 'Boîte à idées',
    href: '/boite-a-idees',
  },
  {
    id: 'soutenir',
    label: 'Soutenir',
    href: '/mille-merci',
  },
]

const guidePaths = new Set(['/debuter-gyroroue', '/guide-utile-gyroroue'])

function splitHref(href: string) {
  const [basePath, hash] = href.split('#')
  return { basePath, hash: hash ? `#${hash}` : '' }
}

function isActivePath(pathname: string, href: string) {
  const { basePath } = splitHref(href)
  if (!basePath) return false
  return pathname === basePath || pathname.startsWith(`${basePath}/`)
}

function isGroupActive(pathname: string, group: NavigationGroup) {
  return (
    isActivePath(pathname, group.href) ||
    (group.items?.some((item) => isActivePath(pathname, item.href)) ?? false)
  )
}

function ConcaveUnderline() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 8"
      preserveAspectRatio="none"
      className="pointer-events-none mt-0.5 h-[5px] w-full overflow-visible"
    >
      <path
        d="M 1 6.5 Q 50 1 99 6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export function Top() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentHash, setCurrentHash] = useState('')
  const [visibleSectionId, setVisibleSectionId] = useState<string | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const path = usePathname()

  const navigateToGuidePage = (
    href: string,
    event: { preventDefault: () => void },
  ) => {
    if (path === href && guidePaths.has(href) && window.location.hash) {
      event.preventDefault()
      const oldURL = window.location.href
      window.history.pushState(null, '', href)
      // pushState ne déclenche pas hashchange : prévenir le guide et la navbar.
      window.dispatchEvent(
        new HashChangeEvent('hashchange', {
          oldURL,
          newURL: window.location.href,
        }),
      )
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }

  useEffect(() => {
    setIsMenuOpen(false)
    setCurrentHash(typeof window !== 'undefined' ? window.location.hash : '')
  }, [path])

  useEffect(() => {
    const syncHash = () => setCurrentHash(window.location.hash)
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  // Détecte quelle section ancrée (#id) est affichée dans la fenêtre
  useEffect(() => {
    const sectionIds = navigationGroups
      .flatMap((group) => group.items ?? [])
      .filter((item) => isActivePath(path, item.href))
      .map((item) => splitHref(item.href).hash.replace(/^#/, ''))
      .filter(Boolean)

    if (sectionIds.length === 0) {
      setVisibleSectionId(null)
      return
    }

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) {
      setVisibleSectionId(null)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          )[0]

        setVisibleSectionId(visible ? visible.target.id : null)
      },
      {
        rootMargin: '-88px 0px -55% 0px',
        threshold: 0,
      },
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [path])

  const isSubItemActive = (href: string) => {
    const { basePath, hash } = splitHref(href)
    if (!basePath || !(path === basePath || path.startsWith(`${basePath}/`))) {
      return false
    }

    if (hash) {
      const targetId = hash.slice(1)
      const existsInDom =
        typeof document !== 'undefined' &&
        document.getElementById(targetId) !== null
      return (
        currentHash === hash || (existsInDom && visibleSectionId === targetId)
      )
    }

    // Une ancre absente du menu laisse la page active ; une section du menu
    // sélectionnée ou visible prend la priorité sur le lien de la page.
    const activeSectionInMenu = navigationGroups.some((group) =>
      group.items?.some((item) => {
        const section = splitHref(item.href).hash
        return (
          isActivePath(path, item.href) &&
          section !== '' &&
          (section === currentHash || section.slice(1) === visibleSectionId)
        )
      }),
    )

    return !activeSectionInMenu
  }

  useEffect(() => {
    if (!isMenuOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !navRef.current?.contains(event.target)
      ) {
        setIsMenuOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        const focusTarget = navRef.current?.querySelector<HTMLButtonElement>(
          '[aria-controls="mobile-navigation"]',
        )
        focusTarget?.focus()
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMenuOpen])

  return (
    <header
      ref={navRef}
      className="relative z-40 border-b border-white/25 bg-gradient-to-r from-sky-800 via-sky-700 to-sky-800 shadow-md shadow-slate-950/10 transition-colors duration-300 md:from-sky-800 md:via-nav-light md:to-sky-600 dark:border-white/10 dark:from-slate-950 dark:via-nav-dark dark:to-sky-900 dark:shadow-black/30 dark:md:from-slate-950 dark:md:via-nav-dark dark:md:to-sky-900 motion-reduce:transition-none"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:px-4 md:h-20">
        <Link
          href="/"
          aria-label="Bonheur Sur Seine - Accueil"
          className="group/logo relative shrink-0 overflow-hidden rounded-full ring-2 ring-white/60 shadow-md transition-transform duration-200 ease-out hover:scale-105 hover:ring-text-link active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-text-link dark:hover:ring-orange-600 dark:focus-visible:outline-orange-600 motion-reduce:transform-none motion-reduce:transition-none"
        >
          <Image
            src={logoStatic}
            alt=""
            className="h-11 w-11 rounded-full object-contain transition-opacity duration-150 group-hover/logo:opacity-0 group-focus-visible/logo:opacity-0 md:h-12 md:w-12 motion-reduce:transition-none"
            width={48}
            height={48}
            priority
          />

          <Image
            src={logoAnim}
            alt=""
            unoptimized
            className="pointer-events-none absolute inset-0 h-11 w-11 scale-[1.12] rounded-full object-contain opacity-0 transition-opacity duration-150 group-hover/logo:opacity-100 group-focus-visible/logo:opacity-100 md:h-12 md:w-12 motion-reduce:hidden"
            width={48}
            height={48}
          />
        </Link>

        {/* Navigation desktop */}
        <nav
          aria-label="Navigation principale"
          className="hidden h-full items-center md:flex md:gap-0.5 lg:gap-1"
        >
          {navigationGroups.map((group) => {
            const active = isGroupActive(path, group)
            const desktopItems = (group.items ?? []).filter(
              (item) => item.label !== 'Accueil',
            )
            const menuId = `desktop-${group.id}-menu`

            return (
              <div
                key={group.id}
                className="group relative flex h-full shrink-0 items-center"
              >
                <Link
                  href={group.href}
                  aria-current={active ? 'page' : undefined}
                  className="inline-flex items-center gap-1 whitespace-nowrap rounded-xl px-1 py-1.5 text-xs font-semibold text-white transition-colors duration-150 ease-out hover:bg-text-link/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-text-link dark:hover:bg-orange-900/50 dark:focus-visible:outline-orange-600 lg:px-3 lg:text-sm motion-reduce:transition-none"
                >
                  <span className="relative inline-flex flex-col items-center">
                    <span className="capitalize lg:text-xl">{group.label}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-0 top-full w-full text-text-link dark:text-orange-600"
                      >
                        <ConcaveUnderline />
                      </span>
                    )}
                  </span>
                  {desktopItems.length > 0 && (
                    <ChevronDown
                      aria-hidden="true"
                      className="h-3.5 w-3.5 opacity-85 transition-transform duration-200 ease-out group-hover:rotate-180 group-focus-within:rotate-180 motion-reduce:transition-none"
                    />
                  )}
                </Link>

                {/* Sous-menu desktop */}
                {desktopItems.length > 0 && (
                  <div
                    id={menuId}
                    className="pointer-events-none absolute left-0 top-[75%] z-50 -translate-y-1 opacity-0 shadow-lg transition-[opacity,transform] duration-150 ease-out group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transform-none motion-reduce:transition-none"
                  >
                    <ul className="w-max min-w-44 rounded-lg border border-slate-200/90 bg-white/95 py-1 leading-tight shadow-xl shadow-slate-950/15 backdrop-blur-md dark:border-white/10 dark:bg-nav-dark/95 dark:shadow-black/40">
                      {desktopItems.map((item) => {
                        const itemActive = isSubItemActive(item.href)
                        const { hash } = splitHref(item.href)

                        return (
                          <li key={`${item.label}-${item.href}`}>
                            <Link
                              href={item.href}
                              aria-current={itemActive ? 'page' : undefined}
                              onNavigate={(event) =>
                                navigateToGuidePage(item.href, event)
                              }
                              onClick={() => {
                                if (hash) setCurrentHash(hash)
                              }}
                              className={`block whitespace-nowrap py-0.5 pl-1.5 pr-2.5 transition-all duration-150 ease-out hover:translate-x-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-text-link dark:focus-visible:outline-orange-900/50 motion-reduce:transform-none motion-reduce:transition-none ${
                                itemActive
                                  ? 'border-l-2 border-text-link font-semibold text-slate-950 hover:bg-text-link/10 dark:border-orange-600 dark:text-orange-400 dark:hover:bg-orange-900/30'
                                  : 'border-l-2 border-transparent text-slate-700 hover:border-text-link hover:bg-text-link/10 hover:text-slate-950 dark:text-slate-200 dark:hover:border-orange-600 dark:hover:bg-orange-900/30 dark:hover:text-white'
                              }`}
                            >
                              <span className="text-[14px]">
                                🔸{item.label}
                              </span>
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <Button
            asChild
            variant="outline"
            size="icon"
            className="hidden border-white/70 bg-white/90 text-sky-900 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-text-link hover:bg-text-link/10 hover:shadow-md focus-visible:ring-text-link dark:border-sky-700 dark:bg-slate-800 dark:text-white dark:hover:border-orange-800 dark:hover:bg-slate-700 md:inline-flex motion-reduce:transform-none motion-reduce:transition-none"
          >
            <Link href="/plan-du-site" aria-label="Recherche" title="Recherche">
              <Search aria-hidden="true" className="h-5 w-5" />
            </Link>
          </Button>
          <ThemeSwitcher />
          <button
            type="button"
            aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex rounded-xl p-2 text-white transition-colors duration-150 hover:bg-white/10 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-text-link dark:focus-visible:outline-orange-600 md:hidden motion-reduce:transform-none motion-reduce:transition-none"
            onClick={() => {
              setIsMenuOpen((isOpen) => !isOpen)
            }}
          >
            <span aria-hidden="true" className="relative block h-6 w-6">
              <Menu
                className={`absolute inset-0 h-6 w-6 transition-all duration-200 ease-out motion-reduce:transition-none ${
                  isMenuOpen
                    ? 'rotate-45 scale-75 opacity-0'
                    : 'rotate-0 scale-100 opacity-100'
                }`}
              />
              <X
                className={`absolute inset-0 h-6 w-6 transition-all duration-200 ease-out motion-reduce:transition-none ${
                  isMenuOpen
                    ? 'rotate-0 scale-100 opacity-100'
                    : '-rotate-45 scale-75 opacity-0'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <nav
        id="mobile-navigation"
        aria-label="Navigation mobile"
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
        className={`absolute left-0 right-0 top-full z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/25 bg-gradient-to-r from-sky-800 via-sky-700 to-sky-800 px-4 pb-4 pt-3 shadow-xl shadow-slate-950/20 backdrop-blur-md transition-[opacity,transform] duration-200 ease-out dark:border-white/10 dark:from-slate-950 dark:via-nav-dark dark:to-sky-900 dark:shadow-black/40 md:hidden motion-reduce:transition-none ${
          isMenuOpen
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
      >
        {navigationGroupsMobile.map((group) => {
          const active = isGroupActive(path, group)
          const subItems = (group.items ?? []).filter(
            (item) => item.label !== 'Accueil',
          )

          return (
            <div
              key={group.id}
              className="border-b border-white/15 dark:border-white/10"
            >
              <Link
                href={group.href}
                aria-current={
                  isSubItemActive(group.href) &&
                  !subItems.some((item) => item.href === group.href)
                    ? 'page'
                    : undefined
                }
                onClick={() => setIsMenuOpen(false)}
                className={`flex min-h-11 w-full items-center justify-between rounded-xl px-3 text-left text-base font-semibold text-white transition-all duration-150 hover:translate-x-0.5 hover:bg-text-link/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-text-link dark:hover:bg-orange-600/20 dark:focus-visible:outline-orange-600 motion-reduce:transform-none motion-reduce:transition-none ${
                  active
                    ? 'border-l-2 border-text-link dark:border-orange-600'
                    : ''
                }`}
              >
                <span className="text-base">{group.label}</span>
              </Link>

              {subItems.length > 0 && (
                <ul className="pb-2 pl-4">
                  {subItems.map((item) => {
                    const itemActive = isSubItemActive(item.href)
                    const { hash } = splitHref(item.href)

                    return (
                      <li key={`${item.label}-${item.href}`}>
                        <Link
                          href={item.href}
                          aria-current={itemActive ? 'page' : undefined}
                          onNavigate={(event) =>
                            navigateToGuidePage(item.href, event)
                          }
                          onClick={() => {
                            if (hash) setCurrentHash(hash)
                            setIsMenuOpen(false)
                          }}
                          className={`flex min-h-10 items-center rounded-r-lg border-l-2 px-3 py-1 text-[0.9375rem] leading-[1.2] text-white transition-all duration-150 ease-out hover:translate-x-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-text-link dark:focus-visible:outline-orange-600 motion-reduce:transform-none motion-reduce:transition-none ${
                            itemActive
                              ? 'border-text-link font-semibold hover:bg-text-link/10 dark:border-orange-600 dark:hover:bg-orange-600/20'
                              : 'border-transparent hover:border-text-link hover:bg-text-link/10 dark:hover:border-orange-600 dark:hover:bg-orange-600/20'
                          }`}
                        >
                          ▫️{item.label}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>
          )
        })}

        <Link
          href="/plan-du-site"
          onClick={() => setIsMenuOpen(false)}
          className="mt-2 flex min-h-11 items-center gap-2 rounded-xl px-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-text-link/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-text-link dark:hover:bg-orange-600/10 dark:focus-visible:outline-orange-600 motion-reduce:transition-none"
        >
          <Search aria-hidden="true" className="h-5 w-5" />
          Recherche
        </Link>
      </nav>
    </header>
  )
}
