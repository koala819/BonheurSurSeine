import type { Metadata } from 'next'

import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

import Choice from '@/src/app/choisir-gyroroue/contenu/Choisir_0Choice'
import NavigationChoisir from '@/src/app/choisir-gyroroue/contenu/Choisir_0Navigation'
import Market from '@/src/app/choisir-gyroroue/contenu/Choisir_1Market'
import Marques from '@/src/app/choisir-gyroroue/contenu/Choisir_2Marques'
import Needs from '@/src/app/choisir-gyroroue/contenu/Choisir_3Needs0'
import Compare from '@/src/app/choisir-gyroroue/contenu/Choisir_4Compare'

export const metadata: Metadata = {
  title: 'Gyroroue – Choisir sa monoroue électrique',
  description:
    'Quel modèle choisir ? Découvrez ce guide d’achat pour faire le bon choix. Comparez les usages, les marques et les critères importants pour choisir une gyroroue adaptée à votre budget et à votre façon de rouler. Découvrez les modèles de gyroroues, monoroues et roues électriques, leurs caractéristiques, leurs avantages et inconvénients, ainsi que des conseils pour faire le bon choix.',
  alternates: {
    canonical: `${process.env.CLIENT_URL}/choisir-gyroroue`,
  },
}

const Page = () => {
  return (
    <>
      <div className="py-10 px-2 sm:px-4 md:px-6 lg:px-8">
        <TitrePageHeader
          eyebrow="Trouver la bonne roue"
          eyebrowColor="purple"
          title="Choisir sa gyroroue"
        />
        <p className="mx-auto max-w-5xl text-left"></p>
        <Choice />

        <h2
          id="choisir-au-programme"
          className="mx-auto mb-3 mt-8 max-w-6xl text-sm font-extrabold uppercase tracking-[0.08em] text-purple-700 dark:text-purple-300"
        >
          Au programme&nbsp;?
        </h2>
        <NavigationChoisir />

        {/* mt-8 : la compensation de la barre compacte s'appuie sur cette marge */}
        <div className="mt-8 space-y-8">
          <Market />
          <Marques />
          <Needs />
          <Compare />
        </div>
      </div>
    </>
  )
}

export default Page
