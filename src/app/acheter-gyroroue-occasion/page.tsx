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

import Checklist from './Checklist'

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
            Tu as un modèle en tête ou tu souhaites juste avoir une roue pour
            apprendre ? Acheter une roue neuve représente souvent un budget
            conséquent. L’occasion est une piste pertinente pour découvrir et
            apprendre la monoroue à moindre frais.
          </p>
          <p className="mb-0 font-semibold text-brown-900 dark:text-brown-200">
            💡 Ce guide t’aide à poser les bonnes questions, à savoir ce que tu
            peux vérifier et à repérer ce qui mérite un avis avant d’acheter.
          </p>
          <a
            href="#checklist-occasion"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-brown-700 px-4 py-2 font-semibold text-white hover:bg-brown-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown-700 dark:bg-brown-600 dark:hover:bg-brown-700 dark:focus-visible:outline-brown-300"
          >
            <ClipboardCheck aria-hidden="true" size={19} />
            Voir la checklist
          </a>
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
          <h2 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl">
            🔎 1. Filtrer l’annonce avant même de contacter le vendeur
          </h2>
          <p className="mb-4">
            En gyroroue, le piège classique est d’acheter une occasion trop
            chère par rapport au risque pris. Avant d’écrire un message, passe
            l’annonce au crible en 30&nbsp;secondes pour savoir si elle mérite
            ton temps.
          </p>

          <div className="space-y-4">
            <div className="rounded-xl border border-brown-100 bg-brown-50 p-4 dark:border-brown-900 dark:bg-brown-950/50">
              <h3 className="mb-1 text-base font-bold text-brown-900 dark:text-brown-200">
                1. L’écart avec le neuf justifie-t-il le risque&nbsp;?
              </h3>
              <p className="m-0">
                Compare le prix demandé au{' '}
                <strong className="text-brown-900 dark:text-brown-200">
                  prix neuf réel (promos comprises)
                </strong>
                , pas au prix catalogue de lancement. Si l’économie est faible,
                perdre la garantie légale et assumer une batterie d’âge inconnu
                n’est rarement rentable. Pense aussi au coût invisible&nbsp;: un
                pneu à changer, un chargeur manquant ou une révision de
                suspension peuvent vite faire grimper la facture de 150 à
                300&nbsp;€.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
                <h3 className="mb-2 text-base font-bold text-brown-900 dark:text-brown-200">
                  2. Ce que les détails techniques disent
                </h3>
                <ul className="list-outside list-disc space-y-1.5 pl-5 text-sm sm:text-base">
                  <li>
                    <strong>Version &amp; batch&nbsp;:</strong> deux roues du
                    même nom peuvent avoir des cartes mères, moteurs ou
                    suspensions très différents selon l’année de sortie.
                  </li>
                  <li>
                    <strong>Kilométrage &amp; cohérence&nbsp;:</strong> une roue
                    de 3 ans avec 200&nbsp;km n’est pas forcément une aubaine
                    (risque de batterie mal stockée). À l’inverse, une roue qui
                    a roulé régulièrement peut être plus saine.
                  </li>
                  <li>
                    <strong>Accessoires inclus&nbsp;:</strong> chargeur
                    d’origine, powerpads, siège, béquille… Note ce qui manque.
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
                <h3 className="mb-2 text-base font-bold text-brown-900 dark:text-brown-200">
                  3. Le contexte de vente
                </h3>
                <ul className="list-outside list-disc space-y-1.5 pl-5 text-sm sm:text-base">
                  <li>
                    <strong>Remise en main propre&nbsp;:</strong> une gyroroue
                    est lourde et embarque une grosse batterie lithium. Un envoi
                    coûte cher et empêche toute vérification avant paiement.
                  </li>
                  <li>
                    <strong>Le profil du vendeur&nbsp;:</strong> un membre actif
                    d’une communauté (Discord, forum, groupe local) laisse un
                    historique rassurant qu’un compte créé la veille n’a pas.
                  </li>
                  <li>
                    <strong>Qualité des photos&nbsp;:</strong> des clichés nets
                    de la coque, du pneu, du dessous des pédales et de l’écran
                    d’appli montrent que le vendeur n’a rien à cacher.
                  </li>
                </ul>
              </div>
            </div>

            <div className="rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400 dark:bg-amber-950">
              <p className="m-0">
                ⚠️{' '}
                <strong className="text-brown-900 dark:text-brown-200">
                  Feu rouge immédiat&nbsp;:
                </strong>{' '}
                prix anormalement bas, photos récupérées sur Internet, refus de
                montrer la roue allumée ou d’indiquer le lieu exact, demande
                d’acompte hors plateforme sécurisée. Ne perds pas de temps à
                négocier&nbsp;: passe à l’annonce suivante.
              </p>
            </div>
          </div>
        </section>

        <section
          id="annonce"
          className="scroll-mt-24 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6"
        >
          <h2 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl">
            🔎 L&apos;annonce&nbsp;: éviter les pièges
          </h2>
          <p className="">
            Une annonce séduisante n&apos;est pas toujours synonyme de bonne
            affaire. Le{' '}
            <strong className="text-brown-900 dark:text-brown-200">
              prix affiché
            </strong>{' '}
            ne fait pas tout. C&apos;est un point de départ qui ne reflète pas
            toute la réalité.
          </p>
          <p>
            Deux roues identiques en apparence, et à des prix similaires peuvent
            être dans des états différents.
          </p>
          <ul className="list-outside list-disc space-y-2 pl-5">
            <li>
              <strong className="text-brown-900 dark:text-brown-200">
                Révision et batch&nbsp;:
              </strong>{' '}
              identifie l’année, la révision matérielle éventuelle et
              l’historique de série (certains modèles évoluent fortement d’un
              lot à l’autre).
            </li>
            <li>
              <strong className="text-brown-900 dark:text-brown-200">
                Kilométrage remis en contexte&nbsp;:
              </strong>{' '}
              un faible kilométrage peut rassurer… ou masquer une longue
              immobilisation néfaste pour la batterie. À l’inverse, un gros
              kilométrage bien entretenu peut valoir le coup.
            </li>
            <li>
              <strong className="text-brown-900 dark:text-brown-200">
                Inclus dans la vente&nbsp;:
              </strong>{' '}
              chargeur d’origine (ou compatible vérifié), powerpads, béquille,
              facture ou pièces de rechange. L’absence d’un chargeur adapté
              alourdit vite la note.
            </li>
            <li>
              <strong className="text-brown-900 dark:text-brown-200">
                Budget complet et suivi&nbsp;:
              </strong>{' '}
              ajoute pneu, roulements, suspension, transport et disponibilité
              des pièces/réparateurs avant de juger si l’écart avec le neuf
              justifie le risque.
            </li>
          </ul>
          <div className="mt-4 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400 dark:bg-amber-950">
            <p className="m-0">
              ⚠️ Prix très en dessous du marché, photos recyclées ou floues,
              refus d’une vidéo récente de la roue allumée ou pression pour un
              acompte hors plateforme&nbsp;:{' '}
              <strong className="text-brown-900 dark:text-brown-200">
                passe ton tour ou exige des preuves vérifiables avant tout
                engagement.
              </strong>
            </p>
          </div>
        </section>

        <section
          id="annonce"
          className="scroll-mt-24 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6"
        >
          <h2 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl md:text-2xl">
            🔎 1. L’annonce : une bonne affaire&nbsp;?
          </h2>
          <p className="mb-3">
            Compare plusieurs annonces avant de te déplacer&nbsp;: deux roues
            identiques peuvent être dans des états différents. Les{' '}
            <strong className="text-brown-800 dark:text-brown-200">
              prix affichés
            </strong>{' '}
            sont des repères, pas forcément les prix de vente.
          </p>
          <ul className="list-outside list-disc space-y-2 pl-5">
            <li>
              <strong className="text-brown-800 dark:text-brown-200">
                Modèle et version&nbsp;:
              </strong>{' '}
              vérifie la version, l’année d’achat et les éléments inclus
              (chargeur, pads, accessoires).
            </li>
            <li>
              <strong className="text-brown-800 dark:text-brown-200">
                Kilométrage&nbsp;:
              </strong>{' '}
              compare-le à l’âge, aux photos et à l’usage de la roue. Il ne
              suffit pas à connaître son état ni son historique.
            </li>
            <li>
              <strong className="text-brown-800 dark:text-brown-200">
                Coût réel&nbsp;:
              </strong>{' '}
              ajoute au prix les frais prévisibles&nbsp;: pneu, entretien,
              accessoires ou transport. Vérifie aussi la disponibilité des
              pièces et la possibilité de faire entretenir la roue.
            </li>
          </ul>
          <div className="mt-4 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400 dark:bg-amber-950">
            <p className="m-0">
              ⚠️ Prix très inférieur aux autres annonces, photos insuffisantes
              ou demande de paiement pressante&nbsp;?{' '}
              <strong className="text-brown-800 dark:text-brown-200">
                Vérifie avant d’envoyer de l’argent.
              </strong>
            </p>
          </div>
        </section>

        <section
          id="vendeur"
          className="scroll-mt-24 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6"
        >
          <h2 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl">
            💬 2. Contacter le vendeur : trier le récit des faits
          </h2>
          <p className="mb-4">
            Un premier message sert moins à négocier qu’à jauger la transparence
            du vendeur. Les meilleures annonces s’accompagnent de réponses
            précises, datées et recoupables&nbsp;; les réponses évasives ou
            contradictoires doivent te faire lever le pied avant tout
            déplacement.
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-brown-100 bg-brown-50 p-4 dark:border-brown-900 dark:bg-brown-950/50">
              <h3 className="mb-1.5 text-base font-bold text-brown-900 dark:text-brown-200">
                Vécu &amp; chutes réelles
              </h3>
              <p className="m-0 text-sm sm:text-base">
                Évite les formulations vagues&nbsp;: demande quand la roue a
                chuté pour la dernière fois, à quelle allure, sur quel sol, et
                ce qui a été changé après coup (coque, pédales, trolley, axe,
                carte mère).
              </p>
            </div>

            <div className="rounded-xl border border-brown-100 bg-brown-50 p-4 dark:border-brown-900 dark:bg-brown-950/50">
              <h3 className="mb-1.5 text-base font-bold text-brown-900 dark:text-brown-200">
                Rythme de roulage &amp; stockage
              </h3>
              <p className="m-0 text-sm sm:text-base">
                Demande à quelle fréquence elle roule aujourd’hui, combien de
                temps elle est restée sans servir et à quel niveau de charge
                elle a dormi. Une roue «&nbsp;peu utilisée&nbsp;» peut avoir
                souffert d’un mauvais hivernage.
              </p>
            </div>

            <div className="rounded-xl border border-brown-100 bg-brown-50 p-4 dark:border-brown-900 dark:bg-brown-950/50">
              <h3 className="mb-1.5 text-base font-bold text-brown-900 dark:text-brown-200">
                Entretien &amp; pièces sensibles
              </h3>
              <p className="m-0 text-sm sm:text-base">
                Qui a fait la dernière révision&nbsp;? Y a-t-il eu des
                infiltrations (pluie, lavage), des bruits de roulements, un
                changement de pneu ou une intervention sur la suspension&nbsp;?
              </p>
            </div>

            <div className="rounded-xl border border-brown-100 bg-brown-50 p-4 dark:border-brown-900 dark:bg-brown-950/50">
              <h3 className="mb-1.5 text-base font-bold text-brown-900 dark:text-brown-200">
                Traçabilité &amp; motif de vente
              </h3>
              <p className="m-0 text-sm sm:text-base">
                Facture d’origine, historique de cession, numéro de série
                visible&nbsp;: l’absence d’un papier ne condamne pas d’office
                une roue, mais l’accumulation de zones d’ombre pèse sur le prix
                et sur la revente future.
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
            <h3 className="mb-1.5 text-base font-bold text-brown-900 dark:text-brown-200">
              Ce qu’il est légitime de demander avant de se déplacer
            </h3>
            <ul className="list-outside list-disc space-y-1.5 pl-5 text-sm sm:text-base">
              <li>
                <strong>Une preuve de vie récente&nbsp;:</strong> courte vidéo
                montrant la roue qui s’allume, l’éclairage et l’écran de
                l’application sans défaut apparent.
              </li>
              <li>
                <strong>La cohérence photo / texte&nbsp;:</strong> un cliché net
                du numéro de série (à recouper avec les documents si tu en as)
                et des zones souvent masquées par les pads.
              </li>
              <li>
                <strong>Le cadre si c’est un pro&nbsp;:</strong> ce qui est
                réellement contrôlé avant remise, la durée de garantie et les
                conditions de prise en charge.
              </li>
            </ul>
          </div>

          <div className="mt-4 rounded-xl border-l-4 border-brown-500 bg-brown-50 p-4 dark:border-brown-400 dark:bg-brown-950/50">
            <p className="m-0">
              <strong className="text-brown-900 dark:text-brown-200">
                Réflexe de tri&nbsp;:
              </strong>{' '}
              si le vendeur botte en touche sur les chutes, refuse toute vidéo
              récente ou te presse de payer pour «&nbsp;bloquer la roue&nbsp;»,
              ne cherche pas à le convaincre — c’est déjà une réponse.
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
            Demande au vendeur comment la roue a été utilisée et
            entretenue&nbsp;:
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-xl border border-brown-100 bg-brown-50 p-3 dark:border-brown-900 dark:bg-brown-950/50">
              <p className="m-0">
                <strong className="text-brown-800 dark:text-brown-200">
                  Usage&nbsp;:
                </strong>{' '}
                depuis quand as-tu la roue&nbsp;? Pour quels trajets et sur
                quels terrains&nbsp;? Pourquoi vends-tu la roue&nbsp;?
              </p>
            </div>
            <div className="rounded-xl border border-brown-100 bg-brown-50 p-3 dark:border-brown-900 dark:bg-brown-950/50">
              <p className="m-0">
                <strong className="text-brown-800 dark:text-brown-200">
                  Historique&nbsp;:
                </strong>{' '}
                chutes, infiltrations, réparations, pièces remplacées ou
                modifications&nbsp;?
              </p>
            </div>
            <div className="rounded-xl border border-brown-100 bg-brown-50 p-3 dark:border-brown-900 dark:bg-brown-950/50">
              <p className="m-0">
                <strong className="text-brown-800 dark:text-brown-200">
                  Batterie&nbsp;:
                </strong>{' '}
                comment la roue a-t-elle été stockée&nbsp;? Y a-t-il eu un souci
                de charge ou un remplacement de batterie&nbsp;?
              </p>
            </div>
            <div className="rounded-xl border border-brown-100 bg-brown-50 p-3 dark:border-brown-900 dark:bg-brown-950/50">
              <p className="m-0">
                <strong className="text-brown-800 dark:text-brown-200">
                  Documents&nbsp;:
                </strong>{' '}
                facture d’origine, attestations de ventes précédentes ou
                justificatifs de réparation sont-ils disponibles&nbsp;?
              </p>
            </div>
          </div>
          <p className="mb-0 mt-3">
            La facture et l’historique aident à recouper les informations. Leur
            absence ne prouve pas à elle seule un problème. Compare le{' '}
            <strong className="text-brown-800 dark:text-brown-200">
              numéro de série
            </strong>{' '}
            avec les documents lorsqu’il y figure.
          </p>
        </section>

        <section
          id="batterie"
          className="scroll-mt-24 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6"
        >
          <h2 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl">
            🔋 3. La batterie : le vrai juge de paix (et de sécurité)
          </h2>
          <p className="mb-4">
            Sur une gyroroue, la batterie concentre à la fois le gros du budget
            de remplacement et le risque de coupure soudaine. Un kilométrage bas
            ne garantit rien&nbsp;: le vieillissement calendaire, la température
            de stockage et l’historique de charge pèsent souvent plus lourd que
            le compteur.
          </p>

          <div className="space-y-4">
            <div className="rounded-xl border border-brown-100 bg-brown-50 p-4 dark:border-brown-900 dark:bg-brown-950/50">
              <h3 className="mb-1.5 text-base font-bold text-brown-900 dark:text-brown-200">
                Ce qu’un test rapide ne peut pas prouver
              </h3>
              <p className="m-0 text-sm sm:text-base">
                Une jauge à 100&nbsp;% à l’arrêt ou un tour de parking ne
                révèlent ni l’usure réelle des cellules, ni un déséquilibre de
                packs, ni la chute de tension sous charge. Sur une batterie
                fatiguée ou mal équilibrée, le risque n’est pas seulement de
                perdre de l’autonomie&nbsp;: c’est d’arriver plus vite aux
                limites de la roue.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
                <h3 className="mb-2 text-base font-bold text-brown-900 dark:text-brown-200">
                  Contrôles sans démontage
                </h3>
                <ul className="list-outside list-disc space-y-1.5 pl-5 text-sm sm:text-base">
                  <li>
                    <strong>Lecture applicative&nbsp;:</strong> observe la
                    tension globale, les écarts éventuels signalés par le BMS
                    (selon le modèle) et l’historique d’alertes, en gardant en
                    tête qu’une appli peut masquer une cellule faible.
                  </li>
                  <li>
                    <strong>Chargeur &amp; connectique&nbsp;:</strong> vérifie
                    la correspondance exacte (tension, intensité, prise),
                    l’absence de bricolage, de jeu ou de brûlure sur le port de
                    charge.
                  </li>
                  <li>
                    <strong>Conditions de vie&nbsp;:</strong> re-cellulage
                    artisanal, pack changé sans trace, immersion ou stockage
                    prolongé à l’extrême sont des facteurs de décote majeurs.
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
                <h3 className="mb-2 text-base font-bold text-brown-900 dark:text-brown-200">
                  Arbitrage en cas de doute
                </h3>
                <ul className="list-outside list-disc space-y-1.5 pl-5 text-sm sm:text-base">
                  <li>
                    <strong>Pas d’improvisation&nbsp;:</strong> n’ouvre jamais
                    un pack et ne fais pas de mesures maison sur la batterie.
                  </li>
                  <li>
                    <strong>Avis qualifié&nbsp;:</strong> si l’âge ou l’usage
                    interrogent, conditionne l’achat à un contrôle en atelier
                    spécialisé ou intègre un remplacement complet dans ton
                    calcul.
                  </li>
                  <li>
                    <strong>Renoncement propre&nbsp;:</strong> une batterie
                    douteuse à prix «&nbsp;correct&nbsp;» est rarement une bonne
                    affaire.
                  </li>
                </ul>
              </div>
            </div>

            <div className="rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400 dark:bg-amber-950">
              <p className="m-0">
                ⚠️{' '}
                <strong className="text-brown-900 dark:text-brown-200">
                  Stop immédiat&nbsp;:
                </strong>{' '}
                gonflement, odeur de solvant ou de chaud, suintement, port de
                charge noirci ou chauffe anormale. Ne branche pas la roue, ne
                roule pas, éloigne-la des matières inflammables et fais appel à
                un professionnel (en cas de fumée ou d’incendie&nbsp;: 18 ou 112
                en France).
              </p>
            </div>
          </div>

          <p className="mb-0 mt-4 text-sm sm:text-base">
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
        </section>

        <section
          id="batterie"
          className="scroll-mt-24 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6"
        >
          <h2 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl md:text-2xl">
            🔋 3. La batterie : ce qu’on peut savoir… et ce qu’on ne voit pas
          </h2>
          <p className="mb-3">
            Une roue qui a peu roulé n’a pas forcément une batterie en bon état.
            Son âge, son usage et son stockage comptent aussi. Demande depuis
            quand elle n’a pas servi et comment elle a été stockée.
          </p>
          <ul className="list-outside list-disc space-y-2 pl-5">
            <li>
              <strong className="text-brown-800 dark:text-brown-200">
                Historique&nbsp;:
              </strong>{' '}
              demande s’il y a eu un choc important, une infiltration, un
              remplacement de batterie ou des difficultés de charge.
            </li>
            <li>
              <strong className="text-brown-800 dark:text-brown-200">
                Application&nbsp;:
              </strong>{' '}
              avec le vendeur, consulte les informations disponibles
              (kilométrage, charge selon le modèle). Elles ne remplacent pas
              l’historique.
            </li>
            <li>
              <strong className="text-brown-800 dark:text-brown-200">
                Chargeur&nbsp;:
              </strong>{' '}
              examine-le ainsi que son connecteur, sans les démonter. Vérifie
              qu’il est prévu pour la roue ou compatible, notamment pour la
              tension, l’ampérage et la prise. Une prise qui s’adapte ne suffit
              pas à confirmer la compatibilité.
            </li>
          </ul>
          <div className="mt-4 rounded-xl border-l-4 border-brown-500 bg-brown-50 p-4 dark:border-brown-400 dark:bg-brown-950/50">
            <p className="m-0">
              <strong className="text-brown-800 dark:text-brown-200">
                À retenir&nbsp;:
              </strong>{' '}
              une jauge à 100&nbsp;%, une tension affichée ou un court essai ne
              prouvent pas que la batterie est saine. En cas de doute, demande
              un diagnostic à un professionnel qualifié. N’ouvre pas la batterie
              et ne mesure pas ses composants toi-même.
            </p>
          </div>
          <div className="mt-3 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400 dark:bg-amber-950">
            <p className="m-0">
              ⚠️ Chaleur anormale, gonflement, odeur suspecte ou dommage
              inquiétant&nbsp;:{' '}
              <strong className="text-brown-800 dark:text-brown-200">
                ne roule pas et ne recharge pas la roue.
              </strong>{' '}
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
          <h2 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl">
            🛞 4. Inspection sur place : séparer l’usure du défaut grave
          </h2>
          <p className="mb-4">
            Fais le tour de la roue dans l’ordre, à la lumière du jour, sans
            démonter ce que le vendeur refuse de voir. L’objectif n’est pas de
            chasser la moindre rayure, mais de distinguer un{' '}
            <strong className="text-brown-900 dark:text-brown-200">
              consommable à chiffrer
            </strong>{' '}
            d’un{' '}
            <strong className="text-brown-900 dark:text-brown-200">
              point critique
            </strong>{' '}
            qui compromet la fiabilité.
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-1.5 text-base font-bold text-brown-900 dark:text-brown-200">
                Coque, fixations &amp; zones masquées
              </h3>
              <p className="m-0 text-sm sm:text-base">
                Traque les fissures près des vis, des pédales et du trolley,
                ainsi que les réparations de fortune. Les pads et protections
                masquent souvent des chocs&nbsp;: demande ce qui se cache
                dessous et observe l’alignement général.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-1.5 text-base font-bold text-brown-900 dark:text-brown-200">
                Pédales, axes &amp; trolley
              </h3>
              <p className="m-0 text-sm sm:text-base">
                Vérifie l’ouverture/fermeture des pédales, l’absence de jeu
                anormal, l’état des butées et le coulissement du trolley. Des
                bords très marqués racontent l’historique de chutes plus
                fidèlement qu’un discours.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-1.5 text-base font-bold text-brown-900 dark:text-brown-200">
                Pneu, flancs &amp; jante
              </h3>
              <p className="m-0 text-sm sm:text-base">
                Regarde la profondeur de sculpture, l’usure asymétrique (souvent
                liée à la pression ou à la posture), les craquelures et tout
                voile ou choc sur la jante. Un pneu rincé se négocie&nbsp;; une
                jante douteuse exige un avis.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-1.5 text-base font-bold text-brown-900 dark:text-brown-200">
                Suspension, allumage &amp; bruits
              </h3>
              <p className="m-0 text-sm sm:text-base">
                Sur une roue suspendue, cherche suintements, biellettes
                marquées, claquements ou affaissement asymétrique. À l’allumage,
                contrôle feux, coupe-moteur, messages d’erreur et grognements
                inhabituels.
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border-l-4 border-brown-500 bg-brown-50 p-4 dark:border-brown-400 dark:bg-brown-950/50">
            <h3 className="mb-2 text-base font-bold text-brown-900 dark:text-brown-200">
              Grille de décision après le tour de roue
            </h3>
            <ul className="list-outside list-disc space-y-1.5 pl-5 text-sm sm:text-base">
              <li>
                <strong>On négocie&nbsp;:</strong> pneu en fin de vie, grip ou
                pads usés, rayures superficielles — à condition d’intégrer le
                vrai coût des pièces.
              </li>
              <li>
                <strong>On fait vérifier&nbsp;:</strong> jeu suspect, bruit de
                roulement naissant, comportement de suspension flou — avis
                d’atelier ou renoncement.
              </li>
              <li>
                <strong>On refuse&nbsp;:</strong> structure fissurée, défaut
                électronique/alerte non expliquée, refus de montrer un point
                sensible.
              </li>
            </ul>
          </div>

          <p className="mb-0 mt-4 text-sm sm:text-base">
            Pour approfondir&nbsp;:{' '}
            <Link
              href="/guide-utile-gyroroue#guide-pneu-titre"
              className="link-style font-semibold"
            >
              le guide pneu
            </Link>{' '}
            et{' '}
            <Link
              href="/guide-utile-gyroroue#guide-suspension-titre"
              className="link-style font-semibold"
            >
              le guide suspension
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
            Des rayures ne sont pas forcément inquiétantes. En revanche, fais
            éclaircir toute{' '}
            <strong className="text-brown-800 dark:text-brown-200">
              fissure, déformation ou jeu inhabituel
            </strong>{' '}
            avant l’achat.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-2 text-lg font-bold md:text-lg">
                Coque, pédales et trolley
              </h3>
              <p className="m-0">
                Cherche les{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  fissures, déformations, pièces manquantes ou jeux anormaux
                </strong>
                . Vérifie le déploiement des pédales et du trolley. Les pads
                peuvent masquer la coque&nbsp;: demande au vendeur ce qu’il sait
                de son état, sans rien démonter.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-2 text-lg font-bold md:text-lg">
                Pneu et jante
              </h3>
              <p className="m-0">
                Vérifie l’
                <strong className="text-brown-800 dark:text-brown-200">
                  usure du pneu
                </strong>
                , ses flancs, les coupures et les craquelures. Pour une jante
                déformée, demande un avis. Un pneu à remplacer n’exclut pas
                l’achat, mais représente un coût.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-2 text-lg font-bold md:text-lg">
                Suspension, si la roue en a une
              </h3>
              <p className="m-0">
                Cherche des{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  traces de fuite, pièces abîmées, jeu ou bruit inhabituel
                </strong>
                . Demande quand et par qui elle a été entretenue&nbsp;: un
                contrôle visuel ne dit pas tout.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-2 text-lg font-bold md:text-lg">
                Mise en route et éclairage
              </h3>
              <p className="m-0">
                Sans signe inquiétant, demande au vendeur d’allumer la roue et
                de montrer les commandes et les feux. Fais éclaircir toute{' '}
                <strong className="text-brown-800 dark:text-brown-200">
                  alerte persistante ou tout comportement anormal
                </strong>{' '}
                avant l’essai.
              </p>
            </div>
          </div>
          <div className="mt-4 rounded-xl border-l-4 border-brown-500 bg-brown-50 p-4 dark:border-brown-400 dark:bg-brown-950/50">
            <h3 className="mb-2 text-lg font-bold md:text-lg">
              Comment décider après l’inspection&nbsp;?
            </h3>
            <ul className="list-outside list-disc space-y-2 pl-5">
              <li>
                <strong className="text-brown-800 dark:text-brown-200">
                  Défaut identifié&nbsp;:
                </strong>{' '}
                renseigne-toi sur la réparation, son coût et la disponibilité
                des pièces. Ajoute les frais au prix de la roue.
              </li>
              <li>
                <strong className="text-brown-800 dark:text-brown-200">
                  Doute à éclaircir&nbsp;:
                </strong>{' '}
                pour un bruit, un jeu inhabituel ou une question sur la
                batterie, demande un avis qualifié avant de décider.
              </li>
              <li>
                <strong className="text-brown-800 dark:text-brown-200">
                  Doute important non résolu&nbsp;:
                </strong>{' '}
                si tu ne peux pas faire vérifier un point inquiétant ou obtenir
                les réponses nécessaires, prends le temps de réfléchir et
                n’hésite pas à renoncer.
              </li>
            </ul>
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
        </section>

        <section
          id="essai"
          className="scroll-mt-24 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6"
        >
          <h2 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl">
            🛡️ 5. L’essai : un test de cohérence, pas un brevet de fiabilité
          </h2>
          <p className="mb-4">
            Un tour de pâté de maisons rassure, mais ne valide ni l’autonomie
            réelle ni l’endurance thermique. Considère l’essai comme un{' '}
            <strong className="text-brown-900 dark:text-brown-200">
              test de cohérence mécanique
            </strong>{' '}
            : si quelque chose cloche à basse vitesse, inutile d’insister pour
            «&nbsp;voir ce qu’elle a dans le ventre&nbsp;».
          </p>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-1.5 text-base font-bold text-brown-900 dark:text-brown-200">
                1. Avant de monter
              </h3>
              <p className="m-0 text-sm sm:text-base">
                Accord clair du vendeur, équipement complet, spot dégagé et
                cadre d’assurance vérifié. Clarifie aussi la règle du jeu en cas
                de chute pendant l’essai.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-1.5 text-base font-bold text-brown-900 dark:text-brown-200">
                2. Pendant le roulage
              </h3>
              <p className="m-0 text-sm sm:text-base">
                Teste démarrage, freinage progressif, appuis gauche/droite et
                passage de petites irrégularités. Écoute les frottements, clics
                ou alertes inhabituelles.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-1.5 text-base font-bold text-brown-900 dark:text-brown-200">
                3. Si tu débutes
              </h3>
              <p className="m-0 text-sm sm:text-base">
                Ne force pas un essai hors de ton niveau. Fais-toi accompagner
                par un wheeler expérimenté qui validera le comportement, ou
                contente-toi d’une démonstration maîtrisée du vendeur.
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400 dark:bg-amber-950">
            <p className="m-0">
              ⚠️{' '}
              <strong className="text-brown-900 dark:text-brown-200">
                Couper court&nbsp;:
              </strong>{' '}
              vibration anormale, jeu qui s’amplifie, coupure de couple ou
              message d’alerte au freinage. Arrête l’essai immédiatement — un
              problème qui se manifeste à froid ne s’arrange pas en insistant.
            </p>
          </div>
        </section>

        <section
          id="essai"
          className="scroll-mt-24 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6"
        >
          <h2 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl md:text-2xl">
            🛡️ 5. L’essai : utile, mais pas à n’importe quel prix
          </h2>
          <p className="mb-3">
            Un essai aide à savoir si la roue te convient et à repérer une
            anomalie. Un court trajet{' '}
            <strong className="text-brown-800 dark:text-brown-200">
              ne garantit pas son état
            </strong>
            .
          </p>
          <ul className="list-outside list-disc space-y-2 pl-5">
            <li>
              <strong className="text-brown-800 dark:text-brown-200">
                Avant&nbsp;:
              </strong>{' '}
              demande l’accord du vendeur, équipe-toi, choisis un lieu adapté et
              vérifie les conditions d’assurance. Ne roule pas si la roue
              présente un signe inquiétant.
            </li>
            <li>
              <strong className="text-brown-800 dark:text-brown-200">
                Pendant&nbsp;:
              </strong>{' '}
              respecte les limites de la roue et de ton expérience. Surveille
              les bruits, les alertes et son comportement au démarrage, en
              roulant et au freinage. Arrête en cas d’anomalie.
            </li>
            <li>
              <strong className="text-brown-800 dark:text-brown-200">
                Tu débutes&nbsp;?
              </strong>{' '}
              Fais-toi accompagner par une personne expérimentée. Si les
              conditions ne sont pas adaptées, renonce à l’essai.
            </li>
          </ul>
          <p className="mb-0 mt-3">
            Si tu ne peux pas essayer la roue, le vendeur peut éventuellement te
            montrer son fonctionnement.
          </p>
        </section>

        <section
          id="vente"
          className="scroll-mt-24 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6"
        >
          <h2 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl">
            📝 6. Conclure la vente : trace écrite, paiement et mise en route
          </h2>
          <p className="mb-4">
            Avant de libérer les fonds, vérifie que l’accord est clair sur ce
            qui est vendu, dans quel état et avec quel recours. Une transaction
            propre protège autant l’acheteur (origine, litige, revente) que le
            vendeur (décharge, assurance, contestation).
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-1.5 text-base font-bold text-brown-900 dark:text-brown-200">
                Achat chez un professionnel
              </h3>
              <p className="m-0 text-sm sm:text-base">
                Exige une facture détaillée mentionnant le modèle, le numéro de
                série et les conditions de garantie. L’occasion auprès d’un pro
                relève notamment de la{' '}
                <Link
                  href="https://www.service-public.gouv.fr/particuliers/vosdroits/F11094"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-style font-semibold"
                >
                  garantie légale de conformité
                </Link>
                .
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <h3 className="mb-1.5 text-base font-bold text-brown-900 dark:text-brown-200">
                Achat entre particuliers &amp; paiement
              </h3>
              <p className="m-0 text-sm sm:text-base">
                Privilégie un moyen de paiement traçable et conforme au cadre de
                la plateforme. La{' '}
                <Link
                  href="https://www.service-public.gouv.fr/particuliers/vosdroits/F11007"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-style font-semibold"
                >
                  garantie des vices cachés
                </Link>{' '}
                reste soumise à conditions&nbsp;: garde l’annonce, les échanges
                et la preuve de règlement.
              </p>
            </div>
          </div>

          <section
            id="attestation-vente"
            className="mt-4 scroll-mt-24 rounded-xl border-l-4 border-brown-500 bg-brown-50 p-4 dark:border-brown-400 dark:bg-brown-950/50"
          >
            <div className="mb-2 flex items-center justify-between gap-3">
              <h3 className="m-0 text-lg font-bold text-brown-900 dark:text-brown-200">
                📄 Attestation de vente (lettre de cession)
              </h3>
              <Link
                href="/4.guide/BSS-Exemple - Attestation de vente - lettre de cession.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0"
              >
                <Image
                  src={vente}
                  alt="Modèle d’attestation de vente pour gyroroue"
                  className="h-10 w-[70px] rounded-lg border border-black object-cover"
                />
              </Link>
            </div>
            <p className="mb-2 text-sm sm:text-base">
              Rédige une{' '}
              <strong className="text-brown-900 dark:text-brown-200">
                attestation en deux exemplaires
              </strong>{' '}
              signée par les deux parties&nbsp;: identité, coordonnées, modèle,
              numéro de série (si disponible), prix, date, lieu, défauts connus,
              chargeurs et accessoires remis. Ce document trace la cession
              (assurance, litige, revente), mais ne remplace ni la vérification
              technique ni la preuve d’origine.
            </p>
            <p className="mb-2 text-sm sm:text-base">
              Modèles prêts à remplir&nbsp;:{' '}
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
            <p className="mb-0 text-sm sm:text-base">
              Repères officiels&nbsp;:{' '}
              <Link
                href="https://www.service-public.gouv.fr/particuliers/vosdroits/F31683"
                target="_blank"
                rel="noopener noreferrer"
                className="link-style font-semibold"
              >
                Service-Public.fr (vente entre particuliers)
              </Link>{' '}
              et{' '}
              <Link
                href="https://www.service-public.gouv.fr/particuliers/vosdroits/R20300"
                target="_blank"
                rel="noopener noreferrer"
                className="link-style font-semibold"
              >
                formulaire Cerfa
              </Link>{' '}
              (réservé aux véhicules immatriculés).
            </p>
          </section>

          <p className="mb-0 mt-4 text-sm sm:text-base">
            Dernier réflexe avant de rouler&nbsp;: active ton{' '}
            <Link
              href="/debuter-gyroroue#assurance"
              className="link-style font-semibold"
            >
              assurance EDPM
            </Link>{' '}
            et recale-toi sur les{' '}
            <Link
              href="/debuter-gyroroue#code"
              className="link-style font-semibold"
            >
              règles de circulation
            </Link>
            .
          </p>
        </section>

        <section
          id="vente"
          className="scroll-mt-24 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6"
        >
          <h2 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300 sm:text-2xl md:text-2xl">
            📝 6. Avant de payer
          </h2>
          <p className="mb-3">
            Avant de payer, vérifie que la roue{' '}
            <strong className="text-brown-800 dark:text-brown-200">
              correspond à ton usage
            </strong>{' '}
            et que tu as les informations nécessaires pour décider.
          </p>
          <p className="mb-3">
            Chez un professionnel, la{' '}
            <strong className="text-brown-800 dark:text-brown-200">
              garantie légale de conformité
            </strong>{' '}
            s’applique aussi à l’occasion. Entre particuliers, la garantie des
            vices cachés peut s’appliquer sous conditions. Demande au vendeur
            professionnel les conditions de vente et la facture. Voir
            Service-Public.fr&nbsp;:{' '}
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
            Choisis un{' '}
            <strong className="text-brown-800 dark:text-brown-200">
              moyen de paiement adapté
            </strong>
            . Méfie-toi des liens reçus hors de la plateforme et ne paie pas
            sous pression avant les vérifications convenues.
          </p>

          {/*--------------------------------------------------------*/}
          {/*                       BLOC 1                           */}
          {/*--------------------------------------------------------*/}
          <div className="mt-0 scroll-mt-40" id="guide-vrac-occaz">
            <h3 className="mt-2 mb-2 flex items-center gap-2 justify-between">
              ➡️ Modèle d&apos;attestation de vente
              <Link
                href="/4.guide/BSS-Exemple - Attestation de vente - lettre de cession.docx"
                target="_blank"
                className="link-style"
              >
                <Image
                  src={vente}
                  alt="Modèle attestation de vente gyroroue"
                  className="p1 border border-black rounded-lg cursor-pointer max-w-[70px] max-h-[40px]"
                />
              </Link>
            </h3>
            <div className="ml-6">
              <p className="mb-2">
                Lors d&apos;une vente d&apos;occasion, la{' '}
                <b>lettre de cession</b> formalise la transaction et protège les
                2 parties&nbsp;:
              </p>
              <ul className="list-disc pl-5 mb-2">
                <li>
                  <b>Vendeur&nbsp;: </b>dégage la responsabilité dès la remise
                  de la roue, justifie la cession auprès de ton assureur (la
                  responsabilité civile reste obligatoire tant que l&apos;EDPM
                  n&apos;est ni détruit ni revendu) et trace la vente en cas de
                  contestation.
                </li>
                <li>
                  <b>Acheteur&nbsp;: </b>atteste de l&apos;origine licite du
                  matériel et facilite les démarches en cas de vol, de sinistre,
                  de panne, de litige ou de nouvelle revente.
                </li>
              </ul>
              <p className="mb-2">
                À titre de repère, il existe un{' '}
                <Link
                  href="https://www.service-public.gouv.fr/particuliers/vosdroits/R20300"
                  target="_blank"
                  className="link-style font-semibold"
                >
                  formulaire Cerfa
                </Link>{' '}
                pour les véhicules immatriculés, tandis que{' '}
                <Link
                  href="https://www.service-public.gouv.fr/particuliers/vosdroits/F31683"
                  target="_blank"
                  className="link-style font-semibold"
                >
                  le site officiel Service-Public.fr
                </Link>{' '}
                précise les règles pour les autres biens (requis au-delà de
                1&nbsp;500€, informations à faire apparaitre,...).
              </p>
              <p className="mb-2">
                Un modèle simplifié (.docx) est disponible ❇️
                <Link
                  href="/4.guide/BSS-Exemple - Attestation de vente - lettre de cession.docx"
                  target="_blank"
                  className="link-style"
                >
                  &nbsp;<b>ICI</b>&nbsp;
                </Link>
                ❇️.
              </p>
            </div>
          </div>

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
              Entre particuliers, garde les échanges et remplis une{' '}
              <strong className="text-brown-800 dark:text-brown-200">
                attestation en deux exemplaires
              </strong>
              . Indique l’identité des parties, le modèle, le numéro de série
              s’il est disponible, le prix, la date, le lieu, les défauts
              connus, les documents et accessoires remis. Signe avec le vendeur.
            </p>
            <p className="mb-2">
              Cette lettre garde une trace de la vente. Elle peut servir pour
              les démarches d’assurance, un litige ou une revente.
            </p>
            <p className="mb-2">
              Elle ne vérifie pas l’origine ou l’état de la roue et ne supprime
              pas automatiquement les responsabilités des parties.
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

      <p className="mb-2 mt-0">
        Une bonne occasion n’est pas seulement une roue à bon prix. C’est une
        roue adaptée à ton usage, dont tu comprends l’état et les frais
        possibles.
      </p>

      <Checklist />
    </div>
  )
}
