'use client'

import { useState } from 'react'

import { ChampMotDePasse } from './champ-mot-de-passe'

export function Reinitialisation({
  token,
  administration = false,
}: {
  token: string
  administration?: boolean
}) {
  const [message, setMessage] = useState('')
  const [enCours, setEnCours] = useState(false)

  async function enregistrer(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    const formulaire = new FormData(event.currentTarget)
    const password = formulaire.get('password')
    if (password !== formulaire.get('confirmation')) {
      setMessage('Les mots de passe ne correspondent pas.')
      return
    }
    setEnCours(true)
    try {
      const reponse = await fetch(
        administration
          ? '/api/admin-auth/reset-password'
          : '/api/auth/reset-password',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token, newPassword: password }),
        },
      )
      if (!reponse.ok) {
        setMessage(
          reponse.status === 429
            ? 'Trop de tentatives. Réessaie plus tard.'
            : 'Lien invalide ou expiré. Demande un nouveau lien.',
        )
        return
      }
      window.location.replace(administration ? '/espace-bonheur' : '/compte')
    } catch {
      setMessage('Réinitialisation indisponible. Réessaie plus tard.')
    } finally {
      setEnCours(false)
    }
  }
  return (
    <form method="post" onSubmit={enregistrer} className="grid gap-3">
      <ChampMotDePasse
        libelle="Nouveau mot de passe"
        name="password"
        autoComplete="new-password"
        minLength={8}
        maxLength={128}
      />
      <ChampMotDePasse
        libelle="Confirmer le mot de passe"
        name="confirmation"
        autoComplete="new-password"
        minLength={8}
        maxLength={128}
      />
      {message && <p role="alert">{message}</p>}
      <button
        disabled={enCours}
        className="rounded-lg bg-sky-800 px-4 py-2 font-semibold text-white disabled:opacity-60"
      >
        {enCours ? 'Enregistrement…' : 'Enregistrer mon mot de passe'}
      </button>
    </form>
  )
}
