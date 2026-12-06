type TitrePageHeaderProps = {
  eyebrow: string
  title: string
}

export function TitrePageHeader({ eyebrow, title }: TitrePageHeaderProps) {
  return (
    <header className="mx-auto max-w-5xl text-left">
      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
        {eyebrow}
      </p>
      <h1>{title}</h1>
    </header>
  )
}
