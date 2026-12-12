import { Compass, GraduationCap, Rocket, ShieldCheck } from 'lucide-react'

import Link from 'next/link'

const guides = [
  {
    href: '/apprendre-gyroroue',
    icon: GraduationCap,
    iconStyle:
      'bg-cyan-100 text-cyan-800 dark:bg-cyan-950/70 dark:text-cyan-300',
    accent: 'from-cyan-500 to-sky-600',
    title: 'Apprendre',
    titleStyle: 'group-hover:text-cyan-700 dark:group-hover:text-cyan-300',
    sstitre: 'Maîtriser les bases',
    description:
      'Découvre comment une monoroue réagit, et suis une méthode pas à pas pour te lancer en toute confiance…',
    cta: 'Démarre ton apprentissage',
    pgmStyle:
      'hover:bg-cyan-50 hover:text-cyan-700 hover:border-cyan-200 dark:hover:bg-cyan-950 dark:hover:text-cyan-500 dark:hover:border-cyan-800/60',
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
    title: "L'essentiel pour bien démarrer",
    titleStyle:
      'group-hover:text-emerald-700 dark:group-hover:text-emerald-400',
    sstitre: 'Les indispensables',
    description: (
      <>
        Tout ce qu’il te faut avant de prendre la route : prépare ton 1
        <sup>er</sup> trajet sereinement, adopte les bons réflexes et équipe-toi
        comme il faut pour rouler en sécurité…
      </>
    ),
    cta: 'Prépare ton premier trajet',
    pgmStyle:
      'hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 dark:hover:bg-emerald-950 dark:hover:text-emerald-500 dark:hover:border-emerald-800/60',
    sections: [
      { label: 'Premier déballage', href: '/debuter-gyroroue#deballage' },
      { label: 'Les applications', href: '/debuter-gyroroue#applis' },
      { label: 'Les powerpads', href: '/debuter-gyroroue#powerpads' },
      { label: 'Le bon sens', href: '/debuter-gyroroue#bonsens' },
      { label: "L'équipement", href: '/debuter-gyroroue#equipement' },
      { label: "L'assurance", href: '/debuter-gyroroue#assurance' },
      { label: 'Le Code de la route', href: '/debuter-gyroroue#code' },
      { label: "L'entretien", href: '/debuter-gyroroue#entretien' },
      { label: 'Les assos', href: '/debuter-gyroroue#asso' },
    ],
  },
  {
    href: '/choisir-gyroroue',
    icon: Compass,
    iconStyle:
      'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300',
    accent: 'from-indigo-500 to-blue-600',
    title: 'Bien choisir',
    titleStyle: 'group-hover:text-indigo-700 dark:group-hover:text-indigo-400',
    sstitre: 'Guide d’achat',
    description:
      'Tu hésites ? Tu ne sais pas par où commencer ? Fais le point sur tes besoins, explore les marques et compare les modèles pour choisir la roue faite pour toi…',
    cta: 'Choisis ta future roue',
    pgmStyle:
      'hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 dark:hover:bg-indigo-950 dark:hover:text-indigo-500 dark:hover:border-indigo-800/60',
    sections: [
      { label: 'Le marché', href: '/choisir-gyroroue#marche' },
      { label: 'Les principales marques', href: '/choisir-gyroroue#marques' },
      { label: 'Les constructeurs', href: '/choisir-gyroroue#infos' },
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
    href: '/guide-utile-gyroroue',
    icon: Rocket,
    iconStyle:
      'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
    accent: 'from-amber-500 to-orange-600',
    title: 'Aller plus loin',
    titleStyle: 'group-hover:text-amber-800 dark:group-hover:text-amber-600',
    sstitre: 'Guide pratique',
    description:
      'Maîtrise tous les secrets de ta roue : va plus loin dans ta pratique en explorant le fonctionnement de la batterie, du pneu, des suspensions et bien d’autres sujets…',
    cta: 'Approfondis tes connaissances',
    pgmStyle:
      'hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200 dark:hover:bg-amber-950 dark:hover:text-amber-400 dark:hover:border-amber-800/60',
    sections: [
      {
        label: 'Découvrir les limites',
        href: '/guide-utile-gyroroue#infocles',
      },
      { label: 'La batterie', href: '/guide-utile-gyroroue#batterie' },
      { label: "L'autonomie", href: '/guide-utile-gyroroue#cells' },
      { label: 'Le pneu', href: '/guide-utile-gyroroue#pneu' },
      {
        label: 'Gonfler son pneu',
        href: '/guide-utile-gyroroue#pneu_pression',
      },
      { label: 'La suspension', href: '/guide-utile-gyroroue#suspension' },
      {
        label: 'Les réglages',
        href: '/guide-utile-gyroroue#suspension_reglages',
      },
      { label: 'Trouver son chemin', href: '/guide-utile-gyroroue#navi' },
      { label: 'Savoir en vrac', href: '/guide-utile-gyroroue#vrac' },
      {
        label: "Calculer l'autonomie",
        href: '/guide-utile-gyroroue#estimer_autonomie',
      },
      {
        label: "Achat/vente d'occasion",
        href: '/guide-utile-gyroroue#vente_occasion',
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
            className="group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-[1px] hover:shadow-lg dark:border-slate-700 dark:bg-slate-900"
          >
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${guide.accent}`}
            />
            <div className="pointer-events-none absolute -right-12 -top-14 -z-10 h-40 w-40 rounded-full bg-slate-100/80 blur-2xl transition-colors group-hover:bg-cyan-100/80 dark:bg-slate-800/60 dark:group-hover:bg-cyan-950/50" />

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

              <div className="mt-5 border-t border-slate-100 pt-3 dark:border-slate-800">
                <p className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                  Au programme :
                </p>
                <ul className="flex flex-wrap gap-1.5">
                  {guide.sections.map((section) => (
                    <li key={section.href}>
                      <Link
                        href={section.href}
                        className={`inline-flex items-center rounded-lg border border-slate-200/80 bg-slate-50 px-1.5 py-0.5 text-[0.7rem] font-medium text-slate-600 transition-colors  dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 ${guide.pgmStyle}`}
                      >
                        <span aria-hidden="true" className="mr-1 text-[10px]">
                          🔸
                        </span>
                        {section.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-2 dark:border-slate-800">
              <Link
                href={guide.href}
                className="inline-flex items-center gap-2 font-semibold text-cyan-800 transition-colors group-hover:text-cyan-600 dark:text-cyan-300 dark:group-hover:text-cyan-200"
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
