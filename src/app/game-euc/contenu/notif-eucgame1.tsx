'use client'

import { Button } from '@heroui/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import Slider from 'react-slick'

import ModalAvis from '@/src/app/game-euc/contenu/notif-eucgame2-touslesavis'
import 'slick-carousel/slick/slick-theme.css'
import 'slick-carousel/slick/slick.css'

type CommentItem = {
  pseudo: string
  comment: string
}

type Stats = {
  count: number
  comments: CommentItem[]
}

export default function RatingStars2() {
  const [count, setCount] = useState(0)

  const [comments, setComments] = useState<CommentItem[]>([])

  const [pseudo, setPseudo] = useState('')
  const [comment, setComment] = useState('')

  const [feedback, setFeedback] = useState('')
  const [enCours, setEnCours] = useState(false)

  const lastSubmitTimeRef = useRef<number>(0)
  const envoiEnCoursRef = useRef(false)

  const [isModalOpen, setIsModalOpen] = useState(false)

  const sliderRef = useRef<Slider>(null)

  async function fetchData() {
    const response = await fetch('/api/eucgame')
    if (!response.ok) throw new Error('Chargement des messages impossible.')
    const data: Stats = await response.json()

    setCount(data.count)
    setComments(data.comments || [])
  }

  async function envoyerMessage() {
    if (envoiEnCoursRef.current) return
    const now = Date.now()
    if (now - lastSubmitTimeRef.current < 30000) {
      setFeedback('⏳ Tu as déjà envoyé un message…')
      return
    }
    if (!pseudo.trim() || !comment.trim()) {
      setFeedback('✏️ Entre un pseudo et un commentaire')
      return
    }

    envoiEnCoursRef.current = true
    setEnCours(true)
    setFeedback('⏳ Envoi en cours…')

    try {
      const response = await fetch('/api/eucgame', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pseudo,
          comment,
        }),
      })
      const data: { approved?: boolean; error?: string } = await response.json()
      if (!response.ok) throw new Error(data.error || 'Envoi impossible.')
      if (typeof data.approved !== 'boolean') {
        throw new Error('Réponse du serveur invalide.')
      }

      lastSubmitTimeRef.current = Date.now()
      if (data.approved) {
        const newComment = { pseudo: pseudo.trim(), comment: comment.trim() }
        setComments((prev) => [newComment, ...prev.slice(0, 9)])
        sliderRef.current?.slickGoTo(0)
      }
      setPseudo('')
      setComment('')
      setFeedback(
        data.approved
          ? '✅ Merci pour ton message !'
          : '✅ Message bien reçu !',
      )
      fetchData().catch(() => {
        setFeedback(
          '✅ Message enregistré, mais la liste n’a pas pu être actualisée.',
        )
      })
    } catch (error) {
      setFeedback(
        error instanceof Error
          ? `❌ ${error.message}`
          : '❌ Une erreur est survenue',
      )
    } finally {
      envoiEnCoursRef.current = false
      setEnCours(false)
    }
  }

  useEffect(() => {
    fetchData().catch(() =>
      setFeedback('❌ Impossible de charger les messages.'),
    )
  }, [])

  const sliderSettings = {
    dots: false,
    infinite: comments.length > 1,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: comments.length > 1,
    autoplaySpeed: 4000,
    arrows: false,
    pauseOnHover: true,
    adaptiveHeight: false,
  }

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
      <h3 className="text-xl font-bold text-slate-900 dark:text-white m-0 text-center">
        Félicitations ! Tu as trouvé la page mystère du site...
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-300 text-center">
        Alors laisse une trace de ton passage 🙂
      </p>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className="text-sm text-sky-700 dark:text-sky-400 underline hover:no-underline font-medium"
      >
        {count} {count === 1 ? 'message' : 'messages'}
      </button>

      <div className="flex flex-col gap-y-1 w-full sm:w-4/5 m-1">
        <input
          type="text"
          placeholder="Ton prénom/pseudo (20 caractères max)"
          maxLength={20}
          value={pseudo}
          disabled={enCours}
          onChange={(e) => setPseudo(e.target.value)}
          className="w-full rounded-lg px-4 py-2.5 text-sm bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-transparent focus:border-sky-500 focus:outline-none transition-colors"
        />

        <textarea
          placeholder="Ton message (250 caractères max)"
          maxLength={250}
          value={comment}
          disabled={enCours}
          onChange={(e) => setComment(e.target.value)}
          rows={5}
          className="w-full rounded-lg px-4 py-2.5 text-sm bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-transparent focus:border-sky-500 focus:outline-none transition-colors resize-none"
        />
        {/* Feedback doux */}
        {feedback && (
          <p
            role="status"
            className="text-xs font-medium text-emerald-700 dark:text-emerald-400 text-center"
          >
            {feedback}
          </p>
        )}
      </div>

      <Button
        variant="solid"
        radius="md"
        onPress={envoyerMessage}
        isDisabled={enCours}
        className="mb-3 !bg-sky-500 px-5 font-semibold !text-white shadow-sm shadow-sky-950/20 transition-all duration-200 hover:-translate-y-[1px] hover:!bg-sky-600 hover:shadow-md motion-reduce:transform-none motion-reduce:transition-none dark:!bg-sky-500 dark:hover:!bg-sky-400"
      >
        {enCours ? 'Envoi en cours…' : 'Envoyer'}
      </Button>

      {/* ------------------------------------------------------ */}
      {/* Historique */}
      <div className="flex items-center gap-2 w-full bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 p-3 rounded-lg">
        {/* Slider commentaires */}
        {comments.length > 0 ? (
          <>
            {comments.length > 1 && (
              <button
                type="button"
                aria-label="Message précédent"
                onClick={() => sliderRef.current?.slickPrev()}
                className="shrink-0 rounded-full p-1 text-sky-700 hover:bg-sky-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-600 dark:text-sky-300 dark:hover:bg-slate-700"
              >
                <ChevronLeft aria-hidden="true" size={24} />
              </button>
            )}
            <div className="min-w-0 flex-1">
              <Slider ref={sliderRef} {...sliderSettings}>
                {comments.map((c, i) => (
                  <div key={i} className="outline-none">
                    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 shadow-sm min-h-[110px]">
                      <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                        {c.pseudo}
                      </span>
                      <p className="text-sm italic text-slate-600 dark:text-slate-300 line-clamp-4 break-words">
                        “{c.comment}”
                      </p>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
            {comments.length > 1 && (
              <button
                type="button"
                aria-label="Message suivant"
                onClick={() => sliderRef.current?.slickNext()}
                className="shrink-0 rounded-full p-1 text-sky-700 hover:bg-sky-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-600 dark:text-sky-300 dark:hover:bg-slate-700"
              >
                <ChevronRight aria-hidden="true" size={24} />
              </button>
            )}
          </>
        ) : (
          <p className="w-full text-center text-xs text-slate-500 dark:text-slate-400 italic py-6">
            Aucun message pour le moment. Sois le premier !
          </p>
        )}
      </div>
      {/* ----Phrase supprimée pour pas attirer l'attention : mise dans mentions légales ---- */}
      {/*<div className="text-left text-gray-500 dark:text-gray-300 text-xs">
        Les propos haineux, discriminatoires ou offensants seront supprimés sans
        préavis.
      </div>*/}

      {/* ------------------------------------------------------ */}
      <ModalAvis isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}
