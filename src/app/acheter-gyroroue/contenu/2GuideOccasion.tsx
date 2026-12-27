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
            à moindre frais.
          </strong>
          <br />
          Et{' '}
          <strong className="text-brown-900 dark:text-brown-200">
            pour apprendre{' '}
          </strong>
          , l&apos;occasion a du sens&nbsp;: une première roue tombe souvent.
          Une roue d&apos;occasion encaissera ces chutes sans regret et tu
          pourras la revendre assez facilement quand tu voudras passer à un
          autre modèle.
        </p>
        <p className="mb-0">
          L&apos;écart avec le neuf motive souvent l&apos;achat d&apos;occasion,
          mais celane suffit pas à en faire une bonne affaire. Une bonne
          occasion n&apos;est pas seulement une roue à bon prix. Ce doit être
          une roue adaptée à ton usage (et dont tu as conscience de son état).
          Attention à la bonne affaire qui ne te correspondrait pas&nbsp;:{' '}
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
              className="flex min-h-12 items-center gap-2 rounded-xl border border-brown-100 bg-white px-3 py-2 font-semibold text-brown-900 shadow-sm hover:border-brown-400 hover:bg-brown-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown-700 dark:border-brown-900 dark:bg-slate-950/60 dark:text-brown-200 dark:hover:border-brown-400 dark:hover:bg-brown-950 dark:focus-visible:outline-brown-300"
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
          <h3 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl">
            🔎 L&apos;annonce : une bonne affaire&nbsp;?
          </h3>
          <p className="mb-3">
            Le{' '}
            <strong className="text-brown-800 dark:text-brown-200">
              prix affiché
            </strong>{' '}
            ne dit pas tout&nbsp;: au même prix, deux roues peuvent être très
            différentes, tout comme leur état.
          </p>
          <p>
            Une roue bien entretenue peut parcourir 15&nbsp;000 ou même
            20&nbsp;000&nbsp;km, mais le kilométrage ne dit pas tout. Avec le
            temps, les plastiques vieillissent et se fragilisent, et à partir de
            10&nbsp;000&nbsp;km, la batterie (dont l&apos;état dépend aussi de
            l&apos;usage et du stockage) commence souvent à fatiguer et
            l&apos;autonomie aura diminué.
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
          <h3 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl">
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
        <section id="inspection-et-batterie" className={sectionClassName}>
          <h3 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl">
            🛞 Sur place : inspecter la roue
          </h3>
          <p className="mb-3">
            Comme pour une voiture d&sapos;occasion, il est important de
            vérifier l’état général de la roue, en particulier la batterie, qui
            représente une part importante de sa valeur.
          </p>
          <div>
            <h4 className="mb-3 mt-5 text-lg font-bold text-brown-800 dark:text-brown-300">
              Faire le tour de la roue
            </h4>
            <p className="mb-3">
              Une roue d’occasion a vécu&nbsp;: des traces d’usure ou de
              frottement ne sont pas forcément un problème. Cherche surtout un{' '}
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
                </strong>
                , les pédales et le trolley&nbsp;: fissures, déformations ou jeu
                inhabituel méritent d’être éclaircis.
              </li>
              <li>
                Examine le{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  pneu
                </strong>{' '}
                (usure, craquelures, hernie), la jante et, si la roue en a une,
                le fonctionnement de la suspension. Un pneu à changer n’est pas
                anodin&nbsp;: il faut ouvrir la roue pour sortir le moteur.
                Compte quelques heures de travail ou un passage en atelier, et{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  déduis-le du prix
                </strong>
                .
              </li>
              <li>
                Roue éteinte et soulevée, fais tourner la roue à la main&nbsp;:
                elle doit tourner librement, sans claquement ni frottement.
              </li>
              <li>
                Avec l’accord du vendeur, enlève les protections amovibles qui
                pourraient masquer un choc, sans démonter la roue.
              </li>
              <li>
                Si aucun signe inquiétant ne s’y oppose, demande au vendeur
                d’allumer la roue et vérifie les commandes, les feux et les
                éventuelles alertes.
              </li>
            </ul>
            <p className="mb-3 mt-3">
              Dans mon expérience, après environ{' '}
              <strong className="text-brown-800 dark:text-brown-200">
                quatre ans
              </strong>
              , les plastiques peuvent avoir vieilli ou subi des chocs. Ce n’est
              pas une limite&nbsp;: regarde l’état réel de la roue.
            </p>
            <div className="rounded-xl border-l-4 border-brown-500 bg-brown-50 p-4 dark:border-brown-400 dark:bg-brown-950/50">
              <p className="m-0">
                <strong className="text-brown-800 dark:text-brown-200">
                  Quand il y a un doute, il n’y a plus de doute.
                </strong>{' '}
                Si le vendeur n’est pas clair sur les réparations ou l’état de
                la roue et qu’un point inquiétant reste sans réponse, passe ton
                tour.
              </p>
            </div>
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
            <h4 className="mb-3 text-lg font-bold text-brown-800 dark:text-brown-300">
              🔋 La batterie : un point essentiel
            </h4>
            <p className="mb-3">
              La batterie représente une part importante de la valeur de la
              roue. Son{' '}
              <strong className="text-brown-800 dark:text-brown-200">
                âge
              </strong>
              , son usage, son stockage et son historique de charge
              comptent&nbsp;: une roue qui a peu roulé n’a pas forcément une
              batterie en bon état.
            </p>
            <ul className="list-outside list-disc space-y-2 pl-5">
              <li>
                Demande que la roue soit{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  chargée à 100&nbsp;%
                </strong>{' '}
                à ton arrivée. Dans l’application, la tension doit être proche
                de la tension de charge maximale annoncée par le fabricant (par
                exemple 100,8&nbsp;V pour une roue «&nbsp;100&nbsp;V&nbsp;»).
                Après une accélération ou une petite côte, elle ne doit pas
                s’effondrer.
              </li>
              <li>
                Une jauge à{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  100&nbsp;% ne garantit pas la santé de la batterie
                </strong>
                . Une roue d’occasion peut aussi avoir moins d’autonomie qu’à
                l’état neuf.
              </li>
              <li>
                Si la roue dispose d’un{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  Smart BMS
                </strong>{' '}
                et d’une application compatible, consulte les informations
                disponibles sur les cellules ou les packs. Elles peuvent
                signaler un déséquilibre, sans garantir à elles seules l’état de
                la batterie.
              </li>
              <li>
                Vérifie que le chargeur est prévu pour la roue ou compatible,
                notamment pour la tension, l’ampérage et la prise. Une prise qui
                s’adapte ne suffit pas à confirmer la compatibilité.
              </li>
            </ul>
            <p className="mb-0 mt-3">
              Une roue bien entretenue peut parcourir 10&nbsp;000 à
              20&nbsp;000&nbsp;km, mais le kilométrage ne dit pas tout de son
              état. Dans mon expérience, autour de{' '}
              <strong className="text-brown-800 dark:text-brown-200">
                10&nbsp;000&nbsp;km
              </strong>
              , une batterie commence souvent à fatiguer. Ce n’est pas une
              limite&nbsp;: son état dépend aussi de l’usage et du stockage. Si
              la batterie est hors service, passe ton tour.
            </p>
            <div className="mt-4 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400 dark:bg-amber-950">
              <p className="m-0">
                ⚠️ Chaleur anormale, gonflement, odeur suspecte ou dommage
                inquiétant&nbsp;:{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  ne roule pas et ne recharge pas la roue.
                </strong>{' '}
                Éloigne-toi et contacte un professionnel qualifié. En cas de
                fumée ou de feu, appelle les secours (18 ou 112 en France).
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
          <h3 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl">
            🛡️ L&apos;essai : vérifier le fonctionnement
          </h3>
          <p className="mb-3">
            Pas besoin de rouler pendant des heures&nbsp;: un essai peut aider à
            repérer ce qui cloche à basse vitesse. Il{' '}
            <strong className="text-brown-800 dark:text-brown-200">
              ne garantit pas l’état de la roue
            </strong>
            .
          </p>
          <ul className="list-outside list-disc space-y-2 pl-5">
            <li>
              Avec l’accord du vendeur, choisis un lieu adapté, porte tes
              protections et vérifie les conditions d’assurance. Mets-toi
              d’accord avec lui sur les conditions de l’essai, notamment en cas
              de chute.
            </li>
            <li>
              Sois attentif à l’accélération, au freinage, aux appuis et aux
              éventuels frottements ou clics. En cas de vibrations anormales,
              coupures ou alertes, arrête l’essai.
            </li>
            <li>
              <strong className="text-brown-800 dark:text-brown-200">
                Tu débutes&nbsp;?
              </strong>{' '}
              Ne force pas l’essai&nbsp;: fais-toi accompagner par un wheeler
              expérimenté ou demande une démonstration au vendeur.
            </li>
          </ul>
        </section>

        {/*-----------------------------------------*/}
        <section id="vente" className={sectionClassName}>
          <h3 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl">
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

          <div id="guide-vrac-occaz" className="scroll-mt-24">
            <section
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
                formalise la vente. Remplis-la en deux exemplaires et signe-la
                avec le vendeur.
              </p>
              <ul className="mb-2 list-outside list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-brown-800 dark:text-brown-200">
                    Pour le vendeur&nbsp;:
                  </strong>{' '}
                  elle permet de justifier la cession auprès de son assureur et
                  de garder une trace en cas de contestation.
                </li>
                <li>
                  <strong className="text-brown-800 dark:text-brown-200">
                    Pour l’acheteur&nbsp;:
                  </strong>{' '}
                  elle documente l’achat et peut servir auprès de son assureur,
                  en cas de litige ou lors d’une revente.
                </li>
              </ul>
              <p className="mb-2">
                Elle ne prouve pas à elle seule l’origine ou l’état de la roue
                et ne supprime pas automatiquement les responsabilités des
                parties.
              </p>
              <p className="mb-2">
                Indique notamment l’identité des parties, le modèle, le numéro
                de série s’il est disponible, le prix, la date, le lieu, les
                défauts connus et les accessoires remis.
              </p>
              <p className="mb-2">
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
              <p className="mb-0">
                <Link
                  href="https://www.service-public.gouv.fr/particuliers/vosdroits/F31683"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-style font-semibold"
                >
                  Service-Public.fr
                </Link>{' '}
                précise quand une preuve écrite est nécessaire, notamment pour
                une vente de plus de 1&nbsp;500&nbsp;€. Le{' '}
                <Link
                  href="https://www.service-public.gouv.fr/particuliers/vosdroits/R20300"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-style font-semibold"
                >
                  formulaire Cerfa
                </Link>{' '}
                concerne les véhicules immatriculés.
              </p>
            </section>
          </div>
          <p className="mb-0 mt-3">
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
