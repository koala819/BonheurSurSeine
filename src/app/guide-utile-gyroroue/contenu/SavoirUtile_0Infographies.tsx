import type { ReactNode } from 'react'

import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'

import EUC1_fonctionnement from '@/public/4.guide/BSS_infographie1.png'
import EUC2_coupure from '@/public/4.guide/BSS_infographie2.png'

function Infographie({
  titre,
  description,
  image,
  alt,
  children,
}: {
  titre: string
  description: string
  image: StaticImageData
  alt: string
  children: ReactNode
}) {
  return (
    <article className="rounded-2xl border border-amber-200 bg-white p-4 shadow-sm dark:border-amber-800 dark:bg-slate-900 sm:p-6">
      <h3 className="mb-2 mt-0">{titre}</h3>
      <p className="mb-4 text-slate-700 dark:text-slate-300">{description}</p>

      <figure className="hidden lg:block">
        <Link
          href={image.src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ouvrir l’infographie « ${titre} » dans un nouvel onglet`}
          className="block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
        >
          <Image
            src={image}
            alt={alt}
            className="h-auto w-full rounded-lg border border-slate-200 bg-white dark:border-slate-600"
          />
        </Link>
      </figure>

      <div className="space-y-4 lg:hidden">{children}</div>

      <Link
        href={image.src}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex min-h-11 items-center rounded-lg border border-amber-700 px-4 py-2 font-semibold text-amber-800 hover:bg-amber-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 dark:border-amber-400 dark:text-amber-300 dark:hover:bg-amber-950"
      >
        Voir l&apos;infographie originale en grand
        <span className="sr-only"> : {titre} (nouvel onglet)</span>
      </Link>
    </article>
  )
}

export default function InfographiesSection() {
  return (
    <div className="scroll-mt-24" id="infocles">
      <p className="mb-4 text-slate-600 dark:text-slate-300">
        Découvre les notions essentielles ci-dessous et ouvre les infographies
        originales en grand. Un terme technique&nbsp;? Consulte{' '}
        <Link
          href="/le-petit-dico-bonheur"
          className="font-semibold text-amber-800 underline dark:text-amber-300"
        >
          Le P&apos;tit Dico du Bonheur
        </Link>
        .
      </p>

      <div className="space-y-6">
        <Infographie
          titre="Comment fonctionne une gyroroue ?"
          description="Un seul objectif : garder l’équilibre. Découvre les composants de ta roue et leur rôle."
          image={EUC1_fonctionnement}
          alt="Comment fonctionne une gyroroue : les trois chaînes fonctionnelles et leurs composants"
        >
          <div className="rounded-xl bg-violet-50 p-4 dark:bg-violet-950">
            <h4 className="mb-2 mt-0">Trois chaînes complémentaires</h4>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <strong>Perception :</strong> les capteurs mesurent.
              </li>
              <li>
                <strong>Commande :</strong> la carte mère décide.
              </li>
              <li>
                <strong>Puissance :</strong> la batterie et le moteur exécutent.
              </li>
            </ul>
            <p className="mb-0 mt-2">
              La performance dépend de toute la chaîne, pas d&apos;un seul
              élément.
            </p>
          </div>

          <div className="rounded-xl bg-slate-100 p-4 dark:bg-slate-800">
            <h4 className="mb-2 mt-0">Les principaux composants</h4>
            <p className="mb-1 font-semibold">Partie électrique</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <strong>Carte mère :</strong> traite les informations des
                capteurs et calcule.
              </li>
              <li>
                <strong>Batterie :</strong> stocke l&apos;énergie.
              </li>
              <li>
                <strong>BMS :</strong> protège et équilibre les cellules.
              </li>
              <li>
                <strong>Moteur :</strong> fait tourner la roue.
              </li>
            </ul>
            <p className="mb-1 mt-3 font-semibold">Partie mécanique</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <strong>Châssis et suspension :</strong> absorbent les chocs.
              </li>
              <li>
                <strong>Pads :</strong> facilitent le pilotage.
              </li>
              <li>
                <strong>Pédales :</strong> accueillent les pieds du wheeler.
              </li>
              <li>
                <strong>Pneu :</strong> joue sur l&apos;adhérence et le
                comportement.
              </li>
            </ul>
          </div>

          <div className="rounded-xl bg-violet-50 p-4 dark:bg-violet-950">
            <h4 className="mb-2 mt-0">De la batterie au moteur</h4>
            <ol className="list-decimal space-y-1 pl-5">
              <li>
                <strong>Batterie et BMS :</strong> stockent et fournissent
                l&apos;énergie.
              </li>
              <li>
                <strong>Carte mère :</strong> analyse, calcule et envoie les
                commandes au moteur.
              </li>
              <li>
                <strong>Moteur :</strong> maintient l&apos;horizontalité et
                génère le mouvement.
              </li>
            </ol>
          </div>

          <div className="rounded-xl bg-orange-50 p-4 dark:bg-orange-950">
            <h4 className="mb-2 mt-0">Le maillon faible</h4>
            <p className="mb-2">
              Une roue est limitée par son maillon le plus faible. Une grosse
              batterie ne compense pas un moteur trop petit&nbsp;; un moteur
              puissant ne suffit pas si la batterie ou la carte mère atteignent
              leurs limites.
            </p>
            <p className="mb-0">
              Si un composant tombe en panne ou se met en sécurité, la roue
              réduit sa puissance ou coupe. L&apos;équilibre des composants
              contribue aux performances, à la fiabilité et à la sécurité.
            </p>
          </div>
        </Infographie>

        <Infographie
          titre="Quand la roue atteint ses limites…"
          description="Comprendre les causes des coupures et garder une marge de sécurité."
          image={EUC2_coupure}
          alt="Quand la gyroroue atteint ses limites : défaillance technique, surconduite et marge de sécurité"
        >
          <div className="rounded-xl bg-orange-50 p-4 dark:bg-orange-950">
            <h4 className="mb-2 mt-0">
              Deux origines possibles d&apos;une coupure
            </h4>
            <p className="mb-2">
              <strong>Défaillance matérielle :</strong> un problème technique
              provoque l&apos;arrêt de la roue. Il peut s&apos;agir d&apos;une
              panne matérielle ou d&apos;un dysfonctionnement de la carte mère,
              des capteurs ou du moteur, par exemple.
            </p>
            <p className="mb-0">
              <strong>Surconduite :</strong> la roue fonctionne normalement,
              mais le wheeler la sollicite au-delà de ce qu&apos;elle peut
              fournir à cet instant et dans ces conditions. Toutes les roues ont
              des limites.
            </p>
          </div>

          <div className="rounded-xl bg-slate-100 p-4 dark:bg-slate-800">
            <h4 className="mb-2 mt-0">Une combinaison de facteurs</h4>
            <p className="mb-2">
              Plusieurs facteurs, parfois gérables isolément, peuvent ensemble
              pousser la roue au-delà de ses capacités et provoquer une
              coupure&nbsp;:
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Une vitesse trop élevée.</li>
              <li>Une pente importante.</li>
              <li>Une batterie faible.</li>
              <li>Un poids élevé.</li>
              <li>Une bosse ou un nid-de-poule.</li>
            </ul>
            <p className="mb-0 mt-2 font-semibold">
              Une coupure peut entraîner une chute et des blessures.
            </p>
          </div>

          <div className="rounded-xl bg-sky-50 p-4 dark:bg-sky-950">
            <h4 className="mb-2 mt-0">La marge de sécurité</h4>
            <p className="mb-2">
              Connaître les limites de sa roue est indispensable, mais ne suffit
              pas. La réserve de puissance disponible varie notamment avec la
              vitesse, le niveau de batterie et les conditions de roulage.
            </p>
            <p className="mb-2">
              Une rafale de vent, une bosse ou un obstacle peuvent survenir à
              tout moment. Une roue déjà proche de ses limites dispose de moins
              de marge pour y faire face.
            </p>
            <p className="mb-0 font-semibold">
              Adapte ta conduite, anticipe les difficultés et conserve une
              réserve pour les imprévus, sans chercher la performance maximale à
              tout prix.
            </p>
          </div>
        </Infographie>
      </div>
    </div>
  )
}
