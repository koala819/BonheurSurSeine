import { verifierAdministrateur } from './verification-administrateur'

import type { creerAuthentification } from '@/src/app/espace-bonheur/authentification/auth'
import type { Client } from '@libsql/client'

type Authentification = ReturnType<typeof creerAuthentification>
type BaseSite = Pick<Client, 'execute'>

export type RubriqueModeration = 'avis-site' | 'avis-euc' | 'idees'
export type FiltreModeration =
  | 'tous'
  | 'publies'
  | 'attente'
  | 'archives'
  | 'realisees'
export type ActionModeration =
  | 'publier'
  | 'masquer'
  | 'supprimer'
  | 'archiver'
  | 'restaurer'
  | 'realiser'
  | 'annuler-realisation'

export type ElementModeration = {
  id: number
  titre: string
  texte: string
  date: string
  publie: boolean
  archive: boolean
  note?: number
  signalement?: string
  votes?: number
  realisee?: boolean
}

const tablesAvis = {
  'avis-site': 'ratingsfull',
  'avis-euc': 'eucgame_avis',
} as const

// Les contenus sont chargés en totalité pour les filtres locaux des onglets.
export async function listerModeration(
  auth: Authentification,
  database: BaseSite,
  enTetes: Headers,
  rubrique: RubriqueModeration,
  filtre: FiltreModeration,
  page: number,
) {
  const session = await verifierAdministrateur(auth, enTetes)
  if (
    !['avis-site', 'avis-euc', 'idees'].includes(rubrique) ||
    !['tous', 'publies', 'attente', 'archives', 'realisees'].includes(filtre) ||
    (rubrique !== 'idees' &&
      (filtre === 'archives' || filtre === 'realisees')) ||
    !Number.isSafeInteger(page) ||
    page < 0 ||
    page > 1000000
  ) {
    throw new Error('Filtre de modération invalide.')
  }

  const table =
    rubrique === 'idees' ? 'boite_a_idees_liste' : tablesAvis[rubrique]
  const presence = await database.execute({
    sql: "SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?",
    args: [table],
  })
  if (presence.rows.length === 0) {
    const apres = await verifierAdministrateur(auth, enTetes)
    if (apres.session.id !== session.session.id) {
      throw new Error('La session administrateur a changé ou a expiré.')
    }
    return { elements: [] as ElementModeration[], suite: false }
  }

  const archive = `EXISTS (SELECT 1 FROM boite_a_idees_archives a WHERE a.suggestion_id = s.id)`
  const realisee = `EXISTS (SELECT 1 FROM boite_a_idees_realisees r WHERE r.suggestion_id = s.id)`
  const condition =
    rubrique === 'idees'
      ? filtre === 'archives'
        ? archive
        : filtre === 'publies'
          ? `s.approved = 1 AND NOT ${archive} AND NOT ${realisee}`
          : filtre === 'attente'
            ? `s.approved = 0 AND NOT ${archive}`
            : filtre === 'realisees'
              ? `s.approved = 1 AND NOT ${archive} AND ${realisee}`
              : '1 = 1'
      : filtre === 'publies'
        ? 's.approved = 1'
        : filtre === 'attente'
          ? '(s.approved IS NULL OR s.approved != 1)'
          : '1 = 1'
  const selection =
    rubrique === 'idees'
      ? `s.id, s.title AS titre, s.description AS texte, s.created_at,
         s.approved, ${archive} AS archive, ${realisee} AS realisee,
         (SELECT COUNT(*) FROM boite_a_idees_vote v WHERE v.suggestion_id = s.id) AS votes`
      : 's.id, s.pseudo AS titre, s.comment AS texte, s.created_at, s.approved, s.rating, s.flagged'
  const resultat = await database.execute({
    sql: `SELECT ${selection} FROM ${table} s WHERE ${condition}
      ORDER BY s.created_at DESC, s.id DESC`,
    args: [],
  })
  // La session doit toujours être valide après la lecture de la base.
  const apres = await verifierAdministrateur(auth, enTetes)
  if (
    apres.user.id !== session.user.id ||
    apres.session.id !== session.session.id
  ) {
    throw new Error('La session administrateur a changé ou a expiré.')
  }

  const elements = resultat.rows.map((ligne): ElementModeration => {
    const id = Number(ligne.id)
    if (
      !Number.isSafeInteger(id) ||
      id <= 0 ||
      (ligne.titre !== null && typeof ligne.titre !== 'string') ||
      (ligne.texte !== null && typeof ligne.texte !== 'string') ||
      (ligne.created_at !== null && typeof ligne.created_at !== 'string')
    ) {
      throw new Error('Données de modération invalides.')
    }
    return {
      id,
      titre: ligne.titre || (rubrique === 'idees' ? 'Sans titre' : 'Anonyme'),
      texte: ligne.texte || '',
      date: ligne.created_at ?? '',
      publie: Number(ligne.approved) === 1,
      archive: rubrique === 'idees' && Number(ligne.archive) === 1,
      ...(rubrique === 'idees'
        ? {
            votes: Number(ligne.votes),
            realisee: Number(ligne.realisee) === 1,
          }
        : {
            note: Number(ligne.rating),
            signalement:
              typeof ligne.flagged === 'string' ? ligne.flagged : undefined,
          }),
    }
  })
  return { elements, suite: false }
}

