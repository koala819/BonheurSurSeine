export const LARGEUR_JEU = 448
export const HAUTEUR_JEU = 320
export const SOL = 40
export const DUREE_SAUT = 0.9
export const HAUTEUR_SAUT = 65
export const DUREE_ANIMATION_COLLECTE = 0.6

const LARGEUR_JOUEUR = 48
const POSITION_JOUEUR = 40
const LARGEUR_BONUS = 24
const DUREE_INVULNERABILITE = 1.5
const MARGE_COLLISION_HORIZONTALE = 12
const GRAVITE = (8 * HAUTEUR_SAUT) / DUREE_SAUT ** 2
const VITESSE_SAUT = (4 * HAUTEUR_SAUT) / DUREE_SAUT
const VARIANTES = [
  { largeur: 60, hauteur: 30, filtre: 'none' },
  { largeur: 64, hauteur: 32, filtre: 'hue-rotate(70deg)' },
  { largeur: 68, hauteur: 34, filtre: 'hue-rotate(190deg)' },
] as const

export type Obstacle = {
  id: number
  x: number
  largeur: number
  hauteur: number
  filtre: string
}

export type Saut = {
  hauteur: number
  vitesse: number
  relache: boolean
  nombre: 1 | 2
}

export type Partie = {
  temps: number
  vies: number
  bonus: number
  saut: Saut | null
  invulnerabilite: number
  obstacles: Obstacle[]
  distanceObstacle: number
  prochainObstacle: number
  prochainId: number
  bonusX: number | null
  bonusHauteur: number | null
  bonusCollecte: { x: number; hauteur: number; tempsRestant: number } | null
  attenteBonus: number
  notification: 'vie' | 'collision' | null
  tempsNotification: number
  terminee: boolean
}

export type EvenementJeu = 'bonus' | 'vie' | 'collision' | 'fin'

export function nouvellePartie(): Partie {
  return {
    temps: 0,
    vies: 1,
    bonus: 0,
    saut: null,
    invulnerabilite: 0,
    obstacles: [],
    distanceObstacle: 0,
    prochainObstacle: 120,
    prochainId: 0,
    bonusX: LARGEUR_JEU + 120,
    bonusHauteur: null,
    bonusCollecte: null,
    attenteBonus: 0,
    notification: null,
    tempsNotification: 0,
    terminee: false,
  }
}

export function hauteurSaut(saut: Saut | null): number {
  return saut?.hauteur ?? 0
}

export function hauteurBonus(base: number, temps: number): number {
  return base + 6 * Math.sin(temps * 3)
}

function hauteurInitialeBonus(aleatoire: () => number): number {
  return 48 + aleatoire() * 48
}

export function sauter(partie: Partie): Partie {
  if (
    partie.terminee ||
    (partie.saut && (!partie.saut.relache || partie.saut.nombre === 2))
  )
    return partie
  return {
    ...partie,
    saut: {
      hauteur: hauteurSaut(partie.saut),
      vitesse: VITESSE_SAUT,
      relache: false,
      nombre: partie.saut ? 2 : 1,
    },
  }
}

export function relacherSaut(partie: Partie): Partie {
  if (!partie.saut || partie.saut.relache) return partie
  return {
    ...partie,
    saut: {
      ...partie.saut,
      vitesse:
        partie.saut.vitesse > 0
          ? partie.saut.vitesse * 0.85
          : partie.saut.vitesse,
      relache: true,
    },
  }
}

export function vitesseJeu(temps: number): number {
  return Math.min(230, 150 + temps * 1.2)
}

