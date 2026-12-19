'use client'

import { useEffect, useState } from 'react'
import { FaAndroid, FaApple } from 'react-icons/fa'

import Image from 'next/image'
import Link from 'next/link'

import { WikilocProfil } from '@/src/types/models'

import { createClient } from '@/prismicio'
import Image_carto from '@/public/4.guide/BSS-Navi - cartographie (light).jpg'
import Wikiloc from '@/public/4.guide/BSS-Navi - wikiloc_logo.svg'

/*import { ImageField, KeyTextField, NumberField } from '@prismicio/client'*/

const Practical_Vrac = () => {
  const [userProfiles, setUserProfiles] = useState<WikilocProfil[]>([])
  useEffect(() => {
    const fetchWikilocProfils = async () => {
      const client = createClient()
      const response = await client.getAllByType('wikiloc_contributeur')

      const formatted: WikilocProfil[] = response
        .map((doc) => ({
          rank: doc.data.rank,
          nom: doc.data.nom,
          profileUrl: doc.data.profileurl,
          image: doc.data.image,
        }))
        .sort((a, b) => (a.rank ?? 0) - (b.rank ?? 0)) // Tri par ordre croissant

      setUserProfiles(formatted)
    }

    fetchWikilocProfils()
  }, [])

  return (
    <section className="min-w-0 space-y-4 px-2 py-5 sm:px-6 sm:py-6">
      {/*--------------------------------------------------------*/}
      {/*                        BLOC 1                          */}
      {/*--------------------------------------------------------*/}
      <div className="mt-0 mb-0 flex flex-col items-center gap-4 sm:flex-row">
        <aside className="space-y-2 sm:w-1/2 md:w-3/5">
          <div className="mb-4 mt-4 rounded-lg border-l-4 border-pink-600 bg-pink-100 p-4 shadow-md transition-shadow dark:border-pink-400 dark:bg-pink-900/50 md:ml-2 md:mr-2 md:mt-0">
            <b className="mb-0 mt-0 text-lg">
              📢 En 2 mots&nbsp;: <br />
              &emsp;&emsp;&laquo;&nbsp;Allons rouler&nbsp;!&nbsp;&raquo;
            </b>
          </div>
          <p className="mb-0 ml-3">
            Tout le monde connait{' '}
            <Link
              href="https://maps.google.com/"
              target="_blank"
              className="underline hover:text-pink-800 dark:hover:text-pink-300"
            >
              Google&nbsp;Maps
            </Link>
            &nbsp;! Pratique, mais pas le plus adapté pour planifier ses
            randos&nbsp;!
            <br />
            Il existe d&apos;autres sites spécialisés (pour les vélo ou les
            EDPM) très pratiques pour préparer ses trajets.
          </p>
        </aside>
        <aside className="sm:w-1/2 md:w-2/5 text-right text-xs mt-1 mb-0">
          <Image
            src={Image_carto}
            alt="Image_carto"
            width={400}
            height={195}
            className="rounded-lg cursor-pointer shadow-md transition-shadow"
          />
        </aside>
      </div>

      {/*--------------------------------------------------------*/}
      {/*                        BLOC 2                          */}
      {/*--------------------------------------------------------*/}
      <section className="scroll-mt-40 pt-3">
        <p className="text-gray-500 dark:text-gray-300 mt-0 text-right text-small">
          <i>Citées par ordre alphabétique</i>
          😉
        </p>

        {/* Section avec 2 capsules de même hauteur */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Capsule cartographie */}
          <div className="bg-gradient-to-br from-pink-100/80 to-pink-50/50 dark:from-pink-950/40 dark:to-pink-950/60 p-4 rounded-xl shadow flex flex-col">
            <h4 className="font-semibold mb-3 text-gray-900 dark:text-gray-200">
              🗺️ Site de cartographie
            </h4>
            <ul className="list-disc space-y-2 list-outside ml-6 text-sm flex-1 text-gray-800 dark:text-gray-100">
              <li className="text-sm">
                <Link
                  href="https://www.cyclosm.org/"
                  target="_blank"
                  className="underline hover:text-pink-800 dark:hover:text-pink-300"
                >
                  CyclOSM
                </Link>{' '}
              </li>
              <li className="text-sm">
                <Link
                  href="https://fr.eurovelo.com/#routes-and-countries"
                  target="_blank"
                  className="underline hover:text-pink-800 dark:hover:text-pink-300"
                >
                  Eurovelo
                </Link>
              </li>
              <li className="text-sm">
                <Link
                  href="https://gmap2xxx.sdesimeur.com/"
                  target="_blank"
                  className="underline hover:text-pink-800 dark:hover:text-pink-300"
                >
                  Gmap2xxx
                </Link>{' '}
                (pour avoir des fichiers GPX)
              </li>
              <li className="text-sm">
                <Link
                  href="https://www.opencyclemap.org/"
                  target="_blank"
                  className="underline hover:text-pink-800 dark:hover:text-pink-300"
                >
                  OpenCycleMap
                </Link>{' '}
              </li>
              <li className="text-sm">
                <Link
                  href="https://www.af3v.org/les-voies-vertes/carte-du-schema-national-des-veloroutes-et-voies-vertes/"
                  target="_blank"
                  className="underline hover:text-pink-800 dark:hover:text-pink-300"
                >
                  Voies vertes
                </Link>{' '}
                (par l&apos;AF3V)
              </li>
            </ul>
          </div>
          {/* Capsule ÉQUIPEMENTS */}
          <div className="bg-gradient-to-br from-pink-100/80 to-pink-50/50 dark:from-pink-950/40 dark:to-pink-950/60 p-4 rounded-xl shadow flex flex-col">
            <h4 className="font-semibold mb-3 text-gray-900 dark:text-gray-200">
              📲 Applis de navigation
            </h4>
            <ul className="list-disc space-y-2 list-outide ml-6 text-sm flex-1 text-gray-800 dark:text-gray-100">
              <li className="text-sm">
                <Link
                  href="https://geovelo.app/fr/"
                  target="_blank"
                  className="underline hover:text-pink-800 dark:hover:text-pink-300"
                >
                  Géovélo
                </Link>{' '}
              </li>
              <li className="text-sm">
                <Link
                  href="https://www.komoot.com/fr-fr/devices"
                  target="_blank"
                  className="underline hover:text-pink-800 dark:hover:text-pink-300"
                >
                  Komoot
                </Link>
              </li>
              <li className="text-sm">
                <Link
                  href="https://fr.wikiloc.com/outdoor-navigation-app?ref=home"
                  target="_blank"
                  className="underline hover:text-pink-800 dark:hover:text-pink-300"
                >
                  Wikiloc
                </Link>
              </li>
              <li className="text-sm">
                Certaines applications dédiées à la roue (<u>Darknessboot</u>{' '}
                <Link
                  href="https://apps.apple.com/fr/app/darknessbot/id1108403878"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="underline hover:text-pink-800 dark:hover:text-pink-300 inline-flex items-center gap-x-1"
                >
                  <FaApple />
                </Link>
                &nbsp;
                <Link
                  href="https://play.google.com/store/apps/details?id=com.darknessproduction.darknessbot"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="underline hover:text-pink-800 dark:hover:text-pink-300 inline-flex items-center gap-x-1"
                >
                  <FaAndroid />
                </Link>{' '}
                et <u>EUC&nbsp;World</u>{' '}
                <Link
                  href="https://euc.world/"
                  target="_blank"
                  className="underline hover:text-pink-800 dark:hover:text-pink-300 inline-flex items-center gap-x-1"
                >
                  <FaAndroid />
                </Link>
                ) proposent aussi la navigation GPS.
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-0 mb-4 text-left">
          <strong className="text-pink-800 dark:text-pink-600">
            Rappel&nbsp;:
          </strong>{' '}
          pour être utilisée sur voie publique, la roue doit être{' '}
          <span className="underline">bridée à 25km/h</span>.
        </p>
      </section>
      {/*--------------------------------------------------------*/}
      {/*                        BLOC 3                          */}
      {/*--------------------------------------------------------*/}
      <section className="scroll-mt-40 pt-4">
        <div className="flex flex-col sm:flex-row mb-4">
          <aside className="sm:w-1/3 lg:w-1/3 flex items-center justify-center">
            <Link href={'https://fr.wikiloc.com/'} passHref target="_blank">
              <Image
                src={Wikiloc}
                alt="Wikiloc Logo"
                width={225}
                height={300}
                className="rounded-lg cursor-pointer"
              />
            </Link>
          </aside>
          <aside className="sm:w-2/3 lg:w-2/3 space-y-3 mb-1 ml-2">
            <p className="">
              <strong className="text-pink-800 dark:text-pink-600">
                Wikiloc{' '}
              </strong>
              est particulièrement apprécié par certains wheelers. Deux
              catégories sont utilisées&nbsp;:{' '}
              <i>&laquo;&nbsp;Monocycle de montagne&nbsp;&raquo;</i> et{' '}
              <i>&laquo;&nbsp;Segway&nbsp;&raquo;</i>.
            </p>
            <p className="mb-0">
              Voici quelques contributeurs très actifs pour{' '}
              <strong className="text-pink-800 dark:text-pink-600">
                découvrir de super parcours
              </strong>
              &nbsp;:
            </p>
          </aside>
        </div>
        {/*--------------------------------------------------------*/}
        <div className="pt-1 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-4 gap-2">
          {userProfiles.map((user) => (
            <Link
              href={user.profileUrl?.url || '#'}
              target="_blank"
              key={user.nom}
              className="hover:bg-gray-300 hover:dark:bg-gray-600 rounded-xl p-2"
            >
              <div className="flex flex-col w-full">
                <h4 className="text-center mt-1 mb-0">{user.nom}</h4>
                <div className="flex justify-center w-full py-1">
                  <Image
                    src={user.image?.url || '/BonheurSurSeine_logo.png'}
                    alt="{user.nom}"
                    className="w-28 h-28 object-cover rounded-full"
                    width={250}
                    height={250}
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      {/*--------------------------------------------------------*/}
      {/*                        BLOC 4                          */}
      {/*--------------------------------------------------------*/}
      <section className="mt-4 mb-4 scroll-mt-40 pt-1">
        <div className="flex flex-col sm:flex-row mb-0">
          <aside className="sm:w-1/2 md:w-2/5 lg:w-2/5 flex">
            <p className="">
              La plateforme permet de{' '}
              <strong className="text-pink-800 dark:text-pink-600">
                découvrir, télécharger, suivre, et enregistrer des itinéraires,
              </strong>{' '}
              puis de les documenter (textes, photos, commentaires) et à son
              tour de les partager&nbsp;! <br />
              Parfait pour aider les autres ou bénéficier de leurs expériences,
              et ainsi organiser ses propres sorties&nbsp;!
              <br />
              <br />
              <strong className="text-pink-800 dark:text-pink-600">
                A toi de jouer&nbsp;!
              </strong>
            </p>
          </aside>
          <aside className="sm:w-1/2 md:w-3/5 lg:w-3/5 flex flex-col space-y-0 place-items-center">
            <div className="w-full max-w-[90%] aspect-video">
              <iframe
                className="w-full h-full rounded-xl shadow"
                /*width="560"
                    height="315"*/
                src="https://www.youtube.com/embed/dB7rl8ruHjs?si=K0JHPG-XTTJoTU1e"
                title="Apprendre à tracer un parcours de randonnée (méthode
                  simple)"
                loading="lazy"
                /*frameborder="0"*/
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                /*referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen*/
              ></iframe>
            </div>
            <p className="mt-0 mb-0 text-xs place-items-center items-center text-center italic text-gray-600 dark:text-gray-400">
              Apprendre à tracer un parcours de randonnée (méthode simple)
            </p>
          </aside>
        </div>
      </section>
      {/*--------------------------------------------------------*/}
      <div className="mb-4 mt-4 rounded-lg border-l-4 border-pink-600 bg-pink-100 p-4 shadow-md transition-shadow dark:border-pink-400 dark:bg-pink-900/50 md:ml-2 md:mr-2 md:mt-0">
        <h4 className="mt-0 mb-2">
          📢 &laquo;&nbsp;Offroad&nbsp;&raquo;? vous avez dit offroad&nbsp;?
        </h4>
        <p>
          Une monoroue électrique peut rouler sur presque toutes les surfaces.
          Mais attention : le terme offroad (ou tout-terrain){' '}
          <strong className="text-pink-800 dark:text-pink-200">
            recouvre des réalités très différentes
          </strong>
          .
        </p>
        <ul className="compactlist2">
          <li>
            Pour une simple balade hors bitume (chemins, voies vertes), une roue
            classique suffit.
          </li>
          <li>
            Pour une pratique sportive (franchir des bosses, passer des
            obstacles, voire sauter), il faut un modèle adapté et surtout de
            l&apos;expérience et de l&apos;entraînement.
          </li>

          <li>Quelques règles en or&nbsp;:</li>
          <ul className="compactlist2 ml-2">
            <li>
              <Link
                href="/debuter-gyroroue#bonsens"
                className="underline text-pink-800 hover:text-pink-600 dark:text-pink-200 dark:hover:text-pink-100 font-bold  "
              >
                Fais preuve de <i>bon sens</i>
              </Link>
              &nbsp;: ne dépasse pas tes propres limites ni celles de ta roue.
            </li>
            <li>Mieux vaut être trop prudent que trop confiant.</li>
            <li>Si je ne le sens pas, je ne passe pas&nbsp;!</li>
          </ul>
        </ul>
      </div>
      {/*--------------------------------------------------------*/}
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
        dernière mise à jour : juin 2025
      </p>
    </section>
  )
}

export default Practical_Vrac
