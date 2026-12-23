import { NextRequest, NextResponse } from 'next/server'

import {
  ensureVideoSuggestionsDb,
  hashApprovalToken,
  isValidApprovalToken,
} from '@/src/lib/page-idees-suggestions'
import client from '@/src/lib/turso'

export const dynamic = 'force-dynamic'

function pageResponse(content: string, status = 200) {
  return new NextResponse(
    `<!doctype html>
      <html lang="fr">
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <meta name="referrer" content="no-referrer">
          <title>Validation de proposition - Bonheur Sur Seine</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 0; padding: 2rem 1rem; background: #f3f4f6; color: #111827; }
            main { max-width: 38rem; margin: 4rem auto; padding: 2rem; background: white; border-radius: 1rem; box-shadow: 0 8px 24px #0001; }
            h1 { font-size: 1.5rem; }
            button { margin-top: 1rem; padding: .8rem 1.2rem; border: 0; border-radius: .5rem; background: #0e7490; color: white; font-size: 1rem; font-weight: bold; cursor: pointer; }
            .subject { padding: 1rem; background: #ecfeff; border-radius: .5rem; }
          </style>
        </head>
        <body><main>${content}</main></body>
      </html>`,
    {
      status,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
        'Referrer-Policy': 'no-referrer',
        'X-Robots-Tag': 'noindex, nofollow',
        'X-Content-Type-Options': 'nosniff',
      },
    },
  )
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export async function GET(request: NextRequest) {
  await ensureVideoSuggestionsDb()

  const token = new URL(request.url).searchParams.get('token')
  if (!isValidApprovalToken(token)) {
    return pageResponse(
      '<h1>Lien invalide</h1><p>Ce lien de validation est invalide.</p>',
      400,
    )
  }

  const result = await client.execute({
    sql: `
      SELECT s.id, s.title, s.description
      FROM boite_a_idees_liste s
      INNER JOIN boite_a_idees_token_validation t
        ON t.suggestion_id = s.id
      WHERE t.token_hash = ?
        AND t.expires_at > CURRENT_TIMESTAMP
        AND s.approved = 0
        AND NOT EXISTS (
          SELECT 1 FROM boite_a_idees_archives a WHERE a.suggestion_id = s.id
        )
    `,
    args: [hashApprovalToken(token)],
  })

  const suggestion = result.rows[0]
  if (!suggestion) {
    return pageResponse(
      '<h1>Lien expiré ou déjà utilisé</h1><p>Cette proposition n’est plus en attente de validation.</p>',
      410,
    )
  }

  return pageResponse(`
    <h1>Valider une proposition vidéo</h1>
    <p>Confirme que tu souhaites publier cette proposition sur la boîte à idées :</p>
    <p class="subject">
      <strong>${escapeHtml(String(suggestion.title))}</strong><br>
      ${escapeHtml(String(suggestion.description))}
    </p>
    <form action="/api/page-idees/suggestions/approve" method="post">
      <input type="hidden" name="token" value="${escapeHtml(token)}">
      <button type="submit">Accepter et publier</button>
    </form>
  `)
}

export async function POST(request: NextRequest) {
  await ensureVideoSuggestionsDb()

  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return pageResponse(
      '<h1>Requête invalide</h1><p>La validation n’a pas abouti.</p>',
      400,
    )
  }

  const rawToken = formData.get('token')
  const token = typeof rawToken === 'string' ? rawToken : null
  if (!isValidApprovalToken(token)) {
    return pageResponse(
      '<h1>Lien invalide</h1><p>Ce lien de validation est invalide.</p>',
      400,
    )
  }

  const pending = await client.execute({
    sql: `
      SELECT t.suggestion_id
      FROM boite_a_idees_token_validation t
      JOIN boite_a_idees_liste s ON s.id = t.suggestion_id
      WHERE t.token_hash = ? AND t.expires_at > CURRENT_TIMESTAMP
        AND s.approved = 0
        AND NOT EXISTS (
          SELECT 1 FROM boite_a_idees_archives a WHERE a.suggestion_id = s.id
        )
    `,
    args: [hashApprovalToken(token)],
  })

  const suggestionId = Number(pending.rows[0]?.suggestion_id)
  if (!Number.isSafeInteger(suggestionId) || suggestionId <= 0) {
    return pageResponse(
      '<h1>Lien expiré ou déjà utilisé</h1><p>Cette proposition n’est plus en attente de validation.</p>',
      410,
    )
  }

  const modification = await client.execute({
    sql: `UPDATE boite_a_idees_liste SET approved = 1
      WHERE id = ? AND approved = 0
        AND NOT EXISTS (
          SELECT 1 FROM boite_a_idees_archives a
          WHERE a.suggestion_id = boite_a_idees_liste.id
        )`,
    args: [suggestionId],
  })
  if (modification.rowsAffected !== 1) {
    return pageResponse(
      '<h1>Proposition indisponible</h1><p>Cette proposition n’est plus en attente de validation.</p>',
      410,
    )
  }
  await client.execute({
    sql: 'DELETE FROM boite_a_idees_token_validation WHERE suggestion_id = ?',
    args: [suggestionId],
  })

  return pageResponse(
    '<h1>Proposition publiée</h1><p>La proposition est maintenant visible dans la boîte à idées.</p>',
  )
}
