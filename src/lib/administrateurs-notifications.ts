import client from '@/src/lib/turso'

export async function obtenirEmailsAdministrateurs(): Promise<string[]> {
  const resultat = await client.execute({
    sql: `SELECT email
      FROM administration_user
      WHERE role = ? AND emailVerified = 1
        AND (banned IS NULL OR banned = 0)
      ORDER BY email COLLATE NOCASE`,
    args: ['admin'],
  })

  const emails = new Map<string, string>()
  for (const ligne of resultat.rows) {
    if (typeof ligne.email !== 'string') {
      throw new Error('Adresse administrateur invalide.')
    }
    const email = ligne.email.trim()
    if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
      throw new Error('Adresse administrateur invalide.')
    }
    emails.set(email.toLowerCase(), email)
  }

  if (emails.size === 0) {
    throw new Error('Aucun administrateur actif avec adresse vérifiée.')
  }

  return [...emails.values()]
}
