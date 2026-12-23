import { NextRequest, NextResponse } from 'next/server'

import { obtenirEmailsAdministrateurs } from '@/src/lib/administrateurs-notifications'
import {
  VOTER_COOKIE,
  ensureVideoSuggestionsDb,
  hashApprovalToken,
  hashVoterId,
  isValidVoterId,
} from '@/src/lib/page-idees-suggestions'
import client from '@/src/lib/turso'
import { randomBytes, randomUUID } from 'node:crypto'
import nodemailer from 'nodemailer'

export const dynamic = 'force-dynamic'

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365
type MailConfig =
  | {
      ok: true
      email: string
      password: string
      host: string
      port: number
      approvalBaseUrl: URL
    }
  | {
      ok: false
      status: number
      error: string
      logMessage?: string
    }

type SuggestionRow = {
  id: number | bigint | string
  title: string
  description: string
  created_at: string
  votes: number | bigint | string
  has_voted: number | bigint | string
  completed: number | bigint | string
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
    .replace(/\r?\n/g, '<br>')
}

function getMailConfig(): MailConfig {
  const email = process.env.MAIL_USER?.trim()
  const password = process.env.MAIL_PWD
  const host = process.env.MAIL_HOST?.trim()
  const portValue = process.env.MAIL_PORT?.trim() ?? ''
  const port = /^\d+$/.test(portValue) ? Number(portValue) : Number.NaN
  const siteUrl = process.env.CLIENT_URL?.trim()

  const missingSettings: string[] = []
  if (!email) missingSettings.push('MAIL_USER')
  if (!password) missingSettings.push('MAIL_PWD')
  if (!host) missingSettings.push('MAIL_HOST')
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    missingSettings.push('MAIL_PORT (doit être un nombre entre 1 et 65535)')
  }
  if (!siteUrl) missingSettings.push('CLIENT_URL')

  if (missingSettings.length > 0) {
    return {
      ok: false,
      status: 503,
      error: `Configuration de notification invalide : ${missingSettings.join(', ')}.`,
      logMessage: `Invalid video suggestion mail configuration: ${missingSettings.join(', ')}`,
    }
  }

  try {
    const parsedSiteUrl = new URL(siteUrl!)
    if (
      !['http:', 'https:'].includes(parsedSiteUrl.protocol) ||
      (process.env.NODE_ENV === 'production' &&
        parsedSiteUrl.protocol !== 'https:')
    ) {
      throw new Error('CLIENT_URL must use HTTP or HTTPS.')
    }

    return {
      ok: true,
      email: email!,
      password: password!,
      host: host!,
      port,
      approvalBaseUrl: new URL(
        '/api/page-idees/suggestions/approve',
        parsedSiteUrl,
      ),
    }
  } catch {
    return {
      ok: false,
      status: 503,
      error: 'La configuration du site ne permet pas cet envoi.',
    }
  }
}

export async function GET(request: NextRequest) {
  await ensureVideoSuggestionsDb()

  const savedVoterId = request.cookies.get(VOTER_COOKIE)?.value
  const voterId = isValidVoterId(savedVoterId) ? savedVoterId : randomUUID()
  const voterHash = hashVoterId(voterId)

  const result = await client.execute({
    sql: `
      SELECT
        s.id,
        s.title,
        s.description,
        s.created_at,
        EXISTS (
          SELECT 1 FROM boite_a_idees_realisees r WHERE r.suggestion_id = s.id
        ) AS completed,
        COUNT(v.suggestion_id) AS votes,
        MAX(CASE WHEN v.voter_hash = ? THEN 1 ELSE 0 END) AS has_voted
      FROM boite_a_idees_liste s
      LEFT JOIN boite_a_idees_vote v ON v.suggestion_id = s.id
      WHERE s.approved = 1
        AND NOT EXISTS (
          SELECT 1 FROM boite_a_idees_archives a WHERE a.suggestion_id = s.id
        )
      GROUP BY s.id
      ORDER BY votes DESC, s.created_at DESC
    `,
    args: [voterHash],
  })

  const response = NextResponse.json({
    suggestions: (result.rows as unknown as SuggestionRow[]).map((row) => ({
      id: Number(row.id),
      title: String(row.title),
      description: String(row.description),
      createdAt: String(row.created_at),
      votes: Number(row.votes),
      hasVoted: Number(row.has_voted) > 0,
      completed: Number(row.completed) === 1,
    })),
  })

  if (voterId !== savedVoterId) {
    response.cookies.set(VOTER_COOKIE, voterId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: COOKIE_MAX_AGE,
    })
  }

  return response
}

