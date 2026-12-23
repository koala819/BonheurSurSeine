import type { creerAuthentification } from './auth'

type Authentification = ReturnType<typeof creerAuthentification>

export function creerGestionnaireAuthentification(
  auth: Authentification,
  basePath = '/api/auth',
) {
  return async (request: Request): Promise<Response> => {
    const chemin = new URL(request.url).pathname
    const cheminRelatif = chemin.startsWith(`${basePath}/`)
      ? chemin.slice(basePath.length)
      : ''
    const autorise =
      (request.method === 'GET' &&
        (cheminRelatif === '/get-session' ||
          cheminRelatif === '/verify-email' ||
          /^\/reset-password\/[^/]+$/.test(cheminRelatif))) ||
      (request.method === 'POST' &&
        ['/sign-in/email', '/sign-out', '/reset-password'].includes(
          cheminRelatif,
        ))

    if (!autorise) {
      return new Response('Introuvable', {
        status: 404,
        headers: { 'Cache-Control': 'no-store' },
      })
    }

    const reponse = await auth.handler(request)
    reponse.headers.set('Cache-Control', 'no-store')
    reponse.headers.set('Referrer-Policy', 'no-referrer')
    reponse.headers.set('X-Robots-Tag', 'noindex, nofollow')
    return reponse
  }
}
