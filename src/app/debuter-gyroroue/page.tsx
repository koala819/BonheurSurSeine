import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  ChevronDown,
  Globe2,
  HeartHandshake,
  type LucideIcon,
  PackageOpen,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import type { ComponentType } from 'react'

import type { Metadata } from 'next'
import Image from 'next/image'

import { TitrePageHeader } from '@/src/components/molecules/TitrePages'

import Navigation from './Navigation'
import Deballage from './contenus/1_Deballage'
import Bonsens from './contenus/2_Bonsens'
import Assurance from './contenus/3_Assurance'
import CodeRoute from './contenus/4_CodeRoute'
import Entretien from './contenus/5_Entretien'
import Associations from './contenus/6_Associations'
import styles from './page.module.css'

import HeroPhoto from '@/public/3.debuter/PhotoBSS - Bien Démarrer.jpg'

// Métadonnées de recherche et de partage de la page.
export const metadata: Metadata = {
  title: 'Gyroroue - L’essentiel pour débuter (les fondamentaux à connaître)',
  description:
    "Les bases pour débuter en gyroroue, monoroue, roue électrique : prise en main, conseils indispensables, sécurité, assurances, code de la route, entretien, informations essentielles avant d'aller rouler et plus encore. Débutez et progressez en toute confiance. ",
  alternates: {
    canonical: `${process.env.CLIENT_URL}/debuter-gyroroue`,
  },
}

// Ordre des thèmes et identifiants d’ancre.
export const themes = [
  { id: 'deballage', title: 'Premier déballage' },
  { id: 'bonsens', title: 'Le bon sens' },
  { id: 'assurance', title: 'L’assurance' },
  { id: 'code', title: 'Le Code de la route' },
  { id: 'entretien', title: 'L’entretien' },
  { id: 'asso', title: 'Groupes & associations' },
] as const

type Chapter = {
  id: string
  title: string
  description: string
  icon: LucideIcon
  content: ComponentType
}

// Contenus et icônes propres à la page, dans l’ordre défini dans themes.ts.
const chapters: Chapter[] = [
  {
    ...themes[0],
    description: 'Réception, réglages, applications et accessoires.',
    icon: PackageOpen,
    content: Deballage,
  },
  {
    ...themes[1],
    description: 'Les bons réflexes et les protections pour rouler.',
    icon: HeartHandshake,
    content: Bonsens,
  },
  {
    ...themes[2],
    description: 'Comprendre l’assurance et ses obligations.',
    icon: ShieldCheck,
    content: Assurance,
  },
  {
    ...themes[3],
    description: 'Les règles de circulation et les équipements requis.',
    icon: BookOpenCheck,
    content: CodeRoute,
  },
  {
    ...themes[4],
    description: 'Prendre soin de sa roue et de sa batterie.',
    icon: Wrench,
    content: Entretien,
  },
  {
    ...themes[5],
    description: 'Échanger et rouler avec d’autres passionnés.',
    icon: Globe2,
    content: Associations,
  },
]

