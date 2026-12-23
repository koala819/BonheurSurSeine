import client from '@/src/lib/turso'
import { createHash } from 'node:crypto'

export const VOTER_COOKIE = 'bss_video_idea_voter'

const suggestionTableRenames = [
  ['video_suggestions', 'boite_a_idees_liste'],
  ['video_suggestion_votes', 'boite_a_idees_vote'],
  ['video_suggestion_approval_tokens', 'boite_a_idees_token_validation'],
  ['video_suggestion_submission_limits', 'boite_a_idees_limite_envois'],
] as const

let dbReady: Promise<void> | null = null

async function getSuggestionTableNames() {
  const tableNames = suggestionTableRenames.flat()
  const result = await client.execute({
    sql: `SELECT name FROM sqlite_master WHERE type = 'table' AND name IN (${tableNames
      .map(() => '?')
      .join(', ')})`,
    args: tableNames,
  })
  return new Set(result.rows.map((row: { name: unknown }) => String(row.name)))
}

async function renameLegacySuggestionTables() {
  const existingTables = await getSuggestionTableNames()
  for (const [legacyName, currentName] of suggestionTableRenames) {
    const hasLegacyTable = existingTables.has(legacyName)
    const hasCurrentTable = existingTables.has(currentName)

    if (hasLegacyTable && hasCurrentTable) {
      throw new Error(
        `Cannot migrate ${legacyName}: both it and ${currentName} exist.`,
      )
    }

    if (hasLegacyTable) {
      try {
        await client.execute(
          `ALTER TABLE ${legacyName} RENAME TO ${currentName}`,
        )
      } catch (error) {
        const tablesAfterAttempt = await getSuggestionTableNames()
        if (
          tablesAfterAttempt.has(legacyName) ||
          !tablesAfterAttempt.has(currentName)
        ) {
          throw error
        }
      }
    }
  }
}

export function ensureVideoSuggestionsDb() {
  if (!dbReady) {
    dbReady = (async () => {
      await renameLegacySuggestionTables()
      await client.execute(`
        CREATE TABLE IF NOT EXISTS boite_a_idees_liste (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          description TEXT NOT NULL,
          approved INTEGER NOT NULL DEFAULT 0,
          created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `)
      await client.execute(`
        CREATE TABLE IF NOT EXISTS boite_a_idees_vote (
          suggestion_id INTEGER NOT NULL,
          voter_hash TEXT NOT NULL,
          created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (suggestion_id, voter_hash)
        )
      `)
      await client.execute(`
        CREATE TABLE IF NOT EXISTS boite_a_idees_archives (
          suggestion_id INTEGER PRIMARY KEY
        )
      `)
      await client.execute(`
        CREATE TABLE IF NOT EXISTS boite_a_idees_realisees (
          suggestion_id INTEGER PRIMARY KEY
        )
      `)
      await client.execute(`
        CREATE TABLE IF NOT EXISTS boite_a_idees_token_validation (
          suggestion_id INTEGER PRIMARY KEY,
          token_hash TEXT NOT NULL UNIQUE,
          expires_at TEXT NOT NULL
        )
      `)
      await client.execute(`
        CREATE TABLE IF NOT EXISTS boite_a_idees_limite_envois (
          voter_hash TEXT PRIMARY KEY,
          submitted_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `)
    })()
  }

  return dbReady
}

export function hashVoterId(voterId: string) {
  return createHash('sha256').update(voterId).digest('hex')
}

export function hashApprovalToken(token: string) {
  return createHash('sha256').update(token).digest('hex')
}

export function isValidVoterId(voterId: string | undefined): voterId is string {
  return Boolean(
    voterId &&
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        voterId,
      ),
  )
}

export function isValidApprovalToken(token: string | null): token is string {
  return Boolean(token && /^[A-Za-z0-9_-]{43}$/.test(token))
}
