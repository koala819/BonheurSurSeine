'use client'

import Link from 'next/link'

const sections = [
  {
    title: 'Accueil',
    items: [
      { label: '🏠 Présentation', href: '/' },
      { label: 'ℹ️ Le projet', href: '/#projet' },
      {
        label: '📹 Chaîne YouTube',
        href: 'https://www.youtube.com/@BonheurSurSeine',
        isExternal: true,
      },
      {
        label: '📷 Instagram',
        href: 'https://www.instagram.com/bonheursurseine/',
        isExternal: true,
      },
    ],
  },
  {
    title: 'BonheurScore',
    items: [
      { label: "⭐ C'est quoi le BonheurScore ?", href: '/BonheurScore' },
      {
        label: '📅 Mes Tests et mes Reviews',
        href: '/BonheurScore#liste-tests',
      },
    ],
  },
  {
    title: 'Vidéos YouTube',
    items: [{ label: '📺 Toutes mes vidéos YouTube', href: '/videos-youtube' }],
  },
  {
    title: 'Profiter des Codes Promo',
    items: [
      { label: '🛒 Boutiques & Partenaires', href: '/codes-promo' },
      {
        label: '🏷️ Codes promo & Réductions',
        href: '/codes-promo#grille_partenaires',
      },
    ],
  },
  {
    title: 'Tout savoir sur la gyroroue',
    items: [
      {
        label: '📚 Tout savoir sur la gyroroue',
        href: '/tout-savoir-gyroroue',
      },
    ],
  },
  {
    title: 'Boîte à idées',
    items: [
      { label: '💡 Proposer une idée', href: '/boite-a-idees#proposition' },
      { label: '🗳️ Participer', href: '/boite-a-idees#parcourir' },
    ],
  },
  {
    title: "Le p'tit Dico du Bonheur",
    items: [
      {
        label: "📖 Le p'tit Dico du Bonheur",
        href: '/le-petit-dico-bonheur',
      },
    ],
  },
  {
    title: 'Apprendre la gyroroue',
    items: [
      {
        label: '🚀 Fonctionnement',
        href: '/apprendre-gyroroue#cestquoi',
      },
      {
        label: '👉 Mes Formations',
        href: '/apprendre-gyroroue#mes_formations',
      },
      {
        label: '🎓 Mon Tutoriel vidéo',
        href: '/apprendre-gyroroue#apprendre',
      },
      {
        label: '💡 7 conseils pratiques pour apprendre',
        href: '/apprendre-gyroroue#conseils',
      },
      {
        label: '⚠️ 7 pièges à éviter',
        href: '/apprendre-gyroroue#pièges',
      },
    ],
  },
  {
    title: 'Choisir sa gyroroue',
    items: [
      { label: '🧭 Le marché', href: '/choisir-gyroroue#marche' },
      {
        label: '🏙️ Le marché - Centre-Ville',
        href: '/choisir-gyroroue#marche-centre-ville',
      },
      {
        label: '🛣️ Le marché - Agglomération',
        href: '/choisir-gyroroue#marche-agglomeration',
      },
      {
        label: '⛰️ Le marché - Loisir',
        href: '/choisir-gyroroue#marche-loisir',
      },
      {
        label: '🛞 Les principales marques',
        href: '/choisir-gyroroue#marques',
      },
      {
        label: '🌍 Un marché de niche',
        href: '/choisir-gyroroue#marques-niche',
      },
      {
        label: '🏭 Les fabricants',
        href: '/choisir-gyroroue#marques-sitesweb',
      },
      {
        label: '🆕 Infos constructeurs',
        href: '/choisir-gyroroue#marques-infos',
      },
      {
        label: '👉 Faire son choix',
        href: '/choisir-gyroroue#besoins',
      },
      {
        label: '📋 Les critères de choix',
        href: '/choisir-gyroroue#criteres-choix',
      },
      {
        label: '❓ 8 questions à se poser',
        href: '/choisir-gyroroue#8questions',
      },
      {
        label: '🎯 Quiz : découvre ton profil',
        href: '/choisir-gyroroue#quiz_profil',
      },
      { label: '🪄 Comparer les modèles', href: '/choisir-gyroroue#comparer' },
      {
        label: '➡️ Comparer : pas si simple',
        href: '/choisir-gyroroue#comparer-complexe',
      },
      {
        label: '🔍 EUC Finder',
        href: '/choisir-gyroroue#comparer-eucfinder',
      },
    ],
  },
  {
    title: 'Acheter sa gyroroue',
    items: [
      { label: '🛒 Acheter neuf', href: '/acheter-gyroroue#acheter-neuf' },
      {
        label: '🛒 Acheter neuf - le bon vendeur',
        href: '/acheter-gyroroue#acheter-neuf-vendeur',
      },
      {
        label: '🛒 Acheter neuf - la garantie',
        href: '/acheter-gyroroue#acheter-neuf-garantie',
      },
      {
        label: '🛒 Acheter neuf - où acheter',
        href: '/acheter-gyroroue#acheter-neuf-ou',
      },
      {
        label: "🛒 Acheter neuf - à l'étranger",
        href: '/acheter-gyroroue#acheter-neuf-marques',
      },
      {
        label: '🔎 Acheter d’occasion',
        href: '/acheter-gyroroue#acheter-occasion',
      },
      { label: '🔎 Occasion - l’annonce', href: '/acheter-gyroroue#annonce' },
      {
        label: '🔎 Occasion - les questions à poser',
        href: '/acheter-gyroroue#questions-a-poser',
      },
      {
        label: '🔎 Occasion - inspecter la roue',
        href: '/acheter-gyroroue#inspection',
      },
      {
        label: '🔎 Occasion - la batterie',
        href: '/acheter-gyroroue#batterie',
      },
      { label: '🔎 Occasion - l’essai', href: '/acheter-gyroroue#essai' },
      { label: '🔎 Occasion - la vente', href: '/acheter-gyroroue#vente' },
      {
        label: '📄 Attestation de vente',
        href: '/acheter-gyroroue#attestation-vente',
      },
      {
        label: '📋 Checklist achat d’occasion',
        href: '/acheter-gyroroue#acheter-checklist-occasion',
      },
    ],
  },
  {
    title: "L'essentiel pour débuter",
    items: [
      {
        label: '📖 6 thèmes incontournables',
        href: '/debuter-gyroroue#debuter-p6-sommaire',
      },
      {
        label: '📦 Déballage - présentation',
        href: '/debuter-gyroroue#deballage',
      },
      {
        label: '📦 Déballage - applications mobiles',
        href: '/debuter-gyroroue#applis',
      },
      {
        label: '📦 Déballage - powerpads',
        href: '/debuter-gyroroue#powerpads',
      },
      {
        label: '🧠 Le bon sens - présentation',
        href: '/debuter-gyroroue#bonsens',
      },
      {
        label: '🧠 Le bon sens - équipement',
        href: '/debuter-gyroroue#equipement',
      },
      {
        label: "🛡️ L'assurance - présentation",
        href: '/debuter-gyroroue#assurance',
      },
      {
        label: "🛡️ L'assurance - à retenir",
        href: '/debuter-gyroroue#assurance-a-retenir',
      },
      {
        label: "🛡️ L'assurance - en cas d'accident ?",
        href: '/debuter-gyroroue#assurance-accident',
      },
      {
        label: "🛡️ L'assurance - budget",
        href: '/debuter-gyroroue#assurance-budget',
      },
      {
        label: '🚦 Code de la route - présentation',
        href: '/debuter-gyroroue#code',
      },
      {
        label: '🚦 Code de la route - circulation',
        href: '/debuter-gyroroue#code-circulation',
      },
      {
        label: '🚦 Code de la route - équipement',
        href: '/debuter-gyroroue#code-equipement',
      },
      {
        label: '🚦 Code de la route - casque',
        href: '/debuter-gyroroue#code-casque',
      },
      {
        label: '🚦 Code de la route - Sécurité Routière',
        href: '/debuter-gyroroue#code-ressources',
      },
      {
        label: '🛠️ Entretien - présentation',
        href: '/debuter-gyroroue#entretien',
      },
      {
        label: '🛠️ Entretien - les bons réflexes',
        href: '/debuter-gyroroue#entretien-reflexes',
      },
      {
        label: '🛠️ Entretien - préserver la batterie',
        href: '/debuter-gyroroue#entretien-batterie',
      },
      {
        label: '🛠️ Entretien - recharger en sécurité',
        href: '/debuter-gyroroue#entretien-recharge',
      },
      {
        label: '💬 Les assos - présentation',
        href: '/debuter-gyroroue#asso',
      },
      {
        label: '💬 Les assos - le salon Discord',
        href: '/debuter-gyroroue#asso-discord',
      },
      {
        label: "💬 Les assos - l'ANUMME",
        href: '/debuter-gyroroue#asso-anumme',
      },
      {
        label: '💬 Les assos - la carte',
        href: '/debuter-gyroroue#asso-carte',
      },
    ],
  },
  {
    title: 'Aller plus loin',
    items: [
      {
        label: '👁️ À explorer : infographies',
        href: '/guide-utile-gyroroue#guide-infographies',
      },
      {
        label: '📋 À explorer : tous les thèmes',
        href: '/guide-utile-gyroroue#guide-sommaire-tuiles',
      },
      {
        label: '🔋 Batterie - présentation',
        href: '/guide-utile-gyroroue#guide-batterie-titre',
      },
      {
        label: '🔋 Batterie - fonctionnement',
        href: '/guide-utile-gyroroue#guide-batterie-fonction',
      },
      {
        label: '🔋 Batterie - tensions min des cellules',
        href: '/guide-utile-gyroroue#guide-batterie-tension-min',
      },
      {
        label: '🔋 Batterie - types de cellules',
        href: '/guide-utile-gyroroue#guide-batterie-cellules',
      },
      {
        label: '🛞 Pneu - présentation',
        href: '/guide-utile-gyroroue#guide-pneu-titre',
      },
      {
        label: '🛞 Pneu - types de pneus',
        href: '/guide-utile-gyroroue#guide-pneu-types',
      },
      {
        label: '🛞 Pneu - pression',
        href: '/guide-utile-gyroroue#guide-pneu-pression',
      },
      {
        label: '🛞 Pneu - entretien et changement',
        href: '/guide-utile-gyroroue#guide-pneu-changement',
      },
      {
        label: '🦿 Suspension - choix et conseils',
        href: '/guide-utile-gyroroue#guide-suspension-titre',
      },
      {
        label: '🦿 Suspension - principaux éléments',
        href: '/guide-utile-gyroroue#guide-suspension-elements',
      },
      {
        label: '🦿 Suspension - idées reçues',
        href: '/guide-utile-gyroroue#guide-suspension-erreurs',
      },
      {
        label: '🦿 Suspension - réglages',
        href: '/guide-utile-gyroroue#guide-suspension-reglages',
      },
      {
        label: '🛣️ Se déplacer - applis GPS & cartes',
        href: '/guide-utile-gyroroue#guide-chemin-titre',
      },
      {
        label: '😉 Savoir en vrac - présentation',
        href: '/guide-utile-gyroroue#guide-vrac-titre',
      },
      {
        label: '😉 Estimer son autonomie',
        href: '/guide-utile-gyroroue#guide-vrac-eucone',
      },
      {
        label: "😉 Mode d'emploi IQlight V2",
        href: '/guide-utile-gyroroue#guide-vrac-iqlight',
      },
      {
        label: '🚧 Savoir en vrac - en construction',
        href: '/guide-utile-gyroroue#guide-vrac-construction',
      },
    ],
  },
  {
    title: 'Soutenir Bonheur Sur Seine',
    items: [
      {
        label: '📖 Présentation du soutien',
        href: '/mille-merci#accueil',
      },
      {
        label: '💝 Soutenir le projet',
        href: '/mille-merci#soutien',
      },
      {
        label: '💲 Soutenir sur Tipeee',
        href: 'https://fr.tipeee.com/bonheur-sur-seine',
        isExternal: true,
      },
      {
        label: '💲 Soutenir sur Patreon',
        href: 'https://www.patreon.com/c/BonheursurSeine',
        isExternal: true,
      },
      {
        label: '🌐 Rejoindre le Discord',
        href: 'https://discord.com/invite/Jhgw7C96Jf',
        isExternal: true,
      },
      {
        label: '💬 Donner ton avis',
        href: '/mille-merci#tonavis',
      },
      { label: '🙏 Remerciements', href: '/mille-merci#copains' },
    ],
  },
  {
    title: 'Autres informations',
    items: [
      { label: '⚖️ Mentions légales', href: '/mentions' },
      { label: '🗺️ Plan du site', href: '/plan-du-site' },
      { label: 'ℹ️ À propos du site', href: '/plan-du-site#projet' },
      {
        label: '#️⃣ Plan du site XML (Sitemap)',
        href: '/sitemap.xml',
      },
    ],
  },
]

