import Image from 'next/image'
import Link from 'next/link'

import Discord from '@/public/3.acheter/Discord.png'
import achatNeuf from '@/public/3.acheter/achat-neuf-boutique.webp'

export default function AchatNeuf() {
  return (
    <article
      id="acheter-neuf"
      className="scroll-mt-52 my-8 space-y-4 bg-brown-50 dark:bg-slate-950/40 shadow-md rounded-lg p-2 md:p-4 lg:p-6 mb-6"
    >
      <div className="relative h-48 w-full overflow-hidden rounded-lg shadow-lg md:h-64 lg:h-80">
        <Image
          src={achatNeuf}
          alt="Illustration photoréaliste de gyroroues neuves dans une boutique"
          fill
          sizes="(min-width: 1280px) 1200px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/60">
          <h2 className="text-center font-bold text-white">
            Acheter une roue neuve
          </h2>
        </div>
      </div>
      {/* Le constat */}
      <div className="space-y-3">
        <p className=" mb-0">
          La gyroroue est un{' '}
          <strong className="text-brown-900 dark:text-brown-200">
            <Link
              href="/choisir-gyroroue#marques"
              className="link-style font-bold"
            >
              marché de niche
            </Link>
          </strong>
          . Les boutiques spécialisées sont peu nombreuses et ce sont souvent{' '}
          <strong className="text-brown-900 dark:text-brown-200">
            de petites structures
          </strong>
          , avec des moyens et un savoir-faire en réparation très variables.
        </p>
        <p className="mb-0">
          Les avis clients donnent une tendance mais ne sont pas une garantie
          (les mauvaises expériences peuvent arriver, même dans les magasins
          réputés).
          <br />
          Une boutique physique n&apos;est pas systématiquement toujours
          synonyme de{' '}
          <strong className="text-brown-900 dark:text-brown-200">
            SAV sérieux
          </strong>{' '}
          ou de qualité de service. Le service comme l&apos;expertise ont un
          prix&nbsp;:{' '}
          <strong className="text-brown-900 dark:text-brown-200">
            on ne peut pas tout attendre gratuitement
          </strong>
          &nbsp;!
        </p>
        {/* Le message clé */}
        <div className="rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400 dark:bg-amber-950">
          <p className="mb-0">
            💡 Le{' '}
            <strong className="text-brown-900 dark:text-brown-200">
              sérieux d&apos;un vendeur
            </strong>{' '}
            se voit surtout après l&apos;achat&nbsp;: quand tu as besoin du{' '}
            <strong className="text-brown-900 dark:text-brown-200">
              service après-vente ou d&apos;une réparation
            </strong>
            .
          </p>
        </div>

        {/* Tes besoins */}
        <p className="mb-0">
          Pour une prise en charge sous garantie, les boutiques doivent souvent
          passer par un importateur ou échanger avec le fabricant&nbsp;: les
          délais peuvent vite s&apos;allonger.
        </p>
        <p>
          Choisis ton magasin selon tes attentes, ton usage et le niveau
          d&apos;accompagnement dont tu as besoin. Un{' '}
          <strong className="text-brown-900 dark:text-brown-200">
            simple objet de loisir
          </strong>{' '}
          peut attendre quelques semaines. Une roue devenue ton{' '}
          <strong className="text-brown-900 dark:text-brown-200">
            véhicule du quotidien
          </strong>
          , non&nbsp;: il te faut un vendeur réactif.
          <br />
          Aussi, garde à l&apos;esprit que certaines boutiques (que ce soit en
          ligne ou physiques) sont principalement des points de vente, pas des
          ateliers de réparation spécialisés. Ce n&apos;est pas un problème en
          soi&nbsp;: parfois, il faut mieux pas d&apos;atelier qu&apos;un
          mauvais atelier.
        </p>
      </div>

      {/* Invitation Discord */}
      <div className="mt-4 text-center ">
        <Link
          href="https://discord.com/invite/Jhgw7C96Jf"
          target="_blank"
          className="inline-flex items-center gap-1 bg-blue-800 hover:bg-yellow-600 text-white font-semibold py-1 px-5 rounded-lg shadow-md transition text-sm md:text-base"
        >
          <Image
            src={Discord}
            alt="Discord Logo"
            width={70}
            height={70}
            className="rounded-lg cursor-pointer transition-transform transform hover:scale-140"
          />
          Tu as besoin d&apos;échanger&nbsp;? Rejoins le Discord pour profiter
          de l&apos;expérience des autres.
        </Link>
      </div>

      <div className="my-4 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6">
        <h3 className="mb-3 text-xl font-bold text-brown-900 dark:text-brown-300">
          🛠️ La garantie
        </h3>

        <p className="mb-3">
          En France et dans l&apos;Union européenne, la{' '}
          <Link
            href="https://www.economie.gouv.fr/particuliers/mes-droits-conso/bien-consommer/tout-savoir-sur-la-garantie-legale-de-conformite"
            target="_blank"
            rel="noopener noreferrer"
            className="link-style font-semibold"
          >
            garantie légale de conformité (pièces et main-d&apos;œuvre)
          </Link>{' '}
          s&apos;applique à tous les vendeurs professionnels. Pour un achat à
          l&apos;étranger, vérifie les règles applicables.{' '}
        </p>
        {/* Le message clé */}
        <div className="rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400 dark:bg-amber-950">
          <p className="mb-0">
            Méfie-toi des offres trop belles pour être vraies&nbsp;!
          </p>
        </div>
        <p className="my-3">
          La question à poser avant d&apos;acheter&nbsp;:{' '}
          <strong className="text-brown-900 dark:text-brown-200">
            qui répare, où, dans quels délais et à quels frais&nbsp;?
          </strong>
        </p>
        <p className="">
          Une garantie commerciale peut prévoir d&apos;autres durées, notamment
          pour la batterie (généralement prises en charge que pendant quelques
          mois), mais elle ne remplace pas la garantie légale. Renseigne-toi sur
          ce qui est prévu pour les pièces d&apos;usure (
          <strong className="text-brown-900 dark:text-brown-200">
            batterie, pneu, chambre à air, pédales)
          </strong>
          , et les dégâts causés par la pluie ou une chute.
        </p>
      </div>

      {/*-------------------------------------------*/}
      {/*           BLOC DES 2 SECTIONS             */}
      <div className="grid gap-5 rounded-2xl md:grid-cols-2">
        <section className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6">
          <h3 className="mb-3 text-xl font-bold text-brown-900 dark:text-brown-300">
            🏪 En magasin physique
          </h3>
          <p className="mb-3">
            Un magasin physique peut te conseiller (
            <i>
              encore faut-il que ses conseils soient adaptés et pas simplement
              ce que tu as envie d&apos;entendre
            </i>
            ) et parfois te proposer un essai.
          </p>
          <p className="mb-0">
            À vérifier avant d&apos;acheter&nbsp;: demande{' '}
            <strong className="text-brown-900 dark:text-brown-200">
              qui effectue les réparations
            </strong>{' '}
            et comment elles sont prises en charge. Renseigne-toi aussi sur les{' '}
            <strong className="text-brown-900 dark:text-brown-200">
              pièces disponibles
            </strong>{' '}
            en stock (carte mère, batteries, etc.) et les délais habituels.
          </p>
        </section>

        <section className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6">
          <h3 className="mb-3 text-xl font-bold text-brown-900 dark:text-brown-300">
            💻 En ligne
          </h3>
          <p className="mb-3">
            C&apos;est pratique et généralement moins cher, mais privilégie une
            boutique reconnue&nbsp;:{' '}
            <strong className="text-brown-900 dark:text-brown-200">
              <Link
                href="/codes-promo"
                target="_blank"
                rel="noopener noreferrer"
                className="link-style"
              >
                moi c&apos;est MyEWheel les yeux fermés
              </Link>
            </strong>
            &nbsp;!
          </p>
          <p className="mb-0">
            À vérifier avant d&apos;acheter&nbsp;: qui vend réellement, où se
            trouve le vendeur (les mentions légales doivent l&apos;indiquer) et{' '}
            <strong className="text-brown-900 dark:text-brown-200">
              comment le joindre après la vente
            </strong>
            .
          </p>
          <p className="mb-0">
            Amazon, Boulanger, Cdiscount, Darty, Fnac, etc. sont des
            généralistes qui vendent de nombreux produits, mais pas des
            spécialistes de la gyroroue.
          </p>
          <p className="mb-0">
            Sur une marketplace comme AliExpress, regarde l&apos;ancienneté et
            les avis de la boutique&nbsp;: si elle ferme, le SAV devient
            compliqué.
          </p>
        </section>
      </div>

      <div className="">
        <h3 className="mb-3 text-xl font-bold text-brown-900 dark:text-brown-300">
          📦 Directement auprès des marques
        </h3>
        <p className="mb-3">
          Les seules sites des fabricants sont cela. Tous les autres sites sont
          des importateurs et/ou des revendeurs qui ne représentent pas
          directement la marque.
        </p>
        <p className="mb-3">
          Certaines marques vendent sur leur propre site. C&apos;est le cas de{' '}
          <strong className="text-brown-900 dark:text-brown-200">Begode</strong>
          &nbsp;: sans intermédiaire, le prix est attractif, mais il s&apos;agit
          d&apos;un achat à l&apos;import. Vérifie les frais et les délais de
          livraison, ainsi que les{' '}
          <Link
            href="https://www.begode.com/blogs/news/warranty"
            target="_blank"
            rel="noopener noreferrer"
            className="link-style font-semibold"
          >
            conditions de garantie
          </Link>{' '}
          du fabricant.
        </p>
        <p className="mb-3">
          Le{' '}
          <strong className="text-brown-900 dark:text-brown-200">
            SAV se fait à distance
          </strong>
          &nbsp;: la pièce t&apos;est envoyée, et la réparation est à ta charge
          ou à confier à un professionnel. Renseigne-toi avant de commander sur
          qui pourra intervenir et à quel coût, et suis les instructions du SAV
          avant toute intervention. Les pièces peuvent être difficiles à trouver
          ailleurs.
        </p>
        <p className="mb-0">
          Kingsong et Inmotion vendent aussi en ligne, mais pas pour la France.
        </p>
      </div>

      <p className="mb-0 text-xs text-gray-500 dark:text-gray-300">
        rédigé par{' '}
        <Link
          href="https://linktr.ee/fabien.wheel"
          target="_blank"
          rel="noopener noreferrer"
          className="link-style"
        >
          Fabien.Wheel
        </Link>
        <br />
        dernière mise à jour : décembre 2026
      </p>
    </article>
  )
}
