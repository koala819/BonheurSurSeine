'use client'

import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Chip,
  Tooltip,
} from '@heroui/react'
import { PrismicRichText } from '@prismicio/react'
import { useState } from 'react'
import { FaCity, FaMagic, FaRoad, FaTools, FaTrophy } from 'react-icons/fa'
import { SiSpringCreators } from 'react-icons/si'

import Image from 'next/image'
import Link from 'next/link'

import { BonheurScoreProps } from '@/src/types/models'

import logo from '@/public/BonheurSurSeine_logo.png'
import moment from 'moment'
import 'moment/locale/fr'

export function BonheurScore2({
  gyroroues,
}: {
  gyroroues: BonheurScoreProps[]
}) {
  moment.locale('fr')

  /*PREPARATION DES LISTES DES 2 FILTRES = valeurs uniques et triées*/
  const [selectedBrand, setSelectedBrand] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const categoryOrder = ['Centre-Ville', 'Agglomération', 'Loisir']

  const uniqueBrands = Array.from(
    new Set(gyroroues.map((g) => g.data.constructeur).sort()),
  )
  const uniqueCategories = Array.from(
    new Set(
      gyroroues
        .map((g) => g.data.profil)
        .filter((p): p is string => p !== null)
        .sort((a, b) => categoryOrder.indexOf(a) - categoryOrder.indexOf(b)),
    ),
  )

  /*DEFINITION DU FILTRE*/
  const filteredGyroroues = gyroroues.filter(
    (g) =>
      (selectedBrand ? g.data.constructeur === selectedBrand : true) &&
      (selectedCategory ? g.data.profil === selectedCategory : true),
  )

  return (
    <>
      <section className="mb-2">
        {/*----------------------------------------------*/}
        {/*AFFICHAGE DES 2 FILTES : MARQUES ET CATEGORIES*/}
        <div
          className="mt-4 flex justify-between items-center
          scroll-mt-28"
          id="liste-tests"
        >
          <div>
            <label
              htmlFor="brand-filter"
              className="block text-xs font-medium text-gray-700 dark:text-gray-400"
            >
              Filtrer par{' '}
              <Link
                href="/choisir-gyroroue#marques"
                className="link-style font-bold"
              >
                marque
              </Link>{' '}
              :
            </label>
            <select
              id="brand-filter"
              className="mt-1 p-1.5 border border-gray-300 rounded-md shadow-sm text-small"
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
            >
              <option value="">Toutes les marques</option>
              {uniqueBrands.map((constructeur) => (
                <option key={constructeur ?? ''} value={constructeur ?? ''}>
                  {constructeur}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="category-filter"
              className="block text-xs font-medium text-gray-700 text-right dark:text-gray-400"
            >
              Filtrer par{' '}
              <Link
                href="/choisir-gyroroue#marche"
                className="link-style font-bold"
              >
                catégorie
              </Link>{' '}
              :
            </label>
            <select
              id="category-filter"
              className="mt-1 p-1.5 border border-gray-300 rounded-md shadow-sm text-right text-small"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">Toutes les catégories</option>
              {uniqueCategories.map((profil) => (
                <option key={profil ?? ''} value={profil ?? ''}>
                  {profil}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/*---------------------------------*/}
      {/*SECONDE PARTIE AVEC LES NOTATIONS*/}
      <div className="py-1 space-y-1 md:space-y-2 lg:space-y-3">
        {/*AFFICHAGE DES ROUES*/}
        {filteredGyroroues.map((gyroroue, index) => (
          <Card
            key={index}
            shadow="md"
            radius="lg"
            className="mb-0 rounded-xl bg-white dark:bg-slate-700"
          >
            {/*PREMIERE PARTIE : NOM, DATE ET CATEGORIE*/}
            <CardHeader className="gap-0 px-2 pb-0">
              <div className="flex sm:flex-row justify-between items-center w-full">
                <div className="text-left sm:text-left">
                  <h3 className="mb-0 font-semibold">
                    {/*NOM DU FABRICANT*/} {/*NOM DU MODELE*/}
                    {gyroroue.data.constructeur} {gyroroue.data.modele}
                  </h3>
                  <span className="text-gray-500 dark:text-gray-400 text-xs">
                    {/*DATE DU TEST*/}
                    {moment(gyroroue.data.date).format('DD MMMM YYYY')}
                  </span>
                </div>
                <Link href="/choisir-gyroroue#marche">
                  <Chip
                    variant="shadow"
                    color="primary"
                    className="mr-0 mt-2 sm:mt-0 bg-indigo-600 text-white dark:bg-cyan-600 dark:text-white min-w-24 md:min-w-36 lg:min-w-40 cursor-pointer hover:opacity-80 transition-opacity"
                  >
                    {/*CATEGORIE : Urbaine - Hybride - Loisir*/}
                    <p className="text-center">{gyroroue.data.profil}</p>
                  </Chip>
                </Link>
              </div>
            </CardHeader>

            {/*SECONDE PARTIE : IMAGE ET COMMENTAIRE*/}
            <CardBody className="gap-0">
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-1 md:gap-2 mt-0 mb-0 items-center">
                <div className="flex flex-col items-center sm:col-span-1">
                  {/*IMAGE DE LA ROUE*/}
                  <Image
                    priority={true}
                    src={gyroroue.data.photo.url!}
                    alt={gyroroue.data.photo.alt ?? 'Gyroroue Image'}
                    width={gyroroue.data.photo.dimensions?.width}
                    height={gyroroue.data.photo.dimensions?.height}
                    className="rounded-full w-40 h-40 md:w-48 md:h-48
                    lg:w-52 lg:h-52 object-cover bg-center"
                  />
                  {/*LIEN VERS LA VIDEO YOUTUBE*/}
                  <p className="text-center mt-1 mb-0">
                    ▶️
                    <Link
                      href={
                        gyroroue.data.lien_video_youtube?.url ||
                        'https://dix31.com'
                      }
                      target="_blank"
                      className="center font-semibold hover:font-bold transition-all
                      hover:text-indigo-500
                      dark:hover:text-cyan-500"
                    >
                      Review&nbsp;YouTube
                    </Link>
                    ◀️
                  </p>
                </div>
                <div className="flex items-center sm:col-span-3">
                  {/*REVIEWS ET COMMENTAIRE SUR LA ROUE*/}
                  <div
                    className="ml-2 mr-2 text-gray-800 [&_strong]:text-indigo-500
                    dark:text-gray-50 dark:[&_strong]:text-cyan-500
                    [&_p]:text-xs [&_p]:sm:text-sm [&_p]:md:text-medium
                    [&_p]:text-left"
                  >
                    <PrismicRichText field={gyroroue.data.commentaire_new} />
                  </div>
                </div>
              </div>
            </CardBody>

            {/*TROISIEME PARTIE : NOTE ET POINTS*/}
            <CardFooter
              className="flex md:flex-row gap-1 items-center
              place-items-center mt-2 mb-2 p-0"
            >
              {/* Colonne Note Globale */}
              <aside className="w-1/3 flex items-center justify-center md:ml-6">
                <div
                  className="relative rounded-full
                  w-28 h-28 md:w-32 md:h-32 lg:w-40 lg:h-40"
                >
                  <picture
                    className="absolute inset-0 rounded-full bg-transparent border-0"
                    style={{
                      backgroundImage: `url(${logo.src})`,
                      opacity: 0.2,
                      backgroundSize: 'cover',
                    }}
                  />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center z-10 flex flex-col items-center w-full">
                    <p className="text-xs lg:text-xl font-extrabold text-black dark:text-gray-100">
                      Note Globale
                    </p>
                    <p className="text-2xl lg:text-3xl font-bold text-red-600 dark:text-red-400">
                      {gyroroue.data.note}/10
                    </p>
                  </div>
                </div>
              </aside>

              {/* Colonne Critères */}
              <aside
                className="w-2/3 grid grid-cols-3
                md:mx-12 lg:mx-20"
              >
                {[
                  {
                    icon: FaTrophy,
                    label: 'Total Points',
                    survol: 'Total Points',
                    value: gyroroue.data.points,
                  },
                  {
                    icon: FaTools,
                    label: 'Equipement',
                    survol: 'Design, matériaux, éclairage, écran',
                    value: gyroroue.data.equipement,
                  },
                  {
                    icon: FaMagic,
                    label: 'Praticité',
                    survol: 'Trolley, discrétion, ergonomie, béquille',
                    value: gyroroue.data.praticite,
                  },
                  {
                    icon: FaCity,
                    label: 'En Ville',
                    survol: 'Au quotidien, maniabilité et conduite',
                    value: gyroroue.data.en_ville,
                  },
                  {
                    icon: FaRoad,
                    label: 'Sur Route',
                    survol: 'En loisir, fun et plaisir de conduite',
                    value: gyroroue.data.sur_route,
                  },
                  {
                    icon: SiSpringCreators,
                    label: 'Suspension',
                    survol: 'Oui / Non',
                    value: gyroroue.data.suspension ? 'Oui' : 'Non',
                  },
                ].map((item, idx) => (
                  <Tooltip
                    key={idx}
                    content={item.survol}
                    className="w-[150px] text-center text-xs shadow-lg py-1 rounded-sm
                      bg-slate-100 dark:bg-cyan-700
                      text-indigo-600 dark:text-white"
                    offset={-17}
                  >
                    <div className="flex flex-col items-center">
                      <item.icon className="text-lg" />
                      <span className="text-xs font-semibold text-center">
                        {item.label}
                      </span>
                      <span
                        className={
                          item.label === 'Suspension' &&
                          !gyroroue.data.suspension
                            ? 'text-gray-500'
                            : 'text-indigo-600 dark:text-cyan-500'
                        }
                      >
                        {item.value}
                      </span>
                    </div>
                  </Tooltip>
                ))}
              </aside>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  )
}
