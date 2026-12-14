type TitrePageHeaderProps = {
  eyebrow: string
  title: string
  eyebrowColor?:
    | 'sky' /* BONHEURSCORE */
    | 'lime' /* CODE PROMO */
    | 'cyan' /* BOITE-A-IDÉES + DICO + PLAN*/
    | 'blue' /* APPRENDRE */
    | 'indigo' /* CHOISIR */
    | 'orange' /* ALLER PLUS LOIN */
    | 'green' /* ESSENTIEL DEBUTER */
    | 'emerald'
    | 'amber'
    | 'fuchsia'
    | 'violet'
}

const eyebrowColors = {
  sky: 'text-sky-600 dark:text-sky-300',
  lime: 'text-lime-600 dark:text-lime-400',
  cyan: 'text-cyan-800 dark:text-cyan-300',
  blue: 'text-blue-700 dark:text-blue-400',
  indigo: 'text-indigo-700 dark:text-indigo-300',
  orange: 'text-orange-800 dark:text-orange-300',
  green: 'text-green-800 dark:text-green-300',
  neutral: 'text-slate-700 dark:text-slate-300',

  emerald: 'text-emerald-800 dark:text-emerald-300',

  amber: 'text-amber-800 dark:text-amber-300',
  fuchsia: 'text-fuchsia-800 dark:text-fuchsia-300',

  violet: 'text-violet-800 dark:text-violet-300',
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
