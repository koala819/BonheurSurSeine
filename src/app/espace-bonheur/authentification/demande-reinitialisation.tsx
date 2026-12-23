'use client'

import { useActionState } from 'react'

type Etat = { message: string; erreur: boolean }

export function DemandeReinitialisation({
  action,
}: {
  // eslint-disable-next-line no-unused-vars
  action: (etat: Etat, formulaire: FormData) => Promise<Etat>
}) {
  const [etat, envoyer, enCours] = useActionState(action, {
    message: '',
    erreur: false,
  })
  return (
    <form action={envoyer} className="grid gap-3">
      <label className="grid gap-1">
        Adresse e-mail
        <input
          type="email"
          name="email"
          autoComplete="email"
          maxLength={254}
          required
          className="rounded-lg border border-slate-400 bg-white px-3 py-2 text-slate-950"
        />
      </label>
      {etat.message && (
        <p role={etat.erreur ? 'alert' : 'status'}>{etat.message}</p>
      )}
      <button
        disabled={enCours}
        className="rounded-lg bg-sky-800 px-4 py-2 font-semibold text-white disabled:opacity-60"
      >
        {enCours ? 'Envoi…' : 'Recevoir un lien'}
      </button>
    </form>
  )
}
