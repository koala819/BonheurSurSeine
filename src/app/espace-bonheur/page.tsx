import type { Metadata } from 'next'
import { headers } from 'next/headers'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { listerModeration } from '@/src/app/espace-bonheur/contenu/services/gestion-avis-idees'
import { obtenirServicesAdministration } from '@/src/app/espace-bonheur/contenu/services/services-administration'
import { obtenirTableauDeBord } from '@/src/app/espace-bonheur/contenu/services/tableau-de-bord'
import { obtenirEtatVideosYoutube } from '@/src/app/espace-bonheur/contenu/services/videos-youtube'

import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

import { OngletAvisDuSite } from './contenu/onglets/avis-du-site'
import { moisParis } from './contenu/onglets/avis-du-site-filtre'
import { OngletBoiteAIdees } from './contenu/onglets/boite-a-idees'
import { moisParis as moisParisIdees } from './contenu/onglets/boite-a-idees-filtre'
import { OngletMessagesEucGame } from './contenu/onglets/messages-euc-game'
import { moisParis as moisParisMessagesEuc } from './contenu/onglets/messages-euc-game-filtre'
import { CarteAvisSite } from './contenu/tableau-de-bord/avis-site'
import { CarteIdees } from './contenu/tableau-de-bord/idees'
import { CarteMessagesEuc } from './contenu/tableau-de-bord/messages-euc'
import { ActualisationYoutube } from './contenu/videos-youtube/actualisation'

import { ConnexionFormulaire } from '@/src/app/espace-bonheur/authentification/connexion-formulaire'
import { DeconnexionBouton } from '@/src/app/espace-bonheur/authentification/deconnexion-bouton'
import { ensureVideoSuggestionsDb } from '@/src/lib/page-idees-suggestions'
import client from '@/src/lib/turso'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Espace Bonheur',
  robots: { index: false, follow: false },
}

function numeroPage(valeur: string | string[] | undefined) {
  if (valeur === undefined) return 0
  if (typeof valeur !== 'string' || !/^\d{1,7}$/.test(valeur)) notFound()
  const page = Number(valeur)
  if (page > 1000000) notFound()
  return page
}

