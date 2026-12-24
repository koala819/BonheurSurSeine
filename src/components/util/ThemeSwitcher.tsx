'use client'

import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

import { useTheme } from 'next-themes'

import { Button } from '@/components/ui/button'
import { CLE_DATE_CHOIX_THEME } from '@/src/lib/theme-expiration'

export function ThemeSwitcher() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const theme = mounted ? resolvedTheme : undefined

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleTheme = () => {
    try {
      window.localStorage.setItem(CLE_DATE_CHOIX_THEME, String(Date.now()))
    } catch (erreur) {
      // eslint-disable-next-line no-console -- Le stockage peut être indisponible.
      console.warn("Impossible d'enregistrer la date du choix de thème.", erreur)
    }
    setTheme(theme === 'light' ? 'dark' : 'light')
  }
  const actionLabel =
    theme === 'light' ? 'Activer le thème sombre' : 'Activer le thème clair'

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      disabled={!theme}
      aria-label={actionLabel}
      title={actionLabel}
      className="border-white/70 bg-white/90 text-sky-900 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-text-link hover:bg-text-link/10 hover:shadow-md focus-visible:ring-text-link dark:border-sky-700 dark:bg-slate-800 dark:text-white dark:hover:border-orange-800 dark:hover:bg-slate-700 motion-reduce:transform-none motion-reduce:transition-none"
    >
      <span aria-hidden="true" className="relative block h-5 w-5">
        <Sun
          className={`absolute inset-0 h-5 w-5 transition-all duration-300 ease-out motion-reduce:transition-none ${
            theme === 'light'
              ? 'rotate-0 scale-100 opacity-100'
              : 'rotate-90 scale-50 opacity-0'
          }`}
        />
        <Moon
          className={`absolute inset-0 h-5 w-5 transition-all duration-300 ease-out motion-reduce:transition-none ${
            theme === 'dark'
              ? 'rotate-0 scale-100 opacity-100'
              : '-rotate-90 scale-50 opacity-0'
          }`}
        />
      </span>
      <span className="sr-only">{actionLabel}</span>
    </Button>
  )
}
