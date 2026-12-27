import Image from 'next/image'
import Link from 'next/link'

import Tableaux_tensions from '@/public/4.debuter/Entretien-risques (by cnpp).png'

const Entretien = () => {
  return (
    <>
      <p className="mb-1 text-left">
        <strong className="text-amber-900 dark:text-brown-400">
          Comme tout véhicule
        </strong>
        , la gyroroue demande un minimum d&apos;attention et un{' '}
        <strong className="text-amber-900 dark:text-brown-400">
          {' '}
          entretien régulier
        </strong>{' '}
        pour garantir sa durabilité, son bon fonctionnement… et aussi ta
        sécurité !
      </p>
      <p className="mt-1 mb-4 text-left">
        Rappel&nbsp;: pour être utilisée sur voie publique, la roue doit être{' '}
        <span className="underline">bridée à 25km/h</span>.
      </p>
      <div className="brownBlockentretien mb-1">
        <b className="flex items-start">
          <span className="mr-2">🔎</span>
          <span className="text-left">
            Prends soin de ta roue&nbsp;! Garde-la en bon état&nbsp;!
            <br />
            C&apos;est ta sécurité qui en dépend…
          </span>
        </b>
      </div>

      {/*------------------------------------*/}
      <h4 id="entretien-reflexes" className="scroll-mt-24 mt-4 mb-2">
        ➡️ Les bons réflexes
      </h4>
      <div className="sm:ml-4 md:ml-6">
        <ul className="compactlist2 mb-1">
          <li className="text-left">
            <strong className="text-amber-900 dark:text-brown-400">
              Avant chaque trajet&nbsp;:
            </strong>{' '}
            assure-toi rapidement de son bon état général, sois attentif à tout
            bruit suspect, et vérifie l&apos;usure et la pression du pneu.
          </li>
          <li className="text-left">
            <strong className="text-amber-900 dark:text-brown-400">
              Des contrôles réguliers&nbsp;:
            </strong>{' '}
            Chaque élément est essentiel. Inspecte la visserie, les pédales,
            l&apos;éclairage, la suspension (poussières, usure), la charge de la
            batterie, et le bon état de la coque (pour contrer tout risque
            d&apos;infiltration).
          </li>
        </ul>
        <p className="mb-4">
          Une batterie qui perd lentement de l&apos;autonomie, c&apos;est de
          l&apos;usure normale, pas un défaut de conformité. Une cellule
          défectueuse, un pack déséquilibré, une batterie qui gonfle ou une
          perte anormale dès les premiers mois, c&apos;est un défaut qui
          nécessite une prise en charge par la garantie.
        </p>
      </div>

      {/*------------------------------------*/}
      <h4 id="entretien-batterie" className="scroll-mt-24 mt-4 mb-2">
        🪫 Préserver la durée de vie de la batterie
      </h4>
      <div className="sm:ml-4 md:ml-6">
        <p className="mb-1">
          À ce jour, les fabricants utilisent des batteries basées sur la{' '}
          <strong className="text-amber-900 dark:text-brown-400">
            technologie lithium-ion, performante mais sensible
          </strong>{' '}
          à certaines conditions d&apos;utilisation.
        </p>
        <p className="mb-0">Quelques règles d&apos;or&nbsp;:</p>
        <ul className="compactlist2 mb-1">
          <li className="text-left">
            Évite les températures extrêmes (froid intense ou plein soleil
            prolongé).
          </li>
          <li className="text-left">
            Évite au maximum les décharges profondes (tomber à 0%).
          </li>
          <li className="text-left">
            Après un roulage intense, patiente quelques dizaines de minutes
            avant de brancher la roue pour laisser la batterie refroidir.
          </li>
          <li className="text-left">
            En cas de non-utilisation prolongée, stocke-la idéalement entre 30%
            et 70% de charge.
          </li>
          <li className="text-left">
            Vérifie régulièrement (idéalement chaque mois) son état de charge.
            Et recharge-la si nécessaire pour éviter une décharge profonde (cf.{' '}
            <Link
              href="/le-petit-dico-bonheur"
              className="underline text-amber-900 dark:text-brown-400
          hover:text-amber-700 hover:dark:text-brown-300"
            >
              Le P&apos;tit Dico du Bonheur
            </Link>
            ).
          </li>
        </ul>
      </div>
      {/*------------------------------------*/}
      <h4 id="entretien-recharge" className="scroll-mt-24 mt-4 mb-2">
        ⚠️ Recharger en toute sécurité
      </h4>
      <div className="sm:ml-4 md:ml-6">
        <ul className="compactlist2 mb-4">
          <li className="text-left">
            Utilise{' '}
            <strong className="text-amber-900 dark:text-brown-400">
              uniquement
            </strong>{' '}
            le chargeur d&apos;origine ou{' '}
            <strong className="text-amber-900 dark:text-brown-400">
              un modèle compatible{' '}
            </strong>
            avec ta roue (prise, tension et ampérage).
          </li>
          <li className="text-left">
            Débranche le chargeur une fois la charge terminée, et ne laisse pas
            la roue en charge sans surveillance.
          </li>
          <li className="text-left">
            Recharge dans un endroit dégagé, stable et à l&apos;écart de
            matériaux inflammables.
          </li>
          <li className="text-left">
            <strong className="text-amber-900 dark:text-brown-400">
              Batterie chaude ou gonflée&nbsp;? Choc important ou odeur
              suspecte&nbsp;?
            </strong>{' '}
            Ne la branche surtout pas ! <br /> Et confie-la à un professionnel
            qualifié plutôt que de tenter quoi que ce soit.
          </li>
        </ul>
      </div>

      <p className="mt-1 mb-4 text-left">
        🔎 Pour aller plus loin&nbsp;:{' '}
        <a
          href="https://www.assurance-prevention.fr/usages-dangers-batteries-lithium-ion/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-amber-900 dark:text-brown-400
          hover:text-amber-700 hover:dark:text-brown-300"
        >
          Les usages des batteries lithium-ion
        </a>{' '}
        et{' '}
        <a
          href="https://www.assurance-prevention.fr/risques-incendie-batterie-lithium-ion/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-amber-900 dark:text-brown-400
          hover:text-amber-700 hover:dark:text-brown-300"
        >
          Les risques associés
        </a>
        .
      </p>

      {/*------------------------------------*/}
      <div className="mt-6 mb-3 flex justify-center">
        <Image
          src={Tableaux_tensions}
          alt="Principaux risques des batteries"
          width={768}
          height={432}
          className="rounded-lg cursor-pointer"
        />
      </div>

      {/*------------------------------------*/}
      <div className="mt-4 brownBlockentretien">
        <b className="mb-2">
          💦 L&apos;eau s&apos;infiltre facilement partout.
          <br />
        </b>
        <b className="flex items-start">
          <span className="mr-2">⚠️</span>
          <span className="text-left">
            Les conséquences peuvent être immédiates ou à plus long terme{' '}
            <strong>
              (rouille, surchauffe, court-circuit et risque d&apos;incendie)
            </strong>
            .
          </span>
        </b>
      </div>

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
        dernière mise à jour : décembre 2026
      </p>
    </>
  )
}

export default Entretien
