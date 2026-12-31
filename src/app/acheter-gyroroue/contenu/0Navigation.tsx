'use client'

import {
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'

type Lien = { id: string; label: string }
type Partie = Lien & {
  icone: string
  titre: string
  texte: string
  sousParties: Lien[]
}

const parties: Partie[] = [
  {
    id: 'acheter-neuf',
    label: 'Neuve',
    icone: '🛒',
    titre: 'J’achète neuf',
    texte: 'Vendeur, garantie, magasin ou en ligne.',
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
    titre: 'En occasion',
    texte: 'De l’annonce à la vente, en 5\u00a0étapes.',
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
    titre: 'La checklist',
    texte: 'Aide-mémoire pour l’achat d’occasion.',
    sousParties: [],
  },
]

type Actif = { partie: string | null; sousPartie: string | null }

// En haut de page, la barre affiche les 3 parcours en grandes cartes (avec
// `complement` en dessous) ; dès qu'elle se colle sous l'en-tête, elle passe
// en version compacte.
export default function NavigationAchat({
  complement,
}: {
  complement?: ReactNode
}) {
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
      className={`top-[65px] z-40 -mx-2 !mt-3 px-2 sm:-mx-4 sm:px-4 md:top-[81px] md:-mx-6 md:px-6 lg:-mx-8 lg:px-8 print:hidden ${
        compact
          ? 'sticky border-b border-brown-200 bg-white/95 shadow-sm backdrop-blur dark:border-brown-900 dark:bg-slate-900/95'
          : 'static'
      }`}
    >
      {!compact && (
        <>
          <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-3">
            {parties.map(({ id, icone, titre, texte }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="group flex h-full flex-col gap-2 rounded-2xl border border-brown-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-brown-500 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown-700 motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-brown-900 dark:bg-slate-900 dark:hover:border-brown-500"
                >
                  <span className="flex w-full items-center gap-1">
                    <span aria-hidden="true" className="text-2xl">
                      {icone}
                    </span>
                    <span className="text-base font-bold text-brown-900 dark:text-brown-200 md:text-lg">
                      {titre}
                    </span>
                    <span
                      aria-hidden="true"
                      className="ml-auto text-xl text-brown-700 transition-transform group-hover:translate-x-1 motion-reduce:transition-none dark:text-brown-300"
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
          {complement}
        </>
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
                    className={`flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-1 font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown-700 motion-reduce:transition-none ${
                      estActif
                        ? 'bg-brown-700 text-white dark:bg-brown-600'
                        : 'text-brown-900 hover:bg-brown-100 dark:text-brown-200 dark:hover:bg-brown-900'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="hidden text-base sm:inline"
                    >
                      {icone}
                    </span>
                    <span className="truncate text-sm md:text-base">
                      {label}
                    </span>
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
        </>
      )}
    </nav>
  )
}
