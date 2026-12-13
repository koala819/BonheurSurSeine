import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { BonheurScoreProps } from '@/src/types/models'

import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

import { createClient } from '@/prismicio'
import { BonheurScore1 } from '@/src/app/BonheurScore/contenu/BonheurScore_1-intro'
import { BonheurScore2 } from '@/src/app/BonheurScore/contenu/BonheurScore_2-reviews'

export const metadata: Metadata = {
  title:
    "Gyroroue – Tests et reviews BonheurScore (vidéos, conseils d'achat, et reviews de mobilité urbaine)",
  description:
    'Consultez mes tests et mes avis des différents modèles de gyroroues, monoroues, roues électriques : évaluations détaillées, avis, comparatifs des marques et des modèles, photos et vidéos YouTube pour faire son choix. Comparez les marques et les modèles, et trouvez celui adapté à votre usage grâce au BonheurScore. ',
  alternates: {
    canonical: `${process.env.CLIENT_URL}/BonheurScore`,
  },
}

export default async function Page() {
  const client = createClient()
  try {
    let allGyroroues: BonheurScoreProps[] = []
    let page = 1
    let hasMorePages = true

    while (hasMorePages) {
      const gyroroues = await client.getByType('gyroroue', {
        orderings: {
          field: 'my.gyroroue.date',
          direction: 'desc',
        },
        page,
        pageSize: 100, // Maximum autorisé par Prismic
      })

      allGyroroues = [...allGyroroues, ...gyroroues.results]

      // Vérifier s'il y a plus de pages
      hasMorePages = gyroroues.next_page !== null
      page++
    }

    return (
      <div className="py-10 px-2 sm:px-4 md:px-6 lg:px-8">
        <TitrePageHeader
          eyebrow="Tests & Reviews"
          eyebrowColor="fuchsia"
          title="BonheurScore"
        />
        <p className="mx-auto max-w-5xl text-left leading-relaxed text-slate-700 dark:text-slate-300">
          Découvre les meilleures gyroroues du marché grâce à mes essais en{' '}
          <Link
            href="https://www.youtube.com/c/BonheursurSeine"
            target="_blank"
            className="link-style font-bold decoration-fuchsia-300 underline-offset-2 hover:text-fuchsia-600 dark:hover:text-fuchsia-200
             text-fuchsia-700 dark:text-fuchsia-300"
          >
            vidéos YouTube
          </Link>
          . Chaque reviews est accompagnée d&apos;une fiche qui rassemble mon
          avis, mon retours d’expérience et une note globale.
        </p>

        <div>
          <BonheurScore1 gyroroues={allGyroroues} />

          <BonheurScore2 gyroroues={allGyroroues} />
        </div>
      </div>
    )
  } catch (error) {
    notFound()
  }
}
