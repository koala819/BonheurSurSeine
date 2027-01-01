import { ExternalLink, MessageCircle } from 'lucide-react'

import Link from 'next/link'

import type { BilanAvis } from '../services/tableau-de-bord'

export function CarteAvisSite({ bilan }: { bilan: BilanAvis | null }) {
  return (
    <section className="space-y-2 rounded-xl border border-cyan-100 bg-white p-3 shadow-sm dark:border-cyan-800 dark:bg-slate-950">
      <div className="flex items-center gap-2">
        <div className="rounded-lg bg-cyan-100 p-1.5 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-100">
          <MessageCircle aria-hidden="true" size={18} />
        </div>
        <h3 className="!mb-0 !text-base font-semibold">Avis du site</h3>
        <Link
          href="/mille-merci#tonavis"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Voir les avis du site (nouvel onglet)"
          title="Voir les avis du site"
          className="ml-auto shrink-0 rounded p-1 text-cyan-800 hover:text-cyan-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:text-cyan-200"
        >
          <ExternalLink aria-hidden="true" size={18} />
        </Link>
      </div>
      {bilan ? (
        <dl className="space-y-1 text-sm">
          <div className="flex justify-between gap-3">
            <dt>Avis publiés</dt>
            <dd className="font-semibold">{bilan.publies}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt>Note moyenne</dt>
            <dd className="font-semibold">
              {bilan.moyenne === null ? '—' : `${bilan.moyenne.toFixed(2).replace('.', ',')} / 5`}
            </dd>
          </div>
          <div className="flex justify-between gap-3 border-t border-slate-200 pt-2 dark:border-slate-600">
            <dt>Masqués ou bloqués</dt>
            <dd className="font-semibold">{bilan.masques}</dd>
          </div>
        </dl>
      ) : (
        <p>Données indisponibles : table des avis absente.</p>
      )}
    </section>
  )
}
