import { createHash } from 'node:crypto'

import client from '@/src/lib/turso'

export const VOTER_COOKIE = 'bss_video_idea_voter'

let dbReady: Promise<void> | null = null

export function ensureVideoSuggestionsDb() {
  if (!dbReady) {
    dbReady = (async () => {
      await client.execute(`
        CREATE TABLE IF NOT EXISTS video_suggestions (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          description TEXT NOT NULL,
          approved INTEGER NOT NULL DEFAULT 0,
          created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
      `)
      await client.execute(`
        CREATE TABLE IF NOT EXISTS video_suggestion_votes (
          suggestion_id INTEGER NOT NULL,
          voter_hash TEXT NOT NULL,
          created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
          PRIMARY KEY (suggestion_id, voter_hash)
        )
      `)
      await client.execute(`
        CREATE TABLE IF NOT EXISTS video_suggestion_approval_tokens (
          suggestion_id INTEGER PRIMARY KEY,
          token_hash TEXT NOT NULL UNIQUE,
          expires_at TEXT NOT NULL
        )
      `)
      await client.execute(`
        CREATE TABLE IF NOT EXISTS video_suggestion_submission_limits (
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
