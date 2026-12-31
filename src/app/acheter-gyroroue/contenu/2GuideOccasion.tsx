import { Download, FileText } from 'lucide-react'
import type { ReactNode } from 'react'

import Image from 'next/image'
import Link from 'next/link'

import { decalageAncre } from './ancres'

import vente from '@/public/3.acheter/Vente_occasion_bleu.jpeg'
import gyroroues from '@/public/3.acheter/gyroroues_bss_202402.jpg'

const etapes = [
  { id: 'annonce', titre: 'L’annonce', resume: 'Repérer une bonne affaire' },
  {
    id: 'questions-a-poser',
    titre: 'Les questions',
    resume: 'Connaître l’histoire de la roue',
  },
  { id: 'inspection', titre: 'La roue', resume: 'Inspecter sur place' },
  { id: 'essai', titre: 'L’essai', resume: 'Vérifier le fonctionnement' },
  { id: 'vente', titre: 'La vente', resume: 'Payer et signer' },
]

const fort = 'text-brown-800 dark:text-brown-200'

// Chaque étape garde son identifiant historique : le plan du site, « Tout savoir » et l'impression s'en servent.
function Etape({
  numero,
  id,
  titre,
  children,
}: {
  numero: number
  id: string
  titre: ReactNode
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titre`}
      className={`${decalageAncre} rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6`}
    >
      <div className="mb-4 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brown-700 text-lg font-bold text-white dark:bg-brown-300 dark:text-brown-950"
        >
          {numero}
        </span>
        <h3
          id={`${id}-titre`}
          className="m-0 text-xl font-bold text-brown-800 dark:text-brown-100 sm:text-2xl"
        >
          <span className="sr-only">Étape {numero}&nbsp;: </span>
          {titre}
        </h3>
      </div>
      {children}
    </section>
  )
}

export default function GuideOccasion() {
  return (
    <article
      id="acheter-occasion"
      className={`${decalageAncre} space-y-5 rounded-2xl bg-brown-50 p-2 shadow-md dark:bg-slate-950/40 md:p-4 lg:p-6 print:hidden`}
    >
      <div className="relative h-36 w-full overflow-hidden rounded-xl shadow-lg md:h-48 lg:h-56">
        <Image
          src={gyroroues}
          alt="Plusieurs modèles de gyroroues alignés"
          fill
          sizes="(min-width: 1280px) 1200px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h2 className="m-0 text-white font-bold text-center">
            Acheter une roue d&apos;occasion
          </h2>
        </div>
      </div>

      {/*-----------------------------------------*/}
      {/*              INTRODUCTION               */}
      <div className="space-y-3">
        <p className="mt-6">
          Le marché de l&apos;occasion est actif et propose{' '}
          <strong className="text-brown-900 dark:text-brown-200">
            de nombreux modèles relativement récents avec des kilométrages
            corrects.
          </strong>
        </p>
        <p className="mb-0">
          Acheter d&apos;occasion est donc un excellent moyen de découvrir la
          roue{' '}
          <strong className="text-brown-900 dark:text-brown-200">
            à moindres frais.
          </strong>
          <br />
          Et{' '}
          <strong className="text-brown-900 dark:text-brown-200">
            pour apprendre
          </strong>
          , l&apos;occasion a du sens&nbsp;: une première roue tombe souvent.
          Une roue d&apos;occasion encaissera ces chutes sans regret et tu
          pourras la revendre assez facilement quand tu voudras passer à un
          autre modèle.
        </p>
        <p className="rounded-xl border-l-4 border-brown-500 bg-white p-4 dark:border-brown-400 dark:bg-brown-950">
          L&apos;écart avec le neuf motive souvent l&apos;achat d&apos;occasion,
          mais cela ne suffit pas à en faire une bonne affaire. Une bonne
          occasion n&apos;est pas seulement une roue à bon prix.
          <br />
          Ce doit être une roue adaptée à ton usage et dont tu connais
          l&apos;état. Attention à la fausse bonne affaire qui ne te
          correspondrait pas&nbsp;:{' '}
          <strong className="text-brown-800 dark:text-brown-200">
            une roue de 40&nbsp;kg ou très puissante n&apos;est pas faite pour
            débuter
          </strong>{' '}
          (vois d&apos;abord comment{' '}
          <Link href="/choisir-gyroroue" className="link-style font-semibold">
            bien choisir ta roue
          </Link>
          ).
        </p>
      </div>

      {/* L'essentiel */}
      <aside
        aria-label="L’essentiel sur l’achat d’occasion"
        className="rounded-2xl border border-brown-200 bg-white p-4 shadow-sm dark:border-brown-900 dark:bg-slate-900 sm:p-5"
      >
        <p className="mb-2 font-bold uppercase tracking-wide text-brown-800 dark:text-brown-300">
          ⚡ L&apos;essentiel
        </p>
        <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
          <li className="rounded-lg bg-brown-50 p-3 dark:bg-brown-950">
            Une bonne occasion, c&apos;est{' '}
            <strong className={fort}>
              une roue adaptée à ton usage et dont tu connais l&apos;état
            </strong>
            .
          </li>
          <li className="rounded-lg bg-brown-50 p-3 dark:bg-brown-950">
            Annonce suspecte, réponses floues, chargeur absent&nbsp;?{' '}
            <strong className={fort}>Passe ton tour.</strong>
          </li>
          <li className="rounded-lg bg-brown-50 p-3 dark:bg-brown-950">
            Sur place, regarde sont état et renseigne-toi sur{' '}
            <strong className={fort}>la batterie</strong>.
          </li>
          <li className="rounded-lg bg-brown-50 p-3 dark:bg-brown-950">
            Souvent oublié, remplis{' '}
            <strong className={fort}>l&apos;attestation de vente </strong>
            en 2&nbsp;exemplaires.
          </li>
        </ul>
      </aside>

      {/* Les 5 étapes */}
      <nav aria-label="Les 5 étapes de l’achat d’occasion">
        <p className="mb-2 font-semibold text-slate-700 dark:text-slate-200">
          De l&apos;annonce à la vente, en 5&nbsp;étapes&nbsp;:
        </p>
        {/* Mobile : titre puis résumé ; tablette : une ligne par étape ; dès 850 px : 5 colonnes */}
        <ol className="m-0 grid list-none grid-cols-1 gap-2 p-0 min-[850px]:grid-cols-5">
          {etapes.map(({ id, titre, resume }, index) => (
            <li key={id} className="min-w-0">
              <a
                href={`#${id}`}
                className="flex h-full flex-col gap-1 rounded-xl border border-brown-100 bg-white px-3 py-2 shadow-sm hover:border-brown-400 hover:bg-brown-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown-700 dark:border-brown-900 dark:bg-brown-950 dark:hover:border-brown-400 dark:hover:bg-brown-900 dark:focus-visible:outline-brown-300 sm:flex-row sm:items-center sm:gap-3 min-[850px]:flex-col min-[850px]:items-start min-[850px]:gap-1"
              >
                <p className="m-0 flex min-w-0 items-center gap-2 sm:w-44 sm:shrink-0 min-[850px]:w-full">
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brown-700 text-sm font-bold text-white dark:bg-brown-300 dark:text-brown-950"
                  >
                    {index + 1}
                  </span>
                  <span className="min-w-0 text-base font-bold leading-tight text-brown-900 dark:text-brown-200 min-[850px]:text-sm lg:text-base">
                    {titre}
                  </span>
                </p>
                <span className="text-xs text-slate-600 dark:text-slate-300 md:text-sm min-[850px]:text-xs lg:text-sm">
                  {resume}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {/*-----------------------------------------*/}
      <div className="space-y-5">
        <Etape
          numero={1}
          id="annonce"
          titre={<>🔎 L&apos;annonce&nbsp;: une bonne affaire&nbsp;?</>}
        >
          <p className="mb-3">
            Le{' '}
            <strong className="text-brown-800 dark:text-brown-200">
              prix affiché
            </strong>{' '}
            ne dit pas tout&nbsp;: au même prix, deux roues peuvent être très
            différentes, tout comme leur état.
          </p>
          <p className="mb-3">
            Une roue bien entretenue peut parcourir 15&nbsp;000 ou même
            20&nbsp;000&nbsp;km, mais le kilométrage ne dit pas tout. Avec le
            temps, les plastiques vieillissent et se fragilisent, et à partir de
            10&nbsp;000&nbsp;km, la batterie (dont l&apos;état dépend aussi de
            l&apos;usage et du stockage) commence souvent à fatiguer
            (l&apos;autonomie aura diminué).
            <br />
            Si c&apos;est pour apprendre, ce n&apos;est pas un problème. Mais si
            la batterie est défectueuse ou que le vendeur ne fournit pas le
            chargeur, passe ton tour.
          </p>
          <div className="rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400 dark:bg-amber-950">
            <p className="m-0">
              ⚠️ Prix très inférieur aux autres annonces, description ou photos
              insuffisantes&nbsp;?{' '}
              <strong className="text-brown-800 dark:text-brown-200">
                Passe ton tour.
              </strong>
              <br />
              Ne perds pas ton temps avec une annonce suspecte&nbsp;: privilégie
              celles qui sont correctement documentées.
            </p>
          </div>
        </Etape>

        {/*-----------------------------------------*/}
        <Etape
          numero={2}
          id="questions-a-poser"
          titre="💬 Les questions à poser"
        >
          <p className="mb-3">
            Avant de vouloir négocier, renseigne-toi et pose des questions
            précises sur la roue&nbsp;:
          </p>
          <ul className="list-outside list-disc space-y-2 pl-5">
            <li>
              <strong className="text-brown-800 dark:text-brown-200">
                Son origine&nbsp;:
              </strong>{' '}
              Quand et où a-t-elle été achetée&nbsp;? La facture d&apos;origine
              est-elle disponible&nbsp;?
            </li>
            <li>
              <strong className="text-brown-800 dark:text-brown-200">
                Son entretien&nbsp;:
              </strong>{' '}
              A-t-elle subi des accidents, des chutes ou une coupure&nbsp;? Des
              réparations ou des modifications ont été faites&nbsp;?
            </li>
            <li>
              <strong className="text-brown-800 dark:text-brown-200">
                Son usage&nbsp;:
              </strong>{' '}
              Pour quels trajets ou terrains&nbsp;? Des sauts&nbsp;?
            </li>
            <li>
              <strong className="text-brown-800 dark:text-brown-200">
                Son stockage&nbsp;:
              </strong>{' '}
              Combien de temps est-elle restée sans rouler, où et dans quelles
              conditions de charge&nbsp;?
            </li>
            <li>
              <strong className="text-brown-800 dark:text-brown-200">
                La vente&nbsp;:
              </strong>{' '}
              qu&apos;est-ce qui est fourni avec la roue (chargeur, accessoires,
              manuel, carton de transport…)&nbsp;?
            </li>
          </ul>
          <div className="mt-3 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400 dark:bg-amber-950">
            <p className="m-0">
              ⚠️ Une roue qui a déjà coupé doit avoir été diagnostiquée et
              réparée&nbsp;:{' '}
              <strong className="text-brown-800 dark:text-brown-200">
                sur une roue, la coupure, c&apos;est une chute.
              </strong>
            </p>
          </div>
          <p className="mb-0 mt-3">
            La facture et les justificatifs permettent de recouper les réponses.
            Leur absence ne prouve pas à elle seule un problème, mais laisse des
            questions sans réponse.
          </p>
        </Etape>

        {/*-----------------------------------------*/}
        <Etape
          numero={3}
          id="inspection"
          titre={<>🛞 Sur place&nbsp;: inspecter la roue</>}
        >
          <p className="mb-3">
            Comme pour une voiture d&apos;occasion, il est important de vérifier
            l&apos;état général de la roue, et si possible sa batterie, qui
            représente une part importante de sa valeur.
            <br />
            Fais l&apos;inspection dans un endroit où toi et le vendeur vous
            sentez tous les deux en sécurité.
          </p>
          <div>
            <h4 className="mb-3 mt-5 text-lg font-bold text-brown-800 dark:text-white">
              🟤 Faire le tour de la roue
            </h4>
            <p className="mb-3">
              Une roue d&apos;occasion a vécu&nbsp;: des traces d&apos;usure ou
              de frottement sont normales. Cherche avant tout un{' '}
              <strong className="text-brown-800 dark:text-brown-200">
                point critique pour la fiabilité ou la sécurité
              </strong>
              .
            </p>
            <ul className="list-outside list-disc space-y-1 pl-5">
              <li>
                Regarde la{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  coque
                </strong>{' '}
                (fissures, infiltrations), les{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  pédales
                </strong>{' '}
                et l&apos;état du{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  trolley
                </strong>
                . Avec l&apos;accord du vendeur, enlève les pads ou les
                protections qui pourraient masquer un choc.
              </li>
              <li>
                Examine le{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  pneu
                </strong>{' '}
                (usure, craquelures) et le fonctionnement de la suspension. Un
                pneu à changer n&apos;est pas un souci, mais il faudra prévoir
                quelques heures de travail.
              </li>

              <li>
                Roue éteinte et soulevée, vérifie{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  la jante
                </strong>{' '}
                et{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  l&apos;axe
                </strong>{' '}
                en faisant tourner le moteur à la main&nbsp;: il doit tourner
                librement, sans claquement ni frottement.
              </li>
              <li>
                Roue allumée, vérifie les boutons, les feux, et le
                fonctionnement du Bluetooth. Demande au vendeur de réaliser un
                free spin (cf.{' '}
                <Link href="/le-petit-dico-bonheur" className="link-style">
                  le P&apos;tit Dico du Bonheur
                </Link>
                ).
              </li>

              <li>
                Vérifie que le chargeur est prévu pour la roue ou compatible
                (tension, ampérage, prise).
              </li>
            </ul>
          </div>
          <div>
            <h4
              id="batterie"
              className={`${decalageAncre} mb-3 mt-5 text-lg font-bold text-brown-800 dark:text-white`}
            >
              🟤 La batterie
            </h4>
            <p>
              La batterie représente une part importante de la valeur de la
              roue.
            </p>
            <p className="mb-3">
              Son{' '}
              <strong className="text-brown-800 dark:text-brown-200">
                âge
              </strong>
              , son{' '}
              <strong className="text-brown-800 dark:text-brown-200">
                stockage
              </strong>{' '}
              et son nombre de cycles de charge comptent (une roue qui a peu
              roulé n&apos;a pas forcément une batterie en bon état).
            </p>
            <ul className="list-outside list-disc space-y-1 pl-5">
              <li>
                Demande que la roue soit{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  chargée à 100%
                </strong>{' '}
                à ton arrivée. Dans l&apos;application, la tension doit être
                proche de la tension de charge maximale annoncée par le
                fabricant (par exemple 100,8V).
              </li>
              <li>
                Une jauge à{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  100% ne garantit pas la pleine santé de la batterie
                </strong>
                .
              </li>
              <li>
                Si la roue dispose d&apos;un Smart BMS (cf.{' '}
                <Link href="/le-petit-dico-bonheur" className="link-style">
                  le P&apos;tit Dico du Bonheur
                </Link>
                ), consulte les informations disponibles sur les cellules ou les
                packs. Elles peuvent signaler un déséquilibre.
              </li>
            </ul>
            <p className="mb-0 mt-3">
              Pour approfondir&nbsp;:{' '}
              <Link
                href="/debuter-gyroroue#entretien-recharge"
                className="link-style font-semibold"
              >
                le guide d&apos;entretien
              </Link>{' '}
              et{' '}
              <Link
                href="/guide-utile-gyroroue#guide-batterie-titre"
                className="link-style font-semibold"
              >
                le guide batterie
              </Link>
              .
            </p>
            <div className="mt-4 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400 dark:bg-amber-950">
              <p className="m-0">
                <strong className="text-brown-800 dark:text-brown-200">
                  Quand il y a un doute, il n&apos;y a plus de doute.
                </strong>{' '}
                Si le vendeur n&apos;est pas clair sur les réparations ou
                l&apos;état de la roue et qu&apos;un point inquiétant reste sans
                réponse, passe ton tour.
              </p>
            </div>
          </div>
        </Etape>

        {/*-----------------------------------------*/}
        <Etape
          numero={4}
          id="essai"
          titre={<>🛡️ L&apos;essai&nbsp;: vérifier le fonctionnement</>}
        >
          <p className="mb-3">
            Un court essai peut aider à détecter rapidement une anomalie&nbsp;:
            pas besoin de rouler pendant des heures.
          </p>
          <ul className="list-outside list-disc space-y-2 pl-5">
            <li>
              Avec l&apos;accord du vendeur, choisis{' '}
              <strong className="text-brown-800 dark:text-brown-200">
                un lieu adapté.
              </strong>{' '}
              Mets-toi d&apos;accord avec lui sur les conditions de l&apos;essai
              (notamment en cas de chute) et son assurance.
            </li>
            <li>
              Sois attentif au comportement de la roue&nbsp;: accélération,
              freinage, suspension, et éventuels frottements ou clics.
            </li>
            <li>
              <strong className="text-brown-800 dark:text-brown-200">
                Tu débutes&nbsp;?
              </strong>{' '}
              Ne force pas l&apos;essai. Demande une démonstration, ou fais-toi
              accompagner par un wheeler expérimenté.
            </li>
          </ul>
        </Etape>

        {/*-----------------------------------------*/}
        <Etape numero={5} id="vente" titre="📝 Le paiement et la vente">
          <p className="mb-3">
            Mets-toi d&apos;accord avec le vendeur sur le{' '}
            <strong className="text-brown-800 dark:text-brown-200">
              montant et le moyen de paiement
            </strong>
            , et faites l&apos;échange dans un lieu où vous vous sentez tous les
            deux en sécurité. Conserve l&apos;annonce et vos échanges.
          </p>
          <p className="mb-3 mt-3">
            Avant de rouler, pense à{' '}
            <Link
              href="/debuter-gyroroue#assurance"
              className="link-style font-semibold"
            >
              l&apos;assurance responsabilité civile obligatoire
            </Link>{' '}
            et aux{' '}
            <Link
              href="/debuter-gyroroue#code"
              className="link-style font-semibold"
            >
              règles de circulation
            </Link>
            .
          </p>
          <div
            id="attestation-vente"
            className={`${decalageAncre} rounded-xl border-l-4 border-brown-500 bg-brown-50 p-4 dark:border-brown-400 dark:bg-brown-950`}
          >
            <h4 className="mb-2 flex items-center justify-between gap-3 text-lg font-bold md:text-lg">
              📄 L&apos;attestation de vente
              <Link
                href="/5.guide/BSS-Exemple - Attestation de vente - lettre de cession.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={vente}
                  alt="Consulter le modèle d’attestation de vente en PDF"
                  className="max-h-[40px] max-w-[70px] rounded-lg border border-black"
                />
              </Link>
            </h4>
            <p className="mb-2">
              Entre particuliers, la{' '}
              <strong className="text-brown-800 dark:text-brown-200">
                lettre de cession
              </strong>{' '}
              formalise la vente.
              <br />
              Ce document indique notamment l&apos;identité des parties, le
              modèle, le numéro de série, le prix, la date, le lieu, les défauts
              connus et les accessoires remis.
            </p>
            <p className="mb-2">
              Remplis-la en 2 exemplaires et signe-la avec le vendeur.
            </p>
            <ul className="mb-2 list-outside list-disc space-y-2 pl-5">
              <li>
                <strong className="text-brown-800 dark:text-brown-200">
                  Pour le vendeur&nbsp;:
                </strong>{' '}
                elle permet de justifier la cession auprès de son assureur (la
                responsabilité civile reste obligatoire tant que l&apos;EDPM
                n&apos;est ni détruit ni revendu) et trace la vente en cas de
                contestation.
              </li>
              <li>
                <strong className="text-brown-800 dark:text-brown-200">
                  Pour l&apos;acheteur&nbsp;:
                </strong>{' '}
                elle documente l&apos;achat et facilite les démarches en cas de
                vol, de sinistre, de panne, de litige ou de nouvelle revente.
              </li>
            </ul>

            <p className="mb-2">
              À titre de repère, il existe un{' '}
              <Link
                href="https://www.service-public.gouv.fr/particuliers/vosdroits/R20300"
                target="_blank"
                rel="noopener noreferrer"
                className="link-style font-semibold"
              >
                formulaire Cerfa
              </Link>{' '}
              pour les véhicules immatriculés, tandis que le{' '}
              <Link
                href="https://www.service-public.gouv.fr/particuliers/vosdroits/F31683"
                target="_blank"
                rel="noopener noreferrer"
                className="link-style font-semibold"
              >
                site officiel Service-Public.fr
              </Link>{' '}
              précise les règles (requis au-delà de 1&nbsp;500€, informations à
              faire apparaitre, etc.) pour les autres biens.
            </p>
            <p className="mb-2">Modèle disponible&nbsp;:</p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Link
                href="/3.acheter/BSS-Exemple - Attestation de vente - lettre de cession (2026-12).pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-brown-700 px-4 py-2 font-semibold text-white shadow-sm hover:bg-brown-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown-700 dark:bg-brown-300 dark:text-brown-950 dark:hover:bg-brown-200"
              >
                <FileText aria-hidden="true" size={18} />
                Modèle&nbsp;PDF
              </Link>
              <Link
                href="/3.acheter/BSS-Exemple - Attestation de vente - lettre de cession (2026-12).docx"
                download
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-brown-700 bg-white px-4 py-2 font-semibold text-brown-900 shadow-sm hover:bg-brown-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown-700 dark:border-brown-300 dark:bg-slate-900 dark:text-brown-100 dark:hover:bg-brown-900"
              >
                <Download aria-hidden="true" size={18} />
                Fichier&nbsp;Word modifiable
              </Link>
            </div>
          </div>
        </Etape>
      </div>
    </article>
  )
}
