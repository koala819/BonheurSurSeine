'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'

type Lien = { id: string; label: string }
type Partie = Lien & {
  icone: string
  titre: string
  texte: string
  sousParties: Lien[]
}

const parties: Partie[] = [
  {
    id: 'marche',
    label: 'Marché',
    icone: '🏙️',
    titre: 'Le marché',
    texte: 'Ville, agglomération ou loisir\u00a0: trois familles de roues.',
    sousParties: [
      { id: 'marche-centre-ville', label: 'Centre-Ville' },
      { id: 'marche-agglomeration', label: 'Agglomération' },
      { id: 'marche-loisir', label: 'Loisir' },
    ],
  },
  {
    id: 'marques',
    label: 'Marques',
    icone: '🏭',
    titre: 'Les marques',
    texte: 'Qui fabrique quoi, et où les trouver.',
    sousParties: [
      { id: 'marques-niche', label: 'Un marché de niche' },
      { id: 'marques-sitesweb', label: 'Les fabricants' },
      { id: 'marques-infos', label: 'Se tenir informé' },
    ],
  },
  {
    id: 'besoins',
    label: 'Usages',
    icone: '🎯',
    titre: 'Tes usages',
    texte: '8\u00a0questions et un quiz pour cerner ton profil.',
    sousParties: [
      { id: 'criteres-choix', label: 'Critères de choix' },
      { id: '8questions', label: '8 questions' },
      { id: 'quiz_profil', label: 'Le quiz' },
    ],
  },
  {
    id: 'comparer',
    label: 'Comparer',
    icone: '⚖️',
    titre: 'Comparer',
    texte: 'Les critères pour départager les modèles.',
    sousParties: [
      { id: 'comparer-complexe', label: 'Pas si simple' },
      { id: 'comparer-eucfinder', label: 'EUC Finder' },
    ],
  },
]

type Actif = { partie: string | null; sousPartie: string | null }

