import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Articles sur la gyroroue | Bonheur Sur Seine',
  description:
    'Retrouvez tous les articles Bonheur Sur Seine pour apprendre, choisir, débuter et aller plus loin avec une gyroroue.',
  alternates: {
    canonical: `${process.env.CLIENT_URL}/articles-site`,
  },
}

const guides = [
  {
    href: '/apprendre-gyroroue',
    icon: '🛞',
    title: 'Apprendre',
    description:
      'Comprendre le fonctionnement de la gyroroue et découvrir une méthode progressive pour apprendre.',
    cta: 'Commencer l’apprentissage',
    sections: [
      { label: 'Fonctionnement', href: '/apprendre-gyroroue#cestquoi' },
      { label: 'Mes formations', href: '/apprendre-gyroroue#mes_formations' },
      { label: 'Tutoriel', href: '/apprendre-gyroroue#apprendre' },
      {
        label: '7 conseils pour réussir',
        href: '/apprendre-gyroroue#conseils',
      },
      { label: '7 pièges à éviter', href: '/apprendre-gyroroue#pièges' },
    ],
  },
  {
    href: '/debuter-gyroroue',
    icon: '✅',
    title: "L'essentiel",
    description:
      'Préparer tes premiers trajets, connaître les principales règles et rouler avec les bons équipements.',
    cta: 'Préparer son premier trajet',
    sections: [
      { label: 'Premier déballage', href: '/debuter-gyroroue#deballage' },
      { label: 'Le bon sens', href: '/debuter-gyroroue#bonsens' },
      { label: "L'assurance", href: '/debuter-gyroroue#assurance' },
      { label: 'Le Code de la route', href: '/debuter-gyroroue#code' },
      { label: "L'entretien", href: '/debuter-gyroroue#entretien' },
      { label: 'Les associations & groupes', href: '/debuter-gyroroue#asso' },
    ],
  },
  {
    href: '/choisir-gyroroue',
    icon: '🧭',
    title: 'Choisir',
    description:
      'Identifier tes besoins, découvrir les marques et comparer les modèles de monoroues électriques.',
    cta: 'Trouver sa roue',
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
    icon: '🔧',
    title: 'Aller plus loin',
    description:
      'Approfondir tes connaissances sur la batterie, le pneu, la suspension et la navigation.',
    cta: 'Explorer les articles',
    sections: [
      {
        label: "Comprendre la roue en un coup d'oeil",
        href: '/guide-utile-gyroroue#infocles',
      },
      { label: "Le p'tit Dico du Bonheur", href: '/guide-utile-gyroroue#dico' },
      { label: 'La batterie', href: '/guide-utile-gyroroue#batterie' },
      { label: 'Le pneu', href: '/guide-utile-gyroroue#pneu' },
      { label: 'La suspension', href: '/guide-utile-gyroroue#suspension' },
      { label: 'Trouver son chemin', href: '/guide-utile-gyroroue#navi' },
      { label: 'Savoir en vrac', href: '/guide-utile-gyroroue#vrac' },
      {
        label: 'Revente occasion',
        href: '/guide-utile-gyroroue#vente_occasion',
      },
    ],
  },
]

export default function Page() {
  return (
    <div className="px-4 py-10 sm:px-6 lg:px-8">
      <header className="mx-auto max-w-3xl text-left">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
          Guides & conseils
        </p>
        <h1>Tout savoir sur la gyroroue</h1>
        <p className="mt-2 max-w-2xl text-gray-600 dark:text-gray-300">
          Que tu découvres la gyroroue ou que tu souhaites progresser, commence
          ici ou accède directement à la rubrique adaptée à ta situation.
        </p>
      </header>

      <div className="mx-auto mt-8 grid max-w-5xl gap-6 sm:grid-cols-2">
        {guides.map((guide) => (
          <article
            key={guide.href}
            className="group flex flex-col justify-between rounded-xl border  bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-[1px]
            border-gray-300 hover:border-cyan-500 hover:shadow-lg
            dark:border-slate-600 dark:bg-slate-900 dark:hover:border-sky-600"
          >
            <div>
              <Link href={guide.href} className="block focus:outline-none">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="text-3xl">
                    {guide.icon}
                  </span>
                  <h2 className="my-0 text-xl font-bold transition-colors group-hover:text-cyan-700 dark:group-hover:text-cyan-300">
                    {guide.title}
                  </h2>
                </div>
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
                  {guide.description}
                </p>
              </Link>

              {/* Liste des sous-rubriques cliquables */}
              <div className="mt-3 border-t border-gray-100 pt-2 dark:border-slate-800">
                <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Au programme :
                </p>
                <ul className="flex flex-wrap gap-1">
                  {guide.sections.map((section) => (
                    <li key={section.href}>
                      <Link
                        href={section.href}
                        className="inline-flex items-center rounded-md bg-gray-100 px-2 py-1 text-sm font-medium text-gray-700 transition-colors hover:bg-cyan-50 hover:text-cyan-800 dark:bg-slate-800 dark:text-gray-200 dark:hover:bg-cyan-950 dark:hover:text-cyan-300"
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

            <div className="mt-6 pt-2">
              <Link
                href={guide.href}
                className="inline-flex items-center font-semibold text-cyan-700 transition-colors hover:text-cyan-800 dark:text-cyan-300 dark:hover:text-cyan-200"
              >
                {guide.cta} →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