export default function Page() {
  return (
    <div className="space-y-8">
      {/* 🔍 Recherche Google sur tout le site */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          const q = e.currentTarget.query.value.trim()
          if (q)
            window.open(
              `https://www.google.com/search?q=site:bonheursurseine.com+${encodeURIComponent(q)}`,
              '_blank',
            )
        }}
        className="max-w-2xl mx-auto my-8"
      >
        <input
          type="search"
          name="query"
          placeholder="🔍 Rechercher sur tout le site via Google..."
          className="w-full border rounded-lg px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-cyan-300 dark:bg-gray-900 dark:border-gray-700 dark:text-white"
        />
      </form>

      {/* 🧭 Sections du plan du site */}
      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {sections.map((section) => (
          <div key={section.title} className="space-y-2 sm:mb-5">
            <h2 className="text-2xl font-semibold mb-1 border-b pb-1 border-gray-300 dark:border-gray-700">
              {section.title}
            </h2>
            <ul className="ml-3 list-disc list-inside -space-y-0.5">
              {section.items.map((it) => (
                <p key={it.label} className="text-base">
                  <Link
                    href={it.href}
                    target="_blank"
                    className="text-cyan-700 hover:underline dark:text-cyan-300/80"
                  >
                    {it.label}
                  </Link>
                </p>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  )
}
