'use client'

import { Analytics } from '@vercel/analytics/react'

import { usePathname } from 'next/navigation'

import GoogleAnalytics from './GoogleAnalytics'

export function ClientAnalytics() {
  const chemin = usePathname()
  if (
    chemin === '/espace-bonheur' ||
    chemin.startsWith('/espace-bonheur/') ||
    chemin === '/administration-contributeurs' ||
    chemin.startsWith('/administration-contributeurs/')
  ) {
    return null
  }
  return (
    <>
      <GoogleAnalytics />
      <Analytics />
    </>
  )
}
