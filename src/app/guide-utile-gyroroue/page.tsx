import {
  BatteryCharging,
  CircleDot,
  Lightbulb,
  Map,
  SlidersHorizontal,
} from 'lucide-react'

import type { Metadata } from 'next'
import Link from 'next/link'

import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

import GuideNavigation from './GuideNavigation'
import Infographies from './contenu/GuideUtile_0Infographies'
import Battery from './contenu/GuideUtile_1Batterie'
import Pneu from './contenu/GuideUtile_2Pneu'
import Suspension from './contenu/GuideUtile_3Suspension'
import Navi from './contenu/GuideUtile_4Navi'
import Vrac from './contenu/GuideUtile_5Vrac'

export const metadata: Metadata = {
  title: 'Gyroroue – Comment fonctionne une monoroue électrique ?',
  description:
    'Guide et Infos Pratiques. Comprenez le fonctionnement de votre monoroue électrique et découvrez des conseils pratiques sur les réglages, la batterie, les pneus, la suspension et l’entretien. Devenez expert et roulez en toute confiance ! ',
  alternates: {
    canonical: `${process.env.CLIENT_URL}/guide-utile-gyroroue`,
  },
}

const themes = [
  {
    id: 'guide-batterie-titre',
    title: 'La batterie',
    color: 'purple' as const,
    description: 'Fonctionnement, pourcentage et autonomie.',
    icon: <BatteryCharging key="batterie-icon" size={24} />,
    content: <Battery key="batterie-content" />,
  },
  {
    id: 'guide-pneu-titre',
    title: 'Le pneu',
    color: 'brown' as const,
    description: 'Choix, pression et entretien.',
    icon: <CircleDot key="pneu-icon" size={24} />,
    content: <Pneu key="pneu-content" />,
  },
  {
    id: 'guide-suspension-titre',
    title: 'La suspension',
    color: 'olive' as const,
    description: 'Comprendre les systèmes et leurs réglages.',
    icon: <SlidersHorizontal key="suspension-icon" size={24} />,
    content: <Suspension key="suspension-content" />,
  },
  {
    id: 'guide-chemin-titre',
    title: 'Trouver son chemin',
    color: 'pink' as const,
    description: 'Applications et cartes pour préparer tes trajets.',
    icon: <Map key="navi-icon" size={24} />,
    content: <Navi key="navi-content" />,
  },
  {
    id: 'guide-vrac-titre',
    title: 'Savoir en vrac',
    color: 'mist' as const,
    description: 'Outils et conseils pratiques à découvrir.',
    icon: <Lightbulb key="vrac-icon" size={24} />,
    content: <Vrac key="vrac-content" />,
  },
]

export default function Page() {
  return (
    <div className="px-2 py-10 sm:px-4 md:px-6 lg:px-8">
      <div className="scroll-mt-24" tabIndex={-1}>
        <TitrePageHeader
          eyebrow="Guide pratique"
          eyebrowColor="orange"
          title="Aller plus loin"
        />
      </div>
      <GuideNavigation
        themes={themes}
        introduction={
          <div className="flex flex-col items-center gap-x-2 gap-y-2 md:flex-row">
            <aside className="space-y-1 md:w-1/2">
              <p className="mb-0 mt-0 text-left">
                Ce{' '}
                <strong className="text-orange-700 dark:text-orange-300/80">
                  guide complet
                </strong>{' '}
                sur la gyroroue contient des{' '}
                <strong className="text-orange-700 dark:text-orange-300/80">
                  infos pratiques
                </strong>{' '}
                et des conseils{' '}
                <strong className="text-orange-700 dark:text-orange-300/80">
                  pour bien utiliser ta roue
                </strong>
                &nbsp;: fonctionnement, entretien, autonomie, batterie, pneus,
                sécurité, suspension, applications pratiques et confort de
                conduite...
              </p>
            </aside>
            <aside className="mb-0 mt-0 space-y-1 rounded-lg border-l-4 border-orange-500 bg-gradient-to-br from-orange-200/80 via-orange-100 to-orange-50 p-4 shadow-md dark:from-orange-950 dark:via-orange-900 dark:to-orange-800 md:mx-2 md:w-1/2">
              <h4 className="mb-0 mt-0">
                🎓 Qui a dit &laquo;&nbsp;un wheeler averti en vaut
                deux&nbsp;&raquo;&nbsp;?
              </h4>
            </aside>
          </div>
        }
        infographies={<Infographies />}
        conclusion={
          <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-200 via-yellow-100 to-yellow-200/80 p-5 text-amber-950 shadow-sm dark:border-amber-800 dark:from-amber-950 dark:via-orange-950 dark:to-amber-900 dark:text-amber-100 sm:p-6">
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
        }
      />
    </div>
  )
}
