import type { creerAuthentification } from '@/src/app/espace-bonheur/authentification/auth'

type Authentification = ReturnType<typeof creerAuthentification>

// L'accès nécessite une session active, une adresse vérifiée et le rôle administrateur.
export async function verifierAdministrateur(
  auth: Authentification,
  headers: Headers,
) {
  const session = await auth.api.getSession({ headers })
  if (!session?.user.emailVerified || session.user.role !== 'admin') {
    throw new Error('Une connexion administrateur vérifiée est nécessaire.')
  }
  return session
}
