import { NextResponse } from 'next/server'

import { obtenirEmailsAdministrateurs } from '@/src/lib/select-mail-admin'
import client from '@/src/lib/turso'
import nodemailer from 'nodemailer'

export const dynamic = 'force-dynamic'

const delaiEnvoi = 60_000
const derniersEnvois = new Map<string, number>()

// =====================================================
// Mots interdits
// =====================================================
const bannedWords = [
  'con',
  'wizzas',
  'connard',
  'idiot',
  'pd',
  'merde',
  'fdp',
  'bobo',
  'parisien',
  'travelo',
  'juif',
  'youpin',
  'shit',
  'fuck',
  'abruti',
  'pute',
  'salope',
  'tamere',
  'triso',
  'pauv',
  'gogo',
  'debile',
  'bite',
  'encul',
  'cul',
  'tarace',
  'naz',
]

// =====================================================
// Nettoyage & modération
// =====================================================
function removeAccents(str: string): string {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

// Remplace les chiffres/symboles par des lettres proches (leetspeak)
function replaceLeetspeak(str: string): string {
  return str
    .replace(/0/g, 'o')
    .replace(/1/g, 'i')
    .replace(/3/g, 'e')
    .replace(/4/g, 'a')
    .replace(/5/g, 's')
    .replace(/7/g, 't')
    .replace(/@/g, 'a')
    .replace(/\$/g, 's')
}

function containsBannedWord(comment: string): string | null {
  const mots = replaceLeetspeak(removeAccents(comment.toLowerCase()))
    .split(/[^a-z0-9]/)
    .filter(Boolean)
  for (const w of bannedWords) {
    if (mots.includes(replaceLeetspeak(removeAccents(w.toLowerCase())))) return w
  }
  return null
}

function escapeHtml(texte: string) {
  return texte
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

// =====================================================
// Initialisation DB (une seule fois)
// =====================================================
let dbReady: Promise<void> | null = null

function initDBOnce() {
  if (!dbReady) {
    dbReady = client
      .execute(
        `
      CREATE TABLE IF NOT EXISTS eucgame_avis (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        rating INTEGER NOT NULL,
        pseudo TEXT,
        comment TEXT,
        approved INTEGER DEFAULT 0,
        flagged TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );
    `,
      )
      .then(() => {})
      .catch((error: unknown) => {
        dbReady = null
        throw error
      })
  }
  return dbReady
}

// =====================================================
// GET — nombre de messages approuvés et dix messages les plus récents
// =====================================================
export async function GET() {
  await initDBOnce()

  const countResult = await client.execute(`
    SELECT COUNT(*) as count
    FROM eucgame_avis
    WHERE approved = 1
  `)

  const commentsResult = await client.execute(`
    SELECT pseudo, comment
    FROM eucgame_avis
    WHERE approved = 1 AND comment IS NOT NULL AND comment != ''
    ORDER BY created_at DESC, id DESC
    LIMIT 10
  `)

  return NextResponse.json({
    count: Number(countResult.rows[0].count),
    comments: (commentsResult.rows as { pseudo: string | null; comment: string }[]).map((row) => ({
      pseudo: row.pseudo || 'Anonyme',
      comment: row.comment,
    })),
  })
}

// =====================================================
// POST (lors de la saisie) — modération + insertion
// =====================================================
export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Formulaire invalide.' }, { status: 400 })
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Formulaire invalide.' }, { status: 400 })
  }

  const { pseudo, comment } = body as Record<string, unknown>
  const safePseudo = typeof pseudo === 'string' ? pseudo.trim() : ''
  const safeComment = typeof comment === 'string' ? comment.trim() : ''
  if (
    !safePseudo ||
    safePseudo.length > 20 ||
    !/^[\p{L}\p{N} ._-]+$/u.test(safePseudo)
  ) {
    return NextResponse.json(
      { error: 'Le pseudo est invalide (20 caractères maximum).' },
      { status: 400 },
    )
  }
  if (!safeComment || safeComment.length > 250) {
    return NextResponse.json(
      { error: 'Le message est obligatoire (250 caractères maximum).' },
      { status: 400 },
    )
  }

  const ip =
    request.headers.get('x-vercel-forwarded-for')?.trim() ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip')?.trim() ||
    'unknown'
  const maintenant = Date.now()
  for (const [adresse, date] of derniersEnvois) {
    if (maintenant - date >= delaiEnvoi) derniersEnvois.delete(adresse)
  }
  const dernierEnvoi = derniersEnvois.get(ip)
  if (dernierEnvoi !== undefined && maintenant - dernierEnvoi < delaiEnvoi) {
    return NextResponse.json(
      { error: 'Trop de requêtes. Réessaie dans un instant.' },
      { status: 429 },
    )
  }
  derniersEnvois.set(ip, maintenant)

  const flagged = containsBannedWord(safePseudo) || containsBannedWord(safeComment)
  const approved = !flagged

  try {
    await initDBOnce()
    await client.execute({
      sql: `
        INSERT INTO eucgame_avis (rating, pseudo, comment, approved, flagged)
        VALUES (?, ?, ?, ?, ?)
      `,
      args: [5, safePseudo, safeComment, approved ? 1 : 0, flagged],
    })
  } catch (error) {
    if (derniersEnvois.get(ip) === maintenant) derniersEnvois.delete(ip)
    // eslint-disable-next-line no-console
    console.error("Échec de l'enregistrement du message EUC-Game.", error)
    return NextResponse.json(
      { error: 'Le message ne peut pas être enregistré. Réessaie plus tard.' },
      { status: 500 },
    )
  }

  try {
    const email = process.env.MAIL_USER?.trim()
    const pass = process.env.MAIL_PWD
    const host = process.env.MAIL_HOST?.trim()
    const portText = process.env.MAIL_PORT?.trim() ?? ''
    const port = /^\d+$/.test(portText) ? Number(portText) : NaN
    if (!email || !pass || !host || !Number.isInteger(port) || port < 1 || port > 65535) {
      throw new Error('Configuration e-mail incomplète ou invalide.')
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user: email, pass },
    })
    const resultat = await transporter.sendMail({
      from: `"Site BsS - Page Mystère" <${email}>`,
      to: await obtenirEmailsAdministrateurs(),
      subject: `🏆 ${safePseudo} a trouvé la page`,
      text: `Nouveau message EUC-Game\n\nPseudo : ${safePseudo}\nMessage : ${safeComment}\n\nModération : ${approved ? 'publié automatiquement' : 'en attente de modération'}`,
      html: `<h2>Nouveau message EUC-Game</h2>
        <p><strong>Pseudo :</strong> ${escapeHtml(safePseudo)}</p>
        <p><strong>Message :</strong><br>${escapeHtml(safeComment).replace(/\r?\n/g, '<br>')}</p>
        <p><strong>Modération :</strong> ${approved ? 'Publié automatiquement' : 'En attente de modération'}</p>`,
    })
    if (resultat.rejected.length > 0) {
      throw new Error('Un ou plusieurs destinataires ont été refusés.')
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Message EUC-Game enregistré, mais notification impossible.', error)
  }

  return NextResponse.json({ success: true, approved })
}