export default async function Administration({
  searchParams,
}: {
  searchParams: Promise<{
    onglet?: string | string[]
    filtre?: string | string[]
    p?: string | string[]
  }>
}) {
  const { auth, database } = obtenirServicesAdministration()
  const enTetes = new Headers(await headers())
  const session = await auth.api.getSession({ headers: enTetes })
  if (!session) {
    return (
      <section className="mx-auto w-full max-w-5xl space-y-6 px-4 py-10 sm:px-6">
        <TitrePageHeader
          eyebrow="Administration"
          eyebrowColor="cyan"
          title="Espace Bonheur"
        />
        <div className="mx-auto max-w-md space-y-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-lg dark:border-cyan-800 dark:bg-cyan-900/40 sm:p-6">
          <h2 className="!mb-0 !text-xl">Connexion administrateur</h2>
          <ConnexionFormulaire administration />
          <p className="text-center">
            <a href="/espace-bonheur/mot-de-passe-oublie" className="underline">
              Mot de passe oublié ?
            </a>
          </p>
        </div>
      </section>
    )
  }
  if (!session.user.emailVerified || session.user.role !== 'admin') notFound()
  const parametres = await searchParams
  const onglet = parametres.onglet
  if (
    onglet !== undefined &&
    onglet !== 'avis-site' &&
    onglet !== 'avis-euc' &&
    onglet !== 'idees'
  )
    notFound()
  const filtre = parametres.filtre ?? 'tous'
  if (
    (filtre !== 'tous' &&
      filtre !== 'publies' &&
      filtre !== 'attente' &&
      filtre !== 'archives' &&
      filtre !== 'realisees') ||
    (onglet !== 'idees' && (filtre === 'archives' || filtre === 'realisees'))
  )
    notFound()
  const page = numeroPage(parametres.p)
  if (onglet === 'idees') await ensureVideoSuggestionsDb()
  const [bilan, videosYoutube, moderation] = await Promise.all([
    obtenirTableauDeBord(auth, database, enTetes),
    obtenirEtatVideosYoutube(),
    onglet
      ? listerModeration(auth, client, enTetes, onglet, 'tous', page)
      : null,
  ])
  const onglets = [
    { valeur: 'avis-site', libelle: 'Avis du site' },
    { valeur: 'avis-euc', libelle: 'Messages EUC-Game' },
    { valeur: 'idees', libelle: 'Boîte à idées' },
  ] as const

  return (
    <section className="mx-auto w-full max-w-5xl space-y-8 px-4 py-10 sm:px-6">
      <header className="space-y-2">
        <TitrePageHeader
          eyebrow="Administration"
          eyebrowColor="cyan"
          title="Espace Bonheur"
        />

        <div className="flex items-center justify-between gap-2">
          <p
            className="!mb-0 min-w-0 truncate text-left text-xs sm:text-sm md:text-sm"
            title={session.user.email}
          >
            Connecté&nbsp;: <strong>{session.user.email}</strong>
          </p>
          <div className="ml-auto text-xs sm:text-sm">
            <DeconnexionBouton administration />
          </div>
        </div>
      </header>
      <section className="space-y-4">
        <div>
          <h2 className="!mb-0 !text-xl font-semibold">Tableau de bord</h2>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <CarteAvisSite bilan={bilan.avisSite} />
          <CarteMessagesEuc bilan={bilan.avisEuc} />
          <CarteIdees bilan={bilan.idees} />
        </div>
      </section>
      <ActualisationYoutube etat={videosYoutube} />
      <section className="space-y-4">
        <h2 className="!mb-0 !text-xl font-semibold">Gestion des contenus</h2>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Les avis et messages masqués ou bloqués ne nécessitent pas forcément
          une action.
        </p>
        <div>
          <nav
            aria-label="Rubriques de l’administration"
            className="flex items-stretch"
          >
            <div className="flex min-w-0">
              {onglets.map(({ valeur, libelle }) => (
                <Link
                  key={valeur}
                  href={`/espace-bonheur?onglet=${valeur}`}
                  scroll={false}
                  aria-current={onglet === valeur ? 'page' : undefined}
                  className={`-mr-px flex min-w-0 items-center justify-center rounded-t-xl border px-2 py-2 text-center text-sm font-semibold sm:px-4 md:text-base ${
                    onglet === valeur
                      ? 'border-t-[3px] border-slate-300 border-b-transparent border-t-cyan-600 bg-white text-cyan-900 dark:border-cyan-800 dark:border-b-transparent dark:border-t-cyan-300 dark:bg-cyan-900/40 dark:text-white'
                      : 'border-slate-300 bg-slate-200 text-slate-600 hover:bg-slate-100 dark:border-cyan-800 dark:bg-slate-900/40 dark:text-slate-300 dark:hover:bg-cyan-900/20'
                  }`}
                >
                  {libelle}
                </Link>
              ))}
            </div>
            <div className="flex flex-1 items-center justify-end border-b border-slate-300 pb-1 pl-2 dark:border-cyan-800">
              {onglet && (
                <Link
                  href="/espace-bonheur"
                  scroll={false}
                  title="Fermer la rubrique"
                  className="flex shrink-0 items-center gap-1 rounded-lg border border-slate-400 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-500 dark:text-slate-200 dark:hover:bg-slate-700 lg:px-4"
                >
                  <span aria-hidden="true">✕</span>
                  <span className="sr-only lg:not-sr-only">
                    Fermer la rubrique
                  </span>
                </Link>
              )}
            </div>
          </nav>
          {!onglet && (
            <div className="border border-t-0 border-slate-300 bg-white px-5 py-4 shadow-lg dark:border-cyan-800 dark:bg-cyan-900/40">
              <p className="!mb-0 text-center text-sm text-slate-600 dark:text-slate-300 md:text-sm">
                Choisis une rubrique pour afficher son contenu.
              </p>
            </div>
          )}
          {onglet === 'avis-site' && moderation && (
            <OngletAvisDuSite
              moisCourant={moisParis(new Date())}
              filtre={filtre}
              elements={moderation.elements}
            />
          )}
          {onglet === 'avis-euc' && moderation && (
            <OngletMessagesEucGame
              moisCourant={moisParisMessagesEuc(new Date())}
              filtre={filtre}
              elements={moderation.elements}
            />
          )}
          {onglet === 'idees' && moderation && (
            <OngletBoiteAIdees
              moisCourant={moisParisIdees(new Date())}
              filtre={filtre}
              elements={moderation.elements}
            />
          )}
        </div>
      </section>
    </section>
  )
}
