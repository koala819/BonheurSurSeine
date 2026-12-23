import Link from 'next/link'

import { Reinitialisation } from '@/src/app/espace-bonheur/authentification/reinitialisation-formulaire'

export const dynamic = 'force-dynamic'

export default async function ReinitialiserAdministration({
  searchParams,
}: {
  searchParams: Promise<{
    token?: string | string[]
    error?: string | string[]
  }>
}) {
  const { token, error } = await searchParams
  return (
    <section className="mx-auto w-full max-w-lg space-y-5 p-6 sm:p-10">
      <h1 className="text-2xl font-bold">
        Nouveau mot de passe administrateur
      </h1>
      {!error && typeof token === 'string' && token ? (
        <Reinitialisation token={token} administration />
      ) : (
        <p>
          Ce lien est invalide ou expiré.{' '}
          <Link className="underline" href="/espace-bonheur/mot-de-passe-oublie">
            Demander un nouveau lien
          </Link>
          .
        </p>
      )}
      <Link
        href="/espace-bonheur"
        className="inline-block text-cyan-800 underline dark:text-cyan-200"
      >
        Revenir à l’administration
      </Link>
    </section>
  )
}
