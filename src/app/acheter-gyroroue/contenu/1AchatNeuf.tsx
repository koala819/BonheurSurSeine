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
          <br />
          Une boutique physique n&apos;est pas systématiquement toujours
          synonyme de{' '}
          <strong className="text-brown-900 dark:text-brown-200">
            SAV sérieux
          </strong>{' '}
          ou de qualité de service.
        </p>
        <p className="mb-0">
          Les avis clients donnent une tendance mais ne sont pas une garantie
          (les mauvaises expériences peuvent arriver, même dans les magasins
          réputés).
          <br />
          Le service comme l&apos;expertise ont un prix&nbsp;:{' '}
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
        </p>
        <p>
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

      <p className="mb-0 mt-3">
        La question à poser avant d&apos;acheter&nbsp;:{' '}
        <strong className="text-brown-900 dark:text-brown-200">
          qui répare, où, dans quels délais et à quels frais&nbsp;? Les pièces
          sont-elles disponibles, et pour combien de temps&nbsp;?
        </strong>{' '}
        Le vendeur est tenu de te le dire (
        <Link
          href="https://www.legifrance.gouv.fr/cLink/article_lc/LEGIARTI000043523208/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-brown-900 dark:text-brown-200 link-style"
        >
          art.&nbsp;L111-4 du Code de la consommation
        </Link>
        ).
      </p>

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
            garantie légale de conformité
          </Link>{' '}
          couvre{' '}
          <strong className="text-brown-900 dark:text-brown-200">
            toute la roue pendant 2&nbsp;ans, batterie comprise
          </strong>{' '}
          (art. <span className="whitespace-nowrap">L217-3</span>&nbsp;du Code
          de la consommation). C&apos;est{' '}
          <strong className="text-brown-900 dark:text-brown-200">
            le vendeur qui la doit, pas la marque
          </strong>
          &nbsp;: c&apos;est vers lui que tu te tournes, même s&apos;il passe
          ensuite par l&apos;importateur ou le fabricant. Pour un achat à
          l&apos;étranger, vérifie les règles applicables.
        </p>
        <ul className="mb-3 ml-4 list-disc space-y-1 pl-4">
          <li>
            <strong className="text-brown-900 dark:text-brown-200">
              Une panne dans les 2&nbsp;ans&nbsp;?
            </strong>{' '}
            Le vendeur doit la prendre en charge sans te demander de preuve.
            Pour refuser, c&apos;est à lui de prouver que tu y es pour quelque
            chose&nbsp;: une chute, de l&apos;eau… (art.{' '}
            <span className="whitespace-nowrap">L217-7</span>).
          </li>
          <li>
            <strong className="text-brown-900 dark:text-brown-200">
              Réparation gratuite, transport compris
            </strong>
            , en 30&nbsp;jours maximum (art.{' '}
            <span className="whitespace-nowrap">L217-10</span> et{' '}
            <span className="whitespace-nowrap">L217-11</span>). Une roue
            réparée sous garantie gagne 6&nbsp;mois de garantie (art.{' '}
            <span className="whitespace-nowrap">L217-13</span>).
          </li>
          <li>
            <strong className="text-brown-900 dark:text-brown-200">
              Garantie de la marque
            </strong>{' '}
            (souvent quelques mois pour la batterie)&nbsp;: elle s&apos;ajoute à
            la garantie légale, elle ne la remplace pas (art.{' '}
            <span className="whitespace-nowrap">L217-21</span>).
          </li>
          <li>
            <strong className="text-brown-900 dark:text-brown-200">
              Pas couverts
            </strong>
            &nbsp;: l&apos;usure normale (pneu, chambre à air, pédales), les
            dégâts d&apos;une chute ou de l&apos;eau, une batterie laissée des
            mois sans recharge, une roue débridée ou modifiée.
          </li>
          <li>
            <strong className="text-brown-900 dark:text-brown-200">
              Le jour où tu en as besoin
            </strong>
            &nbsp;: garde ta facture, filme la panne (alertes, numéro de série,
            kilométrage dans l&apos;appli) et contacte le vendeur avant
            d&apos;ouvrir la roue. S&apos;il fait la sourde oreille, vois le mot
            «&nbsp;Médiateur&nbsp;» dans{' '}
            <Link href="/le-petit-dico-bonheur" className="link-style">
              Le P&apos;tit Dico du Bonheur
            </Link>
            .
          </li>
        </ul>
      </div>

      {/*-------------------------------------------*/}
      {/* Le message clé */}
      <div className="rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400 dark:bg-amber-950">
        <p className="mb-0">
          Méfie-toi des offres trop belles pour être vraies&nbsp;!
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
            Un magasin peut te conseiller (
            <i>
              encore faut-il que ses conseils soient adaptés et pas simplement
              ce que tu as envie d&apos;entendre
            </i>
            ) et parfois te proposer un essai.
            <br />
            Mais{' '}
            <strong className="text-brown-900 dark:text-brown-200">
              une vitrine ne garantit rien
            </strong>
            &nbsp;: certaines boutiques vendent des roues sans savoir les
            réparer, et font traîner les choses dès le premier souci.
          </p>
          <p className="mb-2">À vérifier avant d&apos;acheter&nbsp;:</p>
          <ul className="mb-3 ml-4 list-disc space-y-1 pl-4">
            <li>
              <strong className="text-brown-900 dark:text-brown-200">
                Qui répare
              </strong>
              &nbsp;: sur place, ou la roue part-elle chez
              l&apos;importateur&nbsp;?
            </li>
            <li>
              <strong className="text-brown-900 dark:text-brown-200">
                Les pièces en stock
              </strong>{' '}
              (pneu, carte mère, batterie) et les délais habituels.
            </li>
            <li>
              <strong className="text-brown-900 dark:text-brown-200">
                Teste le vendeur
              </strong>
              &nbsp;: un bon conseiller pose des questions (ton usage, ton
              expérience, tes attentes, ton poids, ton trajet, et où tu ranges
              la roue) et te parle aussi des limites du modèle. Un vendeur de
              tapis te pousse la plus chère, ou celle qu&apos;il a en stock.
            </li>
          </ul>
          <div className="rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400 dark:bg-amber-950">
            <p className="mb-0">
              ⚠️ Un magasin doit la garantie légale comme n&apos;importe quel
              vendeur&nbsp;: «&nbsp;voyez avec la marque&nbsp;» n&apos;est pas
              une réponse. Et en magasin, il n&apos;y a{' '}
              <strong className="text-brown-900 dark:text-brown-200">
                pas de délai de rétractation
              </strong>
              .
            </p>
          </div>
        </section>

        <section className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6">
          <h3 className="mb-3 text-xl font-bold text-brown-900 dark:text-brown-300">
            💻 En ligne
          </h3>
          <p className="mb-3">
            C&apos;est pratique et généralement moins cher, mais privilégie une
            boutique reconnue. Moi, c&apos;est{' '}
            <strong className="text-brown-900 dark:text-brown-200">
              <Link
                href="/codes-promo"
                target="_blank"
                rel="noopener noreferrer"
                className="link-style"
              >
                MyEWheel les yeux fermés
              </Link>
            </strong>{' '}
            (du stock, des pièces, des techniciens, et des envois partout en
            France)&nbsp;!
          </p>
          <p className="mb-2">À vérifier avant d&apos;acheter&nbsp;:</p>
          <ul className="mb-3 ml-4 list-disc space-y-1 pl-4">
            <li>
              <strong className="text-brown-900 dark:text-brown-200">
                Qui vend réellement
              </strong>
              &nbsp;: Boulanger, Darty, Fnac, etc. sont des généralistes qui
              vendent de nombreux produits, mais pas des spécialistes de la
              gyroroue. Sur les marketplaces (comme Amazon, Cdiscount ou
              AliExpres), c&apos;est souvent une boutique tierce dont il faut
              vérifier la réputation
            </li>
            <li>
              <strong className="text-brown-900 dark:text-brown-200">
                Comment le joindre après la vente
              </strong>
              : un vendeur introuvable, c&apos;est une garantie qu&apos;on ne
              peut pas faire jouer.
            </li>
            <li>
              <strong className="text-brown-900 dark:text-brown-200">
                Les frais de retour en SAV
              </strong>
              &nbsp;: une roue de 30&nbsp;kg avec sa batterie lithium ne
              s&apos;expédie pas comme un colis ordinaire.
            </li>
            <li>
              <strong className="text-brown-900 dark:text-brown-200">
                Précommande ou rupture de stock
              </strong>
              &nbsp;: sans date de livraison annoncée, le vendeur doit livrer
              sous 30&nbsp;jours (art.{' '}
              <span className="whitespace-nowrap">L216-1</span>).
            </li>
          </ul>
          <div className="mb-3 rounded-xl border-l-4 border-emerald-500 bg-emerald-50 p-4 dark:border-emerald-400 dark:bg-emerald-950">
            <p className="mb-0">
              ✅ Tu as{' '}
              <strong className="text-brown-900 dark:text-brown-200">
                14&nbsp;jours après la réception pour changer d&apos;avis
              </strong>{' '}
              (art. <span className="whitespace-nowrap">L221-18</span>
              ). Préviens le vendeur par écrit. Le retour est à ta charge, sauf
              mention contraire.
            </p>
          </div>

          <p className="mb-0">
            À la livraison, vérifie le carton avant de signer&nbsp;:{' '}
            <Link href="/debuter-gyroroue#deballage" className="link-style">
              voir le premier déballage
            </Link>
            .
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
        <p className="mb-3">
          Attention aux noms&nbsp;: un site «&nbsp;Marque France&nbsp;» ou
          «&nbsp;Marque Europe&nbsp;» n&apos;est pas forcément le fabricant.
          C&apos;est souvent un importateur ou un revendeur qui reprend le nom
          de la marque. Pour savoir à qui tu achètes vraiment, regarde les{' '}
          <strong className="text-brown-900 dark:text-brown-200">
            mentions légales
          </strong>{' '}
          (raison sociale, adresse, SIRET) et, quand elle existe, la liste des
          revendeurs officiels sur le site du fabricant.
        </p>
        <p className="mb-3">
          Rares sont les fabricants qui vendent directement aux particuliers à
          l&apos;international. Begode est l&apos;exception&nbsp;: il expédie
          depuis ses entrepôts en Europe et aux États-Unis, parfois depuis la
          Chine. Ce mode de distribution est{' '}
          <strong className="text-brown-900 dark:text-brown-200">
            atypique et loin d&apos;être simple pour le grand public
          </strong>
          . Le prix est attractif, mais tu achètes à une société chinoise, selon
          ses conditions&nbsp;:
        </p>
        <ul className="mb-3 ml-4 list-disc space-y-1 pl-4">
          <li>
            <strong className="text-brown-900 dark:text-brown-200">
              Le prix livré
            </strong>
            &nbsp;: frais de port, et taxes à l&apos;import si la roue part de
            Chine.
          </li>
          <li>
            <Link
              href="https://www.begode.com/blogs/news/warranty"
              target="_blank"
              rel="noopener noreferrer"
              className="link-style font-semibold"
            >
              La garantie Begode
            </Link>
            &nbsp;: 12 mois pour le moteur, la batterie, la carte mère,
            l&apos;écran et le chargeur&nbsp;; 6 mois pour la suspension et
            l&apos;éclairage&nbsp;; 3 mois pour les pneus, pédales, coques,
            roulements et power pads. Les dégâts dus à l&apos;eau sont exclus.
          </li>
          <li>
            <strong className="text-brown-900 dark:text-brown-200">
              Seule la pièce est prise en charge
            </strong>
            &nbsp;: le transport, les taxes, le démontage et la
            main-d&apos;œuvre restent à ta charge.
          </li>
          <li>
            <strong className="text-brown-900 dark:text-brown-200">
              Rien sans accord
            </strong>
            &nbsp;: contacte Begode et attends ses instructions avant
            d&apos;ouvrir la roue.
          </li>
          <li>
            <strong className="text-brown-900 dark:text-brown-200">
              Garantie non transmissible
            </strong>
            &nbsp;: si tu revends la roue, l&apos;acheteur n&apos;en profite
            pas.
          </li>
        </ul>
        <p className="mb-3">
          Concrètement, le SAV se fait à distance, comme sur AliExpress&nbsp;:
          il faut être prêt à mettre les mains dans la roue (pneu, carte mère…)
          ou à payer un atelier pour le faire. En théorie, la garantie légale
          européenne s&apos;applique aussi, mais la faire valoir face à un
          vendeur basé en Chine est une autre histoire.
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
