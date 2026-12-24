import Image from 'next/image'
import Link from 'next/link'

import eucone from '@/public/4.guide/EUC.ONE app-logo.png'
import rudy from '@/public/4.guide/RudyTech logo.png'

const Practical_Vrac = () => {
  return (
    <section className="min-w-0 px-2 py-5 sm:px-6 sm:py-6">
      {/*--------------------------------------------------------*/}
      {/*                       BLOC 1                           */}
      {/*--------------------------------------------------------*/}

      {/*--------------------------------------------------------*/}
      {/*                       BLOC 2                           */}
      {/*--------------------------------------------------------*/}
      <div className="mt-O scroll-mt-40" id="guide-vrac-eucone">
        <h3 className="mt-2 mb-2 flex items-center gap-2 justify-between">
          ➡️ Estimer ton autonomie
          <Link
            href="https://www.euc.one/calculator"
            target="_blank"
            className="link-style"
          >
            <Image
              src={eucone}
              alt="logo_EUCONE"
              className="p-1 border rounded-lg bg-black cursor-pointer max-w-[70px] max-h-[40px]"
            />
          </Link>
        </h3>
        <p className="ml-6">
          Le site ❇️
          <Link
            href="https://www.euc.one/calculator"
            target="_blank"
            className="link-style"
          >
            &nbsp;<b>Euc.one</b>&nbsp;
          </Link>
          ❇️ propose de jouer avec tous les paramètres impactant
          l&apos;autonomie.
          <br />
          Tu peux donc estimer au mieux ton autonomie avec ta roue.
          <br />
          🙏 Merci à eux pour ce magnifique projet .
        </p>
      </div>
      {/*--------------------------------------------------------*/}
      {/*                       BLOC 3                           */}
      {/*--------------------------------------------------------*/}
      <div className="mt-8 scroll-mt-40" id="guide-vrac-iqlight">
        <h3 className="mt-2 mb-2 flex items-center gap-2 justify-between">
          ➡️ Mode d&apos;emploi IQlight V2
          <Link
            href="https://rudy-tech.pl/en/15-iqlight"
            target="_blank"
            className="link-style"
          >
            <Image
              src={rudy}
              alt="logo_rudy"
              className="p-1 border border-black rounded-lg cursor-pointer max-w-[70px] max-h-[40px]"
            />
          </Link>
        </h3>
        <p className="ml-6">
          Voici la version française du mode d&apos;emploi (
          <i>traduite par mes soins</i>) du magnifique{' '}
          <Link
            href="https://rudy-tech.pl/en/15-iqlight"
            target="_blank"
            className="link-style"
          >
            phare auto-inclinable IQlight V2
          </Link>{' '}
          de Rudy Tech.
          <br /> Je t&apos;en parlais en mars 2025 dans{' '}
          <Link
            href="https://youtu.be/zWsGDzFLqHo"
            target="_blank"
            className="link-style"
          >
            cette vidéo
          </Link>
          &nbsp;🎥.
          <br />
          Le PDF est disponible ❇️
          <Link
            href="/4.guide/Rudy Tech - mode d'emploi IQlight V2 - FR v20250307.pdf"
            target="_blank"
            className="link-style"
          >
            &nbsp;<b>ICI</b>&nbsp;
          </Link>
          ❇️.
        </p>
      </div>
      {/*--------------------------------------------------------*/}
      {/*                 BLOC CONSTRUCTION                      */}
      {/*--------------------------------------------------------*/}
      <div className="mt-36 scroll-mt-40" id="guide-vrac-construction">
        <h3 className="mt-2 mb-2 gap-2 text-center">
          🚧&nbsp;EN&nbsp;CONSTRUCTION&nbsp;🚧
        </h3>
        <div>
          Reviens prochainement pour en savoir plus sur...
          <h5>🔜 Les moteurs</h5>
          <h5>🔜 Les accessoires</h5>
          <h5>
            🔜 Plein d&apos;autres sujets&nbsp;:{' '}
            <i>
              <Link
                href="https://fr.tipeee.com/bonheur-sur-seine"
                target="_blank"
                className="link-style"
              >
                Ne clique pas ici
              </Link>
            </i>
          </h5>
        </div>
      </div>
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
        dernière mise à jour : septembre 2025
      </p>
    </section>
  )
}

export default Practical_Vrac
