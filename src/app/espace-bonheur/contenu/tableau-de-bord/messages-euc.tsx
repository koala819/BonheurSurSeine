import { ExternalLink, Gamepad2 } from 'lucide-react'

import Link from 'next/link'

import type { BilanAvis } from '../services/tableau-de-bord'

export function CarteMessagesEuc({ bilan }: { bilan: BilanAvis | null }) {
  return (
    <section className="space-y-2 rounded-xl border border-violet-100 bg-white p-3 shadow-sm dark:border-violet-800 dark:bg-slate-950">
      <div className="flex items-center gap-2">
        <div className="rounded-lg bg-violet-100 p-1.5 text-violet-800 dark:bg-violet-900 dark:text-violet-100">
          <Gamepad2 aria-hidden="true" size={18} />
        </div>
        <h3 className="!mb-0 !text-base font-semibold">EUC-Game</h3>
        <Link
          href="/game-euc"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Voir le jeu EUC-Game (nouvel onglet)"
          title="Voir le jeu EUC-Game"
          className="ml-auto shrink-0 rounded p-1 text-violet-800 hover:text-violet-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:text-violet-200"
        >
          <ExternalLink aria-hidden="true" size={18} />
        </Link>
      </div>
      {bilan ? (
        <dl className="space-y-1 text-sm">
          <div className="flex justify-between gap-3">
            <dt>Messages publiés</dt>
            <dd className="font-semibold">{bilan.publies}</dd>
          </div>
          <div className="flex justify-between gap-3"></div>
          <div className="flex justify-between gap-3 border-t border-slate-200 pt-2 dark:border-slate-600">
            <dt>Masqués ou bloqués</dt>
            <dd className="font-semibold">{bilan.masques}</dd>
          </div>
        </dl>
      ) : (
        <p>Données indisponibles : table des messages absente.</p>
      )}
    </section>
  )
}
