import { ExternalLink, Lightbulb } from 'lucide-react'

import Link from 'next/link'

import type { BilanIdees } from '../services/tableau-de-bord'

export function CarteIdees({ bilan }: { bilan: BilanIdees | null }) {
  return (
    <section className="space-y-2 rounded-xl border border-amber-100 bg-white p-3 shadow-sm dark:border-amber-800 dark:bg-slate-950">
      <div className="flex items-center gap-2">
        <div className="rounded-lg bg-amber-100 p-1.5 text-amber-800 dark:bg-amber-900 dark:text-amber-100">
          <Lightbulb aria-hidden="true" size={18} />
        </div>
        <h3 className="!mb-0 !text-base font-semibold">Boîte à idées</h3>
        <Link
          href="/boite-a-idees#parcourir"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Voir les idées publiées (nouvel onglet)"
          title="Voir les idées publiées"
          className="ml-auto shrink-0 rounded p-1 text-amber-800 hover:text-amber-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:text-amber-200"
        >
          <ExternalLink aria-hidden="true" size={18} />
        </Link>
      </div>
      {bilan ? (
        <dl className="space-y-1 text-sm">
          <div className="flex justify-between gap-3">
            <dt>En attente</dt>
            <dd className="font-semibold">{bilan.attente}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt>Publiées</dt>
            <dd className="font-semibold">{bilan.publiees}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt>Réalisées</dt>
            <dd className="font-semibold">{bilan.realisees}</dd>
          </div>
          <div className="flex justify-between gap-3 border-t border-slate-200 pt-2 dark:border-slate-600">
            <dt>Masquées</dt>
            <dd className="font-semibold">{bilan.archivees}</dd>
          </div>
        </dl>
      ) : (
        <p>Données indisponibles : tables des idées absentes.</p>
      )}
    </section>
  )
}
