import {
  BatteryCharging,
  CircleDot,
  Lightbulb,
  Map,
  SlidersHorizontal,
} from 'lucide-react'

import type { Metadata } from 'next'

import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

import GuideNavigation from './GuideNavigation'
import Infographies from './contenu/SavoirUtile_0Infographies'
import Battery from './contenu/SavoirUtile_1Batterie'
import Pneu from './contenu/SavoirUtile_2Pneu'
import Suspension from './contenu/SavoirUtile_3Suspension'
import Navi from './contenu/SavoirUtile_4Navi'
import Vrac from './contenu/SavoirUtile_5Vrac'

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
    id: 'batterie',
    title: 'La batterie',
    color: 'rose' as const,
    description: 'Fonctionnement, pourcentage et autonomie.',
    icon: <BatteryCharging key="batterie-icon" size={24} />,
    content: <Battery key="batterie-content" />,
    sections: [
      { id: 'batterie_fonctionnement', title: 'Fonctionnement' },
      { id: 'cells', title: 'Autonomie et tension' },
      { id: 'batterie_cellules', title: 'Types de cellules' },
    ],
  },
  {
    id: 'pneu',
    title: 'Le pneu',
    color: 'blue' as const,
    description: 'Choix, pression et entretien.',
    icon: <CircleDot key="pneu-icon" size={24} />,
    content: <Pneu key="pneu-content" />,
    sections: [
      { id: 'pneu_types', title: 'Types de pneus' },
      { id: 'pneu_pression', title: 'Pression' },
      { id: 'pneu_entretien', title: 'Entretien' },
    ],
  },
  {
    id: 'suspension',
    title: 'La suspension',
    color: 'olive' as const,
    description: 'Comprendre les systèmes et leurs réglages.',
    icon: <SlidersHorizontal key="suspension-icon" size={24} />,
    content: <Suspension key="suspension-content" />,
    sections: [
      { id: 'suspension_confort', title: 'Confort et compromis' },
      { id: 'suspension_elements', title: 'Principaux éléments' },
      { id: 'suspension_idees', title: 'Idées reçues' },
      { id: 'suspension_reglages', title: 'Réglages' },
    ],
  },
  {
    id: 'navi',
    title: 'Trouver son chemin',
    color: 'sky' as const,
    description: 'Applications et cartes pour préparer tes trajets.',
    icon: <Map key="navi-icon" size={24} />,
    content: <Navi key="navi-content" />,
    sections: [
      { id: 'navi_cartes', title: 'Cartes et applications' },
      { id: 'navi_wikiloc', title: 'Wikiloc' },
      { id: 'navi_parcours', title: 'Tracer un parcours' },
    ],
  },
  {
    id: 'vrac',
    title: 'Savoir en vrac',
    color: 'violet' as const,
    description: 'Outils et conseils pratiques à découvrir.',
    icon: <Lightbulb key="vrac-icon" size={24} />,
    content: <Vrac key="vrac-content" />,
    sections: [
      { id: 'vente_occasion', title: 'Vente d’occasion' },
      { id: 'estimer_autonomie', title: 'Estimer son autonomie' },
      { id: 'vrac_iqlight', title: 'Mode d’emploi IQlight' },
    ],
  },
]

export default function Page() {
  return (
    <div className="px-2 py-10 sm:px-4 md:px-6 lg:px-8">
      <div id="guide-entete" className="scroll-mt-24" tabIndex={-1}>
        <TitrePageHeader eyebrow="Guide pratique" title="Aller plus loin" />
      </div>
      <GuideNavigation
        themes={themes}
        introduction={
          <div className="flex flex-col items-center gap-x-2 gap-y-2 md:flex-row">
            <aside className="space-y-1 md:w-1/2">
              <p className="mb-0 mt-0 text-left">
                Ce <strong>guide complet</strong> sur la gyroroue contient des{' '}
                <strong>infos pratiques</strong> et des conseils{' '}
                <strong>pour bien utiliser ta roue</strong>&nbsp;:
                fonctionnement, entretien, autonomie, batterie, pneus, sécurité,
                suspension, applications pratiques et confort de conduite...
              </p>
            </aside>
            <aside className="mb-0 mt-0  space-y-1 rounded-lg border-l-4 border-amber-700 bg-gradient-to-br from-[#fffbeb] via-[#fff7ed] to-[#fef3c7] p-4 shadow-md dark:bg-amber-950 dark:from-[#240d02] dark:via-[#4b1d04] dark:to-[#431407] md:mx-2 md:w-1/2">
              <h4 className="mb-0 mt-0">
                🎓 Qui a dit &laquo;&nbsp;un wheeler averti en vaut
                deux&nbsp;&raquo;&nbsp;?
              </h4>
            </aside>
          </div>
        }
        infographies={<Infographies />}
        conclusion={
          <div className="yellowBlock">
            <h3>
              ❤️ Enjoy, et n&apos;hésite pas à me dire ce que tu en penses...{' '}
              <br />
              Cela m&apos;encourage énormément&nbsp;!
              <br />
              Et comme dit mon papa&nbsp;: &laquo;&nbsp;
              <i>Ce sont les bons clients qui font les bonnes maisons</i>
              &nbsp;!&nbsp;&raquo;
            </h3>
          </div>
        }
      />
    </div>
  )
}
