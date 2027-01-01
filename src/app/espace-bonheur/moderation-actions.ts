'use server'

import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'

import { moderer } from '@/src/app/espace-bonheur/contenu/services/gestion-avis-idees'
import { obtenirServicesAdministration } from '@/src/app/espace-bonheur/contenu/services/services-administration'
import { verifierAdministrateur } from '@/src/app/espace-bonheur/contenu/services/verification-administrateur'

import {
  LimiteInscription,
  demanderReinitialisationAvecLimite,
} from '@/src/app/espace-bonheur/authentification/inscription-limitee'
import { ensureVideoSuggestionsDb } from '@/src/lib/page-idees-suggestions'
import client from '@/src/lib/turso'

export type ResultatAction = { message: string; erreur: boolean }

// Récupération du mot de passe administrateur : demande et envoi du lien.
export async function demanderReinitialisationAdmin(
  _precedent: ResultatAction,
  formulaire: FormData,
): Promise<ResultatAction> {
  const email = formulaire.get('email')
  if (typeof email !== 'string' || !email.trim() || email.length > 254) {
    return { erreur: true, message: 'Vérifie ton adresse e-mail.' }
  }
  const { auth, database, configuration } = obtenirServicesAdministration()
  try {
    await demanderReinitialisationAvecLimite(
      auth,
      database,
      {
        ...configuration,
        production: process.env.NODE_ENV === 'production',
        vercel: process.env.VERCEL === '1',
      },
      new Headers(await headers()),
      email,
      { administration: true },
    )
  } catch (erreur) {
    if (erreur instanceof LimiteInscription) {
      return {
        erreur: true,
        message: 'Trop de tentatives. Réessaie plus tard.',
      }
    }
    // eslint-disable-next-line no-console
    console.error('Échec de la demande de réinitialisation administrateur')
    return { erreur: true, message: 'Demande impossible. Réessaie plus tard.' }
  }
  return {
    erreur: false,
    message:
      'Si un compte existe pour cette adresse, un e-mail de réinitialisation a été envoyé.',
  }
}

// Mise à jour forcée du cache YouTube, sans attendre la tâche du vendredi.
export async function actualiserVideosYoutube(): Promise<ResultatAction> {
  const { auth } = obtenirServicesAdministration()
  try {
    await verifierAdministrateur(auth, new Headers(await headers()))
    // Import différé : la base YouTube n'est requise que pour cette action.
    const { refreshChannelVideoCache } = await import(
      '@/src/lib/youtube-video-cache'
    )
    await refreshChannelVideoCache()
    revalidatePath('/espace-bonheur')
    return { erreur: false, message: 'Mise à jour réussie.' }
  } catch (erreur) {
    // eslint-disable-next-line no-console
    console.error('Échec de la mise à jour des vidéos YouTube', erreur)
    return {
      erreur: true,
      message:
        'Mise à jour impossible. La liste précédente est conservée ; réessaie plus tard.',
    }
  }
}

// Modération des avis et des idées : validation et contrôle de l'administrateur.
// Les opérations sont effectuées par moderer dans contenu/services/gestion-avis-idees.ts.
export async function modererElement(
  _precedent: ResultatAction,
  formulaire: FormData,
): Promise<ResultatAction> {
  const rubrique = formulaire.get('rubrique')
  const operation = formulaire.get('operation')
  // Le nom « id » masquerait form.id et ferait perdre le bouton soumis à React.
  const identifiant = formulaire.get('identifiant')
  if (
    (rubrique !== 'avis-site' &&
      rubrique !== 'avis-euc' &&
      rubrique !== 'idees') ||
    (operation !== 'publier' &&
      operation !== 'masquer' &&
      operation !== 'supprimer' &&
      operation !== 'archiver' &&
      operation !== 'restaurer' &&
      operation !== 'realiser' &&
      operation !== 'annuler-realisation') ||
    typeof identifiant !== 'string' ||
    !/^[1-9]\d{0,14}$/.test(identifiant)
  ) {
    return { erreur: true, message: 'Action de modération invalide.' }
  }
  const { auth } = obtenirServicesAdministration()
  const enTetes = new Headers(await headers())
  try {
    await verifierAdministrateur(auth, enTetes)
    if (rubrique === 'idees') await ensureVideoSuggestionsDb()
    await moderer(
      auth,
      client,
      enTetes,
      rubrique,
      Number(identifiant),
      operation,
    )
  } catch {
    // eslint-disable-next-line no-console
    console.error('Échec de la modération')
    return {
      erreur: true,
      message:
        'Action impossible. Vérifie ta connexion administrateur et actualise la liste.',
    }
  }
  revalidatePath('/espace-bonheur')
  revalidatePath('/mille-merci')
  revalidatePath('/game-euc')
  revalidatePath('/boite-a-idees')
  return { erreur: false, message: 'Modification enregistrée.' }
}
