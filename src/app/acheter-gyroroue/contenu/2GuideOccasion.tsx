import {
  FileCheck2,
  MessageCircleQuestion,
  Search,
  ShieldAlert,
  Wrench,
} from 'lucide-react'

import Image from 'next/image'
import Link from 'next/link'

import gyroroues from '@/public/3.acheter/gyroroues_bss_202402.jpg'
import vente from '@/public/5.guide/Vente_occasion_bleu.jpeg'

const etapes = [
  { href: '#annonce', titre: 'L’annonce', icon: Search },
  { href: '#vendeur', titre: 'Le vendeur', icon: MessageCircleQuestion },
  { href: '#inspection', titre: 'La roue', icon: Wrench },
  { href: '#essai', titre: 'L’essai', icon: ShieldAlert },
  { href: '#vente', titre: 'La vente', icon: FileCheck2 },
]

export default function GuideOccasion() {
  const sectionClassName =
    'scroll-mt-24 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-950/40 sm:p-6'

  return (
    <article
      id="acheter-occasion"
      className="scroll-mt-52 my-8 space-y-4 bg-brown-50 dark:bg-slate-950/40 shadow-md rounded-lg p-2 md:p-4 lg:p-6 mb-6"
    >
      <div className="relative w-full h-48 md:h-64 lg:h-80 overflow-hidden rounded-lg shadow-lg">
        <Image
          src={gyroroues}
          alt="Plusieurs modèles de gyroroues alignés"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h2 className="text-white font-bold text-center">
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
          Acheter en occasion est donc un excellent moyen de découvrir la roue{' '}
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
        <p className="mb-0">
          L&apos;écart avec le neuf motive souvent l&apos;achat d&apos;occasion,
          mais cela ne suffit pas à en faire une bonne affaire. Une bonne
          occasion n&apos;est pas seulement une roue à bon prix. Ce doit être
          une roue adaptée à ton usage et dont tu connais l&apos;état. Attention
          à la bonne affaire qui ne te correspondrait pas&nbsp;:{' '}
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
        <p className="mb-2 mt-0"></p>
      </div>

      {/*-----------------------------------------*/}
      <nav aria-label="Sommaire du guide d’achat d’occasion">
        <p className="mb-2 font-semibold text-slate-700 dark:text-slate-200">
          Au programme&nbsp;:
        </p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {etapes.map(({ href, titre, icon: Icon }) => (
            <a
              key={href}
              href={href}
              className="flex min-h-12 items-center gap-2 rounded-xl border border-brown-100 bg-white px-3 py-2 font-semibold text-brown-900 shadow-sm hover:border-brown-400 hover:bg-brown-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown-700 dark:border-brown-900 dark:bg-brown-950 dark:text-brown-200 dark:hover:border-brown-400 dark:hover:bg-brown-900 dark:focus-visible:outline-brown-300"
            >
              <Icon aria-hidden="true" size={19} className="shrink-0" />
              {titre}
            </a>
          ))}
        </div>
      </nav>

      {/*-----------------------------------------*/}
      <div className="space-y-5 rounded-2xl">
        <section id="annonce" className={sectionClassName}>
          <h3 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-100 sm:text-2xl">
            🔎 L&apos;annonce&nbsp;: une bonne affaire&nbsp;?
          </h3>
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
              </strong>{' '}
              Ne perds pas ton temps avec une annonce suspecte&nbsp;: privilégie
              celles qui sont correctement documentées.
            </p>
          </div>
        </section>

        {/*-----------------------------------------*/}
        <section id="vendeur" className={sectionClassName}>
          <h3 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-100 sm:text-2xl">
            💬 Les questions à poser
          </h3>
          <p className="mb-3">
            Avant de vouloir négocier, renseigne-toi auprès du vendeur et pose
            des questions précises sur la roue&nbsp;:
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
              Ce qui est fourni avec la roue&nbsp;? chargeur, accessoires,
              manuel, carton de transport, etc.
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
        </section>

        {/*-----------------------------------------*/}
        <section id="inspection" className={sectionClassName}>
          <h3 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-100 sm:text-2xl">
            🛞 Sur place&nbsp;: inspecter la roue
          </h3>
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
              Une roue d’occasion a vécu&nbsp;: des traces d’usure ou de
              frottement sont normales. Cherche avant tout un{' '}
              <strong className="text-brown-800 dark:text-brown-200">
                point critique pour la fiabilité ou la sécurité
              </strong>
              .
            </p>
            <ul className="list-outside list-disc space-y-2 pl-5">
              <li>
                Regarde la{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  coque
                </strong>{' '}
                (fissures, infiltrations), les pédales et le fonctionnement du
                trolley. Avec l&apos;accord du vendeur, enlève les powerpads ou
                les protections amovibles qui pourraient masquer un choc.
              </li>
              <li>
                Examine le{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  pneu
                </strong>{' '}
                (usure, craquelures), la{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  jante
                </strong>{' '}
                et le fonctionnement de la suspension. Un pneu à changer
                n&apos;est pas anodin&nbsp;: il faudra ouvrir la roue pour
                sortir le moteur. Compte quelques heures de travail ou un
                passage en atelier.
              </li>

              <li>
                Roue éteinte et soulevée, fais tourner la roue à la main&nbsp;:
                elle doit tourner librement, sans claquement ni frottement.
              </li>
              <li>
                Roue allumée, vérifie les boutons, les feux, et le
                fonctionnement du Bluetooth. Si aucun signe inquiétant ne
                s&apos;y oppose, demande au vendeur de réaliser un{' '}
                <Link href="/le-petit-dico-bonheur" className="link-style">
                  free spin
                </Link>
                .
              </li>

              <li>
                Vérifie que le chargeur est prévu pour la roue ou compatible
                (tension, ampérage, prise). Une prise qui s&apos;adapte ne
                suffit pas à confirmer la compatibilité.
              </li>
            </ul>

            <p className="mb-0 mt-3">
              Pour approfondir&nbsp;:{' '}
              <Link
                href="/guide-utile-gyroroue#guide-pneu-titre"
                className="link-style font-semibold"
              >
                le pneu
              </Link>{' '}
              et la{' '}
              <Link
                href="/guide-utile-gyroroue#guide-suspension-titre"
                className="link-style font-semibold"
              >
                suspension
              </Link>
              .
            </p>
          </div>
          <div>
            <h4
              id="batterie"
              className="mb-3 mt-5 scroll-mt-24 text-lg font-bold text-brown-800 dark:text-white"
            >
              🟤 La batterie
            </h4>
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
            <ul className="list-outside list-disc space-y-2 pl-5">
              <li>
                Demande que la roue soit{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  chargée à 100&nbsp;%
                </strong>{' '}
                à ton arrivée. Dans l’application, la tension doit être proche
                de la tension de charge maximale annoncée par le fabricant (par
                exemple 100,8&nbsp;V).
              </li>
              <li>
                Une jauge à{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  100&nbsp;% ne garantit pas la pleine santé de la batterie
                </strong>
                . Une roue d’occasion peut aussi avoir moins d’autonomie qu’à
                l’état neuf.
              </li>
              <li>
                Si la roue dispose d’un{' '}
                <Link
                  href="/le-petit-dico-bonheur"
                  className="link-style font-semibold"
                >
                  Smart BMS
                </Link>{' '}
                et d’une application compatible, consulte les informations
                disponibles sur les cellules ou les packs. Elles peuvent
                signaler un déséquilibre.
              </li>
            </ul>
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
            <p className="mb-0 mt-3">
              Pour approfondir&nbsp;:{' '}
              <Link
                href="/guide-utile-gyroroue#guide-batterie-titre"
                className="link-style font-semibold"
              >
                le guide batterie
              </Link>{' '}
              et les{' '}
              <Link
                href="/debuter-gyroroue#entretien-recharge"
                className="link-style font-semibold"
              >
                conseils de recharge
              </Link>
              .
            </p>
          </div>
        </section>

        {/*-----------------------------------------*/}
        <section id="essai" className={sectionClassName}>
          <h3 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-100 sm:text-2xl">
            🛡️ L&apos;essai&nbsp;: vérifier le fonctionnement
          </h3>
          <p className="mb-3">
            Un court essai peut aider à détecter rapidement une anomalie&nbsp;:
            pas besoin de rouler pendant des heures.
          </p>
          <ul className="list-outside list-disc space-y-2 pl-5">
            <li>
              Avec l&apos;accord du vendeur, choisis un lieu adapté. Mets-toi
              d&apos;accord avec lui sur les conditions de l&apos;essai,
              notamment en cas de chute et son assurance.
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
        </section>

        {/*-----------------------------------------*/}
        <section id="vente" className={sectionClassName}>
          <h3 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-100 sm:text-2xl">
            📝 Le paiement et la vente
          </h3>
          <p className="mb-3">
            Mets-toi d’accord avec le vendeur sur le{' '}
            <strong className="text-brown-800 dark:text-brown-200">
              montant et le moyen de paiement
            </strong>
            , dans un endroit où vous vous sentez tous les deux en sécurité.
            Conserve l’annonce et vos échanges.
          </p>
          <p className="mb-3">
            Chez un professionnel, la{' '}
            <Link
              href="https://www.service-public.gouv.fr/particuliers/vosdroits/F11094"
              target="_blank"
              rel="noopener noreferrer"
              className="link-style font-semibold"
            >
              garantie légale de conformité
            </Link>{' '}
            s’applique aussi à l’occasion. La{' '}
            <Link
              href="https://www.service-public.gouv.fr/particuliers/vosdroits/F11007"
              target="_blank"
              rel="noopener noreferrer"
              className="link-style font-semibold"
            >
              garantie des vices cachés
            </Link>{' '}
            peut également s’appliquer entre particuliers, sous conditions.
          </p>
          <p className="mb-3 mt-3">
            Avant de rouler, pense à l’
            <Link
              href="/debuter-gyroroue#assurance"
              className="link-style font-semibold"
            >
              assurance responsabilité civile
            </Link>{' '}
            obligatoire et aux{' '}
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
            className="scroll-mt-24 rounded-xl border-l-4 border-brown-500 bg-brown-50 p-4 dark:border-brown-400 dark:bg-brown-950/50"
          >
            <h3 className="mb-2 flex items-center justify-between gap-3 text-lg font-bold md:text-lg">
              📄 L’attestation de vente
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
            </h3>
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
            <p className="mb-0">
              Modèle disponible&nbsp;:{' '}
              <Link
                href="/5.guide/BSS-Exemple - Attestation de vente - lettre de cession.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="link-style font-semibold"
              >
                consulter le PDF
              </Link>{' '}
              ou{' '}
              <Link
                href="/5.guide/BSS-Exemple - Attestation de vente - lettre de cession.docx"
                download
                className="link-style font-semibold"
              >
                télécharger le Word modifiable (.docx)
              </Link>
              .
            </p>
          </div>
        </section>
      </div>

      <p className="mt-4 text-xs text-gray-500 dark:text-gray-300">
        rédigé par{' '}
        <Link
          href="https://linktr.ee/fabien.wheel"
          target="_blank"
          rel="noopener noreferrer"
          className="link-style"
        >
          Fabien.Wheel
        </Link>
        <br />
        dernière mise à jour : décembre 2026
      </p>
    </article>
  )
}
