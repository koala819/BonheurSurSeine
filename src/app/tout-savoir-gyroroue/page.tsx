import type { Metadata } from 'next'
import Link from 'next/link'

import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

import { ToutSavoirPageYtbe } from '@/src/app/tout-savoir-gyroroue/contenu/Tout-savoir_1page-ytbe'
import { ToutSavoirMenusArticles } from '@/src/app/tout-savoir-gyroroue/contenu/Tout-savoir_2menus_articles'
import { ToutSavoirPageDico } from '@/src/app/tout-savoir-gyroroue/contenu/Tout-savoir_2menus_dico'

export const metadata: Metadata = {
  title: 'Gyroroue – Tout savoir sur la gyroroue',
  description:
    'Retrouvez tous les articles Bonheur Sur Seine pour apprendre, choisir, débuter et devenir un expert passionné.',
  alternates: {
    canonical: `${process.env.CLIENT_URL}/articles-site`,
  },
}

export default function Page() {
  return (
    <div className="py-10 px-2 sm:px-4 md:px-6 lg:px-8">
      <TitrePageHeader
        eyebrow="Guides & conseils"
        eyebrowColor="cyan"
        title="Tout savoir sur la gyroroue"
      />
      <p className="mx-auto max-w-5xl text-left">
        Nouveau dans l&apos;univers de la gyroroue ou déjà en selle, laisse-toi
        guider au fil des étapes ou choisis simplement la rubrique qui te
        concerne.
      </p>

      <ToutSavoirPageYtbe />

      <ToutSavoirMenusArticles />

      <ToutSavoirPageDico />

      <div className="my-6"></div>

      <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 p-5 text-amber-950 shadow-sm dark:border-amber-800 dark:from-amber-950 dark:via-orange-950 dark:to-amber-900 dark:text-amber-100 sm:p-6">
        <h3 className="mb-1 mt-0 text-xl font-bold">
          ❤️ Enjoy, et n&apos;hésite pas{' '}
          <Link
            href="/mille-merci#tonavis"
            className="link-style hover:text-yellow-800 hover:dark:text-yellow-400 underline"
          >
            à me dire ce que tu en penses…
          </Link>
        </h3>
        <p className="my-0 text-sm sm:text-base font-semibold">
          Cela m&apos;encourage énormément&nbsp;!
        </p>
        <p className="mb-0 mt-4 border-t border-amber-200 pt-4 text-sm dark:border-amber-800 sm:text-base font-semibold">
          Et comme dit mon papa&nbsp;: &laquo;&nbsp;
          <i>Ce sont les bons clients qui font les bonnes maisons</i>
          &nbsp;!&nbsp;&raquo;
        </p>
      </div>
    </div>
  )
}
