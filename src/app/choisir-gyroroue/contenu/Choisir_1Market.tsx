'use client'

import { Accordion, AccordionItem } from '@heroui/react'
import { Building2, Mountain, Route } from 'lucide-react'

import Link from 'next/link'

const Market = () => {
  return (
    <section
      id="marche"
      className="scroll-mt-[132px] md:scroll-mt-[188px] my-8 space-y-4 bg-white dark:bg-slate-900 shadow-md rounded-lg p-2 md:p-4 lg:p-6 mb-6"
    >
      <h2 className="ml-2 md:ml-0">Le marché</h2>
      <p className="mt-0 mb-0 ml-2 md:ml-0">
        Sur la base de mes tests, il est possible de distinguer{' '}
        <strong>
          <span className="text-purple-800 dark:text-purple-400">
            3 grandes catégories
          </span>
        </strong>{' '}
        sur le marché&nbsp;:
      </p>

      {/* LISTE DES CATEGORIES */}
      <div className="">
        <Accordion
          keepContentMounted
          isCompact
          selectionMode="multiple"
          defaultExpandedKeys={['1', '2', '3']}
          variant="splitted"
          itemClasses={{
            base: 'group choisir-gyroroue__market-category',
          }}
        >
          <AccordionItem
            key="1"
            id="marche-centre-ville"
            className="scroll-mt-[132px] md:scroll-mt-[188px]"
            aria-label="Centre-Ville"
            title={
              <span className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="choisir-gyroroue__market-category-icon"
                >
                  <Building2 className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-purple-700 dark:text-purple-300">
                    01 · Proximité
                  </span>
                  <span className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                    Centre-Ville
                  </span>
                </span>
              </span>
            }
            subtitle={
              <span
                className="block ml-2 text-sm text-gray-700 dark:text-gray-300"
                title="Cliquer pour déplier"
              >
                Idéale pour les petits trajets urbains
              </span>
            }
            indicator={
              <div
                className="flex items-center justify-center
                        w-8 h-8
                        rounded-full
                        bg-purple-800 dark:bg-purple-900/70
                        border
                        border-purple-100 dark:border-purple-700
                        shadow-sm
                        transition-all duration-300
                        group-hover:scale-110
                        group-hover:border-purple-100
                        dark:group-hover:border-purple-600"
              >
                <strong className="transition-transform">
                  <svg
                    className="mx-2 w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </strong>
              </div>
            }
            classNames={{
              base: 'group choisir-gyroroue__market-category',
              indicator: 'data-[open=true]:rotate-180 transition-transform',
            }}
          >
            <ul className="list-disc pl-4 space-y-1 mb-4 ml-4">
              <li className="">
                De par leur{' '}
                <strong className="text-purple-900 dark:text-purple-400">
                  petite taille
                </strong>
                , ces roues sont souvent proposées en entrée de gamme. Mais ce
                sont elles{' '}
                <strong className="text-purple-900 dark:text-purple-400">
                  les vraies reines{' '}
                </strong>
                de la micro-mobilité. Car elles sont absolument parfaites pour
                découvrir le pouvoir de la roue électrique&nbsp;:{' '}
                <strong className="text-purple-900 dark:text-purple-400">
                  la liberté et la praticité
                </strong>
                &nbsp;!
              </li>
              <li className="">
                Compactes, faciles à transporter avec leur trolley, ultra
                maniables et assez légères (max 25kg), elles offrent ce que la
                roue a de meilleur. Les{' '}
                <strong className="text-purple-900 dark:text-purple-400">
                  centres-villes
                </strong>{' '}
                et les{' '}
                <strong className="text-purple-900 dark:text-purple-400">
                  pistes cyclables
                </strong>{' '}
                sont leurs terrains de jeu favoris. Elles sont parfaites pour{' '}
                <strong className="text-purple-900 dark:text-purple-400">
                  rester discret{' '}
                </strong>
                (sous un siège, dans un magasin), pour l&apos;intermodalité, et
                faire des trajets de quelques kilomètres.
              </li>
            </ul>
          </AccordionItem>
          <AccordionItem
            key="2"
            id="marche-agglomeration"
            className="scroll-mt-[132px] md:scroll-mt-[188px]"
            aria-label="Agglomération"
            title={
              <span className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="choisir-gyroroue__market-category-icon"
                >
                  <Route className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-purple-700 dark:text-purple-300">
                    02 · Quotidien
                  </span>
                  <span className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                    Agglomération
                  </span>
                </span>
              </span>
            }
            subtitle={
              <span
                className="block ml-2 text-sm text-gray-700 dark:text-gray-300"
                title="Cliquer pour déplier"
              >
                Confortable pour les trajets quotidiens
              </span>
            }
            indicator={
              <div
                className="flex items-center justify-center
                        w-8 h-8
                        rounded-full
                        bg-purple-800 dark:bg-purple-900/70
                        border
                        border-purple-100 dark:border-purple-700
                        shadow-sm
                        transition-all duration-300
                        group-hover:scale-110
                        group-hover:border-purple-100
                        dark:group-hover:border-purple-600"
              >
                <strong className="transition-transform">
                  <svg
                    className="mx-2 w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </strong>
              </div>
            }
            classNames={{
              base: 'group choisir-gyroroue__market-category',
              indicator: 'data-[open=true]:rotate-180 transition-transform',
            }}
          >
            <ul className="list-disc pl-4 space-y-1 mb-4 ml-4">
              <li className="">
                Un peu plus grosses et généralement équipées d&apos;une
                suspension, ces roues offrent{' '}
                <strong className="text-purple-900 dark:text-purple-400">
                  plus de confort
                </strong>{' '}
                et{' '}
                <strong className="text-purple-900 dark:text-purple-400">
                  plus d&apos;autonomie
                </strong>
                . Cependant, avec un poids atteignant et dépassant parfois les
                35kg, elles perdent en discrétion et en praticité malgré tous
                leurs atouts.
              </li>
              <li className="">
                Leur taille leur permet de circuler{' '}
                <strong className="text-purple-900 dark:text-purple-400">
                  en agglomération
                </strong>
                , et un peu plus sereinement sur la chaussée aux côtés des
                autres véhicules. Avec ces roues, on peut aller au travail la
                semaine, et aller aussi se promener le week-end !
              </li>
            </ul>
          </AccordionItem>
          <AccordionItem
            key="3"
            id="marche-loisir"
            className="scroll-mt-[132px] md:scroll-mt-[188px]"
            aria-label="Loisir"
            title={
              <span className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="choisir-gyroroue__market-category-icon"
                >
                  <Mountain className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-purple-700 dark:text-purple-300">
                    03 · Évasion
                  </span>
                  <span className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                    Loisir
                  </span>
                </span>
              </span>
            }
            subtitle={
              <span
                className="block ml-2 text-sm text-gray-700 dark:text-gray-300"
                title="Cliquer pour déplier"
              >
                Optimisée pour l&apos;aventure et l&apos;endurance
              </span>
            }
            indicator={
              <div
                className="flex items-center justify-center
                        w-8 h-8
                        rounded-full
                        bg-purple-800 dark:bg-purple-900/70
                        border
                        border-purple-100 dark:border-purple-700
                        shadow-sm
                        transition-all duration-300
                        group-hover:scale-110
                        group-hover:border-purple-100
                        dark:group-hover:border-purple-600"
              >
                <strong className="transition-transform">
                  <svg
                    className="mx-2 w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </strong>
              </div>
            }
            classNames={{
              base: 'group choisir-gyroroue__market-category',
              indicator: 'data-[open=true]:rotate-180 transition-transform',
            }}
          >
            <ul className="list-disc pl-4 space-y-1 mb-4 ml-4">
              <li className="">
                Ici,{' '}
                <strong className="text-purple-900 dark:text-purple-400">
                  aucune limite{' '}
                </strong>
                de taille, ni de poids ! Ces roues affichent des{' '}
                <strong className="text-purple-900 dark:text-purple-400">
                  spécifications techniques de haute volée
                </strong>{' '}
                (voltage, autonomie, puissance, suspension, vitesses max) que
                finalement peu de gens pourront totalement exploiter au
                quotidien. <br />
                D&apos;ailleurs, la praticité n&apos;est plus un argument
                essentiel car ces modèles sont plutôt dédiés à la pratique
                sportive :{' '}
                <strong className="text-purple-900 dark:text-purple-400">
                  grande randonnée, performance sur piste ou off-road
                </strong>
                .
              </li>
              <li className="">
                On est sur les{' '}
                <strong className="text-purple-900 dark:text-purple-400">
                  poids lourds{' '}
                </strong>
                de la micromobilité (40kg est souvent un minimum). Avec
                seulement quelques modèles au début, l&apos;offre s&apos;est
                étoffée au fur et à mesure des améliorations techniques
                (suspension, tension).
              </li>
            </ul>
          </AccordionItem>
        </Accordion>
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
        </Link>
        <br />
        dernière mise à jour : février 2025
      </p>
    </section>
  )
}

export default Market
