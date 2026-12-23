'use client'

import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

import Image from 'next/image'
import { useRouter } from 'next/navigation'

import {
  type EvenementJeu,
  DUREE_ANIMATION_COLLECTE,
  HAUTEUR_JEU,
  LARGEUR_JEU,
  SOL,
  avancerPartie,
  hauteurBonus,
  hauteurSaut,
  nouvellePartie,
  relacherSaut,
  sauter,
} from './moteur-jeu'

import ImageGameOver from '@/public/game/GameOver.png'

type Phase = 'accueil' | 'decompte' | 'jeu' | 'pause' | 'terminee'
type Son = 'saut' | 'debut' | 'bonus' | 'vie' | 'collision' | 'fin'
type CommandeSaut =
  | { type: 'clavier'; code: string }
  | { type: 'pointeur'; id: number }

const DUREE_ETAPE_DECOMPTE = 0.6
const pourcentageX = (valeur: number) => `${(valeur / LARGEUR_JEU) * 100}%`
const pourcentageY = (valeur: number) => `${(valeur / HAUTEUR_JEU) * 100}%`

const nuages = [
  { debut: 70, largeur: 75, vitesse: 8, haut: '14%', fixe: 'motion-reduce:!left-[16%]' },
  { debut: 290, largeur: 105, vitesse: 14, haut: '27%', fixe: 'motion-reduce:!left-[60%]' },
]

