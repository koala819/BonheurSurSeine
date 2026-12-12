'use client'

import { useRef } from 'react'

import Image, { type StaticImageData } from 'next/image'

export default function ImageAgrandissable({
  src,
  alt,
  className,
}: {
  src: StaticImageData
  alt: string
  className: string
}) {
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <>
      <a
        href={src.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Agrandir : ${alt}`}
        className="block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
        onClick={(event) => {
          if (dialog.current) {
            event.preventDefault()
            dialog.current.showModal()
          }
        }}
      >
        <Image src={src} alt={alt} className={className} placeholder="blur" />
      </a>
      <dialog
        ref={dialog}
        aria-label={`Image agrandie : ${alt}`}
        className="max-h-[90dvh] w-[min(95vw,64rem)] overflow-auto rounded-xl bg-slate-900 p-3 text-white backdrop:bg-black/80"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault()
            dialog.current?.close()
          }
        }}
      >
        <div className="flex justify-end">
          <button
            type="button"
            className="min-h-11 rounded-lg px-3 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            onClick={() => dialog.current?.close()}
          >
            Fermer ✕
          </button>
        </div>
        <Image src={src} alt={alt} className="h-auto w-full rounded-lg" />
      </dialog>
    </>
  )
}
