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
      <div className="yellowBlock">
        <h3>
          ❤️ Enjoy, et n&apos;hésite pas{' '}
          <Link
            href="/mille-merci#tonavis"
            className="link-style hover:text-yellow-800 hover:dark:text-yellow-400 underline"
          >
            à me dire ce que tu en penses…
          </Link>{' '}
          <br />
          Cela m&apos;encourage énormément&nbsp;!
          <br />
          Et comme dit mon papa&nbsp;: &laquo;&nbsp;
          <i>Ce sont les bons clients qui font les bonnes maisons</i>
          &nbsp;!&nbsp;&raquo;
        </h3>
      </div>
    </div>
  )
}
