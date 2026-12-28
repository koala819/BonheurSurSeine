import {
  Compass,
  GraduationCap,
  HandCoins,
  Rocket,
  ShieldCheck,
} from 'lucide-react'

import Link from 'next/link'

const guides = [
  {
    href: '/apprendre-gyroroue',
    icon: GraduationCap,
    iconStyle:
      'bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:text-blue-300',
    accent: 'from-blue-500 to-sky-600',
    hoverGlow: 'group-hover:bg-blue-100/80 dark:group-hover:bg-blue-700/60',
    title: 'Apprendre',
    titleStyle: 'group-hover:text-blue-700 dark:group-hover:text-blue-300',
    sstitre: 'Maîtriser les bases',
    description:
      'Une méthode pas à pas pour apprivoiser ta roue et rouler en confiance…',
    cta: 'Démarre ton apprentissage',
    pgmStyle:
      'hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 dark:hover:bg-blue-950 dark:hover:text-blue-500 dark:hover:border-blue-800/60',
    sections: [
      { label: 'Les bases', href: '/apprendre-gyroroue#cestquoi' },
      { label: 'Mes formations', href: '/apprendre-gyroroue#mes_formations' },
      { label: 'Tutoriel vidéo', href: '/apprendre-gyroroue#apprendre' },
      {
        label: '7 conseils pour réussir',
        href: '/apprendre-gyroroue#conseils',
      },
      { label: '7 pièges à éviter', href: '/apprendre-gyroroue#pièges' },
    ],
  },
  {
    href: '/debuter-gyroroue',
    icon: ShieldCheck,
    iconStyle:
      'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
    accent: 'from-emerald-500 to-teal-600',
    hoverGlow:
      'group-hover:bg-emerald-100/80 dark:group-hover:bg-emerald-700/60',
    title: "L'essentiel pour bien démarrer",
    titleStyle:
      'group-hover:text-emerald-700 dark:group-hover:text-emerald-400',
    sstitre: 'Les indispensables',
    description: (
      <>
        Prépare ton 1<sup>er</sup> trajet, équipe-toi et adopte les bons
        réflexes avant de prendre la route…
      </>
    ),
    cta: 'Prépare ton premier trajet',
    pgmStyle:
      'hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 dark:hover:bg-emerald-950 dark:hover:text-emerald-500 dark:hover:border-emerald-800/60',
    sections: [
      { label: 'Premier déballage', href: '/debuter-gyroroue#deballage' },
      { label: 'Applications', href: '/debuter-gyroroue#applis' },
      { label: 'Powerpads', href: '/debuter-gyroroue#powerpads' },
      { label: 'Le bon sens', href: '/debuter-gyroroue#bonsens' },
      { label: 'Équipement', href: '/debuter-gyroroue#equipement' },
      { label: 'Assurance', href: '/debuter-gyroroue#assurance' },
      { label: 'Code de la route', href: '/debuter-gyroroue#code' },
      { label: 'Entretien', href: '/debuter-gyroroue#entretien' },
      { label: 'Les assos', href: '/debuter-gyroroue#asso' },
    ],
  },
  {
    href: '/choisir-gyroroue',
    icon: Compass,
    iconStyle:
      'bg-purple-100 text-purple-800 dark:bg-purple-950/70 dark:text-purple-300',
    accent: 'from-purple-500 to-purple-700',
    hoverGlow: 'group-hover:bg-purple-100/80 dark:group-hover:bg-purple-700/60',
    title: 'Bien choisir',
    titleStyle: 'group-hover:text-purple-800 dark:group-hover:text-purple-300',
    sstitre: 'Trouver la bonne roue',
    description:
      'Analyse tes besoins et compare les marques pour sélectionner la bonne roue…',
    cta: 'Choisis ta future roue',
    pgmStyle:
      'hover:bg-purple-50 hover:text-purple-800 hover:border-purple-200 dark:hover:bg-purple-950 dark:hover:text-purple-300 dark:hover:border-purple-800/60',
    sections: [
      { label: 'Le marché', href: '/choisir-gyroroue#marche' },
      { label: 'Les marques', href: '/choisir-gyroroue#marques' },
      {
        label: 'Les fabricants',
        href: '/choisir-gyroroue#marques-sitesweb',
      },
      { label: 'Les constructeurs', href: '/choisir-gyroroue#marques-infos' },
      { label: 'Identifier tes usages', href: '/choisir-gyroroue#besoins' },
      {
        label: '8 questions à se poser',
        href: '/choisir-gyroroue#8questions',
      },
      { label: 'Découvrir ton profil', href: '/choisir-gyroroue#quiz_profil' },
      { label: 'Comparer les modèles', href: '/choisir-gyroroue#comparer' },
    ],
  },
  {
    href: '/acheter-gyroroue',
    icon: HandCoins,
    iconStyle:
      'bg-brown-100 text-brown-800 dark:bg-brown-950/70 dark:text-brown-300',
    accent: 'from-brown-500 to-brown-700',
    hoverGlow: 'group-hover:bg-brown-100/80 dark:group-hover:bg-brown-700/60',
    title: 'Acheter une gyroroue',
    titleStyle: 'group-hover:text-brown-800 dark:group-hover:text-brown-300',
    sstitre: 'Les points à vérifier',
    description:
      'Neuf ou occasion : prépare ton achat et repère les points à vérifier.',
    cta: 'Prépare ton achat',
    pgmStyle:
      'hover:bg-brown-50 hover:text-brown-800 hover:border-brown-200 dark:hover:bg-brown-950 dark:hover:text-brown-300 dark:hover:border-brown-800/60',
    sections: [
      { label: 'Acheter neuf', href: '/acheter-gyroroue#acheter-neuf' },
      {
        label: 'Le vendeur',
        href: '/acheter-gyroroue#acheter-neuf-vendeur',
      },
      {
        label: 'La garantie',
        href: '/acheter-gyroroue#acheter-neuf-garantie',
      },
      {
        label: 'Où acheter',
        href: '/acheter-gyroroue#acheter-neuf-ou',
      },
      {
        label: 'Acheter d’occasion',
        href: '/acheter-gyroroue#acheter-occasion',
      },
      { label: 'L’annonce', href: '/acheter-gyroroue#annonce' },
      {
        label: 'Les questions à poser',
        href: '/acheter-gyroroue#questions-a-poser',
      },
      { label: 'La roue et la batterie', href: '/acheter-gyroroue#inspection' },
      { label: 'L’essai', href: '/acheter-gyroroue#essai' },
      {
        label: 'Attestation de vente',
        href: '/acheter-gyroroue#attestation-vente',
      },
      {
        label: 'Checklist',
        href: '/acheter-gyroroue#acheter-checklist-occasion',
      },
    ],
  },
  {
    href: '/guide-utile-gyroroue',
    icon: Rocket,
    iconStyle:
      'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
    accent: 'from-amber-500 to-orange-600',
    hoverGlow: 'group-hover:bg-orange-100/80 dark:group-hover:bg-orange-700/60',
    title: 'Aller plus loin',
    titleStyle: 'group-hover:text-amber-800 dark:group-hover:text-amber-300',
    sstitre: 'Guide pratique',
    description:
      'Explore les guides techniques : fonctionnement, batterie, pneu, suspensions bien d’autres sujets…',
    cta: 'Approfondis tes connaissances',
    pgmStyle:
      'hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200 dark:hover:bg-amber-950 dark:hover:text-amber-400 dark:hover:border-amber-800/60',
    sections: [
      {
        label: 'Fonctionnement',
        href: '/guide-utile-gyroroue#guide-infographies',
      },
      { label: 'Batterie', href: '/guide-utile-gyroroue#guide-batterie-titre' },
      {
        label: 'Autonomie',
        href: '/guide-utile-gyroroue#guide-batterie-tension-min',
      },
      { label: 'Pneu', href: '/guide-utile-gyroroue#guide-pneu-titre' },
      {
        label: 'Pression du pneu',
        href: '/guide-utile-gyroroue#guide-pneu-pression',
      },
      {
        label: 'Suspension',
        href: '/guide-utile-gyroroue#guide-suspension-titre',
      },
      {
        label: 'Réglages',
        href: '/guide-utile-gyroroue#guide-suspension-reglages',
      },
      { label: 'Applis GPS', href: '/guide-utile-gyroroue#guide-chemin-titre' },
      {
        label: 'Savoir en vrac',
        href: '/guide-utile-gyroroue#guide-vrac-titre',
      },
      {
        label: 'Euc.one',
        href: '/guide-utile-gyroroue#guide-vrac-eucone',
      },
    ],
  },
]

