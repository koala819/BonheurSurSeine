'use client'

import Image from 'next/image'
import Link from 'next/link'

import whitelogo from '@/public/2.choisir/EUCFinder/EUCFinder_Logo_Claro-ok.jpg'
import blackLogo from '@/public/2.choisir/EUCFinder/EUCFinder_Logo_Oscuro-ok.jpg'
import EUCFinder from '@/public/2.choisir/EUCFinder/EUCFinder_aperçu.png'

const Compare = () => {
  return (
    <section
      id="comparer"
      className="scroll-mt-[132px] md:scroll-mt-[188px] my-8 space-y-4 bg-white dark:bg-slate-900 shadow-md rounded-lg p-6 mb-6"
    >
      <h2>Comparer</h2>

      <div className="choisir-gyroroue__comparison-callout">
        <h3 className="mb-2">
          📢 &laquo;&nbsp;Choisir, c&apos;est aussi renoncer…&nbsp;&raquo;
        </h3>
        <p>
          Pour faire un choix éclairé, il faut peser les avantages et les
          inconvénients, et tenir compte de ses contraintes.
        </p>
      </div>
      {/*---------------------CONSTATS--------------------------- */}
      <div className="pt-4">
        <h4 id="comparer-complexe" className="scroll-mt-[132px] md:scroll-mt-[188px] mb-1">
          ➡️ Pas si simple
        </h4>
        <ul className="list-disc pl-8 space-y-1">
          <li>
            Bien que très petit, le marché propose énormément de modèles.
            Certaines marques{' '}
            <strong className="text-fuchsia-700 dark:text-fuchsia-400">
              enchaînent les &quot;nouveautés&quot;
            </strong>{' '}
            et renouvellent constamment leur gamme.
          </li>
          <li>
            Les fabricants et les magasins affichent parfois des spécifications
            différentes (valeurs, formats ou unités de mesure).
          </li>
          <li>
            Les chiffres sont parfois trompeurs, et{' '}
            <strong className="text-fuchsia-700 dark:text-fuchsia-400">
              les autonomies annoncées par les constructeurs sont souvent
              surévaluées
            </strong>{' '}
            (il faut parfois diviser par 2). <br />
            <i>Important&nbsp;</i>: l&apos;autonomie réelle est fonction de
            nombreux paramètres (poids du wheeler, accélérations, vitesse,
            pression et type de pneu, vent, température ambiante, terrain,
            profil et nature du trajet…).
          </li>
          <li>
            Certains modèles changent légèrement avec le temps (esthétique ou
            technique) selon le lot de production (on appelle ça les
            <span className="italic"> batchs</span>).
          </li>
        </ul>
      </div>
      {/*---------------------REVIEWS--------------------------- */}
      <div className="pt-4">
        <h4 className="mb-1">
          ➡️ Mes reviews et le{' '}
          <span className="text-xl sm:text-xl md:text-xl text-fuchsia-700 dark:text-fuchsia-400">
            BonheurScore
          </span>
        </h4>
        <ul className="list-disc pl-8 space-y-1">
          <li>
            La{' '}
            <strong>
              <span className="text-fuchsia-700 dark:text-fuchsia-400">
                notation{' '}
                <Link
                  href="/BonheurScore"
                  className="underline hover:text-blue-500"
                >
                  BonheurScore
                </Link>
              </span>
            </strong>{' '}
            permet de savoir en synthèse{' '}
            <strong>
              <span className="text-fuchsia-700 dark:text-fuchsia-400">
                ce que j&apos;ai pensé
              </span>
            </strong>{' '}
            de chaque roue testée.
          </li>
          <li>
            Dans{' '}
            <strong>
              <span className="text-fuchsia-700 dark:text-fuchsia-400">
                <Link
                  href="https://www.youtube.com/@BonheursurSeine"
                  className="underline hover:text-blue-500"
                  target="_blank"
                >
                  toutes mes vidéos
                </Link>
              </span>
            </strong>
            , je donne librement mon avis, et j&apos;identifie au mieux{' '}
            <strong>
              <span className="text-fuchsia-700 dark:text-fuchsia-400">
                les usages
              </span>
            </strong>{' '}
            pour lesquels la roue excelle.
          </li>
        </ul>
      </div>
      <div className="choisir-gyroroue__comparison-callout">
        <h4 className="mb-2">Une roue d’occasion&nbsp;?</h4>
        <p className="mb-0 text-slate-700 dark:text-slate-200">
          Retrouve les questions à poser et les points à vérifier dans le{' '}
          <Link
            href="/acheter-gyroroue#acheter-occasion"
            className="link-style font-semibold"
          >
            guide d’achat d’occasion et sa checklist
          </Link>
          .
        </p>
      </div>
      {/*---------------------EUC FINDER--------------------------- */}
      <div className="pt-4">
        <h4 id="comparer-eucfinder" className="scroll-mt-[132px] md:scroll-mt-[188px] mb-1">
          ➡️ EUC Finder
        </h4>
        <div className="flex flex-col min-[520px]:flex-row items-center gap-5 mb-6">
          {/* LOGO */}
          <div className="flex-shrink-0">
            <Link href="https://www.eucfinder.com/fr" target="_blank">
              <div className="choisir-gyroroue__comparison-tool-card">
                {/* Version Claire : visible par défaut, cachée en mode dark */}
                <Image
                  src={whitelogo}
                  alt="EUC Finder Logo"
                  width={512}
                  height={512}
                  className="block dark:hidden rounded-lg object-contain w-24 sm:w-28 md:w-32 h-auto"
                />

                {/* Version Sombre : cachée par défaut, visible en mode dark */}
                <Image
                  src={blackLogo}
                  alt="EUC Finder Logo"
                  width={512}
                  height={512}
                  className="hidden dark:block rounded-lg object-contain w-24 sm:w-28 md:w-32 h-auto"
                />
              </div>
            </Link>
          </div>

          {/* TEXTE */}
          <div className="flex-1">
            <ul className="list-disc pl-3 space-y-1 text-sm sm:text-base leading-relaxed">
              <li>
                Ce{' '}
                <strong className="text-fuchsia-700 dark:text-fuchsia-400">
                  projet
                </strong>{' '}
                mené par{' '}
                <Link
                  href="https://www.instagram.com/rafa.pgarcia"
                  className="underline hover:text-blue-500"
                  target="_blank"
                >
                  @rafa.pgarcia
                </Link>{' '}
                (et auquel{' '}
                <Link
                  href="https://linktr.ee/fabien.wheel"
                  className="underline hover:text-blue-500"
                  target="_blank"
                >
                  @Fabien.Wheel
                </Link>{' '}
                et moi participons) permet de consulter l&apos;ensemble des
                modèles du marché dans un format standardisé.
              </li>
              <li>
                C&apos;est actuellement{' '}
                <strong className="text-fuchsia-700 dark:text-fuchsia-400">
                  le meilleur outil
                </strong>{' '}
                pour comparer les modèles.
                <div className="mt-2">
                  👉{' '}
                  <Link
                    href="https://finder.eucfinder.com/fr"
                    className="underline hover:text-blue-500"
                    target="_blank"
                  >
                    Accès direct au comparateur
                  </Link>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex justify-center mt-4">
          <Link href="https://www.eucfinder.com/fr" passHref target="_blank">
            <Image
              src={EUCFinder}
              alt="EUCFinder Screenshot"
              width={500}
              height={500}
              className="rounded-lg cursor-pointer w-full h-auto max-w-[500px]"
            />
          </Link>
        </div>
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

export default Compare