/*-----------------------------------------------------------------*/
export default function Page() {
  return (
    <div
      id="debuter-p6-page"
      className={`${styles.page} px-2 py-10 sm:px-4 md:px-6 lg:px-8`}
    >
      <Navigation />
      {/* Introduction du guide et résumé. */}
      <div id="debuter-p6-sommaire" className="scroll-mt-24">
        <TitrePageHeader
          eyebrow="Les premiers pas"
          title="L’essentiel pour bien démarrer"
        />
        <p className="mx-auto max-w-5xl"></p>
        <section className="space-y-8">
          {/* Image avec citation -  Contenu en 2 colonnes */}
          <div className="max-w-6xl mx-auto grid md:grid-cols-[1fr_minmax(400px,1fr)] gap-2 items-center">
            {/* Colonne de gauche */}
            <div className="space-y-2 text-gray-800 dark:text-gray-200 leading-relaxed">
              <p className="">
                Cette page regroupe de manière synthétique les{' '}
                <strong className="text-emerald-800 dark:text-emerald-300">
                  bases indispensables{' '}
                </strong>
                pour bien débuter en roue électrique, et t&apos;offrir{' '}
                <strong className="text-emerald-800 dark:text-emerald-300">
                  tout ce qu&apos;il faut savoir
                </strong>{' '}
                pour commencer la gyroroue sereinement{' '}
                <strong className="text-emerald-800 dark:text-emerald-300">
                  en France
                </strong>
                .
              </p>

              <div className="mt-4 space-y-1 rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-4 text-left shadow-md transition-[box-shadow,border-color] duration-200 hover:border-emerald-200 hover:shadow-lg dark:border-emerald-800/60 dark:from-emerald-950/90 dark:via-slate-900 dark:to-teal-950/70 md:ml-2 md:mr-2 md:mt-0">
                <p>
                  ➡️{' '}
                  <strong className="text-emerald-800 dark:text-emerald-300">
                    6 thèmes{' '}
                    <i>
                      <u>incontournables</u>
                    </i>
                  </strong>{' '}
                  à lire attentivement pour éviter les erreurs des débutants :
                  prise en main, réglages, équipements, sécurité,
                  l&apos;assurance...
                </p>
              </div>
            </div>

            {/* Colonne de droite */}
            <div className="relative max-w-4xl mx-auto order-first md:order-last ">
              <Image
                src={HeroPhoto}
                alt="Personne avec une roue"
                width={900}
                height={500}
                className="w-full max-w-lg mx-auto rounded-2xl object-cover object-center shadow-lg"
                priority
                placeholder="blur"
              />
              <div
                className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-700
              dark:from-emerald-900 dark:via-slate-800 dark:to-teal-900 text-white px-2 py-2 rounded-xl shadow-md max-w-lg text-center min-w-max text-xs sm:text-sm font-bold"
              >
                🩵 &laquo;&nbsp;Le Bonheur de rouler… c&apos;est se mettre
                <br />
                dans les meilleures conditions pour en
                profiter&nbsp;!&nbsp;&raquo;
              </div>
            </div>
          </div>
          <div className="max-w-6xl mx-auto">
            <p
              className={`${styles.kicker} ${styles.exploreLabel} mx-auto max-w-5xl`}
            >
              À explorer à ton rythme
            </p>{' '}
          </div>
        </section>
      </div>

      {/* Tuiles du sommaire : sélectionner une tuile ouvre le thème correspondant. */}
      <div className={styles.landing}>
        <nav
          id="debuter-p6-themes"
          aria-label="Choisir un thème"
          className="mx-auto max-w-6xl scroll-mt-24"
          tabIndex={-1}
        >
          <ul className={styles.cards}>
            {chapters.map(({ id, title, description, icon: Icon }) => (
              <li key={id} data-chapter={id} className={styles.chapter}>
                <a href={`#${id}`} className={styles.card}>
                  <span className={styles.cardIcon} aria-hidden="true">
                    <Icon size={23} strokeWidth={1.8} />
                  </span>
                  <span className={styles.cardText}>
                    <strong>{title}</strong>
                    <span>{description}</span>
                    <span className={styles.visitedLabel}>
                      Dernier thème consulté
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-4 space-y-1 rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-4 text-left shadow-md transition-[box-shadow,border-color] duration-200 hover:border-emerald-200 hover:shadow-lg dark:border-emerald-800/60 dark:from-emerald-950/90 dark:via-slate-900 dark:to-teal-950/70">
          <h3>
            🥰 Et si tu croises un autre passionné,{' '}
            <strong>n&apos;oublie pas de le saluer&nbsp;!</strong>
          </h3>
        </div>
      </div>

      {/* Articles des thèmes, menu de navigation et raccourcis précédent/suivant. */}
      <div className={`${styles.guide} mx-auto max-w-6xl`}>
        {chapters.map((chapter, index) => {
          const { id, title, icon: Icon, content: Content } = chapter
          const previous = chapters[index - 1]
          const next = chapters[index + 1]

          return (
            <article
              key={id}
              id={id}
              data-chapter={id}
              aria-labelledby={`debuter-p6-${id}-titre`}
              className={`${styles.chapter} ${styles.article} scroll-mt-24`}
              tabIndex={-1}
            >
              <header className={styles.banner}>
                <div className={styles.bannerTopline}>
                  <a href="#debuter-p6-themes">
                    <ArrowLeft aria-hidden="true" size={17} /> Tous les thèmes
                  </a>
                  <details className={styles.themeMenu}>
                    <summary>
                      Changer de thème
                      <ChevronDown
                        aria-hidden="true"
                        className={styles.menuChevron}
                        size={17}
                      />
                    </summary>
                    <nav aria-label="Choisir un autre thème">
                      {chapters.map((item) => (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          aria-current={item.id === id ? 'location' : undefined}
                        >
                          {item.title}
                        </a>
                      ))}
                    </nav>
                  </details>
                </div>
                <div className={styles.bannerTitle}>
                  <span className={styles.bannerIcon} aria-hidden="true">
                    <Icon size={28} strokeWidth={1.8} />
                  </span>
                  <h2 id={`debuter-p6-${id}-titre`}>{title}</h2>
                </div>
              </header>

              <div className={styles.articleBody}>
                <div className={styles.content}>
                  <Content />
                </div>
              </div>

              <nav
                aria-label={`Après ${title}`}
                className={styles.chapterFooter}
              >
                {previous ? (
                  <a href={`#${previous.id}`} data-p6-source="previous">
                    <ArrowLeft aria-hidden="true" size={17} />
                    <span>
                      <small>Thème précédent</small>
                      {previous.title}
                    </span>
                  </a>
                ) : (
                  <a href="#debuter-p6-themes">
                    <ArrowLeft aria-hidden="true" size={17} />
                    <span>
                      <small>Retour au guide</small>Tous les thèmes
                    </span>
                  </a>
                )}
                {next ? (
                  <a
                    href={`#${next.id}`}
                    className={styles.nextChapter}
                    data-p6-source="next"
                  >
                    <span>
                      <small>Thème suivant</small>
                      {next.title}
                    </span>
                    <ArrowRight aria-hidden="true" size={17} />
                  </a>
                ) : (
                  <a href="#debuter-p6-themes" className={styles.nextChapter}>
                    <span>
                      <small>Retour au guide</small>Tous les thèmes
                    </span>
                    <ArrowRight aria-hidden="true" size={17} />
                  </a>
                )}
              </nav>

              {/* Navigation met à jour ces raccourcis pendant le défilement. */}
              <nav
                aria-label={`Navigation rapide : ${title}`}
                className={styles.floatingNavigation}
              >
                <a
                  href="#debuter-p6-themes"
                  className={styles.readingShortcut}
                  data-p6-floating="themes"
                >
                  <ArrowLeft aria-hidden="true" size={17} /> Tous les thèmes
                </a>
                {previous && (
                  <a
                    href={`#${previous.id}`}
                    className={`${styles.travelShortcut} ${styles.previousShortcut}`}
                    aria-label={`Thème précédent : ${previous.title}`}
                    data-p6-floating="previous"
                  >
                    <ArrowLeft aria-hidden="true" size={17} />
                    <span>
                      <small>Précédent</small>
                      {previous.title}
                    </span>
                  </a>
                )}
                {next && (
                  <a
                    href={`#${next.id}`}
                    className={`${styles.travelShortcut} ${styles.nextShortcut}`}
                    aria-label={`Thème suivant : ${next.title}`}
                    data-p6-floating="next"
                  >
                    <span>
                      <small>Suivant</small>
                      {next.title}
                    </span>
                    <ArrowRight aria-hidden="true" size={17} />
                  </a>
                )}
              </nav>
            </article>
          )
        })}
      </div>
    </div>
  )
}
