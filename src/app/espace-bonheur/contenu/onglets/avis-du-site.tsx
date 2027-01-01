'use client'

import { useActionState, useMemo, useState } from 'react'

import type {
  ElementModeration,
  FiltreModeration,
} from '@/src/app/espace-bonheur/contenu/services/gestion-avis-idees'

import { modererElement } from '../../moderation-actions'
import { analyserDate, filtrerAvisSite, moisAvis } from './avis-du-site-filtre'

const bouton =
  'rounded-lg border border-cyan-700 px-3 py-1.5 font-medium text-cyan-800 hover:bg-cyan-50 disabled:opacity-60 dark:border-cyan-300 dark:text-cyan-100 dark:hover:bg-cyan-900'

function dateLisible(date: string) {
  if (!date) return 'Date inconnue'
  const valeur = analyserDate(date)
  if (!valeur) return date
  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Europe/Paris',
  }).format(valeur)
}

function ActionsAvisDuSite({ element }: { element: ElementModeration }) {
  const [etat, action, enCours] = useActionState(modererElement, {
    erreur: false,
    message: '',
  })
  return (
    <form action={action} className="space-y-2">
      <input type="hidden" name="rubrique" value="avis-site" />
      <input type="hidden" name="identifiant" value={element.id} />
      <div className="flex flex-wrap items-start gap-2">
        <button
          className={bouton}
          name="operation"
          value={element.publie ? 'masquer' : 'publier'}
          disabled={enCours}
        >
          {element.publie ? 'Masquer' : 'Publier'}
        </button>
        <details>
          <summary className="block cursor-pointer list-none rounded-lg border border-red-700 px-3 py-1.5 font-medium text-red-700 dark:text-red-300 [&::-webkit-details-marker]:hidden">
            Supprimer
          </summary>
          <div className="mt-2 space-y-2 rounded-lg border border-red-300 p-3">
            <p>Cette suppression est définitive.</p>
            <button
              className="rounded-lg bg-red-700 px-3 py-1.5 font-medium text-white hover:bg-red-800 disabled:opacity-60"
              name="operation"
              value="supprimer"
              disabled={enCours}
            >
              Confirmer la suppression
            </button>
          </div>
        </details>
      </div>
      {etat.message && (
        <p role={etat.erreur ? 'alert' : 'status'}>{etat.message}</p>
      )}
    </form>
  )
}

function libelleMois(mois: number) {
  const annee = Math.floor(mois / 12)
  return new Intl.DateTimeFormat('fr-FR', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(annee, mois - annee * 12, 1)))
}

