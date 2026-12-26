import type { Metadata } from 'next'

import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

import PlanDuSiteClient from '@/src/app/plan-du-site/contenu/XPlan_du_site'

export const metadata: Metadata = {
  title: 'Rechercher dans le site Bonheur Sur Seine',
  description:
    'Plan du Site : Pour tout voir en un coup d’oeil. Accédez aux pages de Bonheur sur Seine : apprendre la gyroroue, choisir un modèle, consulter les tests et accéder aux guides pratiques. ',
  alternates: {
    canonical: `${process.env.CLIENT_URL}/plan-du-site`,
  },
}
export default function Page() {
  return (
    <div className="py-10 px-2 sm:px-4 md:px-6 lg:px-8">
      <TitrePageHeader
        eyebrow="Navigation"
        eyebrowColor="cyan"
        title="Plan du site"
      />
      <p className="mx-auto max-w-5xl text-gray-700 dark:text-gray-300">
        Navigation, recherche & accès rapides à toutes les rubriques du site
        Bonheur Sur Seine.
      </p>

      <div className="space-y-8">
        <PlanDuSiteClient />
      </div>

      {/* 🧑‍💻 À propos */}
      <section
        className="max-w-6xl mx-auto mt-6 bg-cyan-50 border border-cyan-100 rounded-2xl p-6 md:p-8 shadow-sm dark:bg-cyan-950/40 dark:border-cyan-800"
        id="projet"
      >
        <h2 className="text-2xl font-semibold mb-2">🧑‍💻 À propos</h2>
        <p className="text-sm text-justify">
          <strong>Bonheur Sur Seine </strong>est un site indépendant dédié à la
          gyroroue (aussi appelée monoroue, roue électrique, ou monocycle
          électrique. En anglais, elle est souvent désignée par l&apos;acronyme
          EUC, qui signifie Electric Unicycle.) et à la mobilité électrique.
          <br />
          Tu y trouveras guides, tests, retours d&apos;expérience, conseils
          pratiques et les bases indispensables pour apprendre, débuter,
          choisir, acheter, entretenir et rouler sereinement en France.
        </p>
        <p className="mt-3 text-sm text-justify">
          Pour contribuer, participer et soutenir mon travail, soutiens-moi sur
          Tipeee ou Patreon. Sans toi, le projet ne pourra pas continuer. Tu
          peux aussi rejoindre la communauté sur le serveur Discord.
        </p>
      </section>
    </div>
  )
}
