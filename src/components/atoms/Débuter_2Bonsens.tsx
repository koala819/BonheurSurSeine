'use client'

import { Accordion, AccordionItem } from '@heroui/react'
import { useEffect, useState } from 'react'

import Image from 'next/image'
import Link from 'next/link'

import Image_bon_sens from '@/public/3.debuter/Image_bon-sens_nuage-de-mots.png'
import Image_equipements from '@/public/3.debuter/Image_bon-sens_équipements.jpg'

const CommonSense = () => {
  //CODE POUR OUVRIR LA SECTION AUTOMATIQUEMENT
  const [openKeys, setOpenKeys] = useState<string[]>([])
  const [scrollTarget, setScrollTarget] = useState<string | null>(null)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '')
      if (hash === 'bonsens') {
        setOpenKeys(['1']) // Ouvre l'accordéon
        setScrollTarget('bonsens')
      }
      if (hash === 'equipement') {
        setOpenKeys(['1']) // Ouvre l'accordéon
        setScrollTarget('equipement')
      }
    } // Appel initial

    handleHashChange() // Écoute les changements de hash (clics internes)
    window.addEventListener('hashchange', handleHashChange)
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
    }
  }, [])
  //CODE POUR SCROLL VERS L'ANCRAGE DEPUIS LA NAVBARBAR
  useEffect(() => {
    if (scrollTarget) {
      const el = document.getElementById(scrollTarget)
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' })
        }, 300)
      }
    }
  }, [scrollTarget])

  return (
    <section
      id="bonsens"
      className="scroll-mt-24 my-8 space-y-4 bg-white dark:bg-gray-700
      rounded-lg p-2 md:p-4 mb-6
      border border-gray-200 dark:border-gray-600
      shadow-md hover:shadow-lg transition-shadow duration-300
     shadow-gray-400 hover:shadow-gray-400
     dark:shadow-neutral-900 dark:hover:shadow-neutral-950
     hover:border-sky-700    dark:hover:border-sky-600
       hover:-translate-y-[1px]"
    >
      <Accordion
        selectedKeys={openKeys}
        onSelectionChange={(keys) => setOpenKeys(Array.from(keys) as string[])}
      >
        <AccordionItem
          key="1"
          aria-label="Le bon sens"
          title={<h3>😊 Le bon sens</h3>}
          indicator={
            <strong className="transition-transform">
              <svg
                className="mx-2 w-7 h-7"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </strong>
          }
          classNames={{
            indicator: 'data-[open=true]:rotate-180 transition-transform',
          }}
        >
          <div className="mb-3 grid grid-cols-1 md:grid-cols-5 gap-1 gap-y-3 items-stretch">
            {/* Bloc texte sur 3 colonnes */}
            <aside className="md:col-span-3">
              <div className="rounded-2xl border-l-4 border-teal-500  bg-gradient-to-br from-cyan-100 via-teal-100 to-cyan-200 p-3 shadow-md transition-[box-shadow,transform,border-color] duration-300 ease-out hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none dark:border-teal-700 dark:from-teal-900 dark:via-cyan-950 dark:to-teal-900 md:ml-2 md:mr-2 md:mt-0 my-0 grid grid-cols-1 gap-2 h-full">
                {[
                  {
                    icon: '☠️',
                    text: "L'excès de confiance est l'ennemi n°1 du wheeler",
                  },
                  {
                    icon: '⚠️',
                    text: 'Anticipe les situations à risque',
                  },
                  {
                    icon: '📢',
                    text: 'Fais preuve de prudence en toutes circonstances',
                  },
                  {
                    icon: '🧠',
                    text: 'Pense aux autres usagers',
                  },
                ].map(({ icon, text }, i) => (
                  <div
                    key={i}
                    className="border border-cyan-200 bg-white/90 shadow-sm transition-[box-shadow,transform,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-cyan-400 hover:shadow-md motion-reduce:transform-none motion-reduce:transition-none dark:border-teal-700 dark:bg-teal-950/70 dark:hover:border-teal-600  my-0 rounded-xl px-3 py-2 text-left"
                  >
                    <h4 className="text-lg font-semibold my-0">
                      {icon} {text}
                    </h4>
                  </div>
                ))}
              </div>
            </aside>
            {/* Image sur 2 colonnes */}
            <aside className="overflow-hidden rounded-2xl bg-gradient-to-br from-cyan-100 via-slate-100 to-teal-100 p-0 shadow-md transition-[box-shadow,transform,border-color] duration-300 ease-out hover:-translate-y-0.5 hover:border-teal-500 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none dark:border-teal-600 dark:from-cyan-100 dark:via-white dark:to-teal-100 dark:hover:border-cyan-400 md:col-span-2 h-full flex justify-center md:justify-end">
              <Image
                src={Image_bon_sens}
                alt="Bon sens en gyroroue"
                width={900}
                height={550}
                className="max-w-full h-full object-contain rounded-lg cursor-pointer shadow-md transition-shadow"
              />
            </aside>
          </div>
          {/*-----------------------------------------*/}
          {/*-----------------------------------------*/}
          <h3 className="mt-8 mb-1">❇️ Prudence est mère de&nbsp;sûreté</h3>
          <ul className="list-disc pl-8 space-y-1 mb-3">
            <li className="">
              Respecte{' '}
              <Link
                href="/debuter-gyroroue#code"
                className="link-style font-bold text-teal-800 dark:text-teal-400"
              >
                <i>le code de la route</i>
              </Link>{' '}
              (circulation, signalisation, stationnement).
            </li>
            <li className="">
              Respecte les autres usagers (piétons, cyclistes, etc.). <br />
              <strong className="text-teal-800 dark:text-teal-400">
                Mets-toi à leur place
              </strong>
              &nbsp;: pense à ce qu&apos;ils peuvent ressentir en te voyant
              arriver.
            </li>
            <li className="">
              <strong className="text-teal-800 dark:text-teal-400">
                Anticipe&nbsp;:{' '}
              </strong>
              trajectoires, obstacles, comportements des autres usagers.{' '}
            </li>
            <li className="">
              Respecte les{' '}
              <strong className="text-teal-800 dark:text-teal-400">
                distances de sécurité
              </strong>
              .
            </li>
            <li className="">
              Sois{' '}
              <strong className="text-teal-800 dark:text-teal-400">
                visible
              </strong>{' '}
              mais n&apos;aveugle pas les autres.
            </li>
            <li className="">
              Maîtrise toujours ta{' '}
              <strong className="text-teal-800 dark:text-teal-400">
                vitesse
              </strong>{' '}
              ! Ne roule jamais plus vite que ce que tu peux freiner.
            </li>
          </ul>
          {/*-----------------------------------------*/}
          <div className="debuter-gyroroue_bon-sens mb-6">
            <h4 className="my-0">
              🔥 Les protections n&apos;évitent ni le danger ni la chute, la
              vigilance, oui&nbsp;!
            </h4>
            <p>
              Certains chercheurs parlent{' '}
              <strong>«&nbsp;d&apos;homéostasie du risque&nbsp;»</strong> (cf.{' '}
              <Link
                href="/le-petit-dico-bonheur"
                className="link-style hover:text-cyan-700 dark:hover:text-cyan-200"
              >
                Le P&apos;tit Dico du Bonheur
              </Link>
              ).
            </p>
          </div>
          {/*-----------------------------------------*/}
          {/*-----------------------------------------*/}
          <h3 className="mt-8 mb-1 scroll-mt-24" id="equipement">
            ❇️ L&apos;équipement indispensable
          </h3>
          <p className="mb-1">
            Comment s&apos;équiper pour rouler sereinement&nbsp;? Quelle
            protection choisir&nbsp;?
            <br /> Que faire pour se protéger en cas de chute&nbsp;?
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-2 items-center">
            {/* Image (1/4) */}
            <aside className="col-span-1 sm:col-span-1 md:col-span-1 flex justify-center">
              <Image
                src={Image_equipements}
                alt="Équipement gyroroue"
                width={200}
                height={200}
                className="max-w-full h-auto object-contain rounded-lg shadow-md"
              />
            </aside>
            {/* Texte (3/4) */}
            <div className="col-span-1 sm:col-span-2 md:col-span-3">
              <ul className="list-disc pl-8 space-y-1 mb-1">
                <li className="">
                  <strong className="text-teal-800 dark:text-teal-400">
                    Le casque
                  </strong>{' '}
                  (jet ou intégral)&nbsp;: son port est{' '}
                  <strong className="text-teal-800 dark:text-teal-400">
                    vivement recommandé{' '}
                  </strong>
                  (sans pourtant être obligatoire).
                </li>
                <li className="">
                  <strong className="text-teal-800 dark:text-teal-400">
                    Les gants
                  </strong>
                  &nbsp;: beaucoup de wheelers en choisissent avec{' '}
                  <strong className="text-teal-800 dark:text-teal-400">
                    protège-poignets
                  </strong>
                  . Certains complètent parfois leur tenue par des genouillères
                  ou des coudières.
                </li>
                <li>
                  <strong className="text-teal-800 dark:text-teal-400">
                    Des lunettes
                  </strong>
                  &nbsp;: elles protègeront tes yeux (vent, insectes, froid) et
                  t&apos;éviteront toute gêne.
                </li>
                <li className="">
                  <strong className="text-teal-800 dark:text-teal-400">
                    La sonnette
                  </strong>{' '}
                  (cf.{' '}
                  <Link
                    href="/debuter-gyroroue#code"
                    className="link-style font-semibold text-teal-800 dark:text-teal-400"
                  >
                    le code de la route
                  </Link>
                  )&nbsp;: utile pour signaler{' '}
                  <strong className="text-teal-800 dark:text-teal-400">
                    amicalement
                  </strong>{' '}
                  ton approche et tes dépassements (astuce&nbsp;: fixe-la sur un
                  sac ou un vêtement).
                </li>
                <li>
                  Souvent oublié&nbsp;: un vêtement ou équipement{' '}
                  <strong className="text-teal-800 dark:text-teal-400">
                    rétroréﬂéchissant
                  </strong>{' '}
                  lorsque la visibilité est insuffisante (cf.{' '}
                  <Link
                    href="/debuter-gyroroue#code"
                    className="link-style font-semibold text-teal-800 dark:text-teal-400"
                  >
                    le code de la route
                  </Link>
                  ).
                </li>
              </ul>
            </div>
          </div>
          <p className="pl-2 mt-1 mb-3">
            <strong className="text-teal-800 dark:text-teal-400">
              Protège-toi&nbsp;!
            </strong>{' '}
            <br />
            Cependant, imposer ses choix aux autres revient à accepter que
            d&apos;autres nous imposent les leurs… jusqu&apos;à remettre en
            cause l&apos;usage même de la roue électrique, trop dangereuse à
            leurs yeux.
          </p>
          {/*-----------------------------------------*/}
          <div className="debuter-gyroroue_bon-sens mb-6">
            <h4 className="mb-0">
              🪖+🧤+…&nbsp; Abondance de biens ne nuit pas&nbsp;!
            </h4>
            <p>
              Mais inutile d&apos;être en armure pour rouler sereinement.
              <br />
              Gardons à l&apos;esprit que le port des protections (nombre, type,
              etc.) est un choix personnel lié à l&apos;usage (vitesse,
              environnement…).
            </p>
          </div>
          {/*-----------------------------------------*/}
          {/*-----------------------------------------*/}
          <h3 className="mt-8 mb-1">❇️ En synthèse</h3>
          <ul className="list-disc pl-8 space-y-1 mb-3">
            <li className="text-justify">
              Prends le temps de connaître tes capacités, de{' '}
              <strong className="text-teal-800 dark:text-teal-400">
                connaître ta roue
              </strong>
              , et{' '}
              <strong className="text-teal-800 dark:text-teal-400">
                respecte la
              </strong>
              .
            </li>
            <li className="text-justify">
              Je répète : connais bien les limites de ta roue, respecte les, et{' '}
              <strong className="text-teal-800 dark:text-teal-400">
                ne va pas au-delà&nbsp;!
              </strong>
            </li>
            <li>
              Respecte le{' '}
              <strong className="text-teal-800 dark:text-teal-400">
                tilt-back{' '}
              </strong>
              (cf.{' '}
              <Link
                href="/le-petit-dico-bonheur"
                className="link-style hover:text-cyan-700 dark:hover:text-cyan-200"
              >
                Le P&apos;tit Dico du Bonheur
              </Link>
              ).{' '}
            </li>
            <li>
              Les bips sont là pour la sécurité&nbsp;: ne les désactive
              jamais&nbsp;!
            </li>
          </ul>
          {/*-----------------------------------------*/}
          <div className="debuter-gyroroue_bon-sens">
            <h4 className="mb-0">
              💟 Et n&apos;oublie pas : bon comportement = bonne image = bonne
              route&nbsp;!
            </h4>
            <p>
              On se rend compte que quelque chose est précieux au moment où on
              le perd.
            </p>
          </div>
          {/*-----------------------------------------*/}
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
            dernière mise à jour : mars 2026
          </p>
        </AccordionItem>
      </Accordion>
    </section>
  )
}

export default CommonSense
