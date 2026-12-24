'use client'

import { useEffect, useState } from 'react'
import { MdLoyalty } from 'react-icons/md'

import { useTheme } from 'next-themes'
import Image from 'next/image'
import Link from 'next/link'

import { Partner } from '@/src/types/models'

export default function CardPromo({
  name,
  logo,
  logo_mode_sombre,
  alt,
  website,
  description,
  code,
  montant,
}: Partner) {
  const { resolvedTheme: theme } = useTheme()
  const [imageSrc, setImageSrc] = useState(logo)
  useEffect(() => {
    if (theme === 'dark' && logo_mode_sombre) {
      setImageSrc(logo_mode_sombre)
    } else {
      setImageSrc(logo)
    }
  }, [theme, logo_mode_sombre, logo])

  return (
    <section className="relative mx-auto flex h-full w-full max-w-[400px] flex-col rounded-2xl border border-lime-600/25 border-t-4 border-t-lime-600 bg-gradient-to-b from-lime-50/80 to-white py-2 shadow-md shadow-slate-900/10 transition-all duration-300 hover:-translate-y-[1px] hover:border-lime-500 hover:shadow-lg hover:shadow-lime-700/15 dark:border-lime-500/20 dark:border-t-4 dark:border-t-lime-700 dark:from-slate-900 dark:to-slate-900/95 dark:shadow-black/30 dark:hover:border-lime-400/60 dark:hover:shadow-lime-500/10 lg:max-w-[350px]">
      {/* PARTIE IMAGE */}
      <div className="mb-0 flex justify-center px-3 pt-1">
        <div className="relative flex aspect-[16/9] w-[150px] items-center overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700/70 dark:bg-slate-800 lg:w-[200px]">
          <Link
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className="relative block h-full w-full"
          >
            <Image
              alt={alt || `logo de ${name}`}
              src={imageSrc}
              fill
              priority
              sizes="(max-width: 1024px) 150px, 200px"
              className="rounded-xl object-contain object-center"
            />
          </Link>
        </div>
      </div>

      {/* PARTIE DESCRIPTION */}
      <div className="mb-1 mt-1 px-3">
        <h2 className="mb-1 text-lg font-semibold text-slate-900 dark:text-slate-100">
          <Link
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex cursor-pointer items-center transition-colors group-hover:text-cyan-700 dark:group-hover:text-cyan-300"
          >
            {name}
          </Link>
        </h2>
        <p className="text-[0.9375rem] text-slate-700 dark:text-slate-300">
          {description}
        </p>
      </div>

      {/* PARTIE REDUCTION */}
      <div className="mt-auto flex flex-wrap items-center px-2 pt-0 md:flex-nowrap">
        {/* Icône toujours visible */}
        <aside className="flex w-2/12 items-center justify-center">
          <Link
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Voir l'offre partenaire ${name}`}
            className="group flex cursor-pointer items-center text-slate-700 transition-colors hover:text-cyan-700 dark:text-slate-100 dark:hover:text-cyan-300"
          >
            <MdLoyalty className="h-9 w-9 shrink-0" />
          </Link>
        </aside>

        {/* Affiche seulement si au moins un champ existe */}
        {(code || montant) && (
          <aside className="w-10/12 pr-2 text-sm text-slate-800 dark:text-slate-100">
            {code === 'bonheursurseine@gmail.com' ? (
              <p>
                Contact e-mail&nbsp;:
                <br />
                <a
                  href="mailto:bonheursurseine@gmail.com"
                  className="inline-block max-w-full cursor-pointer truncate whitespace-nowrap text-[clamp(12px,1.1vw,15px)] font-bold text-lime-700 hover:underline dark:text-lime-400"
                  title={code}
                >
                  {code}
                </a>
              </p>
            ) : (
              code && (
                <p className="flex flex-wrap items-baseline gap-x-1">
                  <span>Code&nbsp;:</span>
                  <span
                    className={`whitespace-nowrap font-bold text-lime-700 dark:text-lime-400 ${
                      code.length > 20
                        ? 'text-[11px] tracking-tight'
                        : code.length > 14
                          ? 'text-sm'
                          : 'text-base'
                    }`}
                  >
                    {code}
                  </span>
                </p>
              )
            )}
            {montant && (
              <p className="mt-0.5 flex flex-wrap items-baseline gap-x-1 text-slate-700 dark:text-slate-100">
                <span
                  className="inline-block leading-snug max-w-full text-[clamp(13px,1.2vw,16px)] font-medium"
                  title={montant}
                >
                  Réduction&nbsp;:&nbsp;{montant}
                </span>
              </p>
            )}
          </aside>
        )}
      </div>
    </section>
  )
}
