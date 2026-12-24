import BoutonImprimer from './BoutonImprimer'

const checklist = [
  {
    titre: '1. Avant le déplacement',
    points: [
      'Comparer le prix avec des annonces similaires',
      'Demander la date d’achat et l’historique de la roue',
      'Demander quels justificatifs et accessoires sont disponibles',
      'Vérifier si les pièces et un réparateur sont accessibles',
      'Comparer le prix au tarif neuf réel (promos incluses) et au marché',
      'Demander l’année, le batch/révision, l’historique de chutes et le stockage',
      'Exiger une preuve récente (vidéo roue allumée/appli) et les accessoires inclus',
      'Vérifier la disponibilité des pièces, du chargeur adapté et d’un atelier',
    ],
  },
  {
    titre: '2. Sur place & à l’essai',
    points: [
      'Comparer le modèle et les informations aux documents disponibles',
      'Inspecter la coque et les pédales',
      'Examiner le pneu et la jante',
      'Vérifier l’éclairage',
      'Examiner la suspension, si la roue en a une',
      'Examiner le chargeur et vérifier sa compatibilité',
      'Demander les informations disponibles dans l’application',
      'Recouper le modèle, le numéro de série et les documents/factures',
      'Inspecter coque, zones sous pads, pédales, axe, trolley et coupe-moteur',
      'Contrôler pneu (usure, flancs), jante et suspension (fuites, jeux, bruits)',
      'Vérifier l’éclairage, les alertes appli et l’état/compatibilité du chargeur',
      'Tester démarrage, freinage, appuis et arrêt immédiat au moindre défaut',
    ],
  },
  {
    titre: '3. Avant de payer & rouler',
    points: [
      'Faire le point sur les défauts et les frais à prévoir',
      'Vérifier l’assurance et les conditions de l’essai',
      'Convenir d’un paiement adapté et conserver les échanges',
      'Entre particuliers, remplir une attestation et en garder un exemplaire',
      'Chiffrer les consommables/réparations et trancher (négocier, faire voir, refuser)',
      'Valider l’accord d’essai, le paiement traçable et conserver les échanges',
      'Exiger la facture (pro) ou signer l’attestation en 2 exemplaires (particulier)',
      'Activer l’assurance EDPM (responsabilité civile) avant le premier trajet',
    ],
  },
]

export default function Checklist() {
  return (
    <section
      id="checklist-occasion"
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
