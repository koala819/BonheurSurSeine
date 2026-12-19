'use client'

import { useEffect, useRef, useState } from 'react'

type NavigationState = {
  hash: string
  theme: string | null
  focus: boolean
}

export default function useGuideNavigation({
  showTravelWithHeader = false,
}: {
  showTravelWithHeader?: boolean
} = {}) {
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
      target.scrollIntoView({ block: 'start', behavior: 'instant' })
      if (navigation.focus) {
        if (!target.hasAttribute('tabindex'))
          target.setAttribute('tabindex', '-1')
        target.focus({ preventScroll: true })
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
      const articleRect = article.getBoundingClientRect()
      const articleVisible = articleRect.bottom > navbarBottom
      const headerPassed = header.getBoundingClientRect().bottom <= navbarBottom
      const footerBelow =
        footer.getBoundingClientRect().top >= window.innerHeight
      const next = {
        return: articleVisible && headerPassed,
        travel:
          articleVisible &&
          (headerPassed ||
            (showTravelWithHeader && articleRect.top < window.innerHeight)) &&
          footerBelow,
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
  }, [navigation, showTravelWithHeader])

  return { guide, navigation, lastVisited, shortcuts }
}
