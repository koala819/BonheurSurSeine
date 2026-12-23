import type {
  ElementModeration,
  FiltreModeration,
} from '../services/gestion-avis-idees'

export type ParticipationIdees = 'tous' | 'avec-votes' | 'sans-vote'
export type TriIdees = 'recentes' | 'anciennes' | 'votes'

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

export function moisIdee(date: string) {
  const valeur = analyserDate(date)
  return valeur ? moisParis(valeur) : null
}

export function filtrerEtTrierIdees(
  elements: ElementModeration[],
  {
    statut,
    participation,
    recherche,
    debut,
    fin,
    toutePeriode,
    inclureDatesInconnues,
    tri,
  }: {
    statut: FiltreModeration
    participation: ParticipationIdees
    recherche: string
    debut: number | null
    fin: number | null
    toutePeriode: boolean
    inclureDatesInconnues: boolean
    tri: TriIdees
  },
) {
  const texteRecherche = recherche.trim().toLocaleLowerCase('fr-FR')
  return elements
    .map((element) => ({
      element,
      date: analyserDate(element.date)?.getTime() ?? null,
      mois: moisIdee(element.date),
    }))
    .filter(({ element, mois }) => {
      const statutCorrespond =
        statut === 'tous' ||
        (statut === 'archives' && element.archive) ||
        (!element.archive &&
          ((statut === 'attente' && !element.publie) ||
            (statut === 'publies' && element.publie && !element.realisee) ||
            (statut === 'realisees' && element.publie && element.realisee)))
      const votes = element.votes ?? 0
      const participationCorrespond =
        participation === 'tous' ||
        (participation === 'avec-votes' && votes > 0) ||
        (participation === 'sans-vote' && votes === 0)
      const dateCorrespond =
        mois === null
          ? toutePeriode && inclureDatesInconnues
          : debut !== null && fin !== null && mois >= debut && mois <= fin
      const texteCorrespond =
        !texteRecherche ||
        `${element.titre} ${element.texte}`
          .toLocaleLowerCase('fr-FR')
          .includes(texteRecherche)
      return (
        statutCorrespond &&
        participationCorrespond &&
        dateCorrespond &&
        texteCorrespond
      )
    })
    .sort((a, b) => {
      if (tri === 'votes') {
        const difference = (b.element.votes ?? 0) - (a.element.votes ?? 0)
        if (difference !== 0) return difference
      }
      if (a.date === null && b.date !== null) return 1
      if (b.date === null && a.date !== null) return -1
      const difference = (a.date ?? 0) - (b.date ?? 0)
      if (difference !== 0)
        return tri === 'anciennes' ? difference : -difference
      return tri === 'anciennes'
        ? a.element.id - b.element.id
        : b.element.id - a.element.id
    })
    .map(({ element }) => element)
}
