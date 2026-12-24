import {
  BatteryCharging,
  ClipboardCheck,
  FileCheck2,
  MessageCircleQuestion,
  Search,
  ShieldAlert,
  Wrench,
} from 'lucide-react'

import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

import BoutonImprimer from './BoutonImprimer'

import vente from '@/public/4.guide/Vente_occasion_bleu.jpeg'

export const metadata: Metadata = {
  title: 'Acheter une gyroroue d’occasion : conseils et checklist',
  description:
    'Annonce, batterie, pneu, essai et vente : les points à vérifier avant d’acheter une gyroroue d’occasion, avec une checklist à emporter.',
  alternates: {
    canonical: `${process.env.CLIENT_URL}/acheter-gyroroue-occasion`,
  },
}

const etapes = [
  { href: '#annonce', titre: 'L’annonce', icon: Search },
  { href: '#vendeur', titre: 'Le vendeur', icon: MessageCircleQuestion },
  { href: '#batterie', titre: 'La batterie', icon: BatteryCharging },
  { href: '#inspection', titre: 'La roue', icon: Wrench },
  { href: '#essai', titre: 'L’essai', icon: ShieldAlert },
  { href: '#vente', titre: 'La vente', icon: FileCheck2 },
]

const checklist = [
  {
    titre: 'Avant le rendez-vous',
    points: [
      'Comparer le prix avec des annonces similaires',
      'Demander la date d’achat et l’historique de la roue',
      'Demander quels justificatifs et accessoires sont disponibles',
      'Vérifier si les pièces et un réparateur sont accessibles',
    ],
  },
  {
    titre: 'Sur place',
    points: [
      'Comparer le modèle et les informations aux documents disponibles',
      'Inspecter la coque et les pédales',
      'Examiner le pneu et la jante',
      'Vérifier l’éclairage',
      'Examiner la suspension, si la roue en a une',
      'Examiner le chargeur et vérifier sa compatibilité',
      'Demander les informations disponibles dans l’application',
    ],
  },
  {
    titre: 'Avant de payer',
    points: [
      'Faire le point sur les défauts et les frais à prévoir',
      'Vérifier l’assurance et les conditions de l’essai',
      'Convenir d’un paiement adapté et conserver les échanges',
      'Entre particuliers, remplir une attestation et en garder un exemplaire',
    ],
  },
]

