require('tsx/cjs')

const assert = require('node:assert/strict')
const { test } = require('node:test')
const {
  avancerPartie,
  DUREE_SAUT,
  HAUTEUR_SAUT,
  hauteurBonus,
  hauteurSaut,
  nouvellePartie,
  relacherSaut,
  sauter,
  vitesseJeu,
} = require('./moteur-jeu.ts')

test('un appui bref produit un saut plus bas et plus court qu’un appui maintenu', () => {
  const partie = nouvellePartie()
  const enVol = sauter(partie)
  assert.equal(hauteurSaut(enVol.saut), 0)
  assert.equal(sauter(enVol), enVol)

  function mesurer(dureeAppui) {
    let etat = {
      ...enVol,
      prochainObstacle: Infinity,
      bonusX: null,
      attenteBonus: Infinity,
    }
    let sommet = 0
    let temps = 0
    while (etat.saut && temps < 2) {
      if (temps >= dureeAppui) etat = relacherSaut(etat)
      etat = avancerPartie(etat, 0.01).partie
      sommet = Math.max(sommet, hauteurSaut(etat.saut))
      temps += 0.01
    }
    return { sommet, temps, etat }
  }

  const bref = mesurer(0.05)
  const moyen = mesurer(0.2)
  const long = mesurer(0.6)
  assert.ok(bref.sommet < moyen.sommet && moyen.sommet < long.sommet)
  assert.ok(bref.temps < moyen.temps && moyen.temps < long.temps)
  assert.ok(long.sommet - bref.sommet > long.sommet * 0.2)
  assert.ok(long.temps - bref.temps > 0.08)
  assert.ok(long.sommet <= 70)
  assert.ok(Math.abs(long.sommet - HAUTEUR_SAUT) < 0.1)
  assert.ok(Math.abs(long.temps - DUREE_SAUT) < 0.02)
  assert.equal(bref.etat.saut, null)
  assert.equal(long.etat.saut, null)
})

test('relâcher conserve la hauteur et ne modifie pas un saut déjà descendant', () => {
  const montee = avancerPartie(sauter(nouvellePartie()), 0.1).partie
  const relache = relacherSaut(montee)
  assert.equal(hauteurSaut(relache.saut), hauteurSaut(montee.saut))
  assert.ok(relache.saut.vitesse < montee.saut.vitesse)
  assert.equal(relacherSaut(relache), relache)

  const descente = avancerPartie(sauter(nouvellePartie()), 0.6).partie
  const relacheDescente = relacherSaut(descente)
  assert.equal(relacheDescente.saut.vitesse, descente.saut.vitesse)
  assert.equal(relacherSaut(nouvellePartie()).saut, null)
})

test('un second appui en l’air permet un double saut, renouvelé à l’atterrissage', () => {
  const premier = avancerPartie(sauter(nouvellePartie()), 0.6).partie
  assert.ok(premier.saut.vitesse < 0)
  assert.equal(sauter(premier), premier)

  const relache = relacherSaut(premier)
  const second = sauter(relache)
  assert.equal(second.saut.hauteur, premier.saut.hauteur)
  assert.ok(second.saut.vitesse > 0)
  assert.equal(second.saut.nombre, 2)
  const secondRelache = relacherSaut(second)
  assert.equal(sauter(secondRelache), secondRelache)

  const atterri = avancerPartie(
    { ...second, prochainObstacle: Infinity, bonusX: null, attenteBonus: Infinity },
    2,
  ).partie
  assert.equal(atterri.saut, null)
  assert.equal(sauter(atterri).saut.nombre, 1)
  assert.equal(sauter({ ...atterri, terminee: true }).saut, null)
})

test('la durée du second appui ajuste aussi la hauteur du double saut', () => {
  const premier = avancerPartie(sauter(nouvellePartie()), 0.3).partie
  const second = sauter(relacherSaut(premier))
  const bref = avancerPartie(relacherSaut(second), 0.2).partie
  const maintenu = avancerPartie(second, 0.2).partie
  assert.ok(hauteurSaut(bref.saut) < hauteurSaut(maintenu.saut))
})

test('le double saut reste limité en hauteur', () => {
  const premier = avancerPartie(sauter(nouvellePartie()), 0.45).partie
  const second = sauter(relacherSaut(premier))
  const sommet = avancerPartie(second, 0.45).partie
  assert.ok(hauteurSaut(sommet.saut) > hauteurSaut(premier.saut))
  assert.ok(hauteurSaut(sommet.saut) <= 140)
})

