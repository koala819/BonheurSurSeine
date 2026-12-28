'use client'

import { Accordion, AccordionItem } from '@heroui/react'

//import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

import gyroroues from '@/public/1.apprendre/gyroroues_bss_202502.jpg'

const Apprendre0 = () => {
  return (
    <section
      id="cestquoi"
      className="scroll-mt-52 my-8 space-y-4 bg-white dark:bg-slate-900 shadow-md rounded-lg p-2 md:p-4 lg:p-6 mb-6"
    >
      {/*<h2 className="mb-8">C&apos;est quoi une gyroroue&nbsp;?</h2>*/}
      <div className="relative w-full h-48 md:h-64 lg:h-80 overflow-hidden rounded-lg shadow-lg">
        <Image
          src={gyroroues}
          alt="Découvrir la gyroroue"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h2 className="text-white font-bold text-center">
            C&apos;est quoi une gyroroue&nbsp;?
          </h2>
        </div>
      </div>

      {/*---------------------------------------------*/}
      {/* ------------------ Intro ------------------ */}
      <div className="mx-2 mt-0 mb-4">
        <p className="mt-0 mb-2">
          <strong className="text-blue-700 dark:text-blue-400">
            Compacte, fun
          </strong>{' '}
          et électrique, la gyroroue est le moyen de transport le plus{' '}
          <strong className="text-blue-700 dark:text-blue-400">
            pratique, efficace et polyvalent
          </strong>
          . Parfait pour se déplacer librement en ville ou à la campagne&nbsp;!
        </p>
        <p className="mt-0 mb-1">
          Son pilotage intuitif procure{' '}
          <strong className="text-blue-700 dark:text-blue-400">
            des sensations de glisse uniques et incomparables
          </strong>
          , mêlant équilibre et liberté, proche de celles du ski.
          <br />
          {/*… mais sur la terre ferme.*/}
          Je le répète souvent&nbsp;: c&apos;est à mes yeux{' '}
          <strong className="text-blue-700 dark:text-blue-400">
            le meilleur moyen de transport
          </strong>
          &nbsp;!
        </p>
      </div>

      {/*---------------------------------------------------------*/}
      {/* ----------------- Comment ça fonctionne --------------- */}
      {/*---------------------------------------------------------*/}
      <div className="mx-2 my-1 rounded-xl bg-gradient-to-br from-indigo-50 via-blue-100 to-sky-100 shadow-md transition-shadow duration-200 ease-out hover:shadow-lg dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950 dark:shadow-sky-950">
        <Accordion
          keepContentMounted
          variant="light"
          className="px-0"
          itemClasses={{
            base: 'rounded-xl border border-gray-200 bg-gradient-to-br from-indigo-50 via-sky-100 to-blue-100 transition-[box-shadow,transform,border-color] duration-200 ease-out hover:-translate-y-[1px] hover:border-sky-700 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none dark:border-gray-600 dark:from-slate-800 dark:via-sky-900 dark:to-indigo-900 dark:hover:border-sky-600',
          }}
        >
          <AccordionItem
            key="1"
            aria-label="Comment ça fonctionne ?"
            title={
              <h4 className="ml-4 font-bold mt-3 mb-0">
                🚀&nbsp;Comment ça fonctionne&nbsp;?
              </h4>
            }
            indicator={
              <strong className="transition-transform">
                <svg
                  className="mx-5 w-7 h-7"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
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
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4 px-4 mb-2">
              {/* ------------------ TEXTE Comment ça marche ------------------ */}
              <div className="">
                <p className="mb-3">
                  Sans guidon ni freins mécaniques, la gyroroue se limite à
                  l&apos;essentiel&nbsp;: une roue, un moteur, une batterie et
                  quelques capteurs. <br />
                  La roue se dirige{' '}
                  <strong className="text-blue-700 dark:text-blue-300">
                    uniquement avec le corps
                  </strong>{' '}
                  et suit naturellement les mouvements du pilote.
                </p>
                <ul className="list-none space-y-1 p-0 mb-4">
                  <li className="flex items-start mb-0 ">
                    {/* puce personnalisée alignée en haut */}
                    <span className="mr-2 ml-2" aria-hidden="true">
                      ⏩
                    </span>
                    <div>
                      <p>
                        <span className="dark:text-blue-300 font-bold">
                          Avancer
                        </span>{' '}
                        → mettre légèrement son poids sur l&apos;avant.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start mb-0">
                    {/* puce personnalisée alignée en haut */}
                    <span className="mr-2 ml-2" aria-hidden="true">
                      ⏹️
                    </span>
                    <div>
                      <p>
                        <span className="dark:text-blue-300 font-bold">
                          Freiner
                        </span>
                        /
                        <span className="dark:text-blue-300 font-bold">
                          Reculer
                        </span>{' '}
                        → mettre son poids sur l&apos;arrière.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start mb-0">
                    {/* puce personnalisée alignée en haut */}
                    <span className="mr-2 ml-2" aria-hidden="true">
                      ↔️
                    </span>
                    <div>
                      <p>
                        <span className="dark:text-blue-300 font-bold">
                          Tourner
                        </span>{' '}
                        → mettre son poids sur un côté et tourner les épaules
                        (comme en ski).
                      </p>
                    </div>
                  </li>
                </ul>
                <p className="mb-3">
                  Si cela demande un petit temps d&apos;adaptation au début, les
                  gestes deviennent peu à peu instinctifs&nbsp;: on ne pilote
                  plus la roue,{' '}
                  <strong className="text-blue-700 dark:text-blue-300">
                    on fait corps avec elle
                  </strong>
                  .
                </p>
              </div>

              {/* ------------------ Vidéo ------------------ */}
              <div className="place-content-center place-items-center mb-2">
                <div className="w-4/5 sm:w-3/4 md:w-3/4 lg:w-full aspect-video rounded-xl shadow-md overflow-hidden">
                  <iframe
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full"
                    referrerPolicy="strict-origin-when-cross-origin"
                    src="https://www.youtube.com/embed/qOapkq09Oz0?si=_AX-CJDe8BbCaXfZ"
                    title="Comment fonctionne une gyroroue (version simple)"
                  />
                </div>
                <p className="text-xs sm:text-sm italic text-gray-600 dark:text-gray-400 text-center">
                  Comment ça fonctionne (<b>version longue</b>)
                </p>
              </div>
            </div>
          </AccordionItem>
        </Accordion>
      </div>
      {/*---------------------------------------------------------*/}
      {/* ---------------  Pourquoi ça tient debout ------------- */}
      {/*---------------------------------------------------------*/}
      <div className="mx-2 my-1 rounded-xl bg-gradient-to-br from-indigo-50 via-blue-100 to-sky-100 shadow-md transition-shadow duration-200 ease-out hover:shadow-lg dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950 dark:shadow-sky-950">
        <Accordion
          keepContentMounted
          variant="light"
          className="px-0"
          itemClasses={{
            base: 'rounded-xl border border-gray-200 bg-gradient-to-br from-indigo-50 via-sky-100 to-blue-100 transition-[box-shadow,transform,border-color] duration-200 ease-out hover:-translate-y-[1px] hover:border-sky-700 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none dark:border-gray-600 dark:from-slate-800 dark:via-sky-900 dark:to-indigo-900 dark:hover:border-sky-600',
          }}
        >
          <AccordionItem
            key="1"
            aria-label="Et pourquoi ça tient debout ?"
            title={
              <h4 className="ml-4 font-bold mt-3 mb-0">
                🧠&nbsp;Pourquoi ça tient debout&nbsp;?
              </h4>
            }
            indicator={
              <strong className="transition-transform">
                <svg
                  className="mx-5 w-7 h-7"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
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
            <div className="mx-auto px-4">
              <ul className="list-disc ml-6 space-y-1 mb-6">
                <li>
                  L&apos;électronique ajuste en continu la stabilité des pédales
                  (programmées pour toujours rester à l&apos;horizontale).
                </li>
                <li>
                  C&apos;est le moteur qui produit tout l&apos;effort nécessaire
                  pour avancer.
                </li>
                <li>
                  Le mouvement (la rotation) crée un{' '}
                  <Link
                    href="https://youtu.be/RSPUdAKqAgY?t=3"
                    target="_blank"
                    className="font-bold text-blue-700 dark:text-blue-300 underline"
                  >
                    effet gyroscopique{' '}
                  </Link>
                  🎥 (<i>comme une toupie</i>) et assure l&apos;équilibre.
                </li>
                <li>
                  Le pilote, lui, contrôle la direction (gauche/droite) comme à
                  vélo ou à ski.
                </li>
              </ul>
            </div>
          </AccordionItem>
        </Accordion>
      </div>

      {/*---------------------------------------------------------*/}
      {/* -----------------  Et c'est compliqué   --------------- */}
      {/*---------------------------------------------------------*/}
      <div className="mx-2 my-1 rounded-xl bg-gradient-to-br from-indigo-50 via-blue-100 to-sky-100 shadow-md transition-shadow duration-200 ease-out hover:shadow-lg dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950 dark:shadow-sky-950">
        <Accordion
          keepContentMounted
          variant="light"
          className="px-0"
          itemClasses={{
            base: 'rounded-xl border border-gray-200 bg-gradient-to-br from-indigo-50 via-sky-100 to-blue-100 transition-[box-shadow,transform,border-color] duration-200 ease-out hover:-translate-y-[1px] hover:border-sky-700 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none dark:border-gray-600 dark:from-slate-800 dark:via-sky-900 dark:to-indigo-900 dark:hover:border-sky-600',
          }}
        >
          <AccordionItem
            key="1"
            aria-label="Et c'est compliqué ?"
            title={
              <h4 className="ml-4 font-bold mt-3 mb-0">
                🤔&nbsp;Et c&apos;est compliqué&nbsp;?
              </h4>
            }
            indicator={
              <strong className="transition-transform">
                <svg
                  className="mx-5 w-7 h-7"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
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
            <p className="max-w-6xl mx-auto gap-4 px-4 mb-2">
              La gyroroue, ça intrigue… et ça alimente pas mal{' '}
              <b>d&apos;idées reçues</b>.<br />
              Démêlons le vrai du faux&nbsp;!
            </p>
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-2 px-4 mb-2">
              {/* ------------------ Idées reçues ------------------ */}
              <div className="apprendre-gyroroue__mythe-card">
                <p className="text-sm">
                  ❌ «&nbsp;Il faut avoir de l&apos;équilibre.&nbsp;»
                </p>
                <p className="text-sm">
                  ✅ Nul besoin d&apos;être acrobate&nbsp;! En réalité, quelques
                  minutes suffisent pour trouver l&apos;équilibre.
                </p>
              </div>
              <div className="apprendre-gyroroue__mythe-card">
                <p className="text-sm">
                  ❌ «&nbsp;Mais c&apos;est dangereux...&nbsp;»
                </p>
                <p className="text-sm">
                  ✅ Comme tout véhicule, il y a des risques, mais avec un peu
                  de pratique et un bon équipement, c&apos;est aussi sûr et
                  maîtrisable qu&apos;un vélo ou une trottinette.
                </p>
              </div>
              <div className="apprendre-gyroroue__mythe-card">
                <p className="text-sm">
                  ❌ «&nbsp;C&apos;est pour les jeunes, ça&nbsp;!&nbsp;»
                </p>
                <p className="text-sm">
                  ✅ Pas du tout ! On croise des wheelers de 7 à 77 ans. La
                  gyroroue est avant tout une question de pratique et de
                  plaisir.
                </p>
              </div>
              <div className="apprendre-gyroroue__mythe-card">
                <p className="text-sm">
                  ❌ «&nbsp;Et &ccedil;a va pas glisser&nbsp;?&nbsp;»
                </p>
                <p className="text-sm">
                  ✅ Une gyroroue ne dérape pas. Avec un pneu adéquat, on peut
                  évoluer sur toutes les surfaces, même la neige&nbsp;!
                </p>
              </div>
              <div className="apprendre-gyroroue__mythe-card">
                <p className="text-sm">
                  ❌ «&nbsp;Il faut un équipement.&nbsp;»
                </p>
                <p className="text-sm">
                  ✅ Pas besoin d&apos;armure&nbsp;! Un casque et des gants
                  suffisent pour rouler sereinement, comme pour le vélo.
                </p>
              </div>
              <div className="apprendre-gyroroue__mythe-card">
                <p className="text-sm">
                  ❌ «&nbsp;&Ccedil;a coûte cher, non&nbsp;?&nbsp;»
                </p>
                <p className="text-sm">
                  ✅ Oui et non… les coûts d&apos;entretien sont faibles&nbsp;:
                  on économise sur l&apos;essence et les transports. À long
                  terme, c&apos;est souvent rentable.
                </p>
              </div>
            </div>
          </AccordionItem>
        </Accordion>
      </div>

      {/*------------------------------------*/}
      <div className="apprendre-gyroroue__reassurance-block">
        <h4 className="font-bold mt-1 mb-1">
          ✳️ Oui, la gyroroue n&apos;est pas un véhicule comme les autres&nbsp;!{' '}
        </h4>
        <p className="mt-1">
          Bonne nouvelle&nbsp;:{' '}
          <strong className="text-blue-700 dark:text-blue-300">
            tout le monde peut y arriver
          </strong>
          &nbsp;!😊
        </p>
        <p className="mt-3">Et pour en profiter&nbsp;:</p>
        <div className="mb-3">
          <ul className="list-disc ml-6 space-y-0">
            <li>
              Pas besoin d&apos;avoir un don, un sens de l&apos;équilibre
              particulier, d&apos;être motard, etc…
            </li>
            <li>
              Elle demande juste{' '}
              <strong className="text-blue-700 dark:text-blue-300">
                un petit temps d&apos;apprentissage
              </strong>
              …
            </li>
            <li>Et un peu de curiosité, d&apos;envie et de motivation…</li>
          </ul>
        </div>
        <p className="mt-1">
          ℹ️ Pour le reste (<i>astuces, code de la route, assurance</i>) et
          éviter les erreurs des débutants,{' '}
          <Link
            href="/debuter-gyroroue"
            className="link-style font-bold text-blue-700 dark:text-blue-400"
          >
            consulte la page <i>L&apos;essentiel pour bien démarrer</i>
          </Link>
          .
        </p>
      </div>

      {/*------------------------------------*/}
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
        dernière mise à jour : avril 2026
      </p>
    </section>
  )
}

export default Apprendre0
