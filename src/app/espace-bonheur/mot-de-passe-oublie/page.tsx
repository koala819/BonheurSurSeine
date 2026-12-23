import Link from 'next/link'

import { demanderReinitialisationAdmin } from '../moderation-actions'

import { DemandeReinitialisation } from '@/src/app/espace-bonheur/authentification/demande-reinitialisation'

export const dynamic = 'force-dynamic'

export default function MotDePasseOublieAdministration() {
  return (
    <section className="mx-auto w-full max-w-lg space-y-5 p-6 sm:p-10">
      <h1 className="text-2xl font-bold">Mot de passe administrateur oublié</h1>
      <p>
        Indique ton adresse pour recevoir, si un compte existe, un lien de
        réinitialisation.
      </p>
      <DemandeReinitialisation action={demanderReinitialisationAdmin} />
      <Link
        href="/espace-bonheur"
        className="inline-block text-cyan-800 underline dark:text-cyan-200"
      >
        Revenir à l’administration
      </Link>
    </section>
  )
}
