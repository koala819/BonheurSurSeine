import { creerAuthentification } from '@/src/app/espace-bonheur/authentification/auth'
import type { MessageAuthentification } from '@/src/app/espace-bonheur/authentification/auth'
import { creerEmailsAuthentification } from '@/src/app/espace-bonheur/authentification/emails'

import { obtenirClientTurso } from '@/src/lib/turso'
import nodemailer from 'nodemailer'

// Vérification de l'adresse du site et du secret de connexion.
function configuration() {
  const secret = process.env.ADMIN_BONHEUR_AUTH_SECRET
  const originePreview =
    process.env.VERCEL_ENV === 'preview' ? process.env.VERCEL_URL?.trim() : ''
  const origine = originePreview
    ? `https://${originePreview}`
    : process.env.CLIENT_URL?.trim()
  if (!secret || secret.trim().length < 32 || !origine) {
    throw new Error('Configuration de l’administration incomplète.')
  }
  const url = new URL(origine)
  if (
    !['http:', 'https:'].includes(url.protocol) ||
    (process.env.NODE_ENV === 'production' && url.protocol !== 'https:') ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      'CLIENT_URL doit être une origine valide pour l’administration.',
    )
  }
  return { baseURL: url.origin, secret }
}

// Préparation du service d'envoi des e-mails de réinitialisation.
function emails() {
  const host = process.env.MAIL_HOST?.trim()
  const user = process.env.MAIL_USER?.trim()
  const password = process.env.MAIL_PWD
  const from = process.env.MAIL_FROM?.trim()
  const port = Number(process.env.MAIL_PORT)
  if (
    !host ||
    !user ||
    !password ||
    !from ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535
  ) {
    throw new Error('Configuration des e-mails administrateur incomplète.')
  }
  return creerEmailsAuthentification(
    nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      requireTLS: port !== 465,
      auth: { user, pass: password },
    }),
    from,
  )
}

let services:
  | {
      auth: ReturnType<typeof creerAuthentification>
      database: ReturnType<typeof obtenirClientTurso>
      configuration: ReturnType<typeof configuration>
    }
  | undefined

// Initialisation partagée de la base et de l'authentification administrateur.
export function obtenirServicesAdministration() {
  if (!services) {
    const config = configuration()
    const database = obtenirClientTurso()
    const auth = creerAuthentification({
      ...config,
      database,
      espace: 'administration',
      envoyerVerification: (message: MessageAuthentification) =>
        emails().envoyerVerification(message),
      envoyerReinitialisation: (message: MessageAuthentification) =>
        emails().envoyerReinitialisation(message),
    })
    services = { auth, database, configuration: config }
  }
  return services
}
