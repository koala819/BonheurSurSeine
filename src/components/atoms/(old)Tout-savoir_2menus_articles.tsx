import Link from 'next/link'

const guides = [
  {
    href: '/apprendre-gyroroue',
    icon: '🎓',
    title: 'Apprendre',
    description:
      'Découvre comment une monoroue réagit, et suis une méthode pas à pas pour te lancer en toute confiance…',
    cta: 'Commencer l’apprentissage',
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
    icon: '✅',
    title: "L'essentiel pour bien démarrer",
    description: (
      <>
        Tout ce qu’il te faut avant de prendre la route : prépare ton 1
        <sup>er</sup> trajet sereinement, adopte les bons réflexes et équipe-toi
        comme il faut pour rouler en sécurité…
      </>
    ),
    cta: 'Prépare ton premier trajet',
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
    icon: '🧭',
    title: 'Bien choisir',
    description:
      'Tu hésites ? Tu ne sais pas par où commencer ? Fais le point sur tes besoins, explore les marques et compare les modèles pour choisir la roue faite pour toi…',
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
    icon: '🚀',
    title: 'Aller plus loin',
    description:
      'Maîtrise tous les secrets de ta roue : va plus loin dans ta pratique en explorant le fonctionnement de la batterie, du pneu, des suspensions et bien d’autres sujets…',
    cta: 'Approfondis tes connaissances',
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

export function ToutSavoirMenusArticlesB() {
  return (
    <section className="mx-auto mt-8 grid max-w-5xl gap-6 sm:grid-cols-2">
      {guides.map((guide) => (
        <article
          key={guide.href}
          className="group flex flex-col justify-between rounded-xl border border-gray-300 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-[1px] hover:border-cyan-500 hover:shadow-lg dark:border-slate-600 dark:bg-slate-900 dark:hover:border-sky-600"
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

            <div className="mt-3 border-t border-gray-100 pt-2 dark:border-slate-800">
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                Au programme :
              </p>
              <ul className="flex flex-wrap gap-1">
                {guide.sections.map((section) => (
                  <li key={section.href}>
                    <Link
                      href={section.href}
                      className="inline-flex items-center rounded-md bg-gray-100 px-1.5 py-0.5 text-xs font-medium text-gray-700 transition-colors hover:bg-cyan-50 hover:text-cyan-800 dark:bg-slate-800 dark:text-gray-200 dark:hover:bg-cyan-950 dark:hover:text-cyan-300"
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
    </section>
  )
}
