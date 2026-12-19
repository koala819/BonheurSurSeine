type TitrePageHeaderProps = {
  eyebrow: string
  title: string
  eyebrowColor?:
    | 'sky' /* BONHEURSCORE */
    | 'lime' /* CODE PROMO */
    | 'cyan' /* BOITE-A-IDÉES + DICO + PLAN DU SITE */
    | 'blue' /* APPRENDRE */
    | 'indigo' /* CHOISIR */
    /*---------------------*/
    | 'green' /* ESSENTIEL DEBUTER + DEBALLAGE */
    | 'teal' /* BONSENS */
    | 'rose' /* ASSURANCE */
    | 'stone' /* CODE */
    | 'amber' /* ENTRETIEN */
    | 'violet' /* GROUPE ET ASSO ? */
    /*---------------------*/
    | 'orange' /* ALLER PLUS LOIN */
    | 'purple' /* BATTERIE */
    | 'brown' /* PNEU */
    | 'olive' /* SUSPENSION */ /*
    | 'cyan' /* CHEMIN */
    | 'pink' /* VRAC */
    /*---------------------*/
    | 'emerald'
    | 'fuchsia'
}

const eyebrowColors = {
  sky: 'text-sky-600 dark:text-sky-300' /* BONHEURSCORE */,
  lime: 'text-lime-600 dark:text-lime-400' /* CODE PROMO */,
  cyan: 'text-cyan-800 dark:text-cyan-300' /* BOITE-A-IDÉES + DICO + PLAN DU SITE */,
  blue: 'text-blue-700 dark:text-blue-400' /* APPRENDRE */,
  indigo: 'text-indigo-700 dark:text-indigo-300' /* CHOISIR */,
  /*---------------------*/
  green: 'text-green-600 dark:text-green-600' /* BIEB DEBUTER + DEBALLAGE */,
  teal: 'text-teal-700 dark:text-teal-300' /* BON SENS */,
  rose: 'text-rose-700 dark:text-rose-300' /* ASSURANCE */,
  stone: 'text-stone-700 dark:text-stone-300' /* CODE */,
  amber: 'text-amber-800 dark:text-amber-300' /* ENTRETIEN */,
  violet: 'text-violet-800 dark:text-violet-300' /* GROUPE ET ASSO */,
  /*---------------------*/
  orange: 'text-orange-700 dark:text-orange-300' /* ALLER PLUS LOIN */,
  purple: 'text-purple-800 dark:text-purple-300' /* BATTERIE */,
  brown: 'text-amber-900 dark:text-amber-200' /* PNEU */,
  olive: 'text-lime-800 dark:text-lime-300' /* SUSPENSION */,
  mist: 'text-mist-800 dark:text-mist-300' /* CHEMIN */,
  pink: 'text-pink-700 dark:text-pink-300' /* VRAC */,
  /*---------------------*/
  emerald: 'text-emerald-800 dark:text-emerald-300',
  fuchsia: 'text-fuchsia-800 dark:text-fuchsia-300' /* CHEMIN */,
  neutral: 'text-slate-700 dark:text-slate-300',
}

export function TitrePageHeader({
  eyebrow,
  title,
  eyebrowColor,
}: TitrePageHeaderProps) {
  return (
    <header className="mx-auto max-w-5xl text-left">
      <p
        className={`mb-2 text-sm font-semibold uppercase tracking-widest ${eyebrowColors[eyebrowColor ?? 'neutral']}`}
      >
        {eyebrow}
      </p>
      <h1>{title}</h1>
    </header>
  )
}
