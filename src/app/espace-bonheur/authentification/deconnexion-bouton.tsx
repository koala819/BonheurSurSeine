'use client'

import { useState } from 'react'

export function DeconnexionBouton({
  administration = false,
}: {
  administration?: boolean
}) {
  const [message, setMessage] = useState('')
  const [enCours, setEnCours] = useState(false)

  async function deconnecter() {
    setEnCours(true)
    setMessage('')
    try {
      const reponse = await fetch(
        administration ? '/api/admin-auth/sign-out' : '/api/auth/sign-out',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: '{}',
        },
      )
      if (!reponse.ok) {
        setMessage('Déconnexion impossible. Réessaie plus tard.')
        return
      }
      window.location.reload()
    } catch {
      setMessage('Déconnexion impossible. Réessaie plus tard.')
    } finally {
      setEnCours(false)
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={deconnecter}
        disabled={enCours}
        className="whitespace-nowrap rounded border border-slate-500 px-3 py-1 font-medium disabled:opacity-60"
      >
        {enCours ? 'Déconnexion…' : 'Se déconnecter'}
      </button>
      {message && <p role="alert">{message}</p>}
    </div>
  )
}
