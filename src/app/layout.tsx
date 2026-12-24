import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'

import { ClientNavbar } from '@/src/components/templates/ClientNavbar'
import { Footer } from '@/src/components/templates/Footer'
import { ClientAnalytics } from '@/src/components/util/ClientAnalytics'
import { scriptExpirationTheme } from '@/src/lib/theme-expiration'

import { Providers } from './providers'

import '@/src/styles/globals.css'

const inter = Inter({ subsets: ['latin'] })

export const viewport: Viewport = {
  colorScheme: 'light dark',
}

export const metadata: Metadata = {
  title: 'Bonheur Sur Seine',
  description:
    "Site indépendant consacré à la gyroroue, aussi appelée monoroue électrique, et à la micromobilité. Retrouvez des guides, des tests et des conseils pour choisir, entretenir et utiliser votre gyroroue en toute sécurité. Il s'adresse à un large public afin de partager de manière simple des informations complémentaires à ma chaine YouTube.",
  icons: {
    apple: '/apple-touch-icon.png',
    icon: '/favicon.ico',
  },

  appleWebApp: {
    capable: true,
    title: 'Bonheur sur Seine',
    statusBarStyle: 'default',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptExpirationTheme }} />
      </head>
      <body className={`${inter.className}`}>
        <Providers>
          <div className="min-h-screen min-w-screen flex flex-col">
            <div className="sticky top-0 z-[050]">
              <ClientNavbar />
            </div>

            <main className="flex-1 bg-bg-light dark:bg-bg-dark text-black dark:text-white flex items-center justify-center">
              <div
                className="w-full px-2 sm:px-3 md:px-4
                                  my-2 sm:my-3 md:my-4
              mx-auto max-w-7xl"
              >
                <div className="flex flex-col min-w-0 break-words w-full bg-gray-200 dark:bg-slate-800 rounded-lg border-0">
                  <ClientAnalytics />
                  {children}
                </div>
              </div>
            </main>

            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  )
}
