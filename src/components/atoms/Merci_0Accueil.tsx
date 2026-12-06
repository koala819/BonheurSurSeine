'use client'

import Image from 'next/image'
import Link from 'next/link'

import bonheurSurSeine from '@/public/5.merci/PhotoBSS - Remerciements.jpg'

const Merci_Accueil = () => {
  return (
    <section className="">
      {/* Contenu en 2 colonnes */}
      <div className="mx-auto grid md:grid-cols-[1fr_minmax(400px,1fr)] gap-2 items-center">
        {/* Colonne de gauche */}
        <div className="space-y-2 text-justify text-gray-800 dark:text-gray-200 leading-relaxed">
          <p className="">
            Le site Bonheur sur Seine ne contient{' '}
            <strong>aucune publicité</strong> et ne collecte{' '}
            <strong>aucune donnée personnelle </strong> afin de garantir une
            navigation fluide et sans distraction. <br />
            Son contenu, rédigé manuellement au fil des années, a été{' '}
            <strong>pensé d&apos;intérêt général</strong> afin de partager notre
            passion au plus grand nombre de la manière la plus simple possible.
          </p>

          <div className="blueBlock p-6 rounded-2xl shadow text-center space-y-1">
            <p>
              ➡️ Le contenu de Bonheur sur Seine{' '}
              <strong className="text-blue-800 dark:text-blue-300">
                est accessible gratuitement
              </strong>{' '}
              à toutes et à tous. Si tu souhaites{' '}
              <strong>soutenir ce travail indépendant</strong>, tu peux
              contribuer simplement, à ton rythme.
            </p>
          </div>
        </div>

        {/* Colonne de droite */}
        <div className="relative max-w-3xl mx-auto order-first md:order-last">
          <Image
            src={bonheurSurSeine}
            alt="Raphael"
            className="w-[80%] h-auto mx-auto rounded-2xl object-cover object-center shadow-lg"
            priority
            placeholder="blur"
          />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-cyan-800/80 text-white px-2 py-2 rounded-xl shadow-md max-w-lg text-center min-w-56 text-xs sm:text-sm font-bold">
            <p className="text-center mt-0 mb-0 scroll-mt-24">
              ▶️&nbsp;
              <i>
                <Link
                  href="https://fr.tipeee.com/bonheur-sur-seine"
                  target="_blank"
                  className="link-style hover:text-blue-200"
                >
                  Ne clique pas ici
                </Link>
              </i>
              &nbsp;◀️
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
export default Merci_Accueil