export async function POST(request: NextRequest) {
  await ensureVideoSuggestionsDb()

  let body: Record<string, unknown>
  try {
    const parsed: unknown = await request.json()
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json(
        { error: 'Le formulaire est invalide.' },
        { status: 400 },
      )
    }
    body = parsed as Record<string, unknown>
  } catch {
    return NextResponse.json(
      { error: 'Le formulaire est invalide.' },
      { status: 400 },
    )
  }

  const title =
    typeof body.title === 'string'
      ? body.title.replace(/[\r\n]+/g, ' ').trim()
      : ''
  const description =
    typeof body.description === 'string' ? body.description.trim() : ''
  const website = typeof body.website === 'string' ? body.website.trim() : ''

  if (website) {
    return NextResponse.json(
      { error: 'La proposition n’a pas pu être envoyée.' },
      { status: 400 },
    )
  }

  if (title.length < 5 || title.length > 120) {
    return NextResponse.json(
      { error: 'Le sujet doit contenir entre 5 et 120 caractères.' },
      { status: 400 },
    )
  }

  if (description.length < 10 || description.length > 1000) {
    return NextResponse.json(
      { error: 'La description doit contenir entre 10 et 1 000 caractères.' },
      { status: 400 },
    )
  }

  const mailConfig = getMailConfig()
  if (!mailConfig.ok) {
    if (mailConfig.logMessage) {
      console.error(mailConfig.logMessage)
    }
    return NextResponse.json(
      { error: mailConfig.error },
      { status: mailConfig.status },
    )
  }

  const duplicate = await client.execute({
    sql: `
      SELECT id
      FROM boite_a_idees_liste
      WHERE lower(title) = lower(?)
      LIMIT 1
    `,
    args: [title],
  })

  if (duplicate.rows.length > 0) {
    return NextResponse.json(
      { error: 'Une proposition avec ce sujet existe déjà.' },
      { status: 409 },
    )
  }

  const voterId = request.cookies.get(VOTER_COOKIE)?.value
  if (!isValidVoterId(voterId)) {
    return NextResponse.json(
      { error: 'Recharge la page avant d’envoyer une proposition.' },
      { status: 400 },
    )
  }

  const voterHash = hashVoterId(voterId)
  const submissionLimit = await client.execute({
    sql: `
      INSERT INTO boite_a_idees_limite_envois (voter_hash)
      VALUES (?)
      ON CONFLICT (voter_hash) DO UPDATE
        SET submitted_at = CURRENT_TIMESTAMP
        WHERE datetime(submitted_at) <= datetime('now', '-60 seconds')
    `,
    args: [voterHash],
  })

  if (submissionLimit.rowsAffected === 0) {
    return NextResponse.json(
      { error: 'Attends une minute avant d’envoyer une autre proposition.' },
      { status: 429 },
    )
  }

  const approvalToken = randomBytes(32).toString('base64url')
  let suggestionId = 0

  try {
    const inserted = await client.execute({
      sql: `
        INSERT INTO boite_a_idees_liste (title, description)
        VALUES (?, ?)
        RETURNING id
      `,
      args: [title, description],
    })
    const rawId = inserted.rows[0]?.id
    suggestionId =
      typeof rawId === 'number' ||
      typeof rawId === 'bigint' ||
      typeof rawId === 'string'
        ? Number(rawId)
        : Number.NaN

    if (!Number.isSafeInteger(suggestionId) || suggestionId <= 0) {
      throw new Error('Could not retrieve the new video suggestion ID.')
    }

    await client.execute({
      sql: `
        INSERT INTO boite_a_idees_token_validation (
          suggestion_id,
          token_hash,
          expires_at
        )
        VALUES (?, ?, datetime('now', '+7 days'))
      `,
      args: [suggestionId, hashApprovalToken(approvalToken)],
    })

    const approvalUrl = new URL(mailConfig.approvalBaseUrl)
    approvalUrl.searchParams.set('token', approvalToken)

    const safeTitle = escapeHtml(title)
    const safeDescription = escapeHtml(description)

    const transporter = nodemailer.createTransport({
      host: mailConfig.host,
      port: mailConfig.port,
      secure: mailConfig.port === 465,
      auth: { user: mailConfig.email, pass: mailConfig.password },
    })

    await transporter.sendMail({
      from: `"Site BsS - Boîte à idées" <${mailConfig.email}>`,
      to: await obtenirEmailsAdministrateurs(),
      subject: `Idées à valider : ${title}`,
      text: `Nouvelle proposition\n\nSujet : ${title}\n\nDescription : ${description}\n\nPour accepter la proposition (lien valable 7 jours), ouvre cette page puis confirme :\n${approvalUrl.toString()}`,
      html: `
        <h2>Boîte à idées / Nouvelle proposition</h2>
        <p><strong>Sujet :</strong> ${safeTitle}</p>
        <p><strong>Description :</strong><br>${safeDescription}</p>
        <p>
          <a href="${approvalUrl.toString()}">Examiner et accepter la proposition</a>
        </p>
        <p>Le lien expire dans 7 jours. Une confirmation sera demandée après ouverture du lien.</p>
      `,
    })
  } catch (error) {
    console.error('Failed to process or email video suggestion.', error)

    if (suggestionId > 0) {
      await client.execute({
        sql: 'DELETE FROM boite_a_idees_token_validation WHERE suggestion_id = ?',
        args: [suggestionId],
      })
      await client.execute({
        sql: 'DELETE FROM boite_a_idees_liste WHERE id = ? AND approved = 0',
        args: [suggestionId],
      })
    }

    await client.execute({
      sql: 'DELETE FROM boite_a_idees_limite_envois WHERE voter_hash = ?',
      args: [voterHash],
    })

    const message =
      error instanceof Error && /unique constraint failed/i.test(error.message)
        ? 'Une proposition avec ce sujet existe déjà.'
        : 'Le mail de validation n’a pas pu être envoyé. La proposition n’a pas été conservée ; réessaie plus tard.'
    const status =
      message === 'Une proposition avec ce sujet existe déjà.' ? 409 : 503

    return NextResponse.json({ error: message }, { status })
  }

  return NextResponse.json(
    {
      success: true,
      message:
        'Merci ! Ta proposition sera publiée après validation par e-mail.',
    },
    { status: 201 },
  )
}
