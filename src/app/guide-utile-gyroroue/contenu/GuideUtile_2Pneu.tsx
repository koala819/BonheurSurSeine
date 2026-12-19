import Link from 'next/link'

import ImageAgrandissable from './ImageAgrandissable'

import Les3pneus from '@/public/4.guide/Pneus1_les_structures.jpg'
import Jantes from '@/public/4.guide/Pneus2_les jantes_toutes.jpg'

const Pneu = () => {
  return (
    <section className="min-w-0 space-y-4 px-2 py-5 sm:px-6 sm:py-6">
      {/*------------------INTRO----------------------------------------*/}
      <div className="mb-4 mt-4 rounded-lg border-l-4 border-[#783e19] bg-brown-100 p-4 shadow-md transition-shadow dark:border-brown-300 dark:bg-brown-800 md:ml-2 md:mr-2 md:mt-0">
        <p className="mb-2 font-semibold">
          💡 Sur une roue électrique, il n&apos;y a{' '}
          <span className="text-amber-900 dark:text-brown-200">
            qu&apos;un seul point de contact avec le sol
          </span>
          &nbsp;: ton pneu fait tout&nbsp;!
        </p>
        <p>
          <i>
            Confort, glisse, autonomie, maniabilité, sensibilité aux
            dévers&hellip;{' '}
          </i>
          <br />
          Il{' '}
          <strong className="text-amber-900 dark:text-brown-200">
            influence énormément tes sensations{' '}
          </strong>{' '}
          et le comportement de la machine. D&apos;où l&apos;importance de bien
          le choisir, le contrôler et le gonfler correctement.
        </p>
      </div>
      <p className="mb-2">
        Le choix du pneu est un paramètre à considérer sérieusement. <br />
        C&apos;est pourquoi, sur certains modèles, les fabricants proposent au
        choix plusieurs types de pneu.
      </p>
      {/*---------------------------------------------------------------*/}
      {/*------------------TYPES----------------------------------------*/}

      <h3 id="guide-pneu-types" className="mt-6 mb-2 scroll-mt-40">
        ➡️ Les types de pneus&nbsp;?
      </h3>
      <p className="mt-2">
        Techniquement, il existe 2 grandes familles de pneus et plusieurs façons
        de lire leur taille&nbsp;:
      </p>
      {/* Les 2 blocs en grid */}
      <div className="mb-2 md:mb-4">
        <div className="grid gap-2 md:gap-4 lg:grid-cols-2 mb-4">
          {/* CONCEPTION TUBETYPE (LOGIQUE VÉLO) */}
          <div
            className="bg-brown-50 dark:bg-brown-800 px-3 py-3 rounded-xl
                             shadow-md hover:shadow-lg transition-shadow
                           dark:shadow-neutral-900 dark:hover:shadow-neutral-950
                             flex flex-col h-full border-t-4 border-[#783e19] dark:border-brown-300"
          >
            <div className="flex items-center justify-between mb-2">
              <h5 className="font-semibold flex items-center gap-1">
                🛞 Standard Tubetype
              </h5>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                avec chambre à air
              </span>
            </div>
            <div>
              <p className="text-sm flex-grow">
                Pneus équipés d&apos;une{' '}
                <strong className="text-amber-900 dark:text-brown-200">
                  chambre à air
                </strong>
                &nbsp;: simples, légers et économiques.
                <br />
                On les trouve généralement sur les vélos.
                <br />
                Leur taille (exprimée en pouces) correspond au{' '}
                <strong className="text-amber-900 dark:text-brown-200">
                  diamètre extérieur du pneu
                </strong>{' '}
                gonflé et à la{' '}
                <strong className="text-amber-900 dark:text-brown-200">
                  largeur du pneu
                </strong>
                .
              </p>
              <div className="mt-2 text-sm bg-black/5 dark:bg-[#2b1d17] p-2 rounded-lg">
                <span className="font-mono text-xs uppercase tracking-wider block text-[#783e19] dark:text-brown-300 mb-0.5">
                  Notation type Vélo&nbsp;:
                </span>
                <i className="font-semibold text-neutral-800 dark:text-neutral-200">
                  18&quot;x2.5&quot;
                </i>
                <div className="mt-1 pl-2 text-xs border-l-2 border-brown-700 dark:border-brown-300 text-neutral-800 dark:text-neutral-200">
                  • <b>18&quot;</b> : diamètre extérieur total de la roue
                  <br />• <b>2.5&quot;</b> : largeur du pneu
                </div>
              </div>
            </div>
          </div>

          {/* CONCEPTION TUBELESS (LOGIQUE SCOOTER / MOTO) */}
          <div
            className="bg-brown-50 dark:bg-brown-800 px-3 py-3 rounded-xl
                             shadow-md hover:shadow-lg transition-shadow
                           dark:shadow-neutral-900 dark:hover:shadow-neutral-950
                             flex flex-col h-full border-t-4 border-[#783e19] dark:border-brown-300"
          >
            <div className="flex items-center justify-between mb-2">
              <h5 className="font-semibold flex items-center gap-1">
                🛞 Standard Tubeless
              </h5>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                Sans chambre à air
              </span>
            </div>
            <p className="text-sm flex-grow">
              Pneus étanches{' '}
              <strong className="text-amber-900 dark:text-brown-200">
                sans chambre à air
              </strong>
              &nbsp;: plus résistants aux crevaisons mais plus lourds et au
              montage plus technique.
              <br /> On les trouve généralement sur les scooters.
              <br />
              Leur taille correspond à la{' '}
              <strong className="text-amber-900 dark:text-brown-200">
                largeur du pneu
              </strong>{' '}
              et au{' '}
              <strong className="text-amber-900 dark:text-brown-200">
                diamètre de la jante
              </strong>
              .
            </p>
            <div className="mt-2 text-sm bg-black/5 dark:bg-[#2b1d17] p-2 rounded-lg space-y-2">
              <div>
                <span className="font-mono text-xs uppercase tracking-wider block text-[#783e19] dark:text-brown-300 mb-0.5">
                  Notation type Scooter&nbsp;:
                </span>
                <i className="font-semibold text-neutral-800 dark:text-neutral-200">
                  2.5&quot;-14&quot;
                </i>
                <span className=" text-xs text-neutral-800 dark:text-neutral-200 mb-0.5">
                  &nbsp;(en pouces)
                </span>
                <div className="mt-1 pl-2 text-xs border-l-2 border-brown-700 dark:border-brown-300 text-neutral-800 dark:text-neutral-200">
                  • <b>2.5&quot;</b> : largeur du pneu
                  <br />• <b>14&quot;</b> : diamètre de la jante
                </div>
              </div>
              <div className="border-t border-black/10 dark:border-white/10 pt-1">
                <i className="font-semibold text-neutral-800 dark:text-neutral-200">
                  80/90-14
                </i>{' '}
                <span className=" text-xs text-neutral-800 dark:text-neutral-200 mb-0.5">
                  &nbsp;(en millimètres)
                </span>
                <div className="mt-1 pl-2 text-xs border-l-2 border-brown-700 dark:border-brown-300 text-neutral-800 dark:text-neutral-200">
                  • <b>80</b> : largeur du pneu (mm)
                  <br />• <b>90</b> : hauteur du flanc (en %) = 90% de 80
                  (≈72mm)
                  <br />• <b>14</b> : diamètre de la jante (pouces)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ul className="compactlist mb-2">
        Deux particularités dans le monde des gyroroues&nbsp;:
        <li>
          La valve est très souvent{' '}
          <strong className="text-amber-900 dark:text-brown-200">coudée</strong>{' '}
          afin de faciliter l&apos;accès et le gonflage.
        </li>
        <li>
          Les tailles des gyroroues (14&quot;, 16&quot;, 18&quot;, 20&quot;,
          22&quot;) se basent sur le diamètre extérieur du pneu (roue complète),
          comme pour les pneus vélo.
        </li>
      </ul>
      {/*---------------------------------------------------------------*/}
      <div className="relative max-w-4xl mx-auto order-first md:order-last">
        <ImageAgrandissable
          src={Les3pneus}
          alt="Les différentes structures de pneus"
          className="w-full max-w-3xl mx-auto rounded-2xl object-cover object-center shadow-md hover:shadow-lg dark:shadow-slate-600"
        />
      </div>
      {/*---------------------------------------------------------------*/}
      <p className="mt-4">Il existe 3 grandes catégories&nbsp;:</p>
      <ul className="compactlist2 mb-0">
        <li>
          <strong className="text-amber-900 dark:text-brown-200">
            Route / Street{' '}
          </strong>
          (<i>slick</i>)&nbsp;: structure et surface lisses.
          <br />
          Avantages&nbsp;: stabilité, silence, gain d&apos;autonomie si
          correctement gonflé.
          <br />
          Inconvénients&nbsp;: adhérence limitée sur terrain humide ou meuble.
        </li>
        <li>
          <strong className="text-amber-900 dark:text-brown-200">
            Tout-terrain / Off-road{' '}
          </strong>
          (<i>cramponné</i>)&nbsp;: structure et reliefs marqués.
          <br />
          Avantages&nbsp;: meilleure accroche sur terre, gravier, herbe, boue.
          <br />
          Inconvénients&nbsp;: bruit, vibrations, moins d&apos;autonomie.
        </li>
        <li>
          <strong className="text-amber-900 dark:text-brown-200">
            Hybride / Mixte{' '}
          </strong>
          (<i>semi-cramponné</i>)&nbsp;: <br />
          Avantages&nbsp;: très bon compromis pour la ville et les chemins.
          <br />
          Inconvénients&nbsp;: mauvais nulle part, mais aussi excellent nulle
          part.
          <br />
          Dans la pratique, ils sont les plus polyvalents.
        </li>
      </ul>

      <p className="mt-3">
        Comme en voiture ou en moto où, par exemple, on n&apos;utilise pas des
        pneus neige toute l&apos;année, chaque type de pneu correspond à un
        usage.
      </p>
      <p className="mb-6">
        👉 Le{' '}
        <strong className="text-amber-900 dark:text-brown-200">
          choix du pneu dépend donc de l&apos;usage
        </strong>
        &nbsp;: inutile d&apos;imposer son choix ou sa préférence aux
        autres&nbsp;!
      </p>

      {/*---------------------------------------------------------------*/}
      {/*------------------ PRESSION -----------------------------------*/}
      <h3 className="mt-6 mb-2 scroll-mt-40" id="guide-pneu-pression">
        ➡️ Pression : un réglage clé
      </h3>
      <div className="mt-3 mb-3">
        <p className="">
          Les indications sur les pneus ne sont pas toujours simples à lire, et
          avant tout pensées pour des véhicules à au moins 2 roues&nbsp;: on ne
          sait donc pas forcément comment les interpréter.
        </p>{' '}
        <p className="">
          Or, la pression du pneu influence la sécurité, le confort et
          l&apos;autonomie.
        </p>
        <p className="mt-2">
          La pression du pneu{' '}
          <strong className="text-amber-900 dark:text-brown-200">
            dépendra principalement du poids du wheeler et de la taille de la
            roue (14&quot;, 16&quot;, 18&quot;, 20&quot;)
          </strong>
          . Elle peut être exprimée&nbsp;:
        </p>
        <ul className="compactlist2">
          <li>soit en bar</li>
          <li>soit en psi (unité anglo-saxonne 14,5psi &asymp; 1bar)</li>
        </ul>
      </div>
      <div className="mb-2 mt-0 space-y-0 rounded-lg border-l-4 border-[#783e19] bg-brown-100 p-4 shadow-md transition-shadow dark:border-brown-300 dark:bg-brown-800 md:ml-2 md:mr-2 md:mt-0">
        <b className="mb-0 mt-0">
          ⚠️ Sous-gonfler son pneu (&lt;2 bars), c&apos;est prendre le risque
          d&apos;abîmer la jante…
          <br />
        </b>
        Vérifie régulièrement la pression du pneu (toutes les 3-4 semaines).
      </div>
      <div className="relative max-w-4xl mx-auto order-first md:order-last">
        <ImageAgrandissable
          src={Jantes}
          alt="Jantes abîmées"
          className="w-full max-w-lg mx-auto rounded-2xl object-cover object-center shadow-md hover:shadow-lg dark:shadow-slate-600"
        />
      </div>

      {/*----------------------- repères pratiques -----------------------------*/}
      <div>
        <p className="font-semibold mt-3 text-amber-900 dark:text-brown-200">
          🔍 Quelques repères pratiques&nbsp;:
        </p>
        <ul className="mb-0 list-none pl-5 [&>li]:relative [&>li]:pl-4 [&>li::before]:content-['➤'] [&>li::before]:absolute [&>li::before]:left-0">
          {' '}
          <li>
            &nbsp;Une pression faible apportera plus de confort et de grip, mais
            réduira l&apos;autonomie.
          </li>
          <li>
            &nbsp;Une pression élevée augmentera l&apos;autonomie, mais
            diminuera le confort.
          </li>
          <li>
            &nbsp;Plus le poids du wheeler est important, et plus la pression
            doit être élevée.
          </li>
          <li>
            &nbsp;Plus la roue est petite, et plus la pression doit être élevée.
          </li>
        </ul>
      </div>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 sm:hidden">
        Fais défiler le tableau horizontalement pour voir toutes les colonnes.
      </p>
      <div
        className="mt-2 overflow-x-auto"
        role="region"
        aria-label="Tableau des pressions recommandées"
        tabIndex={0}
      >
        <table className="mx-auto w-full min-w-[32rem] max-w-2xl table-auto border-collapse border border-gray-600 dark:border-gray-300 text-sm">
          <thead>
            <tr className="bg-brown-200 dark:bg-brown-700">
              <th className="border border-gray-600 dark:border-gray-300 px-3 py-2">
                Poids
              </th>
              <th className="border border-gray-600 dark:border-gray-300 px-3 py-2">
                14-16&quot;
              </th>
              <th className="border border-gray-600 dark:border-gray-300 px-3 py-2">
                18&quot;
              </th>
              <th className="border border-gray-600 dark:border-gray-300 px-3 py-2">
                20&quot;
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border font-bold border-gray-600 dark:border-gray-300 px-2 py-2 bg-brown-200 dark:bg-brown-700">
                &lt; 70 kg
              </td>
              <td className="border text-center border-gray-600 dark:border-gray-300 px-2 py-2">
                2.3 &ndash; 2.6 bars
                <br />
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  (33 &ndash; 38 psi)
                </span>
              </td>
              <td className="border text-center border-gray-600 dark:border-gray-300 px-2 py-2">
                2.0 &ndash; 2.4 bars
                <br />
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  (29 &ndash; 35 psi)
                </span>
              </td>
              <td className="border text-center border-gray-600 dark:border-gray-300 px-2 py-2">
                1.8 &ndash; 2.2 bars
                <br />
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  (26 &ndash; 32 psi)
                </span>
              </td>
            </tr>

            <tr>
              <td className="border font-bold border-gray-600 dark:border-gray-300 px-2 py-2 bg-brown-200 dark:bg-brown-700">
                70 &ndash; 90 kg
              </td>
              <td className="border text-center border-gray-600 dark:border-gray-300 px-2 py-2">
                2.6 &ndash; 3.0 bars
                <br />
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  (38 &ndash; 44 psi)
                </span>
              </td>
              <td className="border text-center border-gray-600 dark:border-gray-300 px-2 py-2">
                2.3 &ndash; 2.8 bars
                <br />
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  (33 &ndash; 41 psi)
                </span>
              </td>
              <td className="border text-center border-gray-600 dark:border-gray-300 px-2 py-2">
                2.0 &ndash; 2.5 bars
                <br />
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  (29 &ndash; 36 psi)
                </span>
              </td>
            </tr>

            <tr>
              <td className="border font-bold border-gray-600 dark:border-gray-300 px-2 py-2 bg-brown-200 dark:bg-brown-700">
                &gt; 90 kg
              </td>
              <td className="border text-center border-gray-600 dark:border-gray-300 px-2 py-2">
                2.8 &ndash; 3.4 bars
                <br />
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  (41 &ndash; 49 psi)
                </span>
              </td>
              <td className="border text-center border-gray-600 dark:border-gray-300 px-2 py-2">
                2.6 &ndash; 3.2 bars
                <br />
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  (38 &ndash; 46 psi)
                </span>
              </td>
              <td className="border text-center border-gray-600 dark:border-gray-300 px-2 py-2">
                2.3 &ndash; 2.8 bars
                <br />
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  (33 &ndash; 41 psi)
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div>
        <p className="pl-5 font-semibold mt-2 text-amber-900 dark:text-brown-200">
          N&apos;hésite pas à tester plusieurs pressions pour trouver ton
          équilibre&nbsp;!
        </p>
        <p className="pl-5 text-gray-600 dark:text-gray-400 text-sm">
          Ces valeurs sont des repères issus de retours d&apos;expérience. Elles{' '}
          <u>restent indicatives</u> et doivent être ajustées en fonction des
          éventuelles recommandations des fabricants (en cas de doute,
          privilégier une pression légèrement plus élevée plutôt que trop
          faible).
        </p>
      </div>

      {/*---------------------------------------------------------------*/}
      {/*------------------ENTRETIEN -----------------------------------*/}
      <h3 id="guide-pneu-changement" className="mt-6 mb-2 scroll-mt-40">
        ➡️ Entretenir et changer son pneu
      </h3>
      <div className="mb-2 mt-0 space-y-0 rounded-lg border-l-4 border-[#783e19] bg-brown-100 p-4 shadow-md transition-shadow dark:border-brown-300 dark:bg-brown-800 md:ml-2 md:mr-2 md:mt-0">
        <b className="mb-0 mt-0">
          ⚠️ Un pneu usé = moins d&apos;adhérence + risque de chute.
        </b>
      </div>
      <p className="">
        Inspecte régulièrement les signes visuels d&apos;usure&nbsp;:
      </p>
      <ul className="compactlist2 mb-2">
        <li>Coupures, traces de clous, micro-fissures…</li>
        <li>Bande centrale lisse, perte d&apos;adhérence notable…</li>
      </ul>
      <p className="">
        <b>Usure et durée de vie&nbsp;: </b>en moyenne, 6&nbsp;000 à
        8&nbsp;000&nbsp;km (variable selon la conduite, le poids, le terrain…).
      </p>
      {/*---------------------------------------------------------------*/}
      {/*---------------------------------------------------------------*/}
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

export default Pneu
