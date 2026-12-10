'use client'

import { Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

import { useTheme } from 'next-themes'

import { Button } from '@/components/ui/button'

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const toggleTheme = () => {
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
      aria-label={actionLabel}
      title={actionLabel}
      className="border-white/70 bg-white/90 text-sky-900 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-text-link hover:bg-text-link/10 hover:shadow-md focus-visible:ring-text-link dark:border-sky-700 dark:bg-slate-800 dark:text-white dark:hover:border-orange-600 dark:hover:bg-slate-700 motion-reduce:transform-none motion-reduce:transition-none"
    >
      <span aria-hidden="true" className="relative block h-5 w-5">
        <Sun
          className={`absolute inset-0 h-5 w-5 transition-all duration-300 ease-out motion-reduce:transition-none ${
            mounted && theme === 'light'
              ? 'rotate-0 scale-100 opacity-100'
              : 'rotate-90 scale-50 opacity-0'
          }`}
        />
        <Moon
          className={`absolute inset-0 h-5 w-5 transition-all duration-300 ease-out motion-reduce:transition-none ${
            mounted && theme !== 'light'
              ? 'rotate-0 scale-100 opacity-100'
              : '-rotate-90 scale-50 opacity-0'
          }`}
        />
      </span>
      <span className="sr-only">{actionLabel}</span>
    </Button>
  )
}
