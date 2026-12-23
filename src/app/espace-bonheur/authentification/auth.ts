import type { Client } from '@libsql/client'
import { LibsqlDialect } from '@libsql/kysely-libsql'
import { betterAuth } from 'better-auth'
import { admin } from 'better-auth/plugins'

export type MessageAuthentification = {
  email: string
  url: string
}

// eslint-disable-next-line no-unused-vars
type EnvoyerMessage = (message: MessageAuthentification) => Promise<void>

type ConfigurationAuthentification = {
  baseURL: string
  secret: string
  database: Client
  envoyerVerification: EnvoyerMessage
  envoyerReinitialisation: EnvoyerMessage
  espace?: 'contributeurs' | 'administration'
}

// L'inscription ne doit pas être exposée sans contrôle des droits.
export function creerAuthentification({
  baseURL,
  secret,
  database,
  envoyerVerification,
  envoyerReinitialisation,
  espace = 'contributeurs',
}: ConfigurationAuthentification) {
  const prefixe =
    espace === 'administration' ? 'administration' : 'contributeurs'
  return betterAuth({
    baseURL,
    basePath: espace === 'administration' ? '/api/admin-auth' : '/api/auth',
    secret,
    telemetry: { enabled: false },
    database: {
      dialect: new LibsqlDialect({ client: database }),
      type: 'sqlite',
    },
    user: { modelName: `${prefixe}_user` },
    session: { modelName: `${prefixe}_session` },
    account: { modelName: `${prefixe}_account` },
    verification: { modelName: `${prefixe}_verification` },
    rateLimit: {
      enabled: true,
      storage: 'database',
      modelName: `${prefixe}_rate_limit`,
    },
    advanced: {
      ipAddress: { ipAddressHeaders: ['x-vercel-forwarded-for'] },
      cookiePrefix:
        espace === 'administration' ? 'bonheur-admin' : 'better-auth',
    },
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: true,
      revokeSessionsOnPasswordReset: true,
      sendResetPassword: async ({ user, url }) => {
        await envoyerReinitialisation({ email: user.email, url })
      },
    },
    emailVerification: {
      sendOnSignUp: true,
      autoSignInAfterVerification: true,
      sendVerificationEmail: async ({ user, url }) => {
        await envoyerVerification({ email: user.email, url })
      },
    },
    plugins: [admin()],
  })
}
