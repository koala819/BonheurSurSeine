import type { Metadata } from 'next'

import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

export const metadata: Metadata = {
  title: 'Gyroroue – Comment fonctionne une monoroue électrique ?',
  description:
    'Guide et Infos Pratiques. Comprenez le fonctionnement de votre monoroue électrique et découvrez des conseils pratiques sur les réglages, la batterie, les pneus, la suspension et l’entretien. Devenez expert et roulez en toute confiance ! ',
  alternates: {
    canonical: `${process.env.CLIENT_URL}/guide-utile-gyroroue`,
  },
}

export default function Page() {
  return (
    <div className="py-10 px-2 sm:px-4 md:px-6 lg:px-8">
      <TitrePageHeader eyebrow="Guide pratique" title="Aller plus loin" />
      <p className="mx-auto max-w-5xl text-left">{/**/}</p>
      {/*************************************/}
      <div className="mt-0 mb-0 flex flex-col md:flex-row items-center gap-x-2 gap-y-0">
        <aside className="md:w-1/2 space-y-1">
          <p className="text-left mt-0 mb-0">
            Ce <strong>guide complet</strong> sur la gyroroue contient des{' '}
            <strong>infos pratiques</strong> et des conseils{' '}
            <strong>pour bien utiliser ta roue</strong>&nbsp;: fonctionnement,
            entretien, autonomie, batterie, pneus, sécurité, suspension,
            applications pratiques et confort de conduite...
          </p>
        </aside>
        <aside
          className="md:w-1/2 mt-0 mb-0
        space-y-1 rounded-lg border-l-4 border-amber-700 bg-gradient-to-br from-[#fffbeb] via-[#fff7ed] to-[#fef3c7] p-4 shadow-md transition-shadow dark:bg-amber-950 dark:from-[#240d02] dark:via-[#4b1d04] dark:to-[#431407] md:mx-2"
        >
          <h4 className="mt-0 mb-0">
            🎓 Qui a dit &laquo;&nbsp;un wheeler averti en vaut
            deux&nbsp;&raquo;&nbsp;?
          </h4>
        </aside>
      </div>
      {/*************************************/}
    </div>
  )
}
