import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import Quote_financement from '@/src/components/molecules/Block_CallToAction'
import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

import { createClient } from '@/prismicio'
import Merci_Accueil from '@/src/app/mille-merci/contenu/Merci_0Accueil'
import RatingStars from '@/src/app/mille-merci/contenu/Merci_1RatingStars'
import PageMerci from '@/src/app/mille-merci/contenu/Merci_2Remercier'

export const metadata: Metadata = {
  title: 'Bonheur Sur Seine - Soutenir la chaîne',
  description:
    'Découvrez comment soutenir ce travail indépendant sur les gyroroues, monoroues, roues électriques. Exprimez-vous. Donnez votre avis sur le site et participez à l’aventure. Les tests et vidéos de Bonheur sur Seine sont gratuits et accessibles à toutes et à tous. ',
  alternates: {
    canonical: `${process.env.CLIENT_URL}/mille-merci`,
  },
}

export default async function Page() {
  const client = createClient()
  // const contact = await client.getSingle('contact').catch(() => notFound())
  const contactFriends = await client
    .getByType('amis_dans_contact')
    .catch(() => notFound())
  const sortedFriends = contactFriends.results.sort(
    (a, b) => a.data.rank! - b.data.rank!,
  )

  return (
    <div className="py-10 px-2 sm:px-4 md:px-6 lg:px-8">
      <TitrePageHeader
        eyebrow="MERCI LES COPAINS !!!"
        eyebrowColor="cyan"
        title="Soutenir Bonheur Sur Seine"
      />
      <p className="mx-auto max-w-5xl"></p>

      {/* ACCUEIL*/}
      <div className="mx-auto max-w-5xl scroll-mt-36 mb-6" id="accueil">
        <Merci_Accueil />
      </div>
      {/* BLOCK CTA*/}
      <div className="scroll-mt-36 my-6" id="soutien">
        <Quote_financement />
      </div>

      {/* BLOCK CTA*/}
      <div className="scroll-mt-36 my-6" id="tonavis">
        <RatingStars />
      </div>

      {/* BLOC REMERCIEMENT COPAINS*/}
      <div className="scroll-mt-36 mt-8" id="copains">
        <PageMerci friends={sortedFriends} />
      </div>
    </div>
  )
}
