import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

import { createClient } from '@/prismicio'
import Acces_MEWfr from '@/src/app/codes-promo/contenu/CodePromo_1MEWfr'
//import Boutiq_Temp from '@/src/app/codes-promo/contenu/CodePromo_2boutiq_temp'
import Grille_Part from '@/src/app/codes-promo/contenu/CodePromo_3grille_partenaires'

export const metadata: Metadata = {
  title:
    'Bonheur Sur Seine – Codes Promo (Offres Partenaires et Réductions Exclusives)',
  description:
    'Retrouvez les codes promo, les offres et les promotions exclusives des partenaires de Bonheur Sur Seine pour acheter une gyroroue ou des accessoires de monoroue électrique.',
  alternates: {
    canonical: `${process.env.CLIENT_URL}/codes-promo`,
  },
}

export default async function Page() {
  const client = createClient()
  const promos = await client.getByType('promo').catch(() => notFound())
  const sortedPromos = promos.results.sort(
    (a, b) => a.data.rank! - b.data.rank!,
  )

  return (
    <div className="py-10 px-2 sm:px-4 md:px-6 lg:px-8">
      <TitrePageHeader
        eyebrow="Codes promo & offres partenaires"
        eyebrowColor="lime"
        title="Profite d’offres exclusives !"
      />

      <p className="mx-auto max-w-5xl text-left">
        Retrouve ici tous les{' '}
        <strong className="text-lime-600 dark:text-lime-300">
          codes promo exclusifs
        </strong>{' '}
        négociés avec les partenaires de la chaîne Bonheur sur Seine.
        <br />
        Parfait pour acheter sereinement sa gyroroue, s&apos;équiper en
        accessoires de mobilité électrique et{' '}
        <strong className="text-lime-600 dark:text-lime-300">
          profiter de réductions
        </strong>{' '}
        dans des boutiques spécialisées{' '}
        <strong className="text-lime-600 dark:text-lime-300">
          tout en soutenant la chaîne&nbsp;!
        </strong>
        &nbsp;😁
      </p>

      <section className="my-6">
        {/* Capsule MyEwheel France */}
        <div className="md:mx-4 my-4">
          <Acces_MEWfr />
        </div>

        {/* Capsule Vente Temporaire */}
        {/*
        <div className="md:mx-4 mb-12">
          <Boutiq_Temp endDate="2026-12-31T23:59:59" />
        </div>
        */}

        {/* Grille de promos partenaires */}
        <div
          className="mt-4 md:mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-2 md:gap-3 lg:gap-5 scroll-mt-36"
          id="grille_partenaires"
        >
          {sortedPromos.map((promo: any, id: number) => (
            <div key={id}>
              <Grille_Part
                key={id}
                name={promo.data.name}
                logo={promo.data.logo.url}
                logo_mode_sombre={promo.data.logo_mode_sombre.url}
                alt={promo.data.logo.alt}
                website={promo.data.website}
                description={promo.data.description}
                code={promo.data.code}
                montant={promo.data.montant}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
