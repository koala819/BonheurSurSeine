'use client'

import { useState } from 'react'

import { ChampMotDePasse } from './champ-mot-de-passe'

export function ConnexionFormulaire({
  administration = false,
}: {
  administration?: boolean
}) {
  const [message, setMessage] = useState('')
  const [enCours, setEnCours] = useState(false)

  async function connecter(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    setEnCours(true)
    const formulaire = new FormData(event.currentTarget)
    try {
      const reponse = await fetch(
        administration
          ? '/api/admin-auth/sign-in/email'
          : '/api/auth/sign-in/email',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: formulaire.get('email'),
            password: formulaire.get('password'),
          }),
        },
      )
      if (!reponse.ok) {
        setMessage(
          reponse.status === 429
            ? 'Trop de tentatives. Réessaie un peu plus tard.'
            : administration
              ? 'Connexion impossible. Vérifie tes identifiants.'
              : 'Connexion impossible. Vérifie tes identifiants. Si ton adresse n’est pas encore vérifiée, utilise le formulaire de création de compte pour recevoir un nouveau lien.',
        )
        return
      }
      window.location.reload()
    } catch {
      setMessage('Connexion indisponible. Réessaie plus tard.')
    } finally {
      setEnCours(false)
    }
  }

  return (
    <form method="post" onSubmit={connecter} className="grid gap-3">
      <label className="grid gap-1 font-medium">
        Adresse e-mail
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          className="rounded-lg border border-slate-400 bg-white px-3 py-2 text-slate-950"
        />
      </label>
      <ChampMotDePasse
        libelle="Mot de passe"
        name="password"
        autoComplete="current-password"
        className="font-medium"
      />
      {message && <p role="alert">{message}</p>}
      <button
        disabled={enCours}
        className="rounded-lg bg-cyan-800 px-4 py-2 font-semibold text-white transition-colors hover:bg-cyan-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 disabled:opacity-60 dark:bg-cyan-700 dark:hover:bg-cyan-600"
      >
        {enCours ? 'Connexion…' : 'Se connecter'}
      </button>
    </form>
  )
}