export function ToutSavoirMenusArticles() {
  return (
    <section className="mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-2">
      {guides.map((guide) => {
        const Icon = guide.icon

        return (
          <article
            key={guide.href}
            className={`group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-[1px] hover:shadow-lg dark:border-slate-700 dark:bg-slate-900 ${guide.href === '/guide-utile-gyroroue' ? 'sm:col-span-2' : ''}`}
          >
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${guide.accent}`}
            />
            <div
              className={`pointer-events-none absolute -right-12 -top-14 -z-10 h-40 w-40 rounded-full bg-slate-100/80 blur-2xl transition-colors dark:bg-slate-800/60 ${guide.hoverGlow}`}
            />

            <div className="flex flex-1 flex-col">
              <Link href={guide.href} className="block focus:outline-none">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${guide.iconStyle}`}
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.8} />
                  </span>
                  <span>
                    <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                      {guide.sstitre}
                    </span>

                    <h2
                      className={`my-0 text-xl font-bold tracking-tight text-slate-900 transition-colors dark:text-slate-100 ${guide.titleStyle}`}
                    >
                      {guide.title}
                    </h2>
                  </span>
                </div>
                <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
                  {guide.description}
                </p>
              </Link>

              <div className="mt-2 border-t border-slate-100 pt-3 dark:border-slate-700">
                <p className="mb-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                  Au programme :
                </p>
                <ul className="flex flex-wrap gap-1.5">
                  {guide.sections.map((section) => (
                    <li key={section.href}>
                      <Link
                        href={section.href}
                        className={`inline-flex items-center rounded-lg border border-slate-200/80 bg-slate-50 px-1.5 py-0.5 text-[0.7rem] font-medium text-slate-600 transition-colors  dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 ${guide.pgmStyle}`}
                      >
                        <span aria-hidden="true" className="mr-0 text-[10px]">
                          🔸
                        </span>
                        {section.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-2 border-t border-slate-100 pt-2 dark:border-slate-800">
              <Link
                href={guide.href}
                className={`inline-flex items-center gap-2 font-semibold  transition-colors ${guide.titleStyle}`}
              >
                {guide.cta}
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            </div>
          </article>
        )
      })}
    </section>
  )
}
