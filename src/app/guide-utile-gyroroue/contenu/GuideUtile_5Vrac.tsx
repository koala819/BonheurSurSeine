import Image from 'next/image'
import Link from 'next/link'

import eucone from '@/public/4.guide/EUC.ONE app-logo.png'
import rudy from '@/public/4.guide/RudyTech logo.png'
import vente from '@/public/4.guide/Vente_occasion_bleu.jpeg'

const Practical_Vrac = () => {
  return (
    <section className="min-w-0 space-y-4 px-2 py-5 sm:px-6 sm:py-6">
      {/*--------------------------------------------------------*/}
      {/*                       BLOC 1                           */}
      {/*--------------------------------------------------------*/}
      <div className="mt-0 scroll-mt-40" id="guide-vrac-occaz">
        <h3 className="mt-2 mb-2 flex items-center gap-2 justify-between">
          ➡️ Modèle d&apos;attestation de vente
          <Link
            href="/4.guide/BSS-Exemple - Attestation de vente - lettre de cession.pdf"
            target="_blank"
            className="link-style"
          >
            <Image
              src={vente}
              alt="Consulter le modèle d'attestation de vente en PDF"
              className="p1 border border-black rounded-lg cursor-pointer max-w-[70px] max-h-[40px]"
            />
          </Link>
        </h3>
        <div className="ml-6">
          <p className="mb-2">
            Lors d&apos;une vente d&apos;occasion, la <b>lettre de cession</b>{' '}
            formalise la transaction et protège les 2 parties&nbsp;:
          </p>
          <ul className="list-disc pl-5 mb-2">
            <li>
              <b>Vendeur&nbsp;: </b>dégage la responsabilité dès la remise de la
              roue, justifie la cession auprès de ton assureur (la
              responsabilité civile reste obligatoire tant que l&apos;EDPM
              n&apos;est ni détruit ni revendu) et trace la vente en cas de
              contestation.
            </li>
            <li>
              <b>Acheteur&nbsp;: </b>atteste de l&apos;origine licite du
              matériel et facilite les démarches en cas de vol, de sinistre, de
              panne, de litige ou de nouvelle revente.
            </li>
          </ul>
          <p className="mb-2">
            À titre de repère, il existe un{' '}
            <Link
              href="https://www.service-public.gouv.fr/particuliers/vosdroits/R20300"
              target="_blank"
              className="link-style font-semibold"
            >
              formulaire Cerfa
            </Link>{' '}
            pour les véhicules immatriculés, tandis que{' '}
            <Link
              href="https://www.service-public.gouv.fr/particuliers/vosdroits/F31683"
              target="_blank"
              className="link-style font-semibold"
            >
              le site officiel Service-Public.fr
            </Link>{' '}
            précise les règles pour les autres biens (requis au-delà de
            1&nbsp;500€, informations à faire apparaitre,...).
          </p>
          <p className="mb-2">
            Un modèle simplifié est disponible :{' '}
            <Link
              href="/4.guide/BSS-Exemple - Attestation de vente - lettre de cession.pdf"
              target="_blank"
              className="link-style"
            >
              <b>Consulter le PDF</b>
            </Link>{' '}
            ou{' '}
            <Link
              href="/4.guide/BSS-Exemple - Attestation de vente - lettre de cession.docx"
              download
              className="link-style"
            >
              <b>Télécharger le Word modifiable (.docx)</b>
            </Link>
            .
          </p>
        </div>
      </div>
      {/*--------------------------------------------------------*/}
      {/*                       BLOC 2                           */}
      {/*--------------------------------------------------------*/}
      <div className="mt-12 scroll-mt-40" id="guide-vrac-eucone">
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
      <div className="mt-12 scroll-mt-40" id="guide-vrac-iqlight">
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
              className="p1 border border-black rounded-lg cursor-pointer max-w-[70px] max-h-[40px]"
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
      <div className="mt-48 scroll-mt-40" id="guide-vrac-construction">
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