export default function Page() {
  return (
    <div
      id="guide-occasion"
      className="mx-auto w-full max-w-5xl space-y-6 px-3 py-10 sm:px-6 print:p-0"
    >
      <div className="space-y-5 print:hidden">
        <TitrePageHeader
          eyebrow="Les points à vérifier"
          eyebrowColor="brown"
          title="Acheter d’occasion ?"
        />
        <div className="rounded-2xl border-l-4 border-brown-500 bg-gradient-to-br from-brown-100 via-brown-50 to-white p-5 shadow-sm dark:border-brown-400 dark:from-brown-950 dark:via-slate-900 dark:to-slate-900">
          <p className="mb-2 mt-0">
            Une bonne occasion n’est pas seulement une roue à bon prix. C’est
            une roue adaptée à ton usage, dont tu comprends l’état et les frais
            possibles.
          </p>
          <p className="mb-0 font-semibold text-brown-900 dark:text-brown-200">
            💡 Ce guide t’aide à poser les bonnes questions, à savoir ce que tu
            peux vérifier et à repérer ce qui mérite un avis avant d’acheter.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="#checklist-occasion"
            className="inline-flex items-center gap-2 rounded-lg bg-brown-700 px-4 py-2 font-semibold text-white hover:bg-brown-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown-700 dark:bg-brown-600 dark:hover:bg-brown-700 dark:focus-visible:outline-brown-300"
          >
            <ClipboardCheck aria-hidden="true" size={19} />
            Voir la checklist
          </a>
          <Link
            href="/choisir-gyroroue"
            className="rounded-lg border border-brown-300 bg-white px-4 py-2 font-semibold text-brown-800 hover:bg-brown-50 dark:border-brown-700 dark:bg-slate-900 dark:text-brown-200 dark:hover:bg-brown-950"
          >
            Bien choisir son modèle
          </Link>
        </div>

        <nav aria-label="Sommaire du guide d’achat d’occasion">
          <p className="mb-2 font-semibold text-slate-700 dark:text-slate-200">
            Au programme&nbsp;:
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {etapes.map(({ href, titre, icon: Icon }) => (
              <a
                key={href}
                href={href}
                className="flex min-h-12 items-center gap-2 rounded-xl border border-brown-100 bg-white px-3 py-2 font-semibold text-brown-900 shadow-sm hover:border-brown-400 hover:bg-brown-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown-700 dark:border-brown-900 dark:bg-slate-900 dark:text-brown-200 dark:hover:border-brown-400 dark:hover:bg-brown-950 dark:focus-visible:outline-brown-300"
              >
                <Icon aria-hidden="true" size={19} className="shrink-0" />
                {titre}
              </a>
            ))}
          </div>
        </nav>
      </div>

      <div className="space-y-5 print:hidden">
        <section
          id="annonce"
          className="scroll-mt-24 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6"
        >
          <h2 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl md:text-2xl">
            🔎 1. L’annonce : une bonne affaire&nbsp;?
          </h2>
          <p className="mb-3">
            Avant de te déplacer, compare plusieurs annonces. Deux roues d’un
            même modèle peuvent avoir été utilisées et entretenues très
            différemment&nbsp;: le prix seul ne suffit pas.
          </p>
          <ul className="list-outside list-disc space-y-2 pl-5">
            <li>
              <strong>Modèle et version&nbsp;:</strong> vérifie la version
              annoncée, l’année d’achat et ce qui est inclus (chargeur, pads,
              accessoires). Tu pourras ainsi comparer des annonces équivalentes.
            </li>
            <li>
              <strong>Kilométrage&nbsp;:</strong> compare le chiffre annoncé à
              l’âge, aux photos et à l’usage décrit. Ce n’est qu’un
              indice&nbsp;: il ne résume pas l’état de la roue et peut ne pas
              retracer tout son historique.
            </li>
            <li>
              <strong>Coût réel&nbsp;:</strong> ajoute au prix les frais à
              prévoir&nbsp;: pneu, entretien, accessoires manquants ou
              transport. Une roue moins chère peut perdre son avantage si elle
              nécessite des travaux. Vérifie aussi la disponibilité des pièces
              et la possibilité de la faire entretenir.
            </li>
          </ul>
          <div className="mt-4 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400 dark:bg-amber-950">
            <p className="m-0">
              ⚠️ Prix très inférieur aux autres annonces, photos insuffisantes
              ou demande de paiement pressante&nbsp;? Prends le temps de
              vérifier avant d’envoyer de l’argent.
            </p>
          </div>
        </section>

        <section
          id="vendeur"
          className="scroll-mt-24 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6"
        >
          <h2 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl md:text-2xl">
            💬 2. Les questions à poser au vendeur
          </h2>
          <p className="mb-3">
            Les photos ne racontent pas toute l’histoire de la roue. Ces
            questions t’aideront à comprendre son usage et à repérer ce qu’il
            reste à vérifier&nbsp;:
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-xl border border-brown-100 bg-brown-50 p-3 dark:border-brown-900 dark:bg-brown-950/50">
              <p className="m-0">
                <strong>Usage&nbsp;:</strong> depuis quand as-tu la roue&nbsp;?
                Pour quels trajets et sur quels terrains&nbsp;?
              </p>
            </div>
            <div className="rounded-xl border border-brown-100 bg-brown-50 p-3 dark:border-brown-900 dark:bg-brown-950/50">
              <p className="m-0">
                <strong>Historique&nbsp;:</strong> chutes, infiltrations,
                réparations, pièces remplacées ou modifications&nbsp;?
              </p>
            </div>
            <div className="rounded-xl border border-brown-100 bg-brown-50 p-3 dark:border-brown-900 dark:bg-brown-950/50">
              <p className="m-0">
                <strong>Batterie&nbsp;:</strong> comment la roue a-t-elle été
                stockée&nbsp;? Y a-t-il eu un souci de charge ou un remplacement
                de batterie&nbsp;?
              </p>
            </div>
            <div className="rounded-xl border border-brown-100 bg-brown-50 p-3 dark:border-brown-900 dark:bg-brown-950/50">
              <p className="m-0">
                <strong>Documents&nbsp;:</strong> facture d’origine,
                attestations de ventes précédentes ou justificatifs de
                réparation sont-ils disponibles&nbsp;?
              </p>
            </div>
          </div>
          <p className="mb-0 mt-3">
            Une facture d’origine ou un historique peuvent aider à recouper les
            informations. Leur absence ne prouve pas, à elle seule, que la roue
            pose problème&nbsp;; elle laisse simplement plus de questions sans
            réponse. Compare le numéro de série avec les documents lorsqu’il y
            figure.
          </p>
        </section>

        <section
          id="batterie"
          className="scroll-mt-24 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6"
        >
          <h2 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl md:text-2xl">
            🔋 3. La batterie : ce qu’on peut savoir… et ce qu’on ne voit pas
          </h2>
          <p className="mb-3">
            Une roue qui a peu roulé n’a pas forcément une batterie en bon
            état&nbsp;: son âge, son usage et ses conditions de stockage
            comptent aussi. Demande depuis combien de temps elle n’a pas servi
            et comment elle a été stockée.
          </p>
          <ul className="list-outside list-disc space-y-2 pl-5">
            <li>
              Demande si la roue a subi un choc important ou une infiltration,
              si la batterie a été remplacée et si des difficultés de charge
              sont apparues.
            </li>
            <li>
              Avec le vendeur, regarde les informations disponibles dans
              l’application compatible&nbsp;: selon le modèle, elle peut
              notamment afficher le kilométrage et le niveau de charge. Ces
              informations complètent l’historique, sans le remplacer.
            </li>
            <li>
              Examine le chargeur et son connecteur, sans les démonter. Vérifie
              auprès du fabricant ou d’un professionnel qu’il s’agit du chargeur
              prévu pour la roue ou d’un modèle compatible&nbsp;: un connecteur
              qui s’adapte ne suffit pas à confirmer la compatibilité.
            </li>
          </ul>
          <div className="mt-4 rounded-xl border-l-4 border-brown-500 bg-brown-50 p-4 dark:border-brown-400 dark:bg-brown-950/50">
            <p className="m-0">
              <strong>À retenir&nbsp;:</strong> une jauge à 100&nbsp;%, une
              tension affichée ou un court essai ne prouvent pas que la batterie
              est saine. En cas de doute, demande un diagnostic à un
              professionnel qualifié. N’ouvre pas la batterie et ne mesure pas
              ses composants toi-même.
            </p>
          </div>
          <div className="mt-3 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400 dark:bg-amber-950">
            <p className="m-0">
              ⚠️ Chaleur anormale, gonflement, odeur suspecte ou dommage
              inquiétant&nbsp;: ne roule pas et ne recharge pas la roue.
              Éloigne-toi et contacte un professionnel qualifié. En cas de fumée
              ou de feu, appelle les secours (18 ou 112 en France).
            </p>
          </div>
          <p className="mb-0 mt-3">
            Pour comprendre le fonctionnement et l’entretien&nbsp;:{' '}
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
        </section>

        <section
          id="inspection"
          className="scroll-mt-24 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6"
        >
          <h2 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl md:text-2xl">
            🛞 4. Devant la roue : où regarder&nbsp;?
          </h2>
          <p className="mb-3">
            Une roue d’occasion a vécu&nbsp;: des rayures ne sont pas forcément
            inquiétantes. En revanche, une fissure, une pièce déformée ou un jeu
            inhabituel méritent d’être éclaircis avant l’achat.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-2 text-lg font-bold md:text-lg">
                Coque, pédales et trolley
              </h3>
              <p className="m-0">
                Cherche les fissures, déformations, pièces manquantes et jeux
                anormaux. Les pédales et le trolley se déploient-ils
                correctement&nbsp;? Des pads peuvent masquer une partie de la
                coque&nbsp;: demande ce que le vendeur sait de son état, sans
                rien démonter.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-2 text-lg font-bold md:text-lg">
                Pneu et jante
              </h3>
              <p className="m-0">
                Regarde l’usure du pneu, ses flancs et les éventuelles coupures
                ou craquelures. Observe aussi la jante&nbsp;: une déformation
                mérite un avis avant l’achat. Un pneu à changer n’exclut pas
                forcément la vente, mais son remplacement a un coût.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-2 text-lg font-bold md:text-lg">
                Suspension, si la roue en a une
              </h3>
              <p className="m-0">
                Observe les parties visibles&nbsp;: traces de fuite, pièces
                abîmées, jeu ou bruit inhabituel. Demande quand elle a été
                entretenue et par qui&nbsp;; un contrôle visuel ne dit pas tout.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-2 text-lg font-bold md:text-lg">
                Mise en route et éclairage
              </h3>
              <p className="m-0">
                Si aucun signe inquiétant ne s’y oppose, demande au vendeur
                d’allumer la roue et de montrer les commandes et les feux. Une
                alerte persistante ou un comportement anormal mérite d’être
                éclairci avant tout essai.
              </p>
            </div>
          </div>
          <p className="mb-0 mt-3">
            Un défaut connu peut être pris en compte dans le prix. S’il reste
            des questions sur une pièce ou une réparation, demande un avis et
            fais chiffrer l’intervention avant de décider. Pour
            approfondir&nbsp;:{' '}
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
        </section>

        <section
          id="essai"
          className="scroll-mt-24 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6"
        >
          <h2 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl md:text-2xl">
            🛡️ 5. L’essai : utile, mais pas à n’importe quel prix
          </h2>
          <p className="mb-3">
            Un essai peut t’aider à savoir si la roue te convient et à repérer
            un comportement inhabituel. Même si tout semble normal, un court
            trajet ne garantit pas son état.
          </p>
          <ul className="list-outside list-disc space-y-2 pl-5">
            <li>
              <strong>Avant&nbsp;:</strong> accord du vendeur, protections, lieu
              adapté et vérification des conditions d’assurance. Ne roule pas si
              la roue présente un signe inquiétant.
            </li>
            <li>
              <strong>Pendant&nbsp;:</strong> reste dans les limites de la roue
              et de ton expérience. Sois attentif aux bruits, aux alertes et au
              comportement au démarrage, en roulant et au freinage. Arrête en
              cas d’anomalie.
            </li>
            <li>
              <strong>Tu débutes&nbsp;?</strong> Fais-toi accompagner par une
              personne expérimentée. Sans conditions adaptées, mieux vaut
              renoncer à l’essai que se mettre en difficulté.
            </li>
          </ul>
        </section>

        <section
          id="vente"
          className="scroll-mt-24 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6"
        >
          <h2 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl md:text-2xl">
            📝 6. Avant de payer
          </h2>
          <p className="mb-3">
            Avant de te décider, fais le point&nbsp;: cette roue convient-elle à
            ton usage&nbsp;? Son prix reste-t-il intéressant une fois les frais
            connus ajoutés&nbsp;? Si un doute important subsiste, prends le
            temps de demander un avis ou renonce à l’achat.
          </p>
          <p className="mb-3">
            Particulier ou professionnel&nbsp;? Les garanties applicables ne
            sont pas les mêmes. Si tu achètes à un professionnel, demande aussi
            les conditions de vente et la facture. Pour t’y retrouver, consulte
            les explications de Service-Public.fr sur la{' '}
            <Link
              href="https://www.service-public.gouv.fr/particuliers/vosdroits/F11094"
              target="_blank"
              rel="noopener noreferrer"
              className="link-style font-semibold"
            >
              garantie de conformité
            </Link>{' '}
            et les{' '}
            <Link
              href="https://www.service-public.gouv.fr/particuliers/vosdroits/F11007"
              target="_blank"
              rel="noopener noreferrer"
              className="link-style font-semibold"
            >
              vices cachés
            </Link>
            .
          </p>
          <p className="mb-3">
            Choisis un moyen de paiement adapté et méfie-toi des liens de
            paiement reçus hors de la plateforme. Ne te laisse pas presser pour
            payer avant d’avoir pu vérifier ce qui était convenu.
          </p>
          <section
            id="attestation-vente"
            className="mt-4 scroll-mt-24 rounded-xl border-l-4 border-brown-500 bg-brown-50 p-4 dark:border-brown-400 dark:bg-brown-950/50"
          >
            <h3 className="mb-2 flex items-center justify-between gap-3 text-lg font-bold md:text-lg">
              📄 L’attestation de vente
              <Link
                href="/4.guide/BSS-Exemple - Attestation de vente - lettre de cession.pdf"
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
              Entre particuliers, garde les échanges et remplis une attestation
              de vente en deux exemplaires. Indique notamment l’identité des
              parties, le modèle, le numéro de série s’il est disponible, le
              prix, la date, le lieu, les documents et accessoires remis, puis
              signe avec le vendeur.
            </p>
            <p className="mb-2">
              Cette lettre de cession garde une trace de la transaction pour les
              deux parties. Elle peut être utile au vendeur pour ses démarches
              auprès de son assureur et à l’acheteur en cas de litige ou de
              revente.
            </p>
            <p className="mb-2">
              Elle ne vérifie pas à elle seule l’origine ou l’état de la roue et
              ne supprime pas automatiquement les responsabilités des parties.
            </p>
            <p className="mb-2">
              Un modèle simplifié est disponible&nbsp;:{' '}
              <Link
                href="/4.guide/BSS-Exemple - Attestation de vente - lettre de cession.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="link-style font-semibold"
              >
                consulter le PDF
              </Link>{' '}
              ou{' '}
              <Link
                href="/4.guide/BSS-Exemple - Attestation de vente - lettre de cession.docx"
                download
                className="link-style font-semibold"
              >
                télécharger le Word modifiable (.docx)
              </Link>
              .
            </p>
            <p className="mb-0">
              Pour les règles applicables entre particuliers et les informations
              recommandées dans une attestation, consulte{' '}
              <Link
                href="https://www.service-public.gouv.fr/particuliers/vosdroits/F31683"
                target="_blank"
                rel="noopener noreferrer"
                className="link-style font-semibold"
              >
                Service-Public.fr
              </Link>
              . Le{' '}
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
          <p className="mb-0 mt-3">
            Avant de rouler, pense aussi à l’
            <Link
              href="/debuter-gyroroue#assurance"
              className="link-style font-semibold"
            >
              assurance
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
        </section>
      </div>

      <section
        id="checklist-occasion"
        className="scroll-mt-24 rounded-2xl border border-brown-300 bg-brown-50 p-5 shadow-sm dark:border-brown-800 dark:bg-slate-900 sm:p-6 print:border-0 print:bg-white print:p-0 print:text-black print:shadow-none"
      >
        <h2 className="mb-2 text-xl font-bold text-brown-900 dark:text-brown-200 sm:text-2xl md:text-2xl print:text-black">
          📋 La checklist à emporter
        </h2>
        <p className="mb-4 text-slate-700 dark:text-slate-200 print:text-black">
          Coche les démarches effectuées, pas un «&nbsp;état garanti&nbsp;».
          Chaque point reste à apprécier selon la roue et les informations
          disponibles.
        </p>
        <p className="mb-4 text-slate-700 dark:text-slate-200 print:hidden">
          Sur téléphone, coche les cases au fur et à mesure ou imprime la liste.
          Les cases ne sont pas enregistrées et peuvent être perdues au
          rechargement.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 print:grid-cols-2">
          {checklist.map((groupe) => (
            <fieldset
              key={groupe.titre}
              className="min-w-0 print:break-inside-avoid"
            >
              <legend className="mb-2 font-bold text-brown-800 dark:text-brown-300 print:text-black">
                {groupe.titre}
              </legend>
              <div className="space-y-2">
                {groupe.points.map((point) => (
                  <label
                    key={point}
                    className="flex items-start gap-2 text-sm text-slate-800 dark:text-slate-100 print:text-black"
                  >
                    <input
                      type="checkbox"
                      className="mt-1 h-4 w-4 shrink-0 accent-brown-700"
                    />
                    <span className="text-sm">{point}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <div className="mt-5 print:hidden">
          <BoutonImprimer />
        </div>
      </section>
    </div>
  )
}