export function OngletAvisDuSite({
  moisCourant,
  filtre: filtreInitial,
  elements,
}: {
  moisCourant: number
  filtre: FiltreModeration
  elements: ElementModeration[]
}) {
  const [filtre, setFiltre] = useState(filtreInitial)
  const [filtresOuverts, setFiltresOuverts] = useState(false)
  const [notes, setNotes] = useState([1, 2, 3, 4, 5])
  const [inclureDatesInconnues, setInclureDatesInconnues] = useState(false)
  const [debut, setDebut] = useState<number | null>(null)
  const [fin, setFin] = useState<number | null>(null)
  const moisElements = useMemo(
    () => elements.map((element) => moisAvis(element.date)),
    [elements],
  )
  const periode = useMemo(() => {
    const mois = moisElements.filter(
      (valeur): valeur is number => valeur !== null,
    )
    if (mois.length === 0) return null
    return {
      min: mois.reduce(
        (minimum, valeur) => Math.min(minimum, valeur),
        moisCourant - 11,
      ),
      max: mois.reduce(
        (maximum, valeur) => Math.max(maximum, valeur),
        moisCourant,
      ),
    }
  }, [moisElements, moisCourant])
  const avisParTrimestre = useMemo(() => {
    if (!periode) return []
    const comptes = new Map<number, number>()
    for (const mois of moisElements) {
      if (mois === null) continue
      const trimestre = Math.floor(mois / 3)
      comptes.set(trimestre, (comptes.get(trimestre) ?? 0) + 1)
    }
    const premierTrimestre = Math.floor(periode.min / 3)
    const dernierTrimestre = Math.floor(periode.max / 3)
    return Array.from(
      { length: dernierTrimestre - premierTrimestre + 1 },
      (_, index) => {
        const trimestre = premierTrimestre + index
        return { trimestre, nombre: comptes.get(trimestre) ?? 0 }
      },
    )
  }, [moisElements, periode])
  const maximumTrimestriel = avisParTrimestre.reduce(
    (maximum, { nombre }) => Math.max(maximum, nombre),
    0,
  )
  const debutActif = periode
    ? Math.max(periode.min, Math.min(periode.max, debut ?? moisCourant - 11))
    : null
  const finActif = periode
    ? Math.max(
        debutActif ?? periode.min,
        Math.min(periode.max, fin ?? moisCourant),
      )
    : null
  const toutePeriode =
    !periode || (debutActif === periode.min && finActif === periode.max)
  const elementsAffiches = filtrerAvisSite(
    elements,
    moisElements,
    filtre,
    notes,
    debutActif,
    finActif,
    toutePeriode,
    inclureDatesInconnues,
  )
  const etendue = periode ? periode.max - periode.min : 0
  const positionDebut =
    periode && debutActif !== null && etendue > 0
      ? ((debutActif - periode.min) / etendue) * 100
      : 0
  const positionFin =
    periode && finActif !== null && etendue > 0
      ? ((finActif - periode.min) / etendue) * 100
      : 100
  const filtres: { valeur: FiltreModeration; libelle: string }[] = [
    { valeur: 'tous', libelle: 'Tous' },
    { valeur: 'publies', libelle: 'Publiés' },
    { valeur: 'attente', libelle: 'Masqués ou bloqués' },
  ]

  function basculerNote(note: number) {
    setNotes((selection) =>
      selection.includes(note)
        ? selection.filter((valeur) => valeur !== note)
        : [...selection, note],
    )
  }

  return (
    <section className="space-y-4 rounded-b-2xl border border-t-0 border-slate-300 bg-white p-4 shadow-lg dark:border-cyan-800 dark:bg-cyan-900/40">
      <h2 className="!mb-0 !text-xl font-semibold">Avis du site</h2>
      <p>
        Les avis masqués ou bloqués ne sont pas affichés ni comptés dans les
        notes publiques.
      </p>
      <section
        aria-label="Filtres des avis du site"
        className="space-y-2 rounded-xl border border-slate-300 bg-slate-50 p-3 dark:border-slate-600 dark:bg-slate-800"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p aria-live="polite" className="text-sm md:text-sm">
            {elementsAffiches.length} avis affiché(s)
          </p>
          <button
            type="button"
            aria-expanded={filtresOuverts}
            aria-controls="filtres-avis-site"
            onClick={() => setFiltresOuverts((ouverts) => !ouverts)}
            className="ml-auto rounded-lg border border-cyan-700 px-2.5 py-1 text-sm font-semibold text-cyan-800 dark:border-cyan-300 dark:text-cyan-100"
          >
            Filtres <span aria-hidden="true">{filtresOuverts ? '▴' : '▾'}</span>
          </button>
        </div>
        <div
          id="filtres-avis-site"
          hidden={!filtresOuverts}
          className="border-t border-slate-200 pt-2 dark:border-slate-600"
        >
          <div className="grid gap-2 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,2fr)] md:gap-4">
            <div className="min-w-0 space-y-1">
              <p className="text-sm font-semibold md:text-sm">Statut</p>
              <div
                aria-label="Filtrer la modération"
                className="flex flex-wrap gap-1.5"
                role="group"
              >
                {filtres.map(({ valeur, libelle }) => (
                  <button
                    key={valeur}
                    type="button"
                    onClick={() => setFiltre(valeur)}
                    aria-pressed={filtre === valeur}
                    className={`rounded-lg px-2.5 py-1 text-left text-sm ${filtre === valeur ? 'bg-cyan-800 font-semibold text-white dark:bg-cyan-700' : 'border border-cyan-700 text-cyan-800 dark:border-cyan-300 dark:text-cyan-100'}`}
                  >
                    {libelle}
                  </button>
                ))}
              </div>
            </div>
            <fieldset className="min-w-0 border-t border-slate-200 pt-2 dark:border-slate-600 md:border-l md:border-t-0 md:pl-4 md:pt-0">
              <legend className="float-left mb-1 w-full text-sm font-semibold">
                Notes
              </legend>
              <div className="clear-both flex flex-wrap items-center gap-2 text-sm md:flex-col md:items-start md:gap-1">
                <div className="flex flex-wrap gap-1 md:hidden">
                  {[1, 2, 3, 4, 5].map((note) => (
                    <button
                      key={note}
                      type="button"
                      aria-label={`${note} ${note === 1 ? 'étoile' : 'étoiles'}`}
                      aria-pressed={notes.includes(note)}
                      onClick={() => basculerNote(note)}
                      className={`inline-flex h-9 min-w-10 items-center justify-center rounded-lg border px-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 ${
                        notes.includes(note)
                          ? 'border-cyan-800 bg-cyan-800 text-white dark:border-cyan-700 dark:bg-cyan-700'
                          : 'border-cyan-700 text-cyan-800 dark:border-cyan-300 dark:text-cyan-100'
                      }`}
                    >
                      {note} ★
                    </button>
                  ))}
                </div>
                <div className="hidden flex-col items-start gap-1 md:flex">
                  {[1, 2, 3, 4, 5].map((note) => (
                    <label key={note} className="flex items-center gap-1">
                      <input
                        type="checkbox"
                        checked={notes.includes(note)}
                        onChange={() => basculerNote(note)}
                      />
                      {note} {note === 1 ? 'étoile' : 'étoiles'}
                    </label>
                  ))}
                </div>
                <button
                  type="button"
                  className="underline"
                  onClick={() => {
                    setNotes([1, 2, 3, 4, 5])
                  }}
                >
                  Toutes les notes
                </button>
              </div>
            </fieldset>
            <div className="min-w-0 space-y-1.5 border-t border-slate-200 pt-2 dark:border-slate-600 md:border-l md:border-t-0 md:pl-4 md:pt-0">
              <p className="text-sm font-semibold md:text-sm">Période</p>
              {periode && debutActif !== null && finActif !== null ? (
                <div>
                  <p aria-live="polite" className="text-sm md:text-sm">
                    De {libelleMois(debutActif)} à {libelleMois(finActif)}
                  </p>
                  <div
                    aria-label="Nombre d’avis par trimestre, sur tout l’historique"
                    className="mt-1 flex h-8 items-end gap-1 md:h-12"
                    role="img"
                  >
                    {avisParTrimestre.map(({ trimestre, nombre }) => (
                      <span
                        key={trimestre}
                        className={`min-w-[3px] flex-1 rounded-t-sm ${
                          trimestre * 3 + 2 >= debutActif &&
                          trimestre * 3 <= finActif
                            ? 'bg-cyan-600 dark:bg-cyan-400'
                            : 'bg-slate-300 dark:bg-slate-600'
                        }`}
                        style={{
                          height:
                            maximumTrimestriel > 0 && nombre > 0
                              ? `${Math.max(6, (nombre / maximumTrimestriel) * 100)}%`
                              : '0%',
                        }}
                        title={`T${(trimestre % 4) + 1} ${Math.floor(trimestre / 4)} : ${nombre} avis`}
                      />
                    ))}
                  </div>
                  <div
                    aria-label="Sélectionner les mois de début et de fin"
                    className="relative mt-1 h-7"
                    role="group"
                  >
                    <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-slate-300 dark:bg-slate-600" />
                    <span
                      className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-cyan-600"
                      style={{
                        left: `${positionDebut}%`,
                        right: `${100 - positionFin}%`,
                      }}
                    />
                    <input
                      aria-label="Début de la période"
                      aria-valuetext={libelleMois(debutActif)}
                      className="avis-date-range z-20"
                      style={{ top: debutActif === finActif ? '30%' : '50%' }}
                      disabled={etendue === 0}
                      type="range"
                      step={1}
                      min={periode.min}
                      max={periode.max}
                      value={debutActif}
                      onChange={(event) => {
                        setDebut(Math.min(Number(event.target.value), finActif))
                        setFin(finActif)
                        setInclureDatesInconnues(false)
                      }}
                    />
                    <input
                      aria-label="Fin de la période"
                      aria-valuetext={libelleMois(finActif)}
                      className="avis-date-range z-10"
                      style={{ top: debutActif === finActif ? '70%' : '50%' }}
                      disabled={etendue === 0}
                      type="range"
                      step={1}
                      min={periode.min}
                      max={periode.max}
                      value={finActif}
                      onChange={(event) => {
                        setDebut(debutActif)
                        setFin(Math.max(Number(event.target.value), debutActif))
                        setInclureDatesInconnues(false)
                      }}
                    />
                  </div>
                  <div className="mt-1 flex justify-between gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <p className="text-xs md:text-xs">
                      {libelleMois(periode.min)}
                    </p>
                    <p className="text-xs md:text-xs">
                      {libelleMois(periode.max)}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-sm">Aucun avis avec une date valide.</p>
              )}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={
                    debutActif === moisCourant - 11 &&
                    finActif === moisCourant &&
                    !inclureDatesInconnues
                  }
                  className={`rounded-lg border px-2.5 py-1 text-sm ${debutActif === moisCourant - 11 && finActif === moisCourant && !inclureDatesInconnues ? 'border-cyan-800 bg-cyan-800 text-white dark:border-cyan-700 dark:bg-cyan-700' : 'border-cyan-700 text-cyan-800 dark:border-cyan-300 dark:text-cyan-100'}`}
                  onClick={() => {
                    setDebut(null)
                    setFin(null)
                    setInclureDatesInconnues(false)
                  }}
                >
                  12 derniers mois
                </button>
                <button
                  type="button"
                  aria-pressed={toutePeriode && inclureDatesInconnues}
                  className={`rounded-lg border px-2.5 py-1 text-sm ${toutePeriode && inclureDatesInconnues ? 'border-cyan-800 bg-cyan-800 text-white dark:border-cyan-700 dark:bg-cyan-700' : 'border-cyan-700 text-cyan-800 dark:border-cyan-300 dark:text-cyan-100'}`}
                  onClick={() => {
                    setDebut(periode?.min ?? null)
                    setFin(periode?.max ?? null)
                    setInclureDatesInconnues(true)
                  }}
                >
                  Tout l’historique
                </button>
              </div>
              {moisElements.includes(null) && (
                <label className="mt-2 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={toutePeriode && inclureDatesInconnues}
                    disabled={!toutePeriode}
                    onChange={(event) =>
                      setInclureDatesInconnues(event.target.checked)
                    }
                  />
                  Inclure les avis sans date valide (tout l’historique
                  uniquement)
                </label>
              )}
            </div>
          </div>
        </div>
      </section>
      {elementsAffiches.length === 0 && <p>Aucun élément dans cette liste.</p>}
      <ul className="divide-y divide-slate-300 dark:divide-slate-700">
        {elementsAffiches.map((element) => (
          <li key={element.id} className="space-y-3 py-4">
            <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-600 dark:bg-slate-800">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="!mb-0 min-w-0 break-words !text-lg">
                  {element.titre}
                </h3>
                <span
                  className={`inline-flex w-40 shrink-0 justify-center rounded-full border px-3 py-1 text-center text-xs font-semibold md:text-xs ${
                    element.publie
                      ? 'border-emerald-300 bg-emerald-100 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950 dark:text-emerald-100'
                      : 'border-slate-300 bg-slate-100 text-slate-800 dark:border-slate-500 dark:bg-slate-700 dark:text-slate-100'
                  }`}
                >
                  {element.publie ? 'Publié' : 'Masqué ou bloqué'}
                </span>
              </div>
              <p className="whitespace-pre-wrap break-words">
                {element.texte || 'Sans commentaire.'}
              </p>
              <p>
                {dateLisible(element.date)}
                {element.note !== undefined && ` — ${element.note}/5`}
                {element.signalement &&
                  ` — Mot signalé : ${element.signalement}`}
              </p>
            </div>
            <ActionsAvisDuSite element={element} />
          </li>
        ))}
      </ul>
      <div className="flex gap-4" />
      <style jsx>{`
        .avis-date-range {
          appearance: none;
          background: transparent;
          height: 24px;
          left: 0;
          margin: 0;
          pointer-events: none;
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 100%;
        }
        .avis-date-range::-webkit-slider-runnable-track {
          background: transparent;
          height: 4px;
        }
        .avis-date-range::-moz-range-track {
          background: transparent;
          height: 4px;
        }
        .avis-date-range::-webkit-slider-thumb {
          appearance: none;
          background: #0891b2;
          border: 3px solid white;
          border-radius: 50%;
          box-shadow: 0 1px 4px #0f172a55;
          cursor: grab;
          height: 18px;
          margin-top: -7px;
          pointer-events: auto;
          touch-action: none;
          width: 18px;
        }
        .avis-date-range::-moz-range-thumb {
          background: #0891b2;
          border: 3px solid white;
          border-radius: 50%;
          box-shadow: 0 1px 4px #0f172a55;
          cursor: grab;
          height: 12px;
          pointer-events: auto;
          touch-action: none;
          width: 12px;
        }
        .avis-date-range:focus-visible::-webkit-slider-thumb {
          outline: 3px solid #67e8f9;
          outline-offset: 2px;
        }
        .avis-date-range:focus-visible::-moz-range-thumb {
          outline: 3px solid #67e8f9;
          outline-offset: 2px;
        }
      `}</style>
    </section>
  )
}
