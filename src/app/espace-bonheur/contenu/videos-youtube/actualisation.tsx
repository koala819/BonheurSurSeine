'use client'

import { useActionState } from 'react'

import { actualiserVideosYoutube } from '../../moderation-actions'

export function ActualisationYoutube({
  etat,
}: {
  etat: { miseAJour: string | null; nombre: number } | null
}) {
  const [resultat, action, enCours] = useActionState(actualiserVideosYoutube, {
    message: '',
    erreur: false,
  })

  return (
    <section className="space-y-3">
      <h2 className="!mb-0 !text-xl font-semibold">Vidéos YouTube</h2>
      <form action={action} className="space-y-2">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0 text-sm">
            {!etat ? (
              <p className="!mb-0 text-sm md:text-sm">
                Informations sur la liste indisponibles.
              </p>
            ) : !etat.miseAJour ? (
              <p className="!mb-0 text-sm md:text-sm">
                Aucune mise à jour enregistrée.
              </p>
            ) : (
              <>
                <p className="!mb-0 text-sm md:text-sm">
                  Dernière mise à jour : <strong>{etat.miseAJour}</strong>
                </p>
                <p className="!mb-0 text-sm md:text-sm">
                  Vidéos listées : <strong>{etat.nombre}</strong>
                </p>
              </>
            )}
          </div>
          <button
            type="submit"
            disabled={enCours}
            className="ml-auto shrink-0 rounded-lg bg-cyan-800 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60 dark:bg-cyan-700"
          >
            {enCours ? 'Mise à jour…' : 'Mettre à jour'}
          </button>
        </div>
        <p
          role="status"
          className={`!mb-0 text-sm ${resultat.erreur ? 'text-red-700 dark:text-red-300' : ''}`}
        >
          {enCours ? '' : resultat.message}
        </p>
      </form>
    </section>
  )
}
