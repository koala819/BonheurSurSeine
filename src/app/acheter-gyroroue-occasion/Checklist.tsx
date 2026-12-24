import BoutonImprimer from './BoutonImprimer'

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

export default function Checklist() {
  return (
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
  )
}