export default function RexEUC() {
  const router = useRouter()
  const zoneJeuRef = useRef<HTMLDivElement>(null)
  const sons = useRef<Record<Son, HTMLAudioElement | null>>({
    saut: null,
    debut: null,
    bonus: null,
    vie: null,
    collision: null,
    fin: null,
  })
  const partieRef = useRef(nouvellePartie())
  const phaseRef = useRef<Phase>('accueil')
  const phaseAvantPause = useRef<'decompte' | 'jeu'>('jeu')
  const decompteRef = useRef(3)
  const sonActifRef = useRef(true)
  const recordRef = useRef(0)
  const commandeSautRef = useRef<CommandeSaut | null>(null)

  const [partie, setPartie] = useState(nouvellePartie)
  const [phase, setPhase] = useState<Phase>('accueil')
  const [decompte, setDecompte] = useState(3)
  const [sonActif, setSonActif] = useState(true)
  const [erreurSon, setErreurSon] = useState(false)
  const [record, setRecord] = useState(0)
  const [erreurRecord, setErreurRecord] = useState(false)

  const changerPhase = useCallback((nouvellePhase: Phase) => {
    phaseRef.current = nouvellePhase
    setPhase(nouvellePhase)
  }, [])

  const jouerSon = useCallback((nom: Son) => {
    if (!sonActifRef.current) return
    const audio = sons.current[nom]
    if (!audio) return
    audio.currentTime = 0
    audio.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === 'AbortError') return
      if (sonActifRef.current) setErreurSon(true)
    })
  }, [])

  useEffect(() => {
    try {
      const valeur = Number.parseInt(
        localStorage.getItem('highScore') ?? '0',
        10,
      )
      if (Number.isFinite(valeur) && valeur >= 0) {
        recordRef.current = valeur
        setRecord(valeur)
      }
    } catch {
      setErreurRecord(true)
    }
  }, [])

  const commencer = useCallback(() => {
    const nouvelle = nouvellePartie()
    commandeSautRef.current = null
    partieRef.current = nouvelle
    setPartie(nouvelle)
    decompteRef.current = 3
    setDecompte(3)
    changerPhase('decompte')
    jouerSon('debut')
    zoneJeuRef.current?.focus()
  }, [changerPhase, jouerSon])

  const relacherCommande = useCallback((commande?: CommandeSaut) => {
    const active = commandeSautRef.current
    if (!active) return
    if (
      commande &&
      (commande.type !== active.type ||
        (commande.type === 'clavier' &&
          active.type === 'clavier' &&
          commande.code !== active.code) ||
        (commande.type === 'pointeur' &&
          active.type === 'pointeur' &&
          commande.id !== active.id))
    )
      return
    commandeSautRef.current = null
    const nouvelle = relacherSaut(partieRef.current)
    if (nouvelle !== partieRef.current) {
      partieRef.current = nouvelle
      setPartie(nouvelle)
    }
  }, [])

  const mettreEnPause = useCallback(() => {
    if (phaseRef.current !== 'jeu' && phaseRef.current !== 'decompte') return
    relacherCommande()
    phaseAvantPause.current = phaseRef.current
    changerPhase('pause')
  }, [changerPhase, relacherCommande])

  const reprendre = useCallback(() => {
    changerPhase(phaseAvantPause.current)
    zoneJeuRef.current?.focus()
  }, [changerPhase])

  const effectuerSaut = useCallback(
    (commande: CommandeSaut) => {
      if (phaseRef.current !== 'jeu' || commandeSautRef.current) return false
      const nouvelle = sauter(partieRef.current)
      if (nouvelle === partieRef.current) return false
      commandeSautRef.current = commande
      partieRef.current = nouvelle
      setPartie(nouvelle)
      jouerSon('saut')
      return true
    },
    [jouerSon],
  )

  useEffect(() => {
    const arreterSiMasque = () => {
      if (document.hidden) mettreEnPause()
    }
    const relacherTouche = (event: KeyboardEvent) => {
      relacherCommande({ type: 'clavier', code: event.code })
    }
    window.addEventListener('blur', mettreEnPause)
    window.addEventListener('keyup', relacherTouche)
    document.addEventListener('visibilitychange', arreterSiMasque)
    return () => {
      window.removeEventListener('blur', mettreEnPause)
      window.removeEventListener('keyup', relacherTouche)
      document.removeEventListener('visibilitychange', arreterSiMasque)
    }
  }, [mettreEnPause, relacherCommande])

  useEffect(() => {
    if (phase !== 'decompte' && phase !== 'jeu') return
    let animation = 0
    let precedent: number | null = null

    const avancer = (maintenant: number) => {
      if (phaseRef.current !== phase) return
      const delta =
        precedent === null ? 0 : Math.min((maintenant - precedent) / 1000, 0.05)
      precedent = maintenant

      if (phase === 'decompte') {
        decompteRef.current = Math.max(
          0,
          decompteRef.current - delta / DUREE_ETAPE_DECOMPTE,
        )
        setDecompte(Math.ceil(decompteRef.current))
        if (decompteRef.current === 0) {
          changerPhase('jeu')
          return
        }
      } else {
        const resultat = avancerPartie(partieRef.current, delta)
        partieRef.current = resultat.partie
        setPartie(resultat.partie)
        for (const evenement of resultat.evenements) {
          const nom: Record<EvenementJeu, Son> = {
            bonus: 'bonus',
            vie: 'vie',
            collision: 'collision',
            fin: 'fin',
          }
          jouerSon(nom[evenement])
        }
        if (resultat.partie.terminee) {
          commandeSautRef.current = null
          const score = Math.floor(resultat.partie.temps * 4)
          if (score > recordRef.current) {
            recordRef.current = score
            setRecord(score)
            try {
              localStorage.setItem('highScore', String(score))
            } catch {
              setErreurRecord(true)
            }
          }
          changerPhase('terminee')
          return
        }
      }
      animation = requestAnimationFrame(avancer)
    }

    animation = requestAnimationFrame(avancer)
    return () => cancelAnimationFrame(animation)
  }, [phase, changerPhase, jouerSon])

  const changerSon = () => {
    const actif = !sonActifRef.current
    sonActifRef.current = actif
    setSonActif(actif)
    setErreurSon(false)
    if (!actif) {
      for (const audio of Object.values(sons.current)) audio?.pause()
    }
  }

  const score = Math.floor(partie.temps * 4)
  const teinteSoir = (1 - Math.cos((partie.temps * Math.PI) / 45)) / 2
  const personnageClignote =
    partie.invulnerabilite > 0 &&
    Math.floor(partie.invulnerabilite * 8) % 2 === 0
  const bouton =
    'rounded-lg px-3 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600'

  return (
    <div className="mx-auto w-full max-w-2xl space-y-2">
      <div
        ref={zoneJeuRef}
        tabIndex={0}
        role="application"
        aria-label="Jeu de gyroroue. Espace ou Entrée pour sauter."
        onKeyDown={(event) => {
          if (event.repeat || event.ctrlKey || event.altKey || event.metaKey)
            return
          if (event.code === 'KeyP') {
            event.preventDefault()
            if (phaseRef.current === 'pause') reprendre()
            else mettreEnPause()
          } else if (
            event.target === event.currentTarget &&
            (event.code === 'Space' || event.code === 'Enter')
          ) {
            event.preventDefault()
            if (
              phaseRef.current === 'accueil' ||
              phaseRef.current === 'terminee'
            )
              commencer()
            else effectuerSaut({ type: 'clavier', code: event.code })
          }
        }}
        onBlur={(event) => {
          if (
            !(event.relatedTarget instanceof Node) ||
            !event.currentTarget.contains(event.relatedTarget)
          )
            relacherCommande()
        }}
        onPointerDown={(event) => {
          if (event.button !== 0) return
          if ((event.target as HTMLElement).closest('button')) return
          zoneJeuRef.current?.focus()
          if (phaseRef.current === 'jeu') {
            event.preventDefault()
            if (effectuerSaut({ type: 'pointeur', id: event.pointerId })) {
              event.currentTarget.setPointerCapture(event.pointerId)
            }
          }
        }}
        onPointerUp={(event) =>
          relacherCommande({ type: 'pointeur', id: event.pointerId })
        }
        onPointerCancel={(event) =>
          relacherCommande({ type: 'pointeur', id: event.pointerId })
        }
        onLostPointerCapture={(event) =>
          relacherCommande({ type: 'pointeur', id: event.pointerId })
        }
        className="relative w-full overflow-hidden rounded-lg border border-slate-400 bg-sky-300 shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-600"
        style={{
          aspectRatio: `${LARGEUR_JEU} / ${HAUTEUR_JEU}`,
          backgroundImage: 'url("/game/background-day.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          touchAction: 'manipulation',
        }}
      >
        {nuages.map((nuage) => {
          const parcours = LARGEUR_JEU + nuage.largeur
          const position =
            ((nuage.debut + nuage.largeur + parcours -
              (partie.temps * nuage.vitesse) % parcours) %
              parcours) -
            nuage.largeur
          return (
            <svg
              key={nuage.debut}
              aria-hidden="true"
              viewBox="0 0 120 48"
              className={`pointer-events-none absolute drop-shadow-sm ${nuage.fixe}`}
              style={{
                left: pourcentageX(position),
                top: nuage.haut,
                width: pourcentageX(nuage.largeur),
              }}
            >
              <path
                d="M19 41C9 41 5 35 6 28c1-8 8-13 16-12C27 3 46 2 54 15c7-8 22-6 26 4 9-4 19 1 20 9 10 0 15 5 14 11H19Z"
                fill="#fff"
                fillOpacity=".9"
              />
              <path
                d="M15 38h92c-1 2-3 3-7 3H19c-2 0-3-1-4-3Z"
                fill="#cfeaf2"
                fillOpacity=".75"
              />
            </svg>
          )
        })}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-indigo-950/60 to-orange-500/60"
          style={{ opacity: teinteSoir * 0.6 }}
        />
        <div className="absolute inset-x-1 top-1 z-10 flex justify-between gap-1 rounded bg-white/85 px-2 py-1 text-xs font-bold text-slate-900">
          <div>
            Score : {score} | Record : {record}
          </div>
          <div>
            Vies : {partie.vies} | Bonus : {partie.bonus}/4
          </div>
        </div>

        <div
          aria-hidden="true"
          className={`absolute bg-no-repeat ${phase === 'jeu' ? 'animate-dino' : ''}`}
          style={{
            left: pourcentageX(40),
            bottom: pourcentageY(SOL + hauteurSaut(partie.saut)),
            width: pourcentageX(48),
            height: pourcentageY(48),
            opacity: personnageClignote ? 0.35 : 1,
            backgroundImage: 'url("/game/wheelerBsS-sprite.png")',
            backgroundSize: '300% 100%',
          }}
        />
        {partie.obstacles.map((obstacle) => (
          <div
            key={obstacle.id}
            aria-hidden="true"
            className="absolute bg-contain bg-center bg-no-repeat"
            style={{
              left: pourcentageX(obstacle.x),
              bottom: pourcentageY(SOL),
              width: pourcentageX(obstacle.largeur),
              height: pourcentageY(obstacle.hauteur),
              backgroundImage: 'url("/game/voiture.png")',
              filter: obstacle.filtre,
            }}
          />
        ))}
        {partie.bonusX !== null && partie.bonusHauteur !== null && (
          <div
            aria-hidden="true"
            className="absolute bg-contain bg-center bg-no-repeat"
            style={{
              left: pourcentageX(partie.bonusX),
              bottom: pourcentageY(
                SOL + hauteurBonus(partie.bonusHauteur, partie.temps),
              ),
              width: pourcentageX(24),
              height: pourcentageY(24),
              backgroundImage: 'url("/game/bonus.png")',
            }}
          />
        )}
        {partie.bonusCollecte && phase !== 'terminee' && (
          <div
            aria-hidden="true"
            className="collected-animation pointer-events-none absolute bg-contain bg-center bg-no-repeat motion-reduce:!animate-none"
            style={{
              left: pourcentageX(partie.bonusCollecte.x),
              bottom: pourcentageY(SOL + partie.bonusCollecte.hauteur),
              width: pourcentageX(24),
              height: pourcentageY(24),
              backgroundImage: 'url("/game/bonus.png")',
              animationDuration: `${DUREE_ANIMATION_COLLECTE}s`,
              animationPlayState: phase === 'jeu' ? 'running' : 'paused',
            }}
          />
        )}
        <div
          aria-hidden="true"
          className="absolute bottom-0 w-full ground-animate"
          style={{
            height: pourcentageY(SOL),
            backgroundImage: 'url("/game/ground-sprite.png")',
            backgroundSize: 'cover',
            backgroundRepeat: 'repeat-x',
            animationPlayState: phase === 'jeu' ? 'running' : 'paused',
          }}
        />
        {partie.notification && phase === 'jeu' && (
          <div className="absolute left-1/2 top-10 z-10 -translate-x-1/2 rounded bg-white/90 px-2 text-lg font-bold text-slate-900">
            {partie.notification === 'vie' ? '+1 ❤️' : '-1 ❤️'}
          </div>
        )}

        {phase === 'accueil' && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-white/60 p-3 text-center text-slate-900">
            <button
              type="button"
              onClick={commencer}
              className={`${bouton} bg-sky-700 text-white hover:bg-sky-800`}
            >
              Démarrer
            </button>
            <p className="text-center text-xs">
              Espace, Entrée ou touche l’écran pour sauter.
            </p>
            <p className="text-center text-xs">
              4 bonus récupérés = 1 vie supplémentaire.
            </p>
          </div>
        )}
        {phase === 'decompte' && (
          <div
            role="status"
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-white/50 text-5xl font-bold text-slate-900"
          >
            {decompte}
          </div>
        )}
        {phase === 'pause' && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-white/70 p-3 text-center text-slate-900">
            <p className="text-center text-lg font-bold">Pause</p>
            <button
              type="button"
              onClick={reprendre}
              className={`${bouton} bg-sky-700 text-white hover:bg-sky-800`}
            >
              Reprendre
            </button>
          </div>
        )}
        {phase === 'terminee' && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-white/75 p-3 text-center text-slate-900">
            <Image
              src={ImageGameOver}
              alt="Partie terminée"
              className="h-auto w-28 sm:w-40"
            />
            <p className="text-center text-sm font-bold">
              Score : {score} · Record : {record}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={commencer}
                className={`${bouton} bg-teal-700 text-white hover:bg-teal-800`}
              >
                Rejouer
              </button>
              <button
                type="button"
                onClick={() => router.push('/mille-merci')}
                className={`${bouton} bg-slate-700 text-white hover:bg-slate-800`}
              >
                Quitter
              </button>
            </div>
          </div>
        )}
        <div className="absolute right-2 top-10 z-30 flex gap-1">
          {(phase === 'jeu' || phase === 'decompte' || phase === 'pause') && (
            <button
              type="button"
              onClick={phase === 'pause' ? reprendre : mettreEnPause}
              aria-label={
                phase === 'pause' ? 'Reprendre la partie' : 'Mettre en pause'
              }
              title={
                phase === 'pause' ? 'Reprendre la partie' : 'Mettre en pause'
              }
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-600"
            >
              {phase === 'pause' ? (
                <Play aria-hidden="true" size={20} />
              ) : (
                <Pause aria-hidden="true" size={20} />
              )}
            </button>
          )}
          <button
            type="button"
            onClick={changerSon}
            aria-label={sonActif ? 'Désactiver le son' : 'Activer le son'}
            title={sonActif ? 'Désactiver le son' : 'Activer le son'}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-600"
          >
            {sonActif ? (
              <Volume2 aria-hidden="true" size={20} />
            ) : (
              <VolumeX aria-hidden="true" size={20} />
            )}
          </button>
        </div>
      </div>

      <p className="text-center text-xs text-slate-700 dark:text-slate-300">
        Clique sur le jeu puis utilise Espace ou Entrée, ou touche le jeu pour
        sauter. Appuie à nouveau en l’air pour un double saut. Maintiens pour
        sauter plus haut. Touche P pour la pause.
      </p>
      {erreurSon && (
        <p
          role="status"
          className="text-center text-xs text-red-700 dark:text-red-300"
        >
          Son indisponible sur cet appareil.
        </p>
      )}
      {erreurRecord && (
        <p
          role="status"
          className="text-center text-xs text-red-700 dark:text-red-300"
        >
          Le record ne peut pas être enregistré sur cet appareil.
        </p>
      )}

      <audio
        ref={(element) => {
          sons.current.saut = element
        }}
        src="/game/sound_jump.mp3"
        preload="auto"
      />
      <audio
        ref={(element) => {
          sons.current.debut = element
        }}
        src="/game/sound_enter.wav"
        preload="auto"
      />
      <audio
        ref={(element) => {
          sons.current.bonus = element
        }}
        src="/game/sound_youpi.wav"
        preload="auto"
      />
      <audio
        ref={(element) => {
          sons.current.vie = element
        }}
        src="/game/sound_bonus.wav"
        preload="auto"
      />
      <audio
        ref={(element) => {
          sons.current.collision = element
        }}
        src="/game/sound_collision.wav"
        preload="auto"
      />
      <audio
        ref={(element) => {
          sons.current.fin = element
        }}
        src="/game/sound_gameover.mp3"
        preload="auto"
      />
    </div>
  )
}