export function avancerPartie(
  partie: Partie,
  delta: number,
  aleatoire: () => number = Math.random,
): { partie: Partie; evenements: EvenementJeu[] } {
  if (partie.terminee || delta <= 0) return { partie, evenements: [] }

  const temps = partie.temps + delta
  const vitesse = vitesseJeu(temps)
  const distance = vitesse * delta
  const hauteur = partie.saut
    ? partie.saut.hauteur +
      partie.saut.vitesse * delta -
      (GRAVITE * delta ** 2) / 2
    : 0
  const saut =
    partie.saut && hauteur > 0
      ? {
          ...partie.saut,
          hauteur,
          vitesse: partie.saut.vitesse - GRAVITE * delta,
        }
      : null
  const hauteurJoueur = SOL + hauteurSaut(saut)
  const evenements: EvenementJeu[] = []
  const tempsCollecte = partie.bonusCollecte
    ? Math.max(0, partie.bonusCollecte.tempsRestant - delta)
    : 0
  const suite: Partie = {
    ...partie,
    temps,
    saut,
    invulnerabilite: Math.max(0, partie.invulnerabilite - delta),
    obstacles: partie.obstacles
      .map((obstacle) => ({ ...obstacle, x: obstacle.x - distance }))
      .filter((obstacle) => obstacle.x + obstacle.largeur > 0),
    distanceObstacle: partie.distanceObstacle + distance,
    bonusX: partie.bonusX === null ? null : partie.bonusX - distance,
    bonusCollecte:
      partie.bonusCollecte && tempsCollecte > 0
        ? { ...partie.bonusCollecte, tempsRestant: tempsCollecte }
        : null,
    attenteBonus: Math.max(0, partie.attenteBonus - delta),
    tempsNotification: Math.max(0, partie.tempsNotification - delta),
  }

  if (suite.tempsNotification === 0) suite.notification = null

  if (suite.distanceObstacle >= suite.prochainObstacle) {
    const variante = VARIANTES[Math.floor(aleatoire() * VARIANTES.length)]
    suite.obstacles.push({ id: suite.prochainId, x: LARGEUR_JEU, ...variante })
    suite.prochainId += 1
    suite.distanceObstacle = 0
    // L'espacement inclut la durée d'un saut complet et une marge de réaction.
    suite.prochainObstacle =
      variante.largeur +
      vitesseJeu(temps + 3) * (DUREE_SAUT + 0.45) +
      aleatoire() * 45
  }

  if (suite.invulnerabilite === 0) {
    const collision = suite.obstacles.some(
      (obstacle) =>
        POSITION_JOUEUR + LARGEUR_JOUEUR - MARGE_COLLISION_HORIZONTALE >
          obstacle.x + MARGE_COLLISION_HORIZONTALE &&
        POSITION_JOUEUR + MARGE_COLLISION_HORIZONTALE <
          obstacle.x + obstacle.largeur - MARGE_COLLISION_HORIZONTALE &&
        hauteurJoueur + LARGEUR_JOUEUR - 4 > SOL &&
        hauteurJoueur + 4 < SOL + obstacle.hauteur - 6,
    )
    if (collision) {
      suite.vies -= 1
      suite.invulnerabilite = DUREE_INVULNERABILITE
      suite.notification = 'collision'
      suite.tempsNotification = 1.2
      evenements.push('collision')
      if (suite.vies <= 0) {
        suite.terminee = true
        evenements.push('fin')
        return { partie: suite, evenements }
      }
    }
  }

  if (suite.bonusX !== null) {
    if (suite.bonusHauteur === null) {
      suite.bonusHauteur = hauteurInitialeBonus(aleatoire)
    }
    const hauteur = hauteurBonus(suite.bonusHauteur, temps)
    const bonusBas = SOL + hauteur
    const recupere =
      POSITION_JOUEUR + LARGEUR_JOUEUR > suite.bonusX &&
      POSITION_JOUEUR < suite.bonusX + LARGEUR_BONUS &&
      hauteurJoueur + LARGEUR_JOUEUR > bonusBas &&
      hauteurJoueur < bonusBas + LARGEUR_BONUS
    if (recupere) {
      suite.bonus += 1
      suite.bonusCollecte = {
        x: suite.bonusX,
        hauteur,
        tempsRestant: DUREE_ANIMATION_COLLECTE,
      }
      evenements.push('bonus')
      if (suite.bonus === 4) {
        suite.bonus = 0
        suite.vies += 1
        suite.notification = 'vie'
        suite.tempsNotification = 1.2
        evenements.push('vie')
      }
      suite.bonusX = null
      suite.bonusHauteur = null
      suite.attenteBonus = 3
    } else if (suite.bonusX + LARGEUR_BONUS < 0) {
      suite.bonusX = null
      suite.bonusHauteur = null
      suite.attenteBonus = 2
    }
  } else if (suite.attenteBonus === 0) {
    suite.bonusX = LARGEUR_JEU + 40
    suite.bonusHauteur = hauteurInitialeBonus(aleatoire)
  }

  return { partie: suite, evenements }
}
