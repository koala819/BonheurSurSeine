import { createClient, type Client } from '@libsql/client'

export function obtenirClientTurso(): Client {
  const url = process.env.TURSO_DATABASE_URL
  const authToken = process.env.TURSO_AUTH_TOKEN

  if (!url || !authToken) {
    throw new Error(
      'Missing TURSO_DATABASE_URL or TURSO_AUTH_TOKEN in environment variables',
    )
  }

  const partage = globalThis as typeof globalThis & { __tursoClient?: Client }
  const globalClient = partage.__tursoClient
  if (globalClient) {
    return globalClient
  }

  const client = createClient({ url, authToken })
  partage.__tursoClient = client
  return client
}

const client = {
  execute: (...args: any[]): any => {
    const client = obtenirClientTurso()
    return args.length === 1
      ? client.execute(args[0])
      : client.execute(args[0], args[1])
  },
}

export default client
