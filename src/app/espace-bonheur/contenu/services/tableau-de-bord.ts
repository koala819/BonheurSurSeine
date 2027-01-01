import type { creerAuthentification } from '../../authentification/auth'
import { verifierAdministrateur } from './verification-administrateur'

import type { Client, InValue } from '@libsql/client'

type Authentification = ReturnType<typeof creerAuthentification>
type BaseSite = Pick<Client, 'execute'>

export type BilanAvis = {
  publies: number
  masques: number
  moyenne: number | null
}

export type BilanIdees = {
  attente: number
  publiees: number
  archivees: number
  realisees: number
}

function nombre(valeur: InValue | undefined) {
  if (
    (typeof valeur !== 'number' &&
      typeof valeur !== 'bigint' &&
      typeof valeur !== 'string') ||
    (typeof valeur === 'string' && !valeur.trim()) ||
    !Number.isFinite(Number(valeur))
  ) {
    throw new Error('Données du tableau de bord invalides.')
  }
  return Number(valeur)
}

// Les indicateurs sont calculés à partir des données existantes, sans stockage.
export async function obtenirTableauDeBord(
  auth: Authentification,
  database: BaseSite,
  enTetes: Headers,
) {
  const session = await verifierAdministrateur(auth, enTetes)
  const tables = await database.execute(
    "SELECT name FROM sqlite_master WHERE type = 'table' AND name IN ('ratingsfull', 'eucgame_avis', 'boite_a_idees_liste', 'boite_a_idees_archives', 'boite_a_idees_realisees')",
  )
  const noms = new Set(tables.rows.map((row) => row.name))
  const realisation = noms.has('boite_a_idees_realisees')
    ? 'EXISTS (SELECT 1 FROM boite_a_idees_realisees r WHERE r.suggestion_id = s.id)'
    : '0'

  async function bilanAvis(table: 'ratingsfull' | 'eucgame_avis') {
    if (!noms.has(table)) return null
    const resultat = await database.execute(`
      SELECT COUNT(CASE WHEN approved = 1 THEN 1 END) AS publies,
        COUNT(CASE WHEN approved IS NULL OR approved != 1 THEN 1 END) AS masques,
        AVG(CASE WHEN approved = 1 THEN rating END) AS moyenne
      FROM ${table}
    `)
    const ligne = resultat.rows[0]
    if (!ligne) throw new Error('Statistiques des avis indisponibles.')
    return {
      publies: nombre(ligne.publies),
      masques: nombre(ligne.masques),
      moyenne: ligne.moyenne === null ? null : nombre(ligne.moyenne),
    }
  }

  const [avisSite, avisEuc, resultatIdees] = await Promise.all([
    bilanAvis('ratingsfull'),
    bilanAvis('eucgame_avis'),
    noms.has('boite_a_idees_liste') && noms.has('boite_a_idees_archives')
      ? database.execute(`
          SELECT
            COUNT(CASE WHEN s.approved = 0 AND a.suggestion_id IS NULL THEN 1 END) AS attente,
            COUNT(CASE WHEN s.approved = 1 AND a.suggestion_id IS NULL AND NOT ${realisation} THEN 1 END) AS publiees,
            COUNT(CASE WHEN s.approved = 1 AND a.suggestion_id IS NULL AND ${realisation} THEN 1 END) AS realisees,
            COUNT(CASE WHEN a.suggestion_id IS NOT NULL THEN 1 END) AS archivees
          FROM boite_a_idees_liste s
          LEFT JOIN boite_a_idees_archives a ON a.suggestion_id = s.id
        `)
      : null,
  ])
  const ligne = resultatIdees?.rows[0]
  if (resultatIdees && !ligne)
    throw new Error('Statistiques des idées indisponibles.')
  const apres = await verifierAdministrateur(auth, enTetes)
  if (apres.user.id !== session.user.id || apres.session.id !== session.session.id) {
    throw new Error('La session administrateur a changé ou a expiré.')
  }
  return {
    avisSite,
    avisEuc,
    idees: ligne
      ? {
          attente: nombre(ligne.attente),
          publiees: nombre(ligne.publiees),
          archivees: nombre(ligne.archivees),
          realisees: nombre(ligne.realisees),
        }
      : null,
  }
}
