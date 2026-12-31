import { ExternalLink } from 'lucide-react'

import Image from 'next/image'
import Link from 'next/link'

import Image_HighwayCode from '@/public/4.debuter/Image_code_de_la_route(light).jpg'
import Image_HighwayCode1 from '@/public/4.debuter/Image_code_de_la_route(logo-site).jpg'
import Image_HighwayCode2 from '@/public/4.debuter/Image_code_de_la_route(site).png'

const CodeRoute = () => {
  return (
    <>
      <p className="mb-4">
        Depuis le 23 octobre 2019, les gyroroues sont officiellement reconnues
        dans le Code de la Route, classées dans la{' '}
        <strong className="text-amber-950 dark:text-amber-100/80">
          catégorie Engins de Déplacement Personnel à Moteur
        </strong>{' '}
        (EDPM) qui inclut également les trottinettes&nbsp;:{' '}
        <Link
          href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000039478722/"
          target="_blank"
          className="link-style-code-de-la-route"
        >
          §6.15 du R311-1
        </Link>{' '}
        faisant référence au paragraphe 71 (en page 9) de l&apos;article 3 du{' '}
        <Link
          href="/4.debuter/CELEX_32013R0168_FR_TXT.pdf"
          target="_blank"
          className="link-style-code-de-la-route"
        >
          Règlement UE n°168/2013 du Parlement européen et du Conseil du 15
          janvier 2013
        </Link>
        .
      </p>

      <div className="mb-2 flex flex-col md:flex-row items-center">
        <aside className="md:w-3/5 space-y-4 mr-1">
          <div className="mb-1 mr-1 mt-4 space-y-6 rounded-lg border-l-4 border-stone-500 bg-gradient-to-r p-4 shadow-md transition-shadow dark:bg-slate-800 md:ml-2 md:mr-2 md:mt-0 from-taupe-200 via-stone-200 to-stone-200/80 dark:from-stone-800 dark:via-stone-700 dark:to-taupe-700">
            <h4 className="my-0">
              ❤️‍🩹 Quand on est sur la route, il ne faut jamais être trop
              pressé&nbsp;!
            </h4>
          </div>
          <p className="mb-1 mr-3">
            Par conséquent,{' '}
            <strong className="text-amber-950 dark:text-amber-100/80">
              TOUTES les règles du Code de la Route s&apos;appliquent
            </strong>{' '}
            (alcoolémie, circulation, signalisation, etc.). Et pour circuler{' '}
            <strong className="text-amber-950 dark:text-amber-100/80">
              sur voies publiques
            </strong>
            , nul besoin de plaques d&apos;immatriculation (
            <Link
              href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000039275482"
              target="_blank"
              className="link-style-code-de-la-route"
            >
              R317-14-1
            </Link>
            ), d&apos;un permis de conduire ou du Brevet de Sécurité Routière.
          </p>
        </aside>
        <aside className="md:w-2/5 text-center text-xs mt-1 mb-1">
          <Image
            src={Image_HighwayCode}
            alt="Image_HighwayCode"
            width={400}
            height={195}
            className="rounded-lg cursor-pointer shadow-md transition-shadow"
          />
        </aside>
      </div>

      <p className="mb-4">
        Il y a toutefois{' '}
        <strong className="text-amber-950 dark:text-amber-100/80">
          quelques points essentiels
        </strong>{' '}
        à connaître.
      </p>
      {/*-------------------------------------------*/}
      {/* Les règles : obligations, interdictions et disposition particulière */}
      <div
        id="code-circulation"
        className="grid scroll-mt-24 grid-cols-1 gap-4 mb-4 md:grid-cols-2"
      >
        {/* OBLIGATIONS */}
        <section
          id="code-equipement"
          className="scroll-mt-24 rounded-xl border border-emerald-300 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950/30"
        >
          <h4 className="mb-3 font-semibold text-emerald-800 dark:text-emerald-200">
            LES OBLIGATIONS
          </h4>
          <ul className="space-y-3 text-sm text-gray-800 dark:text-gray-100">
            <li className="flex items-start gap-2">
              <span aria-hidden="true" className="shrink-0 font-bold">
                ✓
              </span>
              <span>
                <span className="text-sm font-semibold text-amber-950 dark:text-amber-100/80">
                  Âge minimum : 14 ans
                </span>{' '}
                (
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048035778"
                  target="_blank"
                  className="link-style-code-de-la-route"
                >
                  §I R412-43-3
                </Link>
                ).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span aria-hidden="true" className="shrink-0 font-bold">
                ✓
              </span>
              <span>
                Emprunter les{' '}
                <span className="text-sm font-semibold text-amber-950 dark:text-amber-100/80">
                  pistes cyclables
                </span>{' '}
                si elles existent (
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048035783/"
                  target="_blank"
                  className="link-style-code-de-la-route"
                >
                  R412-43-1
                </Link>
                ).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span aria-hidden="true" className="shrink-0 font-bold">
                ✓
              </span>
              <span>
                <span className="text-sm font-semibold text-amber-950 dark:text-amber-100/80">
                  Vitesse maximale de 25 km/h
                </span>{' '}
                par construction ou par bridage (
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000039478722/"
                  target="_blank"
                  className="link-style-code-de-la-route"
                >
                  §6.15 du R311-1
                </Link>
                ,{' '}
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042266055"
                  target="_blank"
                  className="link-style-code-de-la-route"
                >
                  R317-23-1
                </Link>{' '}
                et{' '}
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000039276031"
                  target="_blank"
                  className="link-style-code-de-la-route"
                >
                  R321-4-2
                </Link>
                ).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span aria-hidden="true" className="shrink-0 font-bold">
                ✓
              </span>
              <span>
                Être équipé d&apos;
                <span className="text-sm font-semibold text-amber-950 dark:text-amber-100/80">
                  une sonnette
                </span>{' '}
                (klaxon électrique non valable{' '}
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000039277997"
                  target="_blank"
                  className="link-style-code-de-la-route whitespace-nowrap"
                >
                  R313-33
                </Link>
                ).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span aria-hidden="true" className="shrink-0 font-bold">
                ✓
              </span>
              <span>
                <span className="text-sm font-semibold text-amber-950 dark:text-amber-100/80">
                  Feux de position fixes
                </span>{' '}
                et non éblouissants&nbsp;: blanc à l&apos;avant, rouge à
                l&apos;arrière (
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042266173/"
                  target="_blank"
                  className="link-style-code-de-la-route"
                >
                  §X. R313-4
                </Link>
                ,{' '}
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042266169/"
                  target="_blank"
                  className="link-style-code-de-la-route"
                >
                  §V. R313-5
                </Link>
                ,{' '}
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042266141"
                  target="_blank"
                  className="link-style-code-de-la-route"
                >
                  §IIbis. R313-14
                </Link>
                ,{' '}
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032401362"
                  target="_blank"
                  className="link-style-code-de-la-route"
                >
                  R313-25
                </Link>
                ).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span aria-hidden="true" className="shrink-0 font-bold">
                ✓
              </span>
              <span>
                <span className="text-sm font-semibold text-amber-950 dark:text-amber-100/80">
                  Catadioptres
                </span>
                &nbsp;: blanc à l&apos;avant, rouge à l&apos;arrière, orange sur
                les côtés (
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042266173/"
                  target="_blank"
                  className="link-style-code-de-la-route"
                >
                  V. R313-18
                </Link>
                ,{' '}
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042266173/"
                  target="_blank"
                  className="link-style-code-de-la-route"
                >
                  III. R313-19
                </Link>
                ,{' '}
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042266173/"
                  target="_blank"
                  className="link-style-code-de-la-route"
                >
                  IV. R313-20
                </Link>
                ).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span aria-hidden="true" className="shrink-0 font-bold">
                ✓
              </span>
              <span>
                Porter un{' '}
                <span className="text-sm font-semibold text-amber-950 dark:text-amber-100/80">
                  équipement rétro-réfléchissant
                </span>{' '}
                lorsque la visibilité est insuffisante (
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000050678293"
                  target="_blank"
                  className="link-style-code-de-la-route"
                >
                  IV. R412-43-3
                </Link>{' '}
                et{' '}
                <Link
                  href="https://www.legifrance.gouv.fr/loda/id/JORFTEXT000042089061"
                  target="_blank"
                  className="link-style-code-de-la-route"
                >
                  arrêté du 24 juin 2020
                </Link>
                ).
              </span>
            </li>
          </ul>
        </section>

        {/* INTERDICTIONS */}
        <section className="rounded-xl border border-red-300 bg-red-50 p-4 dark:border-red-800 dark:bg-red-950/30">
          <h4 className="mb-3 font-semibold text-red-800 dark:text-red-200">
            LES INTERDICTIONS
          </h4>
          <ul className="space-y-3 text-sm text-gray-800 dark:text-gray-100">
            <li className="flex items-start gap-2">
              <span aria-hidden="true" className="shrink-0 font-bold">
                ✕
              </span>
              <span>
                Interdiction de circuler sur les{' '}
                <span className="text-sm font-semibold text-amber-950 dark:text-amber-100/80">
                  trottoirs
                </span>{' '}
                (
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048035783/"
                  target="_blank"
                  className="link-style-code-de-la-route"
                >
                  R412-43-1
                </Link>
                ).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span aria-hidden="true" className="shrink-0 font-bold">
                ✕
              </span>
              <span>
                Interdiction de circuler sur les routes où la vitesse est
                &gt;50km/h et sur les routes{' '}
                <span className="text-sm font-semibold text-amber-950 dark:text-amber-100/80">
                  hors agglomération
                </span>
                , sauf sur pistes cyclables et voies vertes (
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048035783/"
                  target="_blank"
                  className="link-style-code-de-la-route"
                >
                  R412-43-1
                </Link>
                ).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span aria-hidden="true" className="shrink-0 font-bold">
                ✕
              </span>
              <span>
                Interdiction de tenir un{' '}
                <span className="text-sm font-semibold text-amber-950 dark:text-amber-100/80">
                  téléphone en main
                </span>{' '}
                (
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000041910422/"
                  target="_blank"
                  className="link-style-code-de-la-route whitespace-nowrap"
                >
                  R412-6-1
                </Link>{' '}
                et{' '}
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000019277064/"
                  target="_blank"
                  className="link-style-code-de-la-route whitespace-nowrap"
                >
                  R412-6-2
                </Link>
                ).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span aria-hidden="true" className="shrink-0 font-bold">
                ✕
              </span>
              <span>
                Interdiction de porter des{' '}
                <span className="text-sm font-semibold text-amber-950 dark:text-amber-100/80">
                  écouteurs ou oreillettes
                </span>{' '}
                (
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000041910422"
                  target="_blank"
                  className="link-style-code-de-la-route"
                >
                  R412-6-1
                </Link>
                ).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span aria-hidden="true" className="shrink-0 font-bold">
                ✕
              </span>
              <span>
                Interdiction de{' '}
                <span className="text-sm font-semibold text-amber-950 dark:text-amber-100/80">
                  pousser ou tracter
                </span>{' '}
                une charge ou un véhicule (
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000039276191"
                  target="_blank"
                  className="link-style-code-de-la-route whitespace-nowrap"
                >
                  §I R412-43-2
                </Link>
                ).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span aria-hidden="true" className="shrink-0 font-bold">
                ✕
              </span>
              <span>
                Interdiction de{' '}
                <span className="text-sm font-semibold text-amber-950 dark:text-amber-100/80">
                  transporter un passager
                </span>{' '}
                (
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000050678293/"
                  target="_blank"
                  className="link-style-code-de-la-route"
                >
                  R412-43-3
                </Link>
                ).
              </span>
            </li>
          </ul>
        </section>
      </div>

      {/* CAS PARTICULIER */}
      <div className="mb-4 rounded-xl border border-stone-300 bg-stone-100 p-4 dark:border-stone-700 dark:bg-stone-800">
        <h4 className="mb-2 font-semibold text-gray-900 dark:text-gray-200">
          À SAVOIR : LE PANNEAU M12
        </h4>
        <p className="text-sm text-gray-800 dark:text-gray-100">
          Utilisation possible du{' '}
          <span className="text-sm font-semibold text-amber-950 dark:text-amber-100/80">
            panneau M12
          </span>{' '}
          (cf.{' '}
          <Link
            href="/le-petit-dico-bonheur"
            className="link-style-code-de-la-route"
          >
            Le P&apos;tit Dico du Bonheur
          </Link>
          ) en cédant le passage aux piétons et aux autres usagers (
          <Link
            href="https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000049319384/2024-03-24#LEGIARTI000049319384"
            target="_blank"
            className="link-style-code-de-la-route"
          >
            article 2-1 màj le 15/03/2024
          </Link>
          ).
        </p>
      </div>

      {/*-------------------------------------------*/}

      <div className="flex flex-col items-center my-4">
        <div className="w-full sm:w-4/5 md:w-2/3 lg:w-3/5 aspect-video rounded-xl shadow-md overflow-hidden">
          <iframe
            loading="lazy"
            className="w-full h-full"
            width="560"
            height="315"
            src="https://www.youtube.com/embed/UiMPp-GQyzI?si=SlJQ7dMPMuroWc3j"
            title="Tout savoir sur le décret EDPM - Bonheur sur Seine"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          ></iframe>
        </div>
        <p className="text-xs sm:text-sm italic text-gray-600 dark:text-gray-400 text-center">
          Ma vidéo complète lors de la sortie du décret en 2019…
        </p>
      </div>

      {/*-------------------------------------------*/}
      <div className="bg-gradient-to-br from-taupe-100 to-taupe-50 dark:from-taupe-900 dark:to-taupe-800   p-4 rounded-xl flex flex-col border border-stone-300 bg-stone-100 dark:border-stone-700">
        <h4
          id="code-casque"
          className="scroll-mt-24 font-semibold mb-2 text-gray-900 dark:text-gray-200"
        >
          🪖 ET LE CASQUE&nbsp;?
        </h4>
        <p className="space-y-2 text-sm flex-1 text-gray-800 dark:text-gray-100 mb-2">
          En règle générale et selon le Code de la route, le port du casque (jet
          ou intégral) n&apos;est pas obligatoire (en agglomération, sur voies
          vertes et pistes cyclables)&nbsp;: il est cependant{' '}
          <span className="text-sm font-semibold text-amber-950 dark:text-amber-100/80">
            fortement recommandé
          </span>
          .
          <br />
          Le casque et les équipements rétroréﬂéchissants ne sont obligatoires
          que sur les routes hors agglomération autorisées par dérogation (
          <Link
            href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000048035783"
            target="_blank"
            className="link-style-code-de-la-route"
          >
            R412-43-1 IV
          </Link>
          ).
        </p>
      </div>

      {/*-------------------------------------------*/}
      <div className="my-4">
        <p className="space-y-2 text-gray-800 dark:text-gray-100 mt-2 mb-2">
          <strong className="text-amber-950 dark:text-amber-100/80">
            Les protections{' '}
          </strong>{' '}
          sont importantes mais{' '}
          <strong className="text-amber-950 dark:text-amber-100/80">
            ne rendent pas invulnérable&nbsp;: la prudence reste la meilleure
            protection
          </strong>
          , bien plus efficace que n&apos;importe quel équipement.
        </p>
        <p className="space-y-2 text-gray-800 dark:text-gray-100">
          💡 Rappelons aussi que le port des protections (nombre, type, etc.)
          est un <u>choix personnel</u> également <u>lié à l&apos;usage</u>.{' '}
          <br />
          Imposer ses choix aux autres revient à accepter que d&apos;autres nous
          imposent les leurs… jusqu&apos;à remettre en cause l&apos;usage même
          de la roue électrique, trop dangereuse à leurs yeux.
        </p>
      </div>

      {/*-------------------------------------------*/}
      {/*ENCADREMENT JAUNE SUR CASQUE ET GILET JAUNE*/}
      <div className="yellowBlockcasque">
        <h4 className="font-semibold mb-1 text-gray-900 dark:text-gray-200">
          ⚠️ Attention&nbsp;:
        </h4>
        <p className="text-gray-800 dark:text-gray-100">
          Depuis le printemps2026, les ports du{' '}
          <span className="font-bold text-yellow-600 dark:text-yellow-400">
            casque
          </span>{' '}
          et du{' '}
          <span className="font-bold text-yellow-600 dark:text-yellow-400">
            gilet jaune
          </span>{' '}
          (équipement rétroréfléchissant de jour comme de nuit) deviennent{' '}
          <span className="font-bold underline text-yellow-600 dark:text-yellow-400">
            obligatoires dans certains départements
          </span>{' '}
          ou certaines communes (par arrêté préfectoral ou municipal), même si
          ce n&apos;est pas le cas au niveau national.
        </p>
        <p className="text-gray-800 dark:text-gray-100 mt-2 mb-1">
          Avant de circuler, il faut donc te renseigner sur les règles de{' '}
          <strong>ta commune </strong>
          ou de <strong>ton département </strong>(pas forcément simple 😕).
          <br />
          🪖+🦺 Pour t&apos;aider, consulte :
        </p>
        <div className="flex flex-wrap gap-1 mt-1">
          {/* Bouton 1 : La liste */}
          <Link
            href="https://www.mobilityurban.fr/casque-obligatoire-trottinette-electrique-arretes-locaux.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3 sm:py-2
           rounded-lg text-xs sm:text-sm md:text-base text-white font-medium
           bg-yellow-600 hover:bg-yellow-800
           dark:bg-yellow-700 dark:hover:bg-yellow-950
           transition-colors"
          >
            <span aria-hidden="true">📄</span>
            <span>La liste de Mobility Urban</span>
            <span aria-hidden="true" className="whitespace-nowrap">
              ↗
            </span>
          </Link>

          {/* Bouton 2 : La carte */}
          <Link
            href="https://wheelerssarthois.github.io/Groupes-EDPM/carte-arretes.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3 sm:py-2
           rounded-lg text-xs sm:text-sm md:text-base text-white font-medium
           bg-yellow-600 hover:bg-yellow-800
           dark:bg-yellow-700 dark:hover:bg-yellow-950
           transition-colors"
          >
            <span aria-hidden="true">🗺️</span>
            <span>La carte des Wheelers Sarthois</span>
            <span aria-hidden="true" className="whitespace-nowrap">
              ↗
            </span>
          </Link>
        </div>
        {/* LA VIDEO COMPLETE */}
        <div className="flex flex-col items-center mt-3">
          <div className="w-full sm:w-4/5 md:w-2/3 lg:w-3/5 aspect-video rounded-xl shadow-md overflow-hidden">
            <iframe
              loading="lazy"
              className="w-full h-full"
              width="560"
              height="315"
              src="https://www.youtube.com/embed/E7DP-DhNfts?si=zua9t8Oe9QoupBVP"
              title="Port du casque et gilet jaune pour les EDPM - Bonheur sur Seine"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            ></iframe>
          </div>
          <p className="text-xs sm:text-sm italic text-gray-700 dark:text-gray-300 text-center">
            Ma vidéo sur le port du casque et le gilet jaune…
          </p>
        </div>
      </div>

      {/************************************************ */}
      <p className="mt-6 mb-8">
        Ces dispositions peuvent paraître contraignantes, mais elles sont{' '}
        <strong className="text-amber-950 dark:text-amber-100/80">
          importantes et efficaces pour ta propre sécurité et celle des autres
        </strong>
        &nbsp;!
      </p>

      {/************************************************ */}
      <div className="mb-1 mr-1 mt-4 space-y-6 rounded-lg border-l-4 border-stone-500 bg-gradient-to-r p-4 shadow-md transition-shadow dark:bg-slate-800 md:ml-2 md:mr-2 md:mt-0 from-taupe-200 via-stone-200 to-stone-200/80 dark:from-stone-800 dark:via-stone-700 dark:to-taupe-700">
        <h4 id="code-ressources" className="scroll-mt-24">
          📢 Consulte régulièrement le{' '}
          <Link
            href="https://www.securite-routiere.gouv.fr/reglementation-liee-aux-modes-de-deplacements/reglementation-des-edpm"
            target="_blank"
            className="link-style-code-de-la-route"
          >
            site officiel de la Sécurité{' '}
            <span className="whitespace-nowrap [font-size:inherit] [font-weight:inherit]">
              Routière
              <ExternalLink
                aria-hidden="true"
                className="ml-0.5 inline-block h-3.5 w-3.5 -translate-y-px opacity-75"
              />
            </span>
          </Link>
          .
        </h4>
        <div className="mx-auto max-w-3xl rounded-lg border border-stone-300/80 bg-white/95 p-3 shadow-sm transition duration-300 hover:bg-white dark:border-stone-600 dark:bg-stone-800/90 dark:hover:bg-stone-800">
          {/* HEADER */}
          <div className="mb-2 flex flex-row items-center justify-between gap-4">
            <div className="flex-1">
              <span className="text-sm font-bold uppercase tracking-normal text-stone-600 dark:text-stone-200 sm:tracking-wide">
                Sécurité Routière
              </span>
            </div>
            <div className="shrink-0 rounded bg-white p-1 shadow-sm">
              <Link
                href="https://www.securite-routiere.gouv.fr/reglementation-liee-aux-modes-de-deplacements"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={Image_HighwayCode1}
                  alt="Logo Sécurité Routière"
                  className="w-[100px] object-contain sm:w-[140px] md:w-[160px]"
                />
              </Link>
            </div>
          </div>
          {/* TITLE */}
          <div className="text-base md:text-lg font-semibold text-gray-900 dark:text-white mt-1 mb-1">
            Réglementation des EDPM (Engins de Déplacement Personnel Motorisés)
          </div>
          {/* CORPS AVEC LIENS et IMAGE DU SITE*/}
          <div className="flex flex-col sm:flex-row items-center mb-2 gap-1">
            <div className="flex-1">
              <p className="text-xs md:text-sm text-gray-600 dark:text-gray-300">
                Trottinettes électriques, monoroues, gyropodes,
                hoverboards&nbsp;: les EDPM, comme les autres usagers, doivent
                appliquer les règles du code de la route (vitesse maximale,
                équipements, circulation et sanctions en cas d&apos;infraction)
                qui garantissent leur sécurité et celle des autres.
              </p>
            </div>
            <div className="flex-shrink-0">
              <Link
                href="https://www.securite-routiere.gouv.fr/reglementation-liee-aux-modes-de-deplacements/reglementation-des-edpm"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div
                  className="mt-2 md:mt-0 md:ml-2 bg-gray-100 p-2
              block group relative overflow-hidden rounded-md
              border border-gray-200 shadow-md hover:shadow-lg transition
              w-[180px] sm:w-[250px] aspect-[16/9]"
                >
                  {/* L'image de la page */}
                  <Image
                    src={Image_HighwayCode2}
                    alt="Aperçu du site Sécurité Routière"
                    fill
                    sizes="(max-width: 639px) 180px, 250px"
                    className="rounded-lg cursor-pointer shadow-md
                    object-cover group-hover:scale-[1.02] transition duration-300"
                  />
                  {/* Un petit effet de survol pour inviter au clic */}
                  <div
                    className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex
                  items-center justify-center transition duration-300"
                  >
                    <span className="bg-slate-700 text-white px-3 py-1 rounded-md font-medium shadow text-xs md:text-sm">
                      Visiter le site ↗
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/************************************************ */}
      <p className="text-gray-500 dark:text-gray-300 mt-4 text-xs">
        rédigé par{' '}
        <Link
          href={'https://linktr.ee/fabien.wheel'}
          passHref
          target="_blank"
          className="link-style"
        >
          Fabien.Wheel
        </Link>
        <br />
        dernière mise à jour : novembre 2026
      </p>
    </>
  )
}

export default CodeRoute
