import type { Metadata } from 'next'
import { headers } from 'next/headers'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { listerModeration } from '@/src/app/espace-bonheur/services/gestion-avis-idees'
import { obtenirServicesAdministration } from '@/src/app/espace-bonheur/services/services-administration'
import { obtenirTableauDeBord } from '@/src/app/espace-bonheur/services/tableau-de-bord'

import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

import { OngletAvisDuSite } from './onglets/avis-du-site'
import { moisParis } from './onglets/avis-du-site-filtre'
import { OngletBoiteAIdees } from './onglets/boite-a-idees'
import { moisParis as moisParisIdees } from './onglets/boite-a-idees-filtre'
import { OngletMessagesEucGame } from './onglets/messages-euc-game'
import { moisParis as moisParisMessagesEuc } from './onglets/messages-euc-game-filtre'
import { CarteAvisSite } from './tableau-de-bord/avis-site'
import { CarteIdees } from './tableau-de-bord/idees'
import { CarteMessagesEuc } from './tableau-de-bord/messages-euc'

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
  const [bilan, moderation] = await Promise.all([
    obtenirTableauDeBord(auth, database, enTetes),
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

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="min-w-0 break-all text-left text-sm">
            Connecté avec : <strong>{session.user.email}</strong>
          </p>
          <div className="ml-auto">
            <DeconnexionBouton administration />
          </div>
        </div>
      </header>
      <section className="space-y-4">
        <div>
          <h2 className="!mb-0 !text-xl font-semibold">
            Tableau de bord / Synthèse de l&apos;activité
          </h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          <CarteAvisSite bilan={bilan.avisSite} />
          <CarteMessagesEuc bilan={bilan.avisEuc} />
          <CarteIdees bilan={bilan.idees} />
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Les avis et messages masqués ou bloqués ne nécessitent pas forcément
          une action.
        </p>
      </section>
      <section className="space-y-4">
        <h2 className="!mb-0 !text-xl font-semibold">Gestion des contenus</h2>
        <nav
          aria-label="Rubriques de l’administration"
          className="flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          <div className="flex flex-wrap gap-2">
            {onglets.map(({ valeur, libelle }) => (
              <Link
                key={valeur}
                href={`/espace-bonheur?onglet=${valeur}`}
                aria-current={onglet === valeur ? 'page' : undefined}
                className={`rounded-lg px-4 py-2 font-semibold ${onglet === valeur ? 'bg-cyan-800 text-white dark:bg-cyan-700' : 'border border-cyan-700 text-cyan-800 dark:border-cyan-300 dark:text-cyan-100'}`}
              >
                {libelle}
              </Link>
            ))}
          </div>
          {onglet && (
            <Link
              href="/espace-bonheur"
              className="ml-auto px-4 py-2 underline"
            >
              Fermer la rubrique
            </Link>
          )}
        </nav>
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
      </section>
    </section>
  )
}
