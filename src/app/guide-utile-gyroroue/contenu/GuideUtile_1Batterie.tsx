import Image from 'next/image'
import Link from 'next/link'

import Graphique_diminution from '@/public/5.guide/BSS-Batterie - Diminution_v20250419.png'
import Tableaux_tensions from '@/public/5.guide/BSS-Batterie - Tableau-tensions_v20250419.png'
import Cellules1 from '@/public/5.guide/BSS-Batterie - cellules1.jpg'
import Cellules2 from '@/public/5.guide/BSS-Batterie - cellules2.jpg'
import jauge_simple from '@/public/5.guide/BSS-Batterie - simple.png'

const Practical_Battery = () => {
  return (
    <section className="min-w-0 space-y-4 px-2 py-5 sm:px-6 sm:py-6">
      {/*---------------------------------------*/}
      <div className="flex flex-col lg:flex-row items-center mb-2 gap-3">
        {/* TEXTE */}
        <aside className="flex-1">
          <p className="mb-2">
            En gyroroue, il est{' '}
            <strong className="text-purple-900 dark:text-purple-400">
              vital
            </strong>
            , <u>pour rouler en sécurité</u>,{' '}
            <strong className="text-purple-900 dark:text-purple-400">
              de veiller à ce que la batterie ait, <u>à tout moment</u>,
              suffisamment d&apos;énergie
            </strong>{' '}
            pour répondre à la demande du moteur.
            <br />
            Le pourcentage batterie est utile, rapide à lire, simple à
            comprendre, mais…{' '}
          </p>
          <div className="pinkBlock_batterie mb-2">
            <b className="mb-0 mt-0">
              ⚠️ On ne sollicite <u>pas</u>&thinsp;(accélération, freinage,
              vitesse, etc.) sa roue de la même manière à 100%, 50%, ou 20% de
              batterie…
            </b>
          </div>
          <p className="mb-2 text-left">
            Si le moteur demande plus d&apos;énergie que ne peut en fournir la
            batterie, la roue sera sans énergie&nbsp;et… ce sera la chute&nbsp;!
          </p>
        </aside>
        {/* LOGO */}
        <aside className="flex-shrink-0">
          <div
            className="rounded-2xl
                          bg-gray-100 dark:bg-gray-800
                          p-2 shadow-sm"
          >
            <Image
              src={jauge_simple}
              alt="Assemblage d'une batterie lithium-ion"
              className="rounded-lg w-full object-cover shadow-sm
                            min-w-[90px] max-w-[400px]"
              priority={false}
            />
          </div>
        </aside>
      </div>
      {/*---------------------------------------*/}
      <p className="mb-2 text-left">
        Fais donc{' '}
        <Link
          href="/debuter-gyroroue#bonsens"
          className="underline  font-bold text-purple-900 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300"
        >
          <i>preuve de bon sens</i>
        </Link>
        &nbsp;: ne va pas au-delà des limites de la roue (de son moteur et/ou de
        sa batterie).
        <br />
        Respecte le tilt-back et ne désactive jamais les{' '}
        <i>&ldquo;bips&rdquo;</i>.
        <br />
        Pour cela, l&apos;indicateur le plus utilisé est le P.W.M. (pour en
        savoir plus sur le PWM, consulte{' '}
        <Link
          href="/le-petit-dico-bonheur"
          className="underline hover:text-purple-800 dark:hover:text-purple-300 font-semibold text-black dark:text-white"
        >
          Le P&apos;tit Dico du Bonheur
        </Link>
        ).
      </p>
      {/*---------------------------------------*/}
      {/*----------- En quelques mot -----------*/}
      {/*---------------------------------------*/}
      <h3 id="guide-batterie-fonction" className="mt-4 mb-2 scroll-mt-40">
        ➡️ Fonctionnement
      </h3>
      <div className="ml-4 md:ml-6 lg:ml-8">
        <div className="mb-4 mt-4 rounded-lg bg-purple-100 p-4 shadow-md transition-shadow dark:bg-purple-950 md:ml-2 md:mr-2 md:mt-0">
          <p className="mt-0 mb-0 font-bold">
            {' '}
            Ce qu&apos;il faut savoir&nbsp;:
          </p>
          <p>
            🔸 Les batteries des gyroroues sont à ce jour{' '}
            <strong className="text-purple-900 dark:text-purple-400">
              composées de cellules{' '}
            </strong>{' '}
            lithium-ion (pour en savoir plus sur les cellules, consulte{' '}
            <Link
              href="/le-petit-dico-bonheur"
              className="underline hover:text-purple-800 dark:hover:text-purple-300 font-semibold text-black dark:text-white"
            >
              Le P&apos;tit Dico du Bonheur
            </Link>
            ).
            <br />
            🔸 La batterie a une tension min et une tension max de
            fonctionnement (exples&nbsp;: 84.0v, 100.8v, 126v, 151.2v…). Sortir
            de cette{' '}
            <strong className="text-purple-900 dark:text-purple-400">
              plage de fonctionnement{' '}
            </strong>{' '}
            risque d&apos;abîmer les cellules (cf. la partie{' '}
            <Link
              className="underline hover:text-purple-800 dark:hover:text-purple-300 font-semibold text-black dark:text-white"
              href="/debuter-gyroroue#entretien"
            >
              Entretien
            </Link>
            ).
            <br />
            🔸 Le{' '}
            <strong className="text-purple-900 dark:text-purple-400">
              BMS
            </strong>{' '}
            (
            <strong className="text-purple-900 dark:text-purple-400">
              Battery Management System
            </strong>
            ) gère les cellules et mesure en temps réel la tension (qui diminue
            au fur et à mesure de l&apos;utilisation).
            <br />
            🔸 C&apos;est un calcul qui convertit cette tension instantanée en
            un pourcentage approximatif (de 100% à 0%). <br />
          </p>
        </div>
        <div className="mb-2 flex flex-col md:flex-row gap-4 items-center">
          <aside className="md:w-3/5">
            <p className="text-left ml-2">
              🔋&nbsp;100%&nbsp;: la tension maximale. <br />
              🪫&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;0%&nbsp;: la tension minimum.{' '}
              <br />
              🤔 Entre les 2&nbsp;? Le fabricant décide de la manière dont le %
              évolue, ainsi que des tensions max/min (pour avoir une{' '}
              <strong className="text-purple-900 dark:text-purple-400">
                marge de sécurité
              </strong>{' '}
              et ne pas abîmer les cellules de la batterie). <br />
              La diminution du % peut prendre une forme&nbsp;:
              <br />
              <span className="mt-0 mb-0 text-sm">
                &emsp;&bull;&ensp;Linéaire (diminution régulière, en même temps
                que la tension).
                <br />
                &emsp;&bull;&ensp;Convexe (diminution lente au début, puis
                rapide en fin de batterie).
                <br />
                &emsp;&bull;&ensp;Concave (diminution rapide au début, puis
                lente en fin de batterie).
              </span>
              <br />
            </p>
            <p className="text-left mt-2 ml-2">
              Il faut aussi garder à l&apos;esprit que{' '}
              <strong className="text-purple-900 dark:text-purple-400">
                la tension, elle non plus, ne diminue pas de manière linéaire
              </strong>{' '}
              avec la distance parcouru&nbsp;!
            </p>
          </aside>
          <aside className="w-4/5 md:w-2/5 text-center text-xs mb-0">
            <Link href={Graphique_diminution.src} passHref target="_blank">
              <Image
                src={Graphique_diminution}
                alt="Graphique_diminution"
                width={632}
                height={472}
                className="rounded-lg cursor-pointer shadow-md transition-shadow mb-1"
              />
            </Link>
            Le graphique ci-dessus illustre ce phénomène
            <br />
            <i> (volontairement exagéré)</i>.
          </aside>
        </div>
        <p className="text-left mt-4 mb-2">
          Je t&apos;explique dans cette vidéo l&apos;architecture d&apos;un pack
          batterie composé de cellules lithium-ion, la différence entre
          pourcentage et tension, et comment nos roues gèrent leur énergie pour
          assurer notre sécurité.
        </p>
      </div>
      <div className="flex flex-col items-center mb-6">
        <div className="sm:w-4/5 md:w-3/4 lg:w-5/6 aspect-video rounded-xl shadow-md overflow-hidden">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/-pTtcu3SqbI?si=K0c_wy7f4ARzHMbi"
            title="Comment fonctionnent nos packs batteries ? - Bonheur sur Seine"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          ></iframe>
        </div>
        <p className="max-w-4xl text-xs sm:text-sm italic text-gray-600 dark:text-gray-400 text-center">
          Une introduction simple pour comprendre les packs batteries&nbsp;:
          tension, ampérage, association en série ou parallèle…
        </p>
      </div>
      {/*---------------------------------------*/}
      {/*----------- Tension minimale ----------*/}
      {/*---------------------------------------*/}
      <h3 className="mt-4 mb-2 scroll-mt-40" id="guide-batterie-tension-min">
        ➡️ Autonomie et tension minimale
      </h3>
      <div className="ml-4 md:ml-6 lg:ml-8">
        <div className="mb-4 mt-4 rounded-lg border-l-4 border-purple-500 bg-purple-100 p-4 shadow-md transition-shadow dark:border-purple-400 dark:bg-purple-950 md:ml-2 md:mr-2 md:mt-0">
          <p className="mb-0 mt-0">
            ⚡ Avec un moteur électrique,{' '}
            <strong className="text-purple-900 dark:text-purple-400">
              l&apos;autonomie réelle n&apos;est pas une donnée absolue.
            </strong>
          </p>
          <p>
            Elle dépend de nombreux paramètres&nbsp;:{' '}
            <i>
              poids du wheeler, accélérations, vitesse, pression et type de
              pneu, vent, température ambiante, terrain, profil et nature du
              trajet…
            </i>
          </p>
        </div>
        {/*---------------------------------------*/}
        <p className="text-left mb-2">
          Certains préfèrent{' '}
          <strong className="text-purple-900 dark:text-purple-400">
            surveiller directement la tension{' '}
          </strong>
          pour connaitre l&apos;état de la batterie.
          <br />
          Voici quelques valeurs utiles pour décider dans quelle mesure
          solliciter la roue&nbsp;:
        </p>

        <div className="mt-0">
          <div className="mx-auto justify-center">
            <Link href={Tableaux_tensions.src} passHref target="_blank">
              <Image
                src={Tableaux_tensions}
                alt="Tableaux des tensions"
                className="rounded-lg cursor-pointer shadow-md transition-shadow"
              />
            </Link>
            <p className="text-left text-gray-600 dark:text-gray-400 mt-1 mb-4 text-sm mx-0">
              Attention, il s&apos;agit de <u>données théoriques</u>
              &thinsp;soumises à l&apos;algorithme du fabricant et aux modèles
              des cellules qui feront varier ces données.
            </p>
          </div>
        </div>
      </div>
      {/*---------------------------------------*/}
      {/*----------- type de cellule -----------*/}
      {/*---------------------------------------*/}
      <h3 id="guide-batterie-cellules" className="mt-6 mb-2 scroll-mt-40">
        ➡️ Et le type de cellule&nbsp;?
      </h3>
      <div className="ml-4 md:ml-6 lg:ml-8">
        <div className="flex flex-col sm:flex-row items-center mb-2 gap-1">
          {/* TEXTE */}
          <aside className="flex-1">
            <p className="mb-0">
              On entend souvent parler des modèles de cellule (
              <i>Samsung 50S, 50E, 50GB, Molicel P42A, LG M50LT, etc.</i>) comme
              s&apos;il s&apos;agissait d&apos;un critère décisif pour une roue
              plus performante, plus durable, plus sûre ou avec plus
              d&apos;autonomie.
              <br />
              D&apos;ailleurs, les fabricants proposent parfois plusieurs choix.
              Et s&apos;il est normal de vouloir le meilleur pour sa roue, les{' '}
              <strong className="text-purple-900 dark:text-purple-400">
                fabricants utilisent{' '}
              </strong>
              ce qui se fait de mieux&nbsp;:{' '}
              <strong className="text-purple-900 dark:text-purple-400">
                la technologie lithium-ion{' '}
              </strong>
              présente beaucoup d&apos;avantages et est déjà très optimisée.
            </p>
          </aside>
          {/* LOGO */}
          <aside className="flex-shrink-0">
            <div
              className="rounded-2xl
                          bg-gray-100 dark:bg-gray-800
                          p-2 shadow-sm"
            >
              <Image
                src={Cellules1}
                alt="Cellules lithium-ion cylindriques"
                className="rounded-lg  shadow-sm w-auto object-contain
                            min-w-[90px] max-w-[180px]"
                priority={false}
              />
            </div>
          </aside>
        </div>
        <p className="mb-2">
          Les cellules lithium-ion ne sont pas toutes identiques. Les
          différences reposent notamment sur la conception des électrodes, la
          chimie et la résistance interne, qui influencent les pertes thermiques
          et la chute de tension sous forte sollicitation. On distingue
          généralement 2 grandes familles&nbsp;:
          <br />
          🔹 les cellules orientées capacité (pour maximiser l&apos;autonomie).
          <br />
          🔹 les cellules orientées puissance (capables de mieux supporter les
          forts appels de courant, avec moins de chute de tension et moins
          d&apos;échauffement).
        </p>
        <p className="mb-0">
          Bien que le choix ait une importance technique indéniable (densité
          énergétique, cycles de recharge, capacité de décharge, stabilité
          thermique, etc.), son{' '}
          <strong className="text-purple-900 dark:text-purple-400">
            impact reste relatif{' '}
          </strong>
          dans l&apos;usage quotidien&nbsp;:
        </p>
        <ul className="compactlist2 mb-2">
          <li>
            Le marketing met souvent en avant les cellules mais un “bon type” de
            cellule ne suffit pas à lui seul à rendre une roue fiable ou
            performante si le reste est négligé.
          </li>
          <li>
            Une{' '}
            <strong className="text-purple-900 dark:text-purple-400">
              batterie bien conçue
            </strong>{' '}
            passe surtout par un assemblage solide et hermétique, et une bonne
            gestion thermique (capteurs et dissipation).
          </li>
          <li>
            Dans la pratique, il est{' '}
            <strong className="text-purple-900 dark:text-purple-400">
              impossible de ressentir une différence nette
            </strong>{' '}
            entre 2 types de cellules. Les différences se mesurent en
            laboratoire.
          </li>
        </ul>
        <div className="flex flex-col sm:flex-row items-center mb-6 gap-1">
          {/* TEXTE */}
          <aside className="flex-1">
            <p className="mb-2">
              👉{' '}
              <strong className="text-purple-900 dark:text-purple-400">
                En résumé
              </strong>
              , le modèle de cellule est un paramètre à considérer, mais à
              replacer dans son contexte.
            </p>
            <p className="">
              C&apos;est surtout la façon d&apos;utiliser la batterie qui
              impactera les performances et leur durée de vie (
              <Link
                className="underline text-purple-900 dark:text-purple-400  hover:text-purple-800 dark:hover:text-purple-300 font-semibold"
                href="/debuter-gyroroue#entretien"
              >
                éviter les décharges profondes
              </Link>
              ,{' '}
              <Link
                className="underline text-purple-900 dark:text-purple-400  hover:text-purple-800 dark:hover:text-purple-300 font-semibold"
                href="/debuter-gyroroue#entretien"
              >
                le stockage prolongé batterie pleine
              </Link>
              ,{' '}
              <Link
                className="underline text-purple-900 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-semibold"
                href="/debuter-gyroroue#entretien"
              >
                les températures extrêmes
              </Link>
              , etc.)
            </p>
          </aside>
          {/* LOGO */}
          <aside className="flex-shrink-0">
            <div
              className="rounded-2xl
                          bg-gray-100 dark:bg-gray-800
                          p-2 shadow-sm"
            >
              <Image
                src={Cellules2}
                alt="Assemblage d'une batterie lithium-ion"
                className="rounded-lg w-full object-cover shadow-sm
                            min-w-[90px] max-w-[250px]"
                priority={false}
              />
            </div>
          </aside>
        </div>
      </div>
      {/*---------------------------------------*/}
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
        dernière mise à jour : mai 2026
      </p>
    </section>
  )
}

export default Practical_Battery
