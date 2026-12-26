'use client'

import Image from 'next/image'
import Link from 'next/link'

import Discord from '@/public/2.choisir/Discord.png'
import HeroPhoto from '@/public/2.choisir/PhotoBSS - Choisir.jpg'

const Choice = () => {
  return (
    <section className="">
      {/* Image avec citation */}

      {/* Contenu en 2 colonnes */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-[minmax(400px,1fr)_1fr] gap-2 items-start">
        {/* Colonne de gauche */}
        <div className="space-y-2 text-justify text-gray-800 dark:text-gray-200 leading-relaxed">
          <p className="">
            Avec la diversité des fabricants et des modèles, il est normal
            d&apos;hésiter avant de se décider. D&apos;expérience, chaque modèle
            a ses qualités et ses limites, et excelle dans un usage précis.
          </p>
          <p className="">
            <strong className="text-purple-800 dark:text-purple-300">
              L&apos;important, c&apos;est de choisir une roue{' '}
              <u>vraiment adaptée</u> à son utilisation
            </strong>
            .
          </p>
          <p className="">
            Ton choix dépendra de ta situation, de{' '}
            <strong className="text-purple-800 dark:text-purple-300 underline">
              ton usage
            </strong>
            , mais aussi de ta sensibilité, de ton style de conduite et
            d&apos;autres{' '}
            <strong className="text-purple-800 dark:text-purple-300">
              critères personnels
            </strong>
            .
          </p>
          <div>
            <div className="mt-4 space-y-1 rounded-2xl bg-gradient-to-br from-purple-200 via-purple-100 to-purple-50 p-6 text-center shadow-md transition-[box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none dark:from-purple-950/80 dark:via-purple-950 dark:to-purple-900 md:ml-2 md:mr-2 md:mt-0">
              <p>
                ➡️ J&apos;invite chacun, quand il le peut, à{' '}
                <strong className="text-purple-800 dark:text-purple-300">
                  tester les roues pour se faire son propre avis
                </strong>
                .
              </p>
              <p>
                ⚠️ Et pour t&apos;aider à y voir clair, tu trouveras ci-dessous{' '}
                <Link
                  href="/choisir-gyroroue#8questions"
                  className="link-style font-bold text-purple-800 dark:text-purple-300"
                >
                  8&nbsp;questions <i>essentielles</i>
                </Link>{' '}
                à te poser pour faire ton choix.
              </p>
            </div>
          </div>
        </div>

        {/* Colonne de droite */}
        <div className="relative max-w-4xl mx-auto order-first md:order-last">
          <Image
            src={HeroPhoto}
            alt="Personne avec une roue"
            width={900}
            height={500}
            className="w-full max-w-lg mx-auto rounded-2xl object-cover object-center shadow-lg h-auto"
            priority
            placeholder="blur"
          />
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-purple-800/80 text-white px-2 py-2 rounded-xl shadow-md max-w-lg text-center min-w-56 text-xs sm:text-sm font-bold">
            📢 «&nbsp;La meilleure roue, c&apos;est <br />
            celle qu&apos;on a sous les pieds&nbsp;!&nbsp;»
          </div>
        </div>
      </div>
      {/* Invitation Discord */}
      <div className="mt-4 text-center ">
        <Link
          href="https://discord.com/invite/Jhgw7C96Jf"
          target="_blank"
          className="inline-flex items-center gap-1 bg-blue-800 hover:bg-yellow-600 text-white font-semibold py-1 px-5 rounded-lg shadow-md transition text-sm md:text-base"
        >
          <Image
            src={Discord}
            alt="Discord Logo"
            width={70}
            height={70}
            className="rounded-lg cursor-pointer transition-transform transform hover:scale-140"
          />
          Tu as besoin d&apos;échanger&nbsp;? Rejoins le Discord pour profiter
          de l&apos;expérience des autres.
        </Link>
      </div>
    </section>
  )
}

export default Choice
