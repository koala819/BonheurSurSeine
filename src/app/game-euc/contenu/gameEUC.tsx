'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import Image from 'next/image'
import { useRouter } from 'next/navigation'

import ImageGameOver from '@/public/game/GameOver.png'

type Cactus = {
  id: number
  left: number
}

export default function RexEUC() {
  const router = useRouter()
  const dinoRef = useRef<HTMLDivElement>(null)
  const bonusRef = useRef<HTMLDivElement>(null)
  const cactusRefs = useRef<Record<number, HTMLDivElement | null>>({})
  const jumpSound = useRef<HTMLAudioElement>(null)
  const gameOverSound = useRef<HTMLAudioElement>(null)
  const bonusSound = useRef<HTMLAudioElement>(null)
  const enterSound = useRef<HTMLAudioElement>(null)
  const lifeSound = useRef<HTMLAudioElement>(null)
  const collisionSound = useRef<HTMLAudioElement>(null)
  const jumpTimeout = useRef<ReturnType<typeof setTimeout>>(null)
  const jumpCooldownTimeout = useRef<ReturnType<typeof setTimeout>>(null)
  const recentlyHitCactus = useRef<Set<number>>(new Set())
  const livesRef = useRef(1)
  const scoreRef = useRef(0)
  const cactusIdRef = useRef(0)
  const timeoutRefs = useRef<Set<ReturnType<typeof setTimeout>>>(new Set())

  const [cactusList, setCactusList] = useState<Cactus[]>([])
  const [isJumping, setIsJumping] = useState(false)
  const [isGameOver, setIsGameOver] = useState(false)
  const [isStarted, setIsStarted] = useState(false)
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [lives, setLives] = useState(1)
  const [bonusCount, setBonusCount] = useState(0)
  const [bonusLeft, setBonusLeft] = useState(100)
  const [bonusTop, setBonusTop] = useState(54)
  const [showBonus, setShowBonus] = useState(true)
  const [bonusCollected, setBonusCollected] = useState(false)
  const [showLifeGain, setShowLifeGain] = useState(false)
  const [showLifePerte, setShowLifePerte] = useState(false)

  const jumpAllowed = useRef(true)
  const jumpCooldown = useRef(false)

  const registerTimeout = useCallback((callback: () => void, delay: number) => {
    const timeout = setTimeout(() => {
      timeoutRefs.current.delete(timeout)
      callback()
    }, delay)
    timeoutRefs.current.add(timeout)
    return timeout
  }, [])

  useEffect(() => {
    const activeTimeouts = timeoutRefs.current

    enterSound.current?.play().catch(() => undefined)

    const savedHighScore = Number.parseInt(
      localStorage.getItem('highScore') ?? '0',
      10,
    )
    if (Number.isFinite(savedHighScore)) {
      setHighScore(savedHighScore)
    }

    return () => {
      activeTimeouts.forEach(clearTimeout)
      activeTimeouts.clear()
      if (jumpTimeout.current) clearTimeout(jumpTimeout.current)
      if (jumpCooldownTimeout.current) clearTimeout(jumpCooldownTimeout.current)
    }
  }, [])

  const startGame = useCallback(() => {
    cactusIdRef.current = 0
    recentlyHitCactus.current.clear()
    livesRef.current = 1
    scoreRef.current = 0
    setCactusList([])
    setIsJumping(false)
    setIsGameOver(false)
    setIsStarted(true)
    setScore(0)
    setLives(1)
    setBonusCount(0)
    setBonusLeft(100)
    setBonusTop(54)
    setShowBonus(true)
    setBonusCollected(false)
    setShowLifeGain(false)
    setShowLifePerte(false)
  }, [])

  const endGame = useCallback(() => {
    setIsGameOver(true)
    setIsStarted(false)
    gameOverSound.current?.play().catch(() => undefined)
    setHighScore((previousHighScore) => {
      const newHighScore = Math.max(previousHighScore, scoreRef.current)
      localStorage.setItem('highScore', newHighScore.toString())
      return newHighScore
    })
  }, [])

  const handleJump = useCallback(() => {
    if (
      !isStarted ||
      isGameOver ||
      isJumping ||
      jumpCooldown.current ||
      !jumpAllowed.current
    ) {
      return
    }

    jumpSound.current?.play().catch(() => undefined)
    setIsJumping(true)
    jumpCooldown.current = true

    if (jumpTimeout.current) clearTimeout(jumpTimeout.current)
    jumpTimeout.current = registerTimeout(() => setIsJumping(false), 380)

    if (jumpCooldownTimeout.current) clearTimeout(jumpCooldownTimeout.current)
    jumpCooldownTimeout.current = registerTimeout(() => {
      jumpCooldown.current = false
    }, 200)
  }, [isGameOver, isJumping, isStarted, registerTimeout])

  useEffect(() => {
    const keyDownHandler = (event: KeyboardEvent) => {
      if (event.code !== 'Space' && event.code !== 'Enter') return

      if (!isStarted || isGameOver) {
        event.preventDefault()
        startGame()
        return
      }

      event.preventDefault()
      if (jumpAllowed.current) {
        handleJump()
        jumpAllowed.current = false
      }
    }

    const keyUpHandler = (event: KeyboardEvent) => {
      if (event.code === 'Space' || event.code === 'Enter') {
        jumpAllowed.current = true
      }
    }

    window.addEventListener('keydown', keyDownHandler)
    window.addEventListener('keyup', keyUpHandler)
    return () => {
      window.removeEventListener('keydown', keyDownHandler)
      window.removeEventListener('keyup', keyUpHandler)
    }
  }, [handleJump, isGameOver, isStarted, startGame])

  useEffect(() => {
    if (!isStarted || isGameOver) return

    let cancelled = false
    const spawnLoop = () => {
      if (cancelled) return

      cactusIdRef.current += 1
      const id = cactusIdRef.current
      setCactusList((previous) => [...previous, { id, left: 100 }])

      const difficultyDelay = Math.max(650, 1900 - scoreRef.current * 4)
      const nextDelay = difficultyDelay * (0.75 + Math.random() * 0.5)
      registerTimeout(spawnLoop, nextDelay)
    }

    registerTimeout(spawnLoop, 450)
    return () => {
      cancelled = true
    }
  }, [isGameOver, isStarted, registerTimeout])

  useEffect(() => {
    if (!isStarted || isGameOver) return

    const interval = setInterval(() => {
      setCactusList((previous) =>
        previous
          .map((cactus) => {
            const speed = 1.55 + Math.min(scoreRef.current * 0.006, 1.75)
            return { ...cactus, left: cactus.left - speed }
          })
          .filter((cactus) => cactus.left > -10),
      )

      setBonusLeft((previous) => {
        if (!showBonus || bonusCollected) return previous
        const nextLeft =
          previous - (1 + Math.min(scoreRef.current * 0.003, 0.8))
        if (nextLeft < -10) {
          setShowBonus(false)
          registerTimeout(() => {
            setBonusTop(54 + Math.random() * 2)
            setBonusLeft(100)
            setBonusCollected(false)
            setShowBonus(true)
          }, 2000)
          return -10
        }
        return nextLeft
      })
    }, 50)

    return () => clearInterval(interval)
  }, [bonusCollected, isGameOver, isStarted, registerTimeout, showBonus])

  useEffect(() => {
    if (!isStarted || isGameOver) return

    const interval = setInterval(() => {
      setScore((previous) => {
        const nextScore = previous + 1
        scoreRef.current = nextScore
        return nextScore
      })
    }, 250)
    return () => clearInterval(interval)
  }, [isGameOver, isStarted])

  useEffect(() => {
    if (!isStarted || isGameOver) return

    const interval = setInterval(() => {
      const dino = dinoRef.current
      if (!dino) return

      const dinoRect = dino.getBoundingClientRect()

      cactusList.forEach((cactus) => {
        if (recentlyHitCactus.current.has(cactus.id)) return

        const cactusElement = cactusRefs.current[cactus.id]
        if (!cactusElement) return

        const cactusRect = cactusElement.getBoundingClientRect()
        const overlap = !(
          dinoRect.right - 10 < cactusRect.left + 10 ||
          dinoRect.left + 10 > cactusRect.right - 10 ||
          dinoRect.bottom - 5 < cactusRect.top + 10 ||
          dinoRect.top + 10 > cactusRect.bottom - 5
        )

        if (!overlap) return

        collisionSound.current?.play().catch(() => undefined)
        recentlyHitCactus.current.add(cactus.id)
        registerTimeout(() => recentlyHitCactus.current.delete(cactus.id), 1500)

        setShowLifePerte(true)
        registerTimeout(() => setShowLifePerte(false), 1500)

        if (livesRef.current > 1) {
          livesRef.current -= 1
          setLives(livesRef.current)
        } else {
          livesRef.current = 0
          setLives(0)
          endGame()
        }
      })

      if (!showBonus || bonusCollected || !bonusRef.current) return

      const bonusRect = bonusRef.current.getBoundingClientRect()
      const overlap = !(
        dinoRect.right < bonusRect.left ||
        dinoRect.left > bonusRect.right ||
        dinoRect.bottom < bonusRect.top ||
        dinoRect.top > bonusRect.bottom
      )

      if (!overlap) return

      setBonusCollected(true)
      bonusSound.current?.play().catch(() => undefined)
      setBonusCount((previous) => {
        const newCount = previous + 1
        if (newCount >= 4) {
          livesRef.current += 1
          setLives(livesRef.current)
          lifeSound.current?.play().catch(() => undefined)
          setShowLifeGain(true)
          registerTimeout(() => setShowLifeGain(false), 1500)
          return 0
        }
        return newCount
      })
      registerTimeout(() => {
        setBonusCollected(false)
        setShowBonus(false)
        setBonusLeft(100)
        setBonusTop(54 + Math.random() * 2)
        registerTimeout(() => setShowBonus(true), 3000)
      }, 600)
    }, 50)

    return () => clearInterval(interval)
  }, [
    bonusCollected,
    cactusList,
    endGame,
    isGameOver,
    isStarted,
    registerTimeout,
    showBonus,
  ])

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return

    if (!isStarted || isGameOver) {
      startGame()
      return
    }

    event.preventDefault()
    handleJump()
  }

  return (
    <div
      className="relative mx-auto h-80 w-full max-w-md overflow-hidden border bg-white shadow"
      style={{
        backgroundImage: 'url("/game/background-day.png")',
        touchAction: 'manipulation',
      }}
      onPointerDown={handlePointerDown}
      role="application"
      aria-label="Jeu de gyroroue"
    >
      {!isStarted && !isGameOver && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/80 text-xl text-gray-700">
          <button
            onClick={startGame}
            className="rounded bg-gray-600 px-4 py-2 text-white hover:bg-yellow-600"
          >
            Démarrer
          </button>
          <p className="absolute bottom-1 text-xs font-bold text-black">
            Appuie sur Espace ou Entrée pour sauter
          </p>
        </div>
      )}

      {isGameOver && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center space-y-4 bg-white/90">
          <Image src={ImageGameOver} alt="Game Over" className="h-auto w-40" />
          <div className="flex space-x-4">
            <button
              onClick={startGame}
              className="rounded bg-teal-700 px-4 py-2 text-white hover:bg-teal-600"
            >
              Rejouer
            </button>
            <button
              onClick={() => router.push('/mille-merci')}
              className="rounded bg-gray-600 px-4 py-2 text-white hover:bg-rose-700"
            >
              Quitter
            </button>
          </div>
          <p className="absolute bottom-1 text-xs font-bold text-black">
            Appuie sur Espace ou Entrée pour rejouer
          </p>
        </div>
      )}

      {showLifeGain && (
        <div className="absolute left-1/2 top-10 -translate-x-1/2 text-xl font-bold text-red-600 animate-pingVIEMORT">
          +1 ❤️
        </div>
      )}
      {showLifePerte && (
        <div className="absolute left-1/2 top-10 -translate-x-1/2 text-xl font-bold text-black animate-pingVIEMORT">
          -1 💀
        </div>
      )}

      <div className="absolute left-2 top-1 text-sm font-bold text-black">
        Score: {score} | Record: {highScore}
      </div>
      <div className="absolute right-2 top-1 text-sm font-bold text-black">
        Vies: {lives}
      </div>
      <div className="absolute right-2 top-6 text-sm font-bold text-yellow-600">
        Bonus: {bonusCount} / 4
      </div>

      {/* LE WHEELER / DINO */}
      <div
        ref={dinoRef}
        className={`absolute left-10 h-12 w-12 bg-contain bg-no-repeat transition-all duration-400 ${
          isJumping ? 'top-44' : 'top-56'
        } ${isStarted && !isGameOver ? 'animate-dino' : ''}`}
        style={{ backgroundImage: 'url("/game/wheelerBsS-sprite.png")' }}
      />

      {/* VOITURE / CACTUS */}
      {cactusList.map((cactus) => (
        <div
          key={cactus.id}
          ref={(element) => {
            cactusRefs.current[cactus.id] = element
          }}
          className="absolute bottom-4 h-16 w-16 bg-contain bg-no-repeat"
          style={{
            left: `${cactus.left}%`,
            backgroundImage: 'url("/game/voiture.png")',
          }}
        />
      ))}

      {/* BONUS */}
      {isStarted && !isGameOver && showBonus && (
        <div
          ref={bonusRef}
          className={`absolute h-6 w-6 bg-contain bg-no-repeat ${
            bonusCollected ? 'collected-animation' : 'animate-bonus'
          }`}
          style={{
            left: `${bonusLeft}%`,
            top: `${bonusTop}%`,
            backgroundImage: 'url("/game/bonus.png")',
          }}
        />
      )}

      {/* LE SOL */}
      <div
        className="absolute bottom-0 h-12 w-full ground-animate"
        style={{
          backgroundImage: 'url("/game/ground-sprite.png")',
          backgroundSize: 'cover',
          backgroundRepeat: 'repeat-x',
        }}
      />

      {/* LES FICHIERS AUDIO */}
      <audio ref={jumpSound} src="/game/sound_jump.mp3" />
      <audio ref={gameOverSound} src="/game/sound_gameover.mp3" />
      <audio ref={lifeSound} src="/game/sound_bonus.wav" />
      <audio ref={bonusSound} src="/game/sound_youpi.wav" />
      <audio ref={enterSound} src="/game/sound_enter.wav" />
      <audio ref={collisionSound} src="/game/sound_collision.wav" />
    </div>
  )
}
