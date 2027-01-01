import type {
  ElementModeration,
  FiltreModeration,
} from '../services/gestion-avis-idees'

export function analyserDate(date: string) {
  const dateUtc = /^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(date)
    ? `${date.replace(' ', 'T')}Z`
    : date
  const valeur = new Date(dateUtc)
  return Number.isNaN(valeur.getTime()) ? null : valeur
}

const formatMoisParis = new Intl.DateTimeFormat('en-GB', {
  month: 'numeric',
  year: 'numeric',
  timeZone: 'Europe/Paris',
})

export function moisParis(valeur: Date) {
  const parties = formatMoisParis.formatToParts(valeur)
  const annee = Number(parties.find((partie) => partie.type === 'year')?.value)
  const mois = Number(parties.find((partie) => partie.type === 'month')?.value)
  return annee * 12 + mois - 1
}

export function moisAvis(date: string) {
  const valeur = analyserDate(date)
  if (!valeur) return null
  return moisParis(valeur)
}

export function filtrerAvisSite(
  elements: ElementModeration[],
  moisElements: (number | null)[],
  filtre: FiltreModeration,
  notes: number[],
  debut: number | null,
  fin: number | null,
  toutePeriode: boolean,
  inclureDatesInconnues: boolean,
) {
  return elements.filter((element, index) => {
    const mois = moisElements[index]
    const statut =
      filtre === 'tous' ||
      (filtre === 'publies' && element.publie) ||
      (filtre === 'attente' && !element.publie)
    const note = element.note ?? 0
    const noteSelectionnee = notes.includes(note)
    const date =
      mois === null
        ? toutePeriode && inclureDatesInconnues
        : debut !== null && fin !== null && mois >= debut && mois <= fin
    return statut && noteSelectionnee && date
  })
}
