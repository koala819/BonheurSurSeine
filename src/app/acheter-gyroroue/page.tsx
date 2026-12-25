import { ClipboardCheck } from 'lucide-react'

import type { Metadata } from 'next'
import Image from 'next/image'

import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

import AchatNeuf from './contenu/1AchatNeuf'
import GuideOccasion from './contenu/2GuideOccasion'
import Checklist from './contenu/3Checklist'

import illustrationAchat from '@/public/3.acheter/illustration-achat.webp'

export const metadata: Metadata = {
  title: 'Gyroroue – Acheter sa monoroue électrique, neuve ou d’occasion',
  description:
    'Magasin, achat en ligne, garantie ou occasion : les points à vérifier avant d’acheter une gyroroue, avec une checklist à emporter.',
  alternates: {
    canonical: `${process.env.CLIENT_URL}/acheter-gyroroue`,
  },
}

export default function Page() {
  return (
    <div
      id="guide-occasion"
      className="w-full space-y-6 px-2 py-10 sm:px-4 md:px-6 lg:px-8 print:p-0"
    >
      <div className="space-y-5 print:hidden">
        <TitrePageHeader
          eyebrow="Les points à vérifier"
          eyebrowColor="brown"
          title="Acheter sa gyroroue"
        />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border-l-4 border-brown-500 bg-gradient-to-br from-brown-100 via-brown-50 to-white p-5 shadow-sm dark:border-brown-400 dark:from-brown-950 dark:via-slate-900 dark:to-slate-900">
            <p className="mb-2 mt-0">
              Choisir sa roue n&apos;est pas simple, alors autant que
              l&apos;achat se passe bien&nbsp;! Surtout que c&apos;est souvent
              un budget conséquent (avec des prix allant{' '}
              <strong className="text-brown-900 dark:text-brown-200">
                de 500 à 600€{' '}
              </strong>
              à{' '}
              <strong className="text-brown-900 dark:text-brown-200">
                3&nbsp;000€
              </strong>
              pour certains modèles&nbsp;!).
            </p>
            <p className="mb-0 font-semibold text-brown-900 dark:text-brown-200">
              💡 Voici les points à connaître, que tu achètes du neuf auprès
              d&apos;un professionnel ou une roue d&apos;occasion.
            </p>
            <div className="flex justify-end">
              <a
                href="#checklist-occasion"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-brown-700 px-4 py-2 font-semibold text-white hover:bg-brown-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown-700 dark:bg-brown-600 dark:hover:bg-brown-700 dark:focus-visible:outline-brown-300"
              >
                <ClipboardCheck aria-hidden="true" size={19} />
                Voir la checklist occasion
              </a>
            </div>
          </div>
          <div className="relative min-h-52 overflow-hidden rounded-2xl shadow-sm">
            <Image
              src={illustrationAchat}
              alt="Illustration d’une personne qui réfléchit à l’achat d’une gyroroue"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-center"
              priority
            />
          </div>
        </div>
      </div>

      <AchatNeuf />

      <GuideOccasion />

      <Checklist />
    </div>
  )
}
