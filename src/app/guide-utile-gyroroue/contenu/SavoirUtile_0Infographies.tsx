import { ZoomIn } from 'lucide-react'

import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'

import EUC1_fonctionnement from '@/public/4.guide/BSS_infographie1.png'
import EUC2_coupure from '@/public/4.guide/BSS_infographie2.png'

function Infographie({
  description,
  image,
  alt,
}: {
  description: string
  image: StaticImageData
  alt: string
}) {
  return (
    <figure className="min-w-0">
      <Link
        href={image.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Ouvrir l’infographie dans un nouvel onglet`}
        className="group relative block cursor-zoom-in rounded-xl border border-amber-200 bg-white p-1 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-amber-500 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 dark:border-amber-800 dark:hover:border-amber-400 motion-reduce:transform-none motion-reduce:transition-none"
      >
        <Image
          src={image}
          alt={alt}
          sizes="(min-width: 1280px) 576px, (min-width: 640px) 50vw, 100vw"
          className="h-auto w-full rounded-lg"
        />
        <span
          aria-hidden="true"
          className="absolute right-2 top-2 rounded-full bg-white/90 p-1.5 text-amber-900 shadow-sm transition-transform duration-200 group-hover:scale-110 motion-reduce:transform-none motion-reduce:transition-none"
        >
          <ZoomIn size={18} />
        </span>
      </Link>
      <figcaption className="mx-[0.9rem] mt-1 text-center text-[0.625rem] italic text-gray-600 dark:text-gray-400 md:text-xs">
        {description}
      </figcaption>
    </figure>
  )
}

export default function InfographiesSection() {
  return (
    <div className="scroll-mt-24" id="infocles">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Infographie
          description="Les 3 chaînes de perception, de commande et de puissance sont complémentaires et limitées par leur maillon le plus faible."
          image={EUC1_fonctionnement}
          alt="Fonctionnement d’une gyroroue : composants électriques et mécaniques, chaîne batterie-carte mère-moteur et principe du maillon faible."
        />

        <Infographie
          description="Comprendre les causes des coupures, le cumul des facteurs de risque et l’importance de conserver une marge de sécurité."
          image={EUC2_coupure}
          alt="Coupure en gyroroue : défaillance matérielle ou surconduite, combinaison des facteurs de risque et importance de la marge de sécurité."
        />
      </div>
    </div>
  )
}
