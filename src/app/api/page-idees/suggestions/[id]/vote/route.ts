import { NextRequest, NextResponse } from 'next/server'

import {
  VOTER_COOKIE,
  ensureVideoSuggestionsDb,
  hashVoterId,
  isValidVoterId,
} from '@/src/lib/page-idees-suggestions'
import client from '@/src/lib/turso'

export const dynamic = 'force-dynamic'

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  await ensureVideoSuggestionsDb()

  const { id: rawId } = await context.params
  const suggestionId = Number(rawId)

  if (!Number.isSafeInteger(suggestionId) || suggestionId <= 0) {
    return NextResponse.json(
      { error: 'Cette proposition est invalide.' },
      { status: 400 },
    )
  }

  const voterId = request.cookies.get(VOTER_COOKIE)?.value
  if (!isValidVoterId(voterId)) {
    return NextResponse.json(
      { error: 'Recharge la page avant de voter.' },
      { status: 400 },
    )
  }

  const suggestion = await client.execute({
    sql: `
      SELECT id
      FROM boite_a_idees_liste
      WHERE id = ? AND approved = 1
    `,
    args: [suggestionId],
  })

  if (suggestion.rows.length === 0) {
    return NextResponse.json(
      { error: 'Cette proposition n’existe pas.' },
      { status: 404 },
    )
  }

  const result = await client.execute({
    sql: `
      INSERT OR IGNORE INTO boite_a_idees_vote (suggestion_id, voter_hash)
      VALUES (?, ?)
    `,
    args: [suggestionId, hashVoterId(voterId)],
  })

  if (result.rowsAffected === 0) {
    return NextResponse.json(
      { error: 'Tu as déjà voté pour cette proposition.' },
      { status: 409 },
    )
  }

  return NextResponse.json({ success: true })
}
