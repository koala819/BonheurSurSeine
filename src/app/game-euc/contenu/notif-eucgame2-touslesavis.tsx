'use client'

import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from '@heroui/react'
import { useCallback, useEffect, useRef, useState } from 'react'

type Review = {
  pseudo: string
  comment: string
  created_at: string
}

interface Props {
  isOpen: boolean
  onClose: () => void
}

export default function ModalAvis({ isOpen, onClose }: Props) {
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(false)
  const [offset, setOffset] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const [error, setError] = useState('')
  const enCoursRef = useRef<AbortController | null>(null)

  const LIMIT = 8

  const loadMore = useCallback(async (currentOffset: number, firstLoad = false) => {
    if (enCoursRef.current) return
    const controller = new AbortController()
    enCoursRef.current = controller
    setLoading(true)

    setError('')
    try {
      const res = await fetch(
        `/api/eucgame-popup/paginated?offset=${currentOffset}&limit=${LIMIT}`,
        { signal: controller.signal },
      )
      if (!res.ok) throw new Error('Chargement impossible')
      const json: { items: Review[]; hasMore: boolean } = await res.json()

      if (firstLoad) {
        setReviews(json.items)
      } else {
        setReviews((prev) => [...prev, ...json.items])
      }

      setOffset(currentOffset + LIMIT)
      setHasMore(json.hasMore)
    } catch {
      if (!controller.signal.aborted) {
        setError('Impossible de charger les messages. Réessaie.')
      }
    } finally {
      if (enCoursRef.current === controller) {
        enCoursRef.current = null
        setLoading(false)
      }
    }
  }, [])

  // Reset + première page
  useEffect(() => {
    if (isOpen) {
      setOffset(0)
      setReviews([])
      setHasMore(true)
      loadMore(0, true)
    }
    return () => {
      enCoursRef.current?.abort()
      enCoursRef.current = null
    }
  }, [isOpen, loadMore])

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      placement="center"
      backdrop="opaque"
      scrollBehavior="inside"
      classNames={{
        backdrop: 'bg-black/50 backdrop-blur-sm',
        closeButton: 'right-3 left-auto top-1',
      }}
    >
      <ModalContent className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-1 text-slate-900 dark:text-slate-100">
        <ModalHeader className="text-lg font-semibold mt-1 -ml-3 mb-1">
          Messages des joueurs
        </ModalHeader>

        <ModalBody className="space-y-2 max-h-[60vh] overflow-y-auto">
          {reviews.length === 0 && !loading && !error && (
            <p className="text-center text-slate-500 dark:text-slate-400">
              Aucun message pour le moment…
            </p>
          )}

          {reviews.map((review, i) => (
            <div key={i} className="border-b border-slate-200 dark:border-slate-700 pb-2">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm">{review.pseudo}</span>
              </div>
              <p className="break-words">{review.comment}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {new Date(review.created_at).toLocaleDateString('fr-FR')}
              </p>
            </div>
          ))}

          {error && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{error}</p>}

          {hasMore && (
            <div className="flex justify-center">
              <Button
                color="primary"
                variant="flat"
                onPress={() => loadMore(offset)}
                isLoading={loading}
                className="font-semibold text-xs"
              >
                {error ? 'Réessayer' : 'Voir plus'}
              </Button>
            </div>
          )}
        </ModalBody>

        <ModalFooter className="">
          <Button
            variant="ghost"
            onPress={onClose}
            className="rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
          >
            Fermer
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
