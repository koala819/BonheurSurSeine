'use client'

//import { Accordion, AccordionItem } from '@heroui/react'
//import { useEffect, useState } from 'react'
//import ReactPlayer from 'react-player'
import Image from 'next/image'
import Link from 'next/link'

import apprendre from '@/public/1.apprendre/gyroroues_apprendre_202509.png'

const Apprendre1 = () => {
  return (
    <section
      id="apprendre"
      className="scroll-mt-60 my-8 space-y-6 bg-white dark:bg-slate-900 shadow-md rounded-lg p-2 md:p-4 lg:p-6 mb-6"
    >
      <div className="relative w-full h-48 md:h-64 lg:h-80 overflow-hidden rounded-lg shadow-lg mb-10">
        <Image
          src={apprendre}
          alt="Apprendre la gyroroue"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h2 className="text-white font-bold text-center">
            Apprendre la gyroroue
          </h2>
        </div>
      </div>
      {/*--------------------------------------------*/}
      {/*              INTRO + VIDEO                 */}
      {/*--------------------------------------------*/}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-x-4 items-center px-2">
        {/* ------------------ Comment ça marche ------------------ */}
        <div className="place-content-center mb-4">
          <h3 className="mt-4 mb-2 font-bold">
            🛞 Quelle gyroroue choisir quand on débute&nbsp;?
          </h3>
          <p className="mb-1">
            Je recommande de commencer avec un{' '}
            <strong className="text-blue-700 dark:text-blue-300">
              modèle pas trop lourd
            </strong>{' '}
            (&lt;25kg), simple et facile à manier.
          </p>{' '}
          <p className="mb-6">
            Même si certaines personnes ont pu apprendre sur des roues plus
            grosses (
            <i>
              oui, ça se fait… mais ce n&apos;est pas la méthode la plus simple
            </i>
            ), les petits modèles{' '}
            <strong className="text-blue-700 dark:text-blue-300">
              16 pouces
            </strong>{' '}
            sont un très bon choix (exemples&nbsp;: V8S, V10F, 16S, 18XL qui
            offrent un bon compromis poids-stabilité-maniabilité).
          </p>
          <h3 className="my-2 font-bold">🎓 Comment faire&nbsp;?</h3>
          <p className="mb-1">
            Tu ne sais pas par où commencer&nbsp;?{' '}
            <strong className="text-blue-700 dark:text-blue-300">
              Cette vidéo est faite pour toi&nbsp;:{' '}
            </strong>
            elle facilitera ton apprentissage.{' '}
          </p>
          <p className="">
            👉 Avec un peu de{' '}
            <strong className="text-blue-700 dark:text-blue-300">
              méthode
            </strong>{' '}
            et de{' '}
            <strong className="text-blue-700 dark:text-blue-300">
              persévérance
            </strong>
            , la gyroroue devient intuitive et sécurisante.
            <br />
            Tu vas rapidement pouvoir découvrir la roue électrique,{' '}
            <strong className="text-blue-700 dark:text-blue-300">
              progresser
            </strong>{' '}
            pas à pas, et surtout{' '}
            <strong className="text-blue-700 dark:text-blue-300">
              éviter les pièges courants
            </strong>
            .
          </p>
        </div>

        {/* ------------------ Vidéo ------------------ */}
        <div className="place-content-center place-items-center order-first lg:order-last">
          <div className="w-full sm:w-4/5 md:w-3/4 lg:w-full aspect-video rounded-xl shadow-md overflow-hidden">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/rPafjIrsg9s?si=Lv0nqbcOqJ8yaze5"
              title="Apprendre la gyroroue (méthode simple)"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            ></iframe>
          </div>
          <p className="text-xs sm:text-sm italic text-gray-600 dark:text-gray-400 text-center">
            Apprendre facilement la gyroroue (méthode simple - tutoriel)
          </p>
        </div>
      </div>
      {/*--------------------------------------------*/}
      {/*              BLOC CONSEIL                  */}
      {/*--------------------------------------------*/}
      <div className="my-4" id="conseils">
        <div className="rounded-lg border border-sky-200/80 bg-gradient-to-br from-sky-50 via-blue-100 to-cyan-100 p-4 shadow-md shadow-sky-950/5 transition-[box-shadow,transform] duration-200 ease-out hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none dark:border-slate-700/80 dark:from-slate-900 dark:via-slate-900 dark:to-sky-950/70 dark:shadow-black/35 md:mx-2">
          <h4 className="mt-0 mb-2 text-xl font-bold">
            💡 7 conseils à retenir&nbsp;:
          </h4>
          <div className="mt-0 mb-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 items-stretch">
            {/* -- 6 cartes conseils (map) -- */}
            {[
              {
                title: 'Équipe-toi bien',
                icon: '🧤',
                text: "Vêtements confortables, casque, et surtout gants et bonnes chaussures. Protège tes chevilles (les chutes sont rarissimes lors de l'apprentissage).",
              },
              {
                title: 'Protège ta roue',
                icon: '🛡️',
                text: 'Utilise de la mousse ou du papier à bulles : elle va tomber, autant éviter les rayures.',
              },
              {
                title: 'Trouve un bon spot',
                icon: '📍',
                text: "Un endroit plat, large, sans obstacle ni passage : parking vide ou cour tranquille sont idéals pour commencer. L'espace aide à progresser sereinement.",
              },
              {
                title: 'Reste souple',
                icon: '🧘',
                text: 'Plie les genoux, et surtout relâche les épaules : ce sont elles qui gèrent ton équilibre.',
              },
              {
                title: 'Respire et reste cool',
                icon: '😌',
                text: "Pas de stress. Respire, souris. Faire des erreurs et faire tomber la roue, c'est normal au début.",
              },
              {
                title: 'Entraîne-toi !',
                icon: '🏋️',
                text: "Avancer et tourner, c'est un début. Mais pour vraiment maîtriser ta roue, il faut aussi savoir freiner, éviter, et rester stable en toutes conditions.",
              },
            ].map(({ title, icon, text }, i) => (
              <div
                key={i}
                className="flex h-full flex-col rounded-xl border border-blue-200/70 bg-gradient-to-br from-white via-blue-50 to-blue-100 p-4 text-left shadow shadow-blue-950/5 transition-[box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-blue-400/70 hover:shadow-lg hover:shadow-blue-950/10 motion-reduce:transform-none motion-reduce:transition-none dark:border-sky-400/25 dark:from-slate-800/95 dark:via-slate-800 dark:to-blue-950/60 dark:shadow-black/30 dark:hover:border-sky-400/45 dark:hover:shadow-black/50"
              >
                <h5 className="text-lg font-semibold mb-2">
                  {icon} {title}
                </h5>
                <p className="text-sm text-gray-800 dark:text-gray-200 flex-1">
                  {text}
                </p>
              </div>
            ))}
            {/* -- Tuto : placé DANS la même grid et qui occupe toute la largeur -- */}
            <div className="flex h-full flex-col rounded-xl border border-blue-200/70 bg-gradient-to-br from-white via-blue-50 to-blue-100 p-4 text-left shadow shadow-blue-950/5 transition-[box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-blue-400/70 hover:shadow-lg hover:shadow-blue-950/10 motion-reduce:transform-none motion-reduce:transition-none dark:border-sky-400/25 dark:from-slate-800/95 dark:via-slate-800 dark:to-blue-950/60 dark:shadow-black/30 dark:hover:border-sky-400/45 dark:hover:shadow-black/50 sm:col-span-2 lg:col-span-3">
              <h5 className="text-lg font-semibold mb-2">
                🎥 Les « Tutos de la semaine »
              </h5>
              <p className="text-sm text-gray-800 dark:text-gray-200 flex-1">
                Ces courtes{' '}
                <a
                  href="https://youtube.com/playlist?list=PL9xPR9BbyK1dFDQkX_fLsLUwB8OEXw6SE&si=lt4Mjl6Dq-q9sqEk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-300 hover:underline"
                >
                  vidéos d&apos;Hirsute (Damien Gaumet)
                </a>{' '}
                sont idéales pour progresser et se perfectionner (absolument
                génial qu&apos;on soit{' '}
                <strong className="text-blue-700 dark:text-blue-300">
                  débutant ou confirmé
                </strong>
                ).
              </p>
            </div>
          </div>
        </div>
      </div>
      {/*--------------------------------------------*/}
      {/*              BLOC PIEGES                   */}
      {/*--------------------------------------------*/}
      <div className="apprendre-gyroroue__pieges-block mb-4" id="pièges">
        <h4 className="mt-0 mb-0 text-xl font-bold">
          😱 7 pièges à éviter&nbsp;:
        </h4>
        <p>
          🔸 Se <b>pencher </b>vers l&apos;avant (garde ton buste droit)
          <br />
          🔸 <b>Regarder le sol </b>et ses pieds (fixe l&apos;horizon devant toi
          pour rester stable) <br />
          🔸 <b>Serrer la roue </b>avec ses jambes (la roue doit vivre sous tes
          pieds) <br />
          🔸 Vouloir{' '}
          <b>
            utiliser{' '}
            <Link
              href="/debuter-gyroroue#powerpads"
              target="_blank"
              className="hover:underline hover:text-blue-700 dark:hover:text-blue-300"
            >
              les powerpads
            </Link>
          </b>{' '}
          (ils sont inutiles pour l&apos;apprentissage)
          <br />
          🔸 <b>Se crisper </b>(la décontraction du corps aide à sentir la roue
          et à réagir aux oscillations, alors respire) <br />
          🔸 Chercher la <b>vitesse </b>dès le départ (la vitesse vient avec la
          maîtrise)
          <br />
          🔸 <b>S&apos;entêter </b>pendant des heures (n&apos;insiste pas,
          laisse le temps à ton corps d&apos;assimiler les sensations, fais une
          pause sinon tu t&apos;épuiseras au risque de te faire mal, et réessaye
          plutôt le lendemain après une bonne nuit de repos)
        </p>
      </div>

      {/*--------------------------------------------*/}
      {/*              BLOC NOSTALGIE                */}
      {/*--------------------------------------------*/}
      <div className="mx-2 mt-7 mb-4">
        <h4 className="mb-2">Toujours pas convaincu&nbsp;? 😁</h4>
        <p className="">
          {/*&Ccedil;a,*/}🎥
          <Link
            href="https://www.youtube.com/watch?v=VPXLMrs_Ne4"
            target="_blank"
            className="link-style font-bold text-blue-700 dark:text-blue-300"
          >
            {' '}
            Alors regarde
          </Link>
          &nbsp;! C&apos;étaient mes débuts, et moi aussi j&apos;ai galéré...
        </p>
        <p className="">
          Comme pour le vélo de notre enfance, cela demande juste un peu d&apos;
          <strong className="text-blue-700 dark:text-blue-300">audace</strong>,
          de{' '}
          <strong className="text-blue-700 dark:text-blue-300">méthode</strong>{' '}
          et de{' '}
          <strong className="text-blue-700 dark:text-blue-300">
            persévérance
          </strong>
          . Et la roue non plus, ça ne s&apos;oublie pas&nbsp;!
        </p>
      </div>

      <p className="text-gray-500 dark:text-gray-300 mt-4 text-xs">
        rédigé par{' '}
        <Link
          href={'https://www.patreon.com/c/BonheursurSeine'}
          passHref
          target="_blank"
          className="link-style"
        >
          Bonheur Sur Seine
        </Link>{' '}
        et{' '}
        <Link
          href={'https://linktr.ee/fabien.wheel'}
          passHref
          target="_blank"
          className="link-style"
        >
          Fabien.Wheel
        </Link>
        <br />
        dernière mise à jour : septembre 2025
      </p>
    </section>
  )
}

export default Apprendre1