test('une collision retire une seule vie pendant la période d’invulnérabilité', () => {
  const obstacle = { id: 1, x: 50, largeur: 48, hauteur: 44, filtre: 'none' }
  const depart = { ...nouvellePartie(), vies: 2, obstacles: [obstacle] }
  const premier = avancerPartie(depart, 0.01)
  assert.equal(premier.partie.vies, 1)
  assert.deepEqual(premier.evenements, ['collision'])
  const protege = avancerPartie(premier.partie, 0.01)
  assert.equal(protege.partie.vies, 1)
  assert.deepEqual(protege.evenements, [])
  const fin = avancerPartie({ ...protege.partie, invulnerabilite: 0.01 }, 0.02)
  assert.equal(fin.partie.vies, 0)
  assert.equal(fin.partie.terminee, true)
  assert.deepEqual(fin.evenements, ['collision', 'fin'])
  assert.equal(avancerPartie(fin.partie, 1).partie, fin.partie)
})

test('quatre bonus sautés donnent une vie sans conserver de bonus', () => {
  const depart = { ...nouvellePartie(), bonus: 3, bonusX: 55, bonusHauteur: 62 }
  const auSol = avancerPartie(depart, 0.01)
  assert.equal(auSol.partie.bonus, 3)
  const enVol = avancerPartie(
    { ...depart, saut: { hauteur: 50, vitesse: 0, relache: false, nombre: 1 } },
    0.01,
  )
  assert.equal(enVol.partie.vies, 2)
  assert.equal(enVol.partie.bonus, 0)
  assert.equal(enVol.partie.bonusX, null)
  assert.ok(enVol.partie.bonusCollecte)
  assert.ok(enVol.partie.bonusCollecte.x < 55)
  assert.deepEqual(enVol.evenements, ['bonus', 'vie'])
  const animation = avancerPartie(enVol.partie, 0.2)
  assert.equal(animation.partie.bonusCollecte.x, enVol.partie.bonusCollecte.x)
  assert.ok(animation.partie.bonusCollecte.tempsRestant > 0)
  assert.deepEqual(animation.evenements, [])
  const finAnimation = avancerPartie(animation.partie, 0.5)
  assert.equal(finAnimation.partie.bonusCollecte, null)
  assert.equal(finAnimation.partie.vies, 2)
  assert.deepEqual(finAnimation.evenements, [])
})

test('les jetons apparaissent à des hauteurs variées et flottent', () => {
  const depart = { ...nouvellePartie(), prochainObstacle: Infinity }
  const bas = avancerPartie(depart, 0.01, () => 0).partie
  const haut = avancerPartie(depart, 0.01, () => 0.99).partie
  assert.ok(haut.bonusHauteur - bas.bonusHauteur > 45)

  const plusTard = avancerPartie(bas, 0.2, () => 0).partie
  assert.notEqual(
    hauteurBonus(bas.bonusHauteur, bas.temps),
    hauteurBonus(plusTard.bonusHauteur, plusTard.temps),
  )

  const manque = avancerPartie({ ...bas, bonusX: -30 }, 0.01, () => 0).partie
  assert.equal(manque.bonusX, null)
  assert.equal(manque.bonusHauteur, null)
  const suivant = avancerPartie(manque, 2.01, () => 0.99).partie
  assert.ok(suivant.bonusX !== null)
  assert.ok(suivant.bonusHauteur > bas.bonusHauteur + 45)
})

test('la collecte et son animation suivent la hauteur réelle du jeton', () => {
  const depart = {
    ...nouvellePartie(),
    temps: Math.PI / 6 - 0.01,
    bonusX: 55,
    bonusHauteur: 74,
    prochainObstacle: Infinity,
  }
  const saut = { hauteur: 30, vitesse: 0, relache: false, nombre: 1 }
  const sousLeJeton = avancerPartie({ ...depart, saut }, 0.01)
  assert.equal(sousLeJeton.partie.bonus, 0)
  const auJeton = avancerPartie(
    { ...depart, saut: { ...saut, hauteur: 35 } },
    0.01,
  )
  assert.equal(auJeton.partie.bonus, 1)
  assert.equal(
    auJeton.partie.bonusCollecte.hauteur,
    hauteurBonus(depart.bonusHauteur, auJeton.partie.temps),
  )
  const animation = avancerPartie(auJeton.partie, 0.1).partie
  assert.equal(animation.bonusCollecte.hauteur, auJeton.partie.bonusCollecte.hauteur)
})

