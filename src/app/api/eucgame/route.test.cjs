require('tsx/cjs')

const assert = require('node:assert/strict')
const { test, after } = require('node:test')
const { createClient } = require('@libsql/client')
const nodemailer = require('nodemailer')

process.env.TURSO_DATABASE_URL = 'file::memory:'
process.env.TURSO_AUTH_TOKEN = 'fixture-locale'
process.env.MAIL_USER = 'expediteur@example.test'
process.env.MAIL_PWD = 'fixture-locale'
process.env.MAIL_HOST = 'smtp.example.test'
process.env.MAIL_PORT = '587'

const db = createClient({ url: 'file::memory:' })
globalThis.__tursoClient = db
const createTransport = nodemailer.createTransport
let mails = []
let erreurMail = false
nodemailer.createTransport = () => ({
  sendMail: async (message) => {
    if (erreurMail) throw new Error('SMTP indisponible')
    mails.push(message)
    return { rejected: [] }
  },
})
const { GET, POST } = require('./route.ts')
const { GET: liste } = require('../eucgame-popup/paginated/route.ts')
const journal = globalThis.console
const originalConsoleError = journal.error

after(() => {
  nodemailer.createTransport = createTransport
  journal.error = originalConsoleError
  db.close()
  delete globalThis.__tursoClient
})

function requete(body, ip) {
  return new Request('http://localhost/api/eucgame', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-vercel-forwarded-for': ip,
    },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

test('enregistrement, modération et notification des messages EUC-Game', async () => {
  await db.execute(`CREATE TABLE administration_user (
    email TEXT, role TEXT, emailVerified INTEGER, banned INTEGER
  )`)
  await db.execute(`INSERT INTO administration_user VALUES
    ('admin@example.test', 'admin', 1, 0),
    ('banni@example.test', 'admin', 1, 1),
    ('autre@example.test', 'user', 1, 0)`)

  const invalide = await POST(requete('{', '192.0.2.1'))
  assert.equal(invalide.status, 400)
  for (const body of [
    { pseudo: '', comment: 'Bonjour' },
    { pseudo: '<img>', comment: 'Bonjour' },
    { pseudo: 'A'.repeat(21), comment: 'Bonjour' },
    { pseudo: 'Test', comment: '' },
    { pseudo: 'Test', comment: 'a'.repeat(251) },
  ]) {
    assert.equal((await POST(requete(body, '192.0.2.1'))).status, 400)
  }

  const texte = `Un message <b>agréable</b> ${'a'.repeat(200)}`
  const accepte = await POST(
    requete({ pseudo: ' Élodie ', comment: texte, rating: 1 }, '192.0.2.1'),
  )
  assert.equal(accepte.status, 200)
  assert.deepEqual(await accepte.json(), { success: true, approved: true })
  const lignes = await db.execute('SELECT rating, pseudo, comment, approved FROM eucgame_avis')
  assert.equal(lignes.rows.length, 1)
  assert.equal(lignes.rows[0].rating, 5)
  assert.equal(lignes.rows[0].pseudo, 'Élodie')
  assert.equal(lignes.rows[0].comment, texte)
  assert.equal(lignes.rows[0].approved, 1)
  assert.deepEqual(mails[0].to, ['admin@example.test'])
  assert.match(mails[0].html, /&lt;b&gt;agréable&lt;\/b&gt;/)
  assert.doesNotMatch(mails[0].html, /Note/)

  const limite = await POST(requete({ pseudo: 'Test', comment: 'Bonjour' }, '192.0.2.1'))
  assert.equal(limite.status, 429)
  assert.equal((await db.execute('SELECT id FROM eucgame_avis')).rows.length, 1)

  const attendu = await POST(requete({ pseudo: 'Test', comment: 'idiot' }, '192.0.2.2'))
  assert.deepEqual(await attendu.json(), { success: true, approved: false })
  assert.match(mails[1].text, /en attente de modération/)
  const enAttente = await db.execute("SELECT approved, flagged FROM eucgame_avis WHERE pseudo = 'Test'")
  assert.equal(enAttente.rows[0].approved, 0)
  assert.equal(enAttente.rows[0].flagged, 'idiot')

  const motEntier = await POST(requete({ pseudo: 'Test', comment: 'Ce concours est bien' }, '192.0.2.3'))
  assert.equal((await motEntier.json()).approved, true)

  erreurMail = true
  const erreurs = []
  journal.error = (...args) => erreurs.push(args[0])
  const conserve = await POST(requete({ pseudo: 'Test', comment: 'Message conserve' }, '192.0.2.4'))
  assert.deepEqual(await conserve.json(), { success: true, approved: true })
  assert.equal((await db.execute("SELECT id FROM eucgame_avis WHERE comment = 'Message conserve'")).rows.length, 1)
  assert.match(erreurs[0], /notification impossible/)

  erreurMail = false
  await db.execute("UPDATE administration_user SET banned = 1 WHERE role = 'admin'")
  const sansAdmin = await POST(requete({ pseudo: 'Test', comment: 'Message sans admin' }, '192.0.2.5'))
  assert.equal((await sansAdmin.json()).success, true)
  assert.equal((await db.execute("SELECT id FROM eucgame_avis WHERE comment = 'Message sans admin'")).rows.length, 1)
  assert.match(erreurs[1], /notification impossible/)

  await db.execute("UPDATE administration_user SET banned = 0 WHERE email = 'admin@example.test'")
  globalThis.__tursoClient = {
    execute: async (statement) => {
      if (typeof statement === 'object' && statement.sql.includes('INSERT INTO eucgame_avis')) {
        throw new Error('Base indisponible')
      }
      return db.execute(statement)
    },
  }
  const echecBase = await POST(requete({ pseudo: 'Test', comment: 'Nouvelle tentative' }, '192.0.2.6'))
  assert.equal(echecBase.status, 500)
  assert.match(erreurs[2], /enregistrement/)
  globalThis.__tursoClient = db
  const reprise = await POST(requete({ pseudo: 'Test', comment: 'Nouvelle tentative' }, '192.0.2.6'))
  assert.equal(reprise.status, 200)

  const recentes = await (await GET()).json()
  assert.equal(recentes.count, 5)
  assert.equal(recentes.comments[0].comment, 'Nouvelle tentative')
  assert.equal(recentes.comments.some((message) => message.comment === 'idiot'), false)
  assert.equal('rating' in recentes.comments[0], false)
  assert.equal('average' in recentes, false)

  const premierePage = await (await liste(new Request('http://localhost/api/eucgame-popup/paginated?offset=0&limit=2'))).json()
  const deuxiemePage = await (await liste(new Request('http://localhost/api/eucgame-popup/paginated?offset=2&limit=2'))).json()
  const dernierePage = await (await liste(new Request('http://localhost/api/eucgame-popup/paginated?offset=4&limit=2'))).json()
  assert.equal(premierePage.totalCount, 5)
  assert.equal(premierePage.items.length, 2)
  assert.equal(premierePage.hasMore, true)
  assert.equal(premierePage.items[0].comment, 'Nouvelle tentative')
  assert.equal('rating' in premierePage.items[0], false)
  assert.notEqual(premierePage.items[0].comment, deuxiemePage.items[0].comment)
  assert.equal(dernierePage.items.length, 1)
  assert.equal(dernierePage.hasMore, false)

  journal.error = originalConsoleError
})
