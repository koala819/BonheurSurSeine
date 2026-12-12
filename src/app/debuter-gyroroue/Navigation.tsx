'use client'

import { useEffect } from 'react'

export default function Navigation() {
  useEffect(() => {
    const page = document.getElementById('debuter-p6-page')
    if (!page) return
    const siteNavbar = page.closest('main')?.previousElementSibling
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    // État du thème sélectionné dans l’URL et de ses raccourcis flottants.
    let activeArticle: HTMLElement | null = null
    let frame = 0
    let scrollFrame = 0
    let lastHash: string | null = null

    // Repositionne les raccourcis entre leurs liens dans l’article et leur position fixe.
    function updateShortcut() {
      frame = 0
      if (!activeArticle || !page) return

      const layout = page.getBoundingClientRect()
      const returnLink = activeArticle.querySelector(
        'header a[href="#debuter-p6-themes"]',
      )
      const returnShortcut = activeArticle.querySelector<HTMLElement>(
        '[data-p6-floating="themes"]',
      )
      const navbarBottom = Math.max(
        0,
        siteNavbar?.getBoundingClientRect().bottom ?? 0,
      )
      const articleVisible =
        activeArticle.getBoundingClientRect().bottom > navbarBottom

      if (returnLink && returnShortcut) {
        const source = returnLink.getBoundingClientRect()
        const top = navbarBottom + 8
        const progress = Math.max(0, Math.min(1, (top - source.top) / 24))
        returnShortcut.dataset.p6Visible = String(
          articleVisible && progress > 0,
        )
        returnShortcut.style.opacity = String(
          reducedMotion.matches ? 1 : progress,
        )
        page?.style.setProperty(
          '--p6-shortcut-left',
          `${Math.max(8, source.left)}px`,
        )
        page?.style.setProperty('--p6-shortcut-top', `${top}px`)
      }

      for (const direction of ['previous', 'next'] as const) {
        const source = activeArticle.querySelector(
          `[data-p6-source="${direction}"]`,
        )
        const shortcut = activeArticle.querySelector<HTMLElement>(
          `[data-p6-floating="${direction}"]`,
        )
        if (!source || !shortcut) continue

        const sourceRect = source.getBoundingClientRect()
        const sourceY = sourceRect.top + sourceRect.height / 2
        const restingViewportPercent = Number.parseFloat(
          window
            .getComputedStyle(page)
            .getPropertyValue('--p6-travel-resting-y'),
        )
        const restingY = window.innerHeight * (restingViewportPercent / 100)
        const progress = Math.max(
          0,
          Math.min(
            1,
            (window.innerHeight - sourceY) / (window.innerHeight * 0.2),
          ),
        )
        shortcut.dataset.p6Visible = String(articleVisible && progress < 1)
        if (!articleVisible || progress >= 1) continue

        const viewportWidth = document.documentElement.clientWidth
        shortcut.style.setProperty(
          '--p6-travel-edge',
          `${direction === 'previous' ? layout.left - 40 : viewportWidth - layout.right - 40}px`,
        )
        const styles = window.getComputedStyle(shortcut)
        const edge = parseFloat(
          direction === 'previous' ? styles.left : styles.right,
        )
        const restingX =
          direction === 'previous'
            ? edge + shortcut.offsetWidth / 2
            : viewportWidth - edge - shortcut.offsetWidth / 2
        const movement = reducedMotion.matches ? 0 : progress
        shortcut.style.setProperty(
          '--p6-travel-x',
          `${(sourceRect.left + sourceRect.width / 2 - restingX) * movement}px`,
        )
        shortcut.style.setProperty(
          '--p6-travel-y',
          `${(sourceY - restingY) * movement}px`,
        )
        shortcut.style.opacity = String(
          reducedMotion.matches ? 1 : 1 - progress,
        )
      }
    }

    function scheduleShortcut() {
      if (!frame) frame = requestAnimationFrame(updateShortcut)
    }

    // Synchronise l’article affiché, la tuile visitée et le menu avec l’URL.
    function updateTheme() {
      const hash = window.location.hash.slice(1)
      if (hash === lastHash) return
      lastHash = hash
      const target = Array.from(
        page?.querySelectorAll<HTMLElement>('[id]') ?? [],
      ).find(
        (element) =>
          element.id === hash || encodeURIComponent(element.id) === hash,
      )
      const targetWasHidden = target && target.getClientRects().length === 0
      activeArticle?.removeAttribute('data-p6-active')
      activeArticle =
        target?.closest<HTMLElement>('article[data-chapter]') ?? null

      if (activeArticle) {
        activeArticle.setAttribute('data-p6-active', 'true')
        const chapter = activeArticle.dataset.chapter
        page
          ?.querySelectorAll<HTMLElement>('li[data-chapter]')
          .forEach((card) => {
            card.dataset.lastVisited = String(card.dataset.chapter === chapter)
          })
      }

      page?.setAttribute('data-p6-ready', 'true')
      cancelAnimationFrame(scrollFrame)
      if (targetWasHidden && target) {
        scrollFrame = requestAnimationFrame(() => {
          if (target.getClientRects().length > 0) {
            target.scrollIntoView({
              block: 'start',
              behavior: reducedMotion.matches ? 'instant' : 'auto',
            })
          }
        })
      }

      page
        ?.querySelectorAll<HTMLDetailsElement>('header details[open]')
        .forEach((menu) => {
          menu.open = false
        })
      scheduleShortcut()
    }

    updateTheme()
    const navbarObserver = new ResizeObserver(scheduleShortcut)
    if (siteNavbar) navbarObserver.observe(siteNavbar)
    window.addEventListener('hashchange', updateTheme)
    window.addEventListener('popstate', updateTheme)
    window.addEventListener('scroll', scheduleShortcut, { passive: true })
    window.addEventListener('resize', scheduleShortcut)
    reducedMotion.addEventListener('change', scheduleShortcut)

    // Supprime les écouteurs et l’état temporaire au démontage de la page.
    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(scrollFrame)
      navbarObserver.disconnect()
      activeArticle?.removeAttribute('data-p6-active')
      page.removeAttribute('data-p6-ready')
      window.removeEventListener('hashchange', updateTheme)
      window.removeEventListener('popstate', updateTheme)
      window.removeEventListener('scroll', scheduleShortcut)
      window.removeEventListener('resize', scheduleShortcut)
      reducedMotion.removeEventListener('change', scheduleShortcut)
    }
  }, [])

  return null
}
