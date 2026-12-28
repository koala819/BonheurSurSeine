'use client'

import { useEffect, useRef, useState } from 'react'

type Lien = { id: string; label: string }
type Partie = Lien & { icone: string; sousParties: Lien[] }

const parties: Partie[] = [
  {
    id: 'acheter-neuf',
    label: 'Neuve',
    icone: '🛒',
    sousParties: [
      { id: 'acheter-neuf-vendeur', label: 'Le vendeur' },
      { id: 'acheter-neuf-garantie', label: 'La garantie' },
      { id: 'acheter-neuf-ou', label: 'Où acheter' },
      { id: 'acheter-neuf-marques', label: 'Les marques' },
    ],
  },
  {
    id: 'acheter-occasion',
    label: 'D’occasion',
    icone: '🔎',
    sousParties: [
      { id: 'annonce', label: '1. L’annonce' },
      { id: 'questions-a-poser', label: '2. Les questions' },
      { id: 'inspection', label: '3. La roue' },
      { id: 'essai', label: '4. L’essai' },
      { id: 'vente', label: '5. La vente' },
    ],
  },
  {
    id: 'acheter-checklist-occasion',
    label: 'Checklist',
    icone: '📋',
    sousParties: [],
  },
]

type Actif = { partie: string | null; sousPartie: string | null }

export default function NavigationAchat() {
  const barre = useRef<HTMLElement>(null)
  const [actif, setActif] = useState<Actif>({
    partie: null,
    sousPartie: null,
  })

  // Repère la partie lue : la dernière dont le haut est passé sous la barre.
  // La marge de 40 px dépasse le décalage des ancres (16 px sous la barre),
  // pour qu'un lien vers une partie la surligne même avec un arrondi de pixel.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const limite = (barre.current?.getBoundingClientRect().bottom ?? 0) + 40
      const depassee = (id: string) => {
        const element = document.getElementById(id)
        return !!element && element.getBoundingClientRect().top <= limite
      }
      // En bas de page, la checklist ne peut pas remonter jusque sous la barre
      const finDePage =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      const checklist = document.getElementById('acheter-checklist-occasion')
      const checklistVisible =
        !!checklist &&
        checklist.getBoundingClientRect().top < window.innerHeight
      const partie =
        finDePage && checklistVisible
          ? parties[parties.length - 1]
          : [...parties].reverse().find((p) => depassee(p.id))
      const sousPartie = partie
        ? [...partie.sousParties].reverse().find((s) => depassee(s.id))
        : undefined
      const suivant = {
        partie: partie?.id ?? null,
        sousPartie: sousPartie?.id ?? null,
      }
      setActif((precedent) =>
        precedent.partie === suivant.partie &&
        precedent.sousPartie === suivant.sousPartie
          ? precedent
          : suivant,
      )
    }
    const planifier = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', planifier, { passive: true })
    window.addEventListener('resize', planifier)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', planifier)
      window.removeEventListener('resize', planifier)
    }
  }, [])

  // Une ancre placée dans un bloc repliable ouvre ce bloc
  useEffect(() => {
    const ouvrir = () => {
      const id = decodeURIComponent(window.location.hash.slice(1))
      const cible = id ? document.getElementById(id) : null
      const details = cible?.closest('details')
      if (cible && details && !details.open) {
        details.open = true
        cible.scrollIntoView()
      }
    }
    ouvrir()
    window.addEventListener('hashchange', ouvrir)
    return () => window.removeEventListener('hashchange', ouvrir)
  }, [])

  // Avant la première partie, on affiche les étapes du neuf ; la checklist n'en a pas
  const partieAffichee =
    parties.find((p) => p.id === actif.partie) ?? parties[0]
  const centrer = partieAffichee.id === 'acheter-occasion'

  return (
    <nav
      ref={barre}
      aria-label="Navigation dans la page"
      className="sticky top-[65px] z-40 -mx-2 border-b border-brown-200 bg-white/95 px-2 shadow-sm backdrop-blur dark:border-brown-900 dark:bg-slate-900/95 sm:-mx-4 sm:px-4 md:top-[81px] md:-mx-6 md:px-6 lg:-mx-8 lg:px-8 print:hidden"
    >
      <ul className="m-0 flex list-none gap-0.5 p-0 py-1.5 sm:gap-1">
        {parties.map(({ id, label, icone }) => {
          const estActif = actif.partie === id
          return (
            <li key={id} className="min-w-0 flex-1">
              <a
                href={`#${id}`}
                aria-current={estActif ? 'location' : undefined}
                className={`flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-1 font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown-700 motion-reduce:transition-none ${
                  estActif
                    ? 'bg-brown-700 text-white dark:bg-brown-600'
                    : 'text-brown-900 hover:bg-brown-100 dark:text-brown-200 dark:hover:bg-brown-900'
                }`}
              >
                <span aria-hidden="true" className="hidden text-base sm:inline">
                  {icone}
                </span>
                <span className="truncate text-sm md:text-base">{label}</span>
              </a>
            </li>
          )
        })}
      </ul>
      {/* Hauteur fixe : la barre ne saute pas quand la ligne est vide */}
      <ul
        className={`m-0 hidden min-h-[38px] list-none gap-1.5 overflow-x-auto p-0 pb-2 md:flex ${
          centrer ? 'justify-center' : ''
        }`}
      >
        {partieAffichee.sousParties.map(({ id, label }) => {
          const estActif = actif.sousPartie === id
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={estActif ? 'location' : undefined}
                className={`block whitespace-nowrap rounded-full border px-3 py-1 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown-700 motion-reduce:transition-none ${
                  estActif
                    ? 'border-brown-600 bg-brown-100 text-brown-900 dark:border-brown-400 dark:bg-brown-900 dark:text-brown-100'
                    : 'border-brown-200 text-slate-700 hover:border-brown-400 hover:bg-brown-50 dark:border-brown-900 dark:text-slate-300 dark:hover:border-brown-600 dark:hover:bg-brown-950'
                }`}
              >
                {label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
