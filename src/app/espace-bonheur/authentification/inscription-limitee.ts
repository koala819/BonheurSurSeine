import type { creerAuthentification } from './auth'

import type { Client } from '@libsql/client'
import { createHmac } from 'node:crypto'
import { isIP } from 'node:net'

type Authentification = ReturnType<typeof creerAuthentification>
export type ConfigurationLimite = {
  baseURL: string
  secret: string
  production: boolean
  vercel: boolean
}

export class LimiteInscription extends Error {}

export async function limiterEnvoi(
  database: Client,
  configuration: ConfigurationLimite,
  headers: Headers,
  adresseEmail: string,
  table:
    | 'contributeurs_limites_inscription'
    | 'administration_limites_reinitialisation' = 'contributeurs_limites_inscription',
) {
  if (headers.get('origin') !== configuration.baseURL) {
    throw new Error("Origine de l'inscription invalide.")
  }
  if (configuration.production && !configuration.vercel) {
    throw new Error(
      "La limitation d'inscription nécessite l'hébergement Vercel.",
    )
  }
  const ip =
    headers.get('x-vercel-forwarded-for')?.trim() ||
    (configuration.production ? undefined : '127.0.0.1')
  if (!ip || !isIP(ip)) {
    throw new Error("Adresse réseau nécessaire à la limitation d'inscription.")
  }
  const email = adresseEmail.trim().toLowerCase()
  if (!email || email.length > 254) {
    throw new Error('Adresse e-mail invalide.')
  }
  const cle = (type: string, valeur: string) =>
    createHmac('sha256', configuration.secret)
      .update(`${type}:${valeur}`)
      .digest('hex')
  await database.execute({
    sql: `DELETE FROM ${table} WHERE expire_le <= ?`,
    args: [Date.now()],
  })
  const consommer = async (
    identifiant: string,
    duree: number,
    maximum: number,
  ) => {
    const maintenant = Date.now()
    const resultat = await database.execute({
      sql: `INSERT INTO ${table} (cle, nombre, expire_le)
        VALUES (?, 1, ?)
        ON CONFLICT(cle) DO UPDATE SET
          nombre = CASE WHEN expire_le <= ? THEN 1 ELSE nombre + 1 END,
          expire_le = CASE WHEN expire_le <= ? THEN excluded.expire_le ELSE expire_le END
        WHERE expire_le <= ? OR nombre < ?`,
      args: [
        identifiant,
        maintenant + duree,
        maintenant,
        maintenant,
        maintenant,
        maximum,
      ],
    })
    if (resultat.rowsAffected !== 1) {
      throw new LimiteInscription("Trop de tentatives d'inscription.")
    }
  }
  await consommer(cle('ip', ip), 15 * 60 * 1000, 5)
  await consommer(cle('email', email), 60 * 60 * 1000, 3)
  return email
}

export async function demanderReinitialisationAvecLimite(
  auth: Authentification,
  database: Client,
  configuration: ConfigurationLimite,
  headers: Headers,
  adresseEmail: string,
  options?: { administration: true },
) {
  const email = await limiterEnvoi(
    database,
    configuration,
    headers,
    adresseEmail,
    options
      ? 'administration_limites_reinitialisation'
      : 'contributeurs_limites_inscription',
  )
  await auth.api.requestPasswordReset({
    body: {
      email,
      redirectTo: options
        ? '/espace-bonheur/reinitialisation'
        : '/compte/reinitialisation',
    },
  })
}