// Barre de navigation de la page Choisir : en haut de page, elle affiche les
// parties en grandes cartes ; dès qu'elle se colle sous l'en-tête, elle passe
// en version compacte.
export default function NavigationChoisir() {
  const barre = useRef<HTMLElement>(null)
  const compactActuel = useRef(false)
  const hauteurDeployee = useRef(0)
  // Estimation mobile, remplacée par la mesure au premier passage en compact
  const hauteurCompacte = useRef(53)
  const [compact, setCompact] = useState(false)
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
      const nav = barre.current
      if (!nav) return

      // La barre passe en compact quand, sous l'en-tête, il ne reste des cartes que la hauteur de la version compacte
      const style = getComputedStyle(nav)
      const haut = parseFloat(style.top) || 0
      const precedent = nav.previousElementSibling
      const hautNormal = precedent
        ? precedent.getBoundingClientRect().bottom + parseFloat(style.marginTop)
        : nav.getBoundingClientRect().top
      if (!compactActuel.current) hauteurDeployee.current = nav.offsetHeight
      const colle =
        hautNormal + hauteurDeployee.current < haut + hauteurCompacte.current
      compactActuel.current = colle
      setCompact(colle)

      const limite = nav.getBoundingClientRect().bottom + 40
      const depassee = (id: string) => {
        const element = document.getElementById(id)
        return !!element && element.getBoundingClientRect().top <= limite
      }
      // En bas de page, la dernière partie ne peut pas remonter jusque sous la barre
      const finDePage =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      const derniere = document.getElementById(parties[parties.length - 1].id)
      const derniereVisible =
        !!derniere && derniere.getBoundingClientRect().top < window.innerHeight
      const partie =
        finDePage && derniereVisible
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

  // En passant en compact, la barre rétrécit : une marge compense la différence
  // pour que le contenu en dessous ne remonte pas d'un coup. Elle fusionne avec
  // la marge haute du bloc suivant, d'où son ajout.
  useLayoutEffect(() => {
    const nav = barre.current
    if (!nav) return
    if (compact) hauteurCompacte.current = nav.offsetHeight
    const suivant = nav.nextElementSibling
    const margeSuivant = suivant
      ? parseFloat(getComputedStyle(suivant).marginTop) || 0
      : 0
    nav.style.marginBottom = compact
      ? `${Math.max(0, hauteurDeployee.current - nav.offsetHeight) + margeSuivant}px`
      : ''
  }, [compact])

  // Avant la première partie, on affiche les sous-parties du marché
  const partieAffichee =
    parties.find((p) => p.id === actif.partie) ?? parties[0]

  // Les sous-parties se placent sous leur onglet : à gauche pour le premier,
  // à droite pour le dernier, centrées sous l'onglet pour ceux du milieu
  const rang = parties.indexOf(partieAffichee)
  const premier = rang === 0
  const dernier = rang === parties.length - 1
  const alignementSousParties = dernier
    ? 'ml-auto'
    : premier
      ? ''
      : '-translate-x-1/2'
  const decalageSousParties =
    premier || dernier
      ? undefined
      : { marginLeft: `${((rang + 0.5) * 100) / parties.length}%` }

  return (
    <nav
      ref={barre}
      aria-label="Navigation dans la page"
      className={`top-[65px] z-40 -mx-2 mt-2 px-2 sm:-mx-4 sm:px-4 md:top-[81px] md:-mx-6 md:px-6 lg:-mx-8 lg:px-8 print:hidden ${
        compact
          ? 'sticky border-b border-purple-200 bg-white/95 shadow-sm backdrop-blur dark:border-purple-900 dark:bg-slate-900/95'
          : 'static'
      }`}
    >
      {!compact && (
        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {parties.map(({ id, icone, titre, texte }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="group flex h-full flex-col gap-2 rounded-2xl border border-purple-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-purple-500 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-purple-900 dark:bg-slate-900 dark:hover:border-purple-500"
              >
                <span className="flex w-full items-center gap-1">
                  <span aria-hidden="true" className="text-2xl">
                    {icone}
                  </span>
                  <span className="text-base font-bold text-purple-900 dark:text-purple-200 md:text-lg">
                    {titre}
                  </span>
                  <span
                    aria-hidden="true"
                    className="ml-auto text-xl text-purple-700 transition-transform group-hover:translate-x-1 motion-reduce:transition-none dark:text-purple-300"
                  >
                    →
                  </span>
                </span>
                <span className="text-sm text-slate-600 dark:text-slate-300">
                  {texte}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
      {compact && (
        <>
          <ul className="m-0 flex list-none gap-0.5 p-0 py-1.5 sm:gap-1">
            {parties.map(({ id, label, icone }) => {
              const estActif = actif.partie === id
              return (
                <li key={id} className="min-w-0 flex-1">
                  <a
                    href={`#${id}`}
                    aria-current={estActif ? 'location' : undefined}
                    className={`flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-1 font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 motion-reduce:transition-none ${
                      estActif
                        ? 'bg-purple-700 text-white dark:bg-purple-600'
                        : 'text-purple-900 hover:bg-purple-100 dark:text-purple-200 dark:hover:bg-purple-900'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="hidden text-base sm:inline"
                    >
                      {icone}
                    </span>
                    <span className="truncate text-xs min-[360px]:text-sm md:text-base">
                      {label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
          {/* Hauteur fixe : la barre ne saute pas quand la ligne est vide */}
          <div className="hidden min-h-[38px] pb-2 md:block">
            <ul
              className={`m-0 flex w-max max-w-full list-none gap-1.5 overflow-x-auto p-0 ${alignementSousParties}`}
              style={decalageSousParties}
            >
              {partieAffichee.sousParties.map(({ id, label }) => {
                const estActif = actif.sousPartie === id
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      aria-current={estActif ? 'location' : undefined}
                      className={`block whitespace-nowrap rounded-full border px-3 py-1 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700 motion-reduce:transition-none ${
                        estActif
                          ? 'border-purple-600 bg-purple-100 text-purple-900 dark:border-purple-400 dark:bg-purple-900 dark:text-purple-100'
                          : 'border-purple-200 text-slate-700 hover:border-purple-400 hover:bg-purple-50 dark:border-purple-900 dark:text-slate-300 dark:hover:border-purple-600 dark:hover:bg-purple-950'
                      }`}
                    >
                      {label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </>
      )}
    </nav>
  )
}
