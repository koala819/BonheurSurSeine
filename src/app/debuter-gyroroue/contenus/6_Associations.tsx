'use client'

import { useRef } from 'react'

//import ReactPlayer from 'react-player'
import Image from 'next/image'
import Link from 'next/link'

import Anumme from '@/public/4.debuter/Anumme.jpg'
import Discord from '@/public/4.debuter/Discord.png'
import Discord2 from '@/public/4.debuter/Discord_screenshot.jpg'

const Associations = () => {
  const imageDialog = useRef<HTMLDialogElement>(null)

  return (
    <>
      {/* Le Bonheur */}
      <div
        className=" mt-4 md:ml-2 md:mr-2 md:mt-0
        p-4 rounded-lg shadow-md transition-shadow space-y-1
        bg-gradient-to-r from-violet-100 to-violet-200
        dark:bg-gradient-to-r dark:from-violet-800 dark:to-violet-900
        border-l-4 border-violet-700 dark:border-violet-500"
      >
        <h4 className="mt-0 mb-0">
          📢 &laquo;&nbsp;Le bonheur n&apos;est réel que lorsqu&apos;il est
          partagé.&nbsp;&raquo;
        </h4>
      </div>

      {/* Invitation Discord */}
      <section className="mt-6">
        <h4 id="asso-discord" className="scroll-mt-24 font-semibold">
          🟣 Le salon Discord
        </h4>
        <div className="sm:ml-4 md:ml-6">
          <div className="mt-4 text-center">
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
              Tu as besoin d&apos;échanger&nbsp;? Viens me rejoindre sur
              Discord.
            </Link>
          </div>
          <div className="ml-2 mt-4 max-w-6xl mx-auto grid md:grid-cols-[1fr_minmax(420px,1fr)] gap-2 items-center">
            {/* Colonne de gauche */}
            <div className="mb-0">
              <div className="items-center">
                <p className="">
                  C&apos;est l&apos;endroit PARFAIT pour{' '}
                  <strong className="text-violet-800 dark:text-violet-400">
                    trouver des wheelers dans ta région
                  </strong>{' '}
                  avec qui tu pourras discuter, partager ton expérience, aller
                  rouler ou simplement prendre un café&nbsp;!
                </p>
                <p className="mt-2">
                  Alors n&apos;hésite plus&nbsp;!
                  <br />
                  Ce Discord a été{' '}
                  <strong className="text-violet-800 dark:text-violet-400">
                    créé spécialement pour ça
                  </strong>
                  &nbsp;: créer du lien entre passionnés ❤️.
                </p>
              </div>
              <div className="flex items-center justify-center">
                <Link
                  href={'https://discord.com/invite/Jhgw7C96Jf'}
                  target="_blank"
                  className="flex items-center"
                >
                  <Image
                    src={Discord}
                    alt="Discord Logo"
                    width={120}
                    height={120}
                    className="rounded-lg cursor-pointer opacity-90 hover:opacity-100 transition-transform transform"
                  />
                </Link>
              </div>
            </div>

            {/* Colonne de droite */}
            <div className="relative max-w-4xl mx-auto order-first md:order-last">
              <a
                href={Discord2.src}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => {
                  if (imageDialog.current) {
                    event.preventDefault()
                    imageDialog.current.showModal()
                  }
                }}
                aria-label="Agrandir l’image du salon Discord"
                className="block rounded-2xl"
              >
                <Image
                  src={Discord2}
                  alt="Salon Discord de la chaîne"
                  width={900}
                  height={800}
                  className="w-full max-w-lg mx-auto rounded-2xl object-cover object-center shadow-md hover:shadow-lg dark:shadow-slate-600"
                  placeholder="blur"
                />
              </a>
            </div>

            <dialog
              ref={imageDialog}
              aria-label="Image agrandie du salon Discord"
              className="rounded-xl text-white
              bg-gradient-to-br from-zinc-800 to-zinc-900 py-2 px-1 backdrop:bg-gray-950/90"
              onClick={(event) => {
                if (event.target === event.currentTarget)
                  imageDialog.current?.close()
              }}
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  event.preventDefault()
                  imageDialog.current?.close()
                }
              }}
            >
              <div className="flex justify-end">
                <button
                  type="button"
                  className="min-h-11 min-w-11 rounded-lg text-2xl text-white"
                  aria-label="Fermer l’image agrandie"
                  onClick={() => imageDialog.current?.close()}
                >
                  ✕
                </button>
              </div>
              <Image
                src={Discord2}
                alt="Salon Discord de la chaîne"
                className="w-full rounded-xl"
              />
            </dialog>
          </div>
        </div>
      </section>

      {/* ANUMME */}
      <section className="mt-6">
        <h4 id="asso-anumme" className="scroll-mt-24">
          🟣 L&apos;<span className="small-caps">ANUMME</span>
        </h4>
        <div className="sm:ml-4 md:ml-6">
          <div
            className=" mt-4 md:ml-2 md:mr-2 md:mt-0
        p-4 rounded-lg shadow-md transition-shadow space-y-1
        bg-gradient-to-r from-violet-100 to-violet-200
        dark:bg-gradient-to-r dark:from-violet-800 dark:to-violet-900
        border-l-4 border-violet-700 dark:border-violet-500"
          >
            <h4 className="mt-0 mb-0">
              ℹ️ Leur site est très complet et bourré d&apos;informations
            </h4>
          </div>
          <div className="max-w-6xl mx-auto gap-x-4 mt-4 px-6 flex flex-col lg:flex-row">
            <aside className="lg:w-7/12 space-y-2">
              <p className="">
                L&apos;
                <strong>
                  Association Nationale des Utilisateurs de Micro-Mobilité
                  Électrique
                </strong>{' '}
                a été créée par des passionnés afin de promouvoir et défendre
                l&apos;utilisation des EDPM (roues, trottinettes, e-skate).
              </p>
              <p>Leur site est rempli d&apos;informations utiles.</p>
            </aside>

            <aside className="lg:w-5/12 flex items-center justify-center">
              <Link href={'https://www.anumme.fr/'} passHref target="_blank">
                <Image
                  src={Anumme}
                  alt="Anumme Logo"
                  width={300}
                  height={500}
                  className="rounded-lg cursor-pointer shadow-md hover:shadow-lg dark:shadow-slate-600"
                />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/*--------------------------------------------*/}
      {/*              Secion asso                   */}
      {/*--------------------------------------------*/}
      <section className="mt-6">
        <h4 id="asso-carte" className="scroll-mt-24">
          🟣 Les associations
        </h4>
        <div className="sm:ml-4 md:ml-6">
          {/* ------------------ Comment ça marche ------------------ */}
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-x-4 items-center px-6">
            <div className="place-content-center mb-4">
              <p className="mt-0 mb-0">
                Ce sont autant d&apos;opportunités de :{' '}
              </p>
              <ul className="compactlist2 mt-0 mb-2">
                <li>
                  <strong className="text-violet-800 dark:text-violet-400">
                    Rencontrer
                  </strong>{' '}
                  d&apos;autres passionnés.
                </li>
                <li>
                  <strong className="text-violet-800 dark:text-violet-400">
                    Partager
                  </strong>{' '}
                  des expériences autour de cette passion commune.
                </li>
                <li>
                  <strong className="text-violet-800 dark:text-violet-400">
                    Découvrir
                  </strong>{' '}
                  d&apos;autres façons de faire de la roue (polowheel,
                  freestyle, randonneurs, racer, off-road, acrobates, etc.).
                </li>
                <li>
                  <strong className="text-violet-800 dark:text-violet-400">
                    Participer
                  </strong>{' '}
                  à l&apos;organisation d&apos;événements.
                </li>
                <li>Faire connaître la roue électrique.</li>
              </ul>
              <p className="mt-0 mb-0">
                Si tu te sens seul dans ta région, ce n&apos;est sûrement
                qu&apos;une fausse impression&nbsp;!
                <br />
                Des groupes et des associations existent un peu partout.
              </p>
              <p className="mt-0 mb-2">
                Tu en trouveras plein sur cette carte (magnifique travail
                réalisé par{' '}
                <Link
                  //href={'https://leswheelerssarthois.fr/'}
                  href={'https://leswheelerssarthois.asptt.com/'}
                  passHref
                  target="_blank"
                  className="underline hover:text-violet-700 dark:hover:text-violet-300"
                >
                  Les Wheelers Sarthois
                </Link>{' '}
                que je remercie).
              </p>
            </div>
            {/* ------------------ Vidéo ------------------ */}
            <div className="place-content-center place-items-center order-first lg:order-last">
              <div className="w-full sm:w-4/5 md:w-3/4 lg:w-full aspect-video rounded-xl shadow-md overflow-hidden">
                <iframe
                  loading="lazy"
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/iQzrhgo2XiM?si=k2ZEL-ZZFjGE6YJq"
                  title="La communauté de la roue"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                ></iframe>
              </div>
              <p className="text-sm italic text-gray-600 dark:text-gray-400 text-center">
                La communauté de la roue
              </p>
            </div>
          </div>
          {/* ------------------ GOOGLE MAPS ------------------ */}
          <div className="place-items-center">
            <div className="h-[480px] w-full sm:h-[500px] lg:h-[650px]">
              <iframe
                loading="lazy"
                title="Carte des groupes et associations de mobilité électrique"
                src="https://wheelerssarthois.github.io/Groupes-EDPM/"
                className="w-full h-full rounded-md"
                scrolling="no"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <p className="text-gray-500 dark:text-gray-300 mt-4 text-xs">
        rédigé par{' '}
        <Link
          href={'https://www.patreon.com/c/BonheursurSeine'}
          passHref
          target="_blank"
          className="link-style"
        >
          Bonheur Sur Seine
        </Link>
        <br />
        dernière mise à jour : avril 2026
      </p>
    </>
  )
}

export default Associations