test('les hauteurs et oscillations restent accessibles avec un saut simple', () => {
  for (const base of [48, 96]) {
    for (const temps of [0, Math.PI / 6, Math.PI / 2, 1, 100]) {
      let partie = sauter({
        ...nouvellePartie(),
        temps,
        bonusX: 150,
        bonusHauteur: base,
        prochainObstacle: Infinity,
      })
      for (let i = 0; i < 18 && partie.bonus === 0; i += 1) {
        partie = avancerPartie(partie, 0.05).partie
      }
      assert.equal(partie.bonus, 1, `jeton inaccessible : base ${base}, temps ${temps}`)
    }
  }
})

test('les voitures variées restent espacées pour laisser le temps de sauter', () => {
  let partie = nouvellePartie()
  let graine = 1
  const aleatoire = () => {
    graine = (graine * 16807) % 2147483647
    return (graine - 1) / 2147483646
  }
  const variantes = new Set()
  let precedent = null
  for (let i = 0; i < 4000; i += 1) {
    const avant = partie
    partie = avancerPartie(
      { ...partie, invulnerabilite: 10 },
      0.05,
      aleatoire,
    ).partie
    if (partie.prochainId !== avant.prochainId) {
      const obstacle = partie.obstacles[partie.obstacles.length - 1]
      variantes.add(obstacle.largeur)
      if (precedent !== null)
        assert.ok(partie.temps - precedent >= DUREE_SAUT + 0.4)
      precedent = partie.temps
    }
  }
  assert.equal(variantes.size, 3)
})

test('chaque voiture agrandie laisse une fenêtre pour un saut simple', () => {
  for (const choix of [0, 0.5, 0.99]) {
    const apparition = avancerPartie(
      { ...nouvellePartie(), prochainObstacle: 0, bonusX: null, attenteBonus: Infinity },
      0.01,
      () => choix,
    ).partie.obstacles[0]
    for (const temps of [0, 100]) {
      for (const appuiBref of [true, false]) {
        const positions = []
        for (let x = 65; x <= 205; x += 2) {
          let partie = sauter({
            ...nouvellePartie(),
            temps,
            obstacles: [{ ...apparition, x }],
            prochainObstacle: Infinity,
            bonusX: null,
            attenteBonus: Infinity,
          })
          if (appuiBref) partie = relacherSaut(partie)
          for (
            let i = 0;
            i < 150 &&
            !partie.terminee &&
            partie.obstacles.length > 0 &&
            partie.obstacles[0].x + apparition.largeur > 52;
            i += 1
          ) {
            partie = avancerPartie(partie, 0.01).partie
          }
          if (!partie.terminee) positions.push(x)
        }
        assert.ok(
          positions.length > 1 &&
            (positions[positions.length - 1] - positions[0]) /
              vitesseJeu(temps) >=
              0.05,
          `fenêtre trop courte : voiture ${apparition.largeur}, temps ${temps}, appui bref ${appuiBref}`,
        )
      }
    }
  }
})

test('des sauts brefs ou maintenus évitent les obstacles à tous les niveaux', () => {
  for (const appuiBref of [true, false]) {
    for (const delta of [0.01, 0.025, 0.05]) {
      let partie = nouvellePartie()
      let graine = 1
      const aleatoire = () => {
        graine = (graine * 16807) % 2147483647
        return (graine - 1) / 2147483646
      }
      for (let temps = 0; temps < 150; temps += delta) {
        if (
          !partie.saut &&
          partie.obstacles.some(
            (obstacle) =>
              obstacle.x <=
                76 +
                  (vitesseJeu(partie.temps) *
                    DUREE_SAUT *
                    (appuiBref ? 0.85 : 1)) /
                    2 -
                  (obstacle.largeur + 24) / 2 && obstacle.x > 50,
          )
        ) {
          const nouveauSaut = sauter(partie)
          partie =
            appuiBref && nouveauSaut !== partie
              ? relacherSaut(nouveauSaut)
              : nouveauSaut
        }
        const resultat = avancerPartie(partie, delta, aleatoire)
        assert.equal(
          resultat.evenements.includes('collision'),
          false,
          `collision après ${temps.toFixed(2)} s (pas ${delta}, appui bref ${appuiBref})`,
        )
        partie = resultat.partie
      }
    }
  }
})
