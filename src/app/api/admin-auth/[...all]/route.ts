import { obtenirServicesAdministration } from '@/src/app/espace-bonheur/contenu/services/services-administration'
import { creerGestionnaireAuthentification } from '@/src/app/espace-bonheur/authentification/auth-http'

export const dynamic = 'force-dynamic'

async function gerer(request: Request) {
  const { auth } = obtenirServicesAdministration()
  return creerGestionnaireAuthentification(auth, '/api/admin-auth')(request)
}

export const GET = gerer
export const POST = gerer
