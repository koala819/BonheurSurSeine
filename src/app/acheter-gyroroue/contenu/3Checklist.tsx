import BoutonImprimer from './Checklist-Bouton-imprimer'

const checklist = [
  {
    titre: '1. Avant le déplacement',
    points: [
      'Comparer le prix avec le neuf et les autres annonces',
      'Demander la facture et l’historique des chutes, coupures et réparations',
      'Demander comment la roue a été utilisée et stockée',
      'Vérifier les accessoires fournis et les pièces disponibles',
    ],
  },
  {
    titre: '2. Sur place & à l’essai',
    points: [
      'Recouper le modèle, le numéro de série et les documents/factures',
      'Inspecter la coque, les pédales et le trolley',
      'Avec l’accord du vendeur, regarder sous les protections amovibles',
      'Examiner le pneu, la jante et la suspension si elle existe',
      'Roue éteinte et soulevée, la faire tourner à la main (ni claquement ni frottement)',
      'Roue allumée, tester les boutons, les feux, le Bluetooth et les alertes, puis le free spin',
      'Roue chargée à 100\u00a0%\u00a0: relever la tension dans l’application',
      'Consulter le Smart BMS si la roue en dispose',
      'Vérifier la compatibilité et l’état du chargeur',
      'Avant l’essai, vérifier l’assurance et s’accorder avec le vendeur',
      'Si l’essai est possible, être attentif au freinage, aux bruits et aux alertes',
    ],
  },
  {
    titre: '3. Avant de payer & rouler',
    points: [
      'Faire le point sur les doutes et les frais à prévoir',
      'Convenir du montant et du moyen de paiement, et conserver les échanges',
      'Demander la facture au professionnel ou signer une attestation entre particuliers',
      'Vérifier son assurance responsabilité civile avant de rouler',
    ],
  },
]

export default function Checklist() {
  return (
    <section
      id="acheter-checklist-occasion"
      className="scroll-mt-24 rounded-2xl border border-brown-300 bg-brown-50 p-5 shadow-sm dark:border-brown-800 dark:bg-slate-900 sm:p-6 print:border-0 print:bg-white print:p-0 print:text-black print:shadow-none"
    >
      <h2 className="mb-2 text-xl font-bold text-brown-900 dark:text-brown-200 sm:text-2xl print:text-black">
        📋 La checklist à emporter
      </h2>
      <p className="mb-2 text-slate-700 dark:text-slate-200 print:text-black">
        Coche les contrôles effectués, pas un «&nbsp;état garanti&nbsp;». Une
        case cochée ne remplace ni un diagnostic batterie ni un avis d’atelier.
      </p>
      <p className="mb-5 text-sm text-slate-600 dark:text-slate-300 print:hidden">
        Sur téléphone, coche au fil de la visite ou imprime la feuille. Les
        cases ne sont pas sauvegardées après rechargement.
      </p>

      <div className="grid gap-5 md:grid-cols-3 print:grid-cols-3 print:gap-3">
        {checklist.map((groupe) => (
          <fieldset
            key={groupe.titre}
            className="min-w-0 rounded-xl border border-brown-200/80 bg-white/80 p-4 dark:border-brown-900 dark:bg-slate-950/40 print:rounded-none print:border-0 print:bg-transparent print:p-0 print:break-inside-avoid"
          >
            <legend className="mb-2.5 px-1 font-bold text-brown-900 dark:text-brown-200 print:text-black">
              {groupe.titre}
            </legend>
            <div className="space-y-2.5">
              {groupe.points.map((point) => (
                <label
                  key={point}
                  className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-800 dark:text-slate-100 print:text-xs print:text-black"
                >
                  <input
                    type="checkbox"
                    className="mt-0.5 h-4 w-4 shrink-0 rounded accent-brown-700"
                  />
                  <span>{point}</span>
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
  )
}