// Application des actions autorisées selon la rubrique et l'état de l'élément.
export async function moderer(
  auth: Authentification,
  database: BaseSite,
  enTetes: Headers,
  rubrique: RubriqueModeration,
  id: number,
  action: ActionModeration,
) {
  await verifierAdministrateur(auth, enTetes)
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error('Identifiant de modération invalide.')
  }

  let sql: string
  if (rubrique === 'idees') {
    // L'archivage conserve les données et les votes ; la restauration les rend à nouveau accessibles.
    if (action === 'archiver') {
      sql = `INSERT INTO boite_a_idees_archives (suggestion_id)
        SELECT id FROM boite_a_idees_liste s WHERE id = ?
          AND NOT EXISTS (SELECT 1 FROM boite_a_idees_archives a WHERE a.suggestion_id = s.id)`
    } else if (action === 'restaurer') {
      sql = 'DELETE FROM boite_a_idees_archives WHERE suggestion_id = ?'
    } else if (action === 'realiser') {
      sql = `INSERT INTO boite_a_idees_realisees (suggestion_id)
        SELECT id FROM boite_a_idees_liste s WHERE id = ? AND s.approved = 1
          AND NOT EXISTS (SELECT 1 FROM boite_a_idees_archives a WHERE a.suggestion_id = s.id)
          AND NOT EXISTS (SELECT 1 FROM boite_a_idees_realisees r WHERE r.suggestion_id = s.id)`
    } else if (action === 'annuler-realisation') {
      sql = `DELETE FROM boite_a_idees_realisees WHERE suggestion_id = ?
        AND EXISTS (
          SELECT 1 FROM boite_a_idees_liste s
          WHERE s.id = boite_a_idees_realisees.suggestion_id AND s.approved = 1
            AND NOT EXISTS (SELECT 1 FROM boite_a_idees_archives a WHERE a.suggestion_id = s.id)
        )`
    } else if (action === 'publier') {
      sql = `UPDATE boite_a_idees_liste SET approved = 1
        WHERE id = ? AND approved = 0
          AND NOT EXISTS (SELECT 1 FROM boite_a_idees_archives a
            WHERE a.suggestion_id = boite_a_idees_liste.id)`
    } else {
      throw new Error('Action de modération invalide.')
    }
  } else if (rubrique === 'avis-site' || rubrique === 'avis-euc') {
    // La suppression d'un avis est définitive ; le masquage conserve l'avis.
    const table = tablesAvis[rubrique]
    if (action === 'publier') {
      sql = `UPDATE ${table} SET approved = 1
        WHERE id = ? AND (approved IS NULL OR approved != 1)`
    } else if (action === 'masquer') {
      sql = `UPDATE ${table} SET approved = 0 WHERE id = ? AND approved = 1`
    } else if (action === 'supprimer') {
      sql = `DELETE FROM ${table} WHERE id = ?`
    } else {
      throw new Error('Action de modération invalide.')
    }
  } else {
    throw new Error('Rubrique de modération invalide.')
  }

  const resultat = await database.execute({ sql, args: [id] })
  if (resultat.rowsAffected !== 1) {
    throw new Error('Cet élément a déjà changé ou est introuvable.')
  }
}
