import Image from 'next/image'
import Link from 'next/link'

import { decalageAncre } from './ancres'

import Discord from '@/public/3.acheter/Discord.png'
import achatNeuf from '@/public/3.acheter/achat-neuf-boutique.webp'

const fort = 'text-brown-900 dark:text-brown-200'
const lienLoi = `${fort} link-style whitespace-nowrap`
const carte = `${decalageAncre} rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6`
const titreCarte =
  'mb-3 text-xl font-bold text-brown-900 dark:text-brown-300 md:text-2xl'
const encadreAlerte =
  'rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400 dark:bg-amber-950'

const questionsAvantAchat = [
  'Qui répare\u00a0?',
  'Où\u00a0?',
  'Dans quels délais\u00a0?',
  'À quels frais\u00a0?',
  'Avec quelles pièces\u00a0?',
]

export default function AchatNeuf() {
  return (
    <article
      id="acheter-neuf"
      className={`${decalageAncre} space-y-5 rounded-2xl bg-brown-50 p-2 shadow-md dark:bg-slate-950/40 md:p-4 lg:p-6 print:hidden`}
    >
      <div className="relative h-36 w-full overflow-hidden rounded-xl shadow-lg md:h-48 lg:h-56">
        <Image
          src={achatNeuf}
          alt="Illustration photoréaliste de gyroroues neuves dans une boutique"
          fill
          sizes="(min-width: 1280px) 1200px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/60">
          <h2 className="m-0 text-center font-bold text-white">
            Acheter une roue neuve
          </h2>
        </div>
      </div>

      {/* L'essentiel */}
      <aside
        aria-label="L’essentiel sur l’achat neuf"
        className="rounded-2xl border border-brown-200 bg-white p-4 shadow-sm dark:border-brown-900 dark:bg-slate-900 sm:p-5"
      >
        <p className="mb-2 font-bold uppercase tracking-wide text-brown-800 dark:text-brown-300">
          ⚡ L&apos;essentiel
        </p>
        <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
          <li className="rounded-lg bg-brown-50 p-3 dark:bg-brown-950">
            Le sérieux d&apos;un vendeur se voit surtout{' '}
            <strong className={fort}>après l&apos;achat</strong>&nbsp;: quand tu
            as besoin du SAV ou d&apos;une réparation.
          </li>
          <li className="rounded-lg bg-brown-50 p-3 dark:bg-brown-950">
            La garantie légale couvre{' '}
            <strong className={fort}>toute la roue pendant 2&nbsp;ans</strong>,
            batterie comprise. C&apos;est le vendeur qui la doit.
          </li>
          <li className="rounded-lg bg-brown-50 p-3 dark:bg-brown-950">
            Avant d&apos;acheter, demande{' '}
            <strong className={fort}>qui répare</strong>, où, dans quels délais
            et à quels frais.
          </li>
          <li className="rounded-lg bg-brown-50 p-3 dark:bg-brown-950">
            En ligne, tu as{' '}
            <strong className={fort}>
              14&nbsp;jours pour changer d&apos;avis
            </strong>
            . En magasin, il n&apos;y a pas de délai de rétractation.
          </li>
        </ul>
      </aside>

      {/*----------------------------------------------*/}
      {/*              BIEN CHOISIR SON VENDEUR          */}
      <section id="acheter-neuf-vendeur" className={carte}>
        <h3 className={titreCarte}>🤝 Bien choisir son vendeur</h3>
        <div className="space-y-3">
          <p className="mb-0">
            La gyroroue est un{' '}
            <strong className={fort}>
              <Link
                href="/choisir-gyroroue#marques"
                className="link-style font-bold"
              >
                marché de niche
              </Link>
            </strong>
            . Les boutiques spécialisées sont peu nombreuses et ce sont souvent{' '}
            <strong className={fort}>de petites structures</strong>, avec des
            moyens et un savoir-faire en réparation très variables.
          </p>
          <p className="mb-0">
            Les avis clients donnent une tendance mais ne sont pas une garantie.
            Les mauvaises expériences peuvent arriver, même dans les magasins
            réputés. Une boutique physique n&apos;est pas systématiquement
            toujours synonyme de <strong className={fort}>SAV sérieux</strong>{' '}
            ou de <strong className={fort}>qualité de service</strong>.
            <br />
            Le service comme l&apos;expertise ont un prix&nbsp;:{' '}
            <strong className={fort}>
              on ne peut pas tout attendre gratuitement
            </strong>
            &nbsp;!
          </p>

          <div className={encadreAlerte}>
            <p className="mb-0">
              💡 Le <strong className={fort}>sérieux d&apos;un vendeur</strong>{' '}
              se voit surtout après l&apos;achat&nbsp;: quand tu as besoin du{' '}
              <strong className={fort}>
                service après-vente ou d&apos;une réparation
              </strong>
              .
            </p>
          </div>

          <p className="mb-0">
            Pour une prise en charge sous garantie, les boutiques doivent
            parfois passer par un importateur ou échanger avec le
            fabricant&nbsp;: les délais peuvent vite s&apos;allonger.
          </p>
          <p className="mb-0">
            Choisis ton magasin selon tes attentes, ton usage et le niveau
            d&apos;accompagnement dont tu as besoin. Un{' '}
            <strong className={fort}>simple objet de loisir</strong> peut
            attendre quelques semaines. Une roue devenue ton{' '}
            <strong className={fort}>véhicule du quotidien</strong>, non&nbsp;:
            il te faut un vendeur réactif.
          </p>
          <p className="mb-0">
            Aussi, garde à l&apos;esprit que certaines boutiques (que ce soit en
            ligne ou physiques) sont principalement des points de vente, pas des
            ateliers de réparation spécialisés. Ce n&apos;est pas un problème en
            soi&nbsp;: parfois, mieux vaut pas d&apos;atelier qu&apos;un mauvais
            atelier.
          </p>

          {/* Les questions à poser */}
          <div className="rounded-xl border border-brown-200 bg-brown-50 p-4 dark:border-brown-900 dark:bg-brown-950">
            <p className="mb-2 font-bold text-brown-900 dark:text-brown-200">
              ❓ Les questions à poser avant d&apos;acheter&nbsp;:
            </p>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {questionsAvantAchat.map((question) => (
                <li
                  key={question}
                  className="rounded-full border border-brown-300 bg-white px-3 py-1 font-semibold text-brown-900 dark:border-brown-800 dark:bg-slate-900 dark:text-brown-100"
                >
                  {question}
                </li>
              ))}
            </ul>
            <p className="mb-0 mt-3">
              Le vendeur est tenu de te le dire (
              <Link
                href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044330854"
                target="_blank"
                rel="noopener noreferrer"
                className={`${fort} link-style`}
              >
                L111-4 du Code de la consommation
              </Link>
              ). À la livraison, vérifie le carton (
              <Link href="/debuter-gyroroue#deballage" className="link-style">
                voir le premier déballage
              </Link>
              ).
            </p>
          </div>
        </div>
      </section>

      {/*----------------------------------------------*/}
      {/*                   LA GARANTIE                  */}
      <section id="acheter-neuf-garantie" className={carte}>
        <h3 className={titreCarte}>🛠️ La garantie</h3>
        <p className="mb-3">
          En France et dans l&apos;Union européenne, la garantie légale de
          conformité couvre{' '}
          <strong className={fort}>
            toute la roue pendant 2&nbsp;ans, batterie comprise
          </strong>
          &nbsp;: la loi ne prévoit pour elle ni exclusion ni délai plus court
          (art.{' '}
          <Link
            href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044142579"
            target="_blank"
            rel="noopener noreferrer"
            className={`${fort} link-style`}
          >
            L217-3 du Code de la consommation
          </Link>
          ).
          <br />
          C&apos;est{' '}
          <strong className={fort}>
            le vendeur qui la doit, pas le fabricant
          </strong>
          &nbsp;: c&apos;est vers lui que tu te tournes, même s&apos;il passe
          ensuite par l&apos;importateur ou le fabricant.
          <br />
          ℹ️ Pour aller plus loin&nbsp;:{' '}
          <Link
            href="https://www.economie.gouv.fr/particuliers/mes-droits-conso/bien-consommer/tout-savoir-sur-la-garantie-legale-de-conformite"
            target="_blank"
            rel="noopener noreferrer"
            className={`link-style font-semibold ${fort}`}
          >
            la page du Ministère de l&apos;Économie
          </Link>
          .
        </p>

        <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
          <li className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
            <p className={`mb-1 font-bold ${fort}`}>
              ⏳ Une panne dans les 2&nbsp;ans&nbsp;?
            </p>
            <p className="mb-0">
              Le vendeur doit la prendre en charge. Pour refuser, c&apos;est à
              lui de prouver que tu y es pour quelque chose (art.{' '}
              <Link
                href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044152587"
                target="_blank"
                rel="noopener noreferrer"
                className={lienLoi}
              >
                L217-7
              </Link>
              ).
            </p>
          </li>
          <li className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
            <p className={`mb-1 font-bold ${fort}`}>
              🔧 Réparation gratuite, transport compris
            </p>
            <p className="mb-0">
              En 30&nbsp;jours maximum (art.{' '}
              <Link
                href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044142554"
                target="_blank"
                rel="noopener noreferrer"
                className={lienLoi}
              >
                L217-10
              </Link>{' '}
              et{' '}
              <Link
                href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044142610"
                target="_blank"
                rel="noopener noreferrer"
                className={lienLoi}
              >
                L217-11
              </Link>
              ). Une roue réparée sous garantie gagne quelques mois de garantie
              (art.{' '}
              <Link
                href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044142545"
                target="_blank"
                rel="noopener noreferrer"
                className={lienLoi}
              >
                L217-13
              </Link>
              ).
            </p>
          </li>
          <li className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
            <p className={`mb-1 font-bold ${fort}`}>🏷️ Garantie de la marque</p>
            <p className="mb-0">
              Souvent désignée par garantie commerciale, garantie fabricant,
              extension de garantie, etc. Elle s&apos;ajoute à la garantie
              légale mais ne la remplace pas (art.{' '}
              <Link
                href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044142516"
                target="_blank"
                rel="noopener noreferrer"
                className={lienLoi}
              >
                L217-21
              </Link>
              ).
            </p>
          </li>
          <li className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
            <p className={`mb-1 font-bold ${fort}`}>
              🚫 Ce qui n&apos;est pas couvert
            </p>
            <p className="mb-0">
              L&apos;usure normale (pneu, chambre à air, pédales), les dégâts
              d&apos;une chute, une batterie laissée des mois sans recharge, une
              roue débridée ou modifiée.
            </p>
          </li>
        </ul>

        <div className="mt-3 rounded-xl border-l-4 border-emerald-500 bg-emerald-50 p-4 dark:border-emerald-400 dark:bg-emerald-950">
          <p className="mb-0">
            ✅ <strong className={fort}>Le jour où tu en as besoin</strong>
            &nbsp;: garde ta facture, filme la panne (numéro de série,
            kilométrage, ou alertes dans l&apos;appli) et contacte le vendeur
            avant d&apos;essayer quoi que ce soit.
          </p>
        </div>
        <p className="mb-0 mt-3">
          Si un vendeur fait la sourde oreille, contacte le{' '}
          <Link
            href="https://www.economie.gouv.fr/mediation-conso/vous-etes-un-consommateur"
            target="_blank"
            rel="noopener noreferrer"
            className="link-style"
          >
            médiateur de la consommation
          </Link>{' '}
          (aide à régler à l&apos;amiable un litige avec un vendeur
          professionnel).
          <br />
          Pour un achat à l&apos;étranger, vérifie les règles applicables.
        </p>
      </section>

      {/*----------------------------------------------*/}
      {/*                   OÙ ACHETER                   */}
      <section
        id="acheter-neuf-ou"
        aria-labelledby="acheter-neuf-ou-titre"
        className={`${decalageAncre} space-y-4`}
      >
        <h3
          id="acheter-neuf-ou-titre"
          className="mb-0 px-1 text-xl font-bold text-brown-900 dark:text-brown-300 md:text-2xl"
        >
          🧭 Où acheter&nbsp;?
        </h3>
        <div className={encadreAlerte}>
          <p className="mb-0">
            Méfie-toi des offres trop belles pour être vraies&nbsp;!
          </p>
        </div>
        {/* Invitation Discord */}
        <div className="my-4 text-center ">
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
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6">
            <h4 className="mb-3 text-lg font-bold text-brown-900 dark:text-brown-300 md:text-xl">
              🏪 En magasin physique
            </h4>
            <p className="mb-3">
              Un magasin peut te conseiller (
              <i>
                encore faut-il que ses conseils soient adaptés et pas simplement
                ce que tu as envie d&apos;entendre
              </i>
              ) et parfois te proposer un essai.
              <br />
              Mais{' '}
              <strong className={fort}>une vitrine ne garantit rien</strong>
              &nbsp;: certaines boutiques vendent des roues sans savoir les
              réparer, et font traîner les choses dès le premier souci.
            </p>
            <p className="mb-2 font-semibold">
              À vérifier avant d&apos;acheter&nbsp;:
            </p>
            <ul className="mb-3 ml-4 list-disc space-y-1 pl-4">
              <li>
                <strong className={fort}>Qui répare</strong>&nbsp;: sur place,
                ou la roue part-elle chez l&apos;importateur&nbsp;?
              </li>
              <li>
                <strong className={fort}>Les pièces en stock</strong> (pneu,
                carte mère, batterie) et les délais habituels.
              </li>
              <li>
                <strong className={fort}>Teste le vendeur</strong>&nbsp;: un bon
                conseiller pose des questions (usage, expérience, trajet, lieux
                de stockage) et te parle aussi des limites du modèle. Un vendeur
                de tapis te pousse la plus chère, ou celle qu&apos;il a en
                stock.
              </li>
              <li>
                <strong className={fort}>
                  Précommande ou rupture de stock
                </strong>
                &nbsp;: sans date de livraison annoncée, le vendeur doit livrer
                sous 30&nbsp;jours (art.{' '}
                <Link
                  href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044142498"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={lienLoi}
                >
                  L216-1
                </Link>
                ).
              </li>
            </ul>
            <div className={encadreAlerte}>
              <p className="mb-0">
                ⚠️ Un magasin doit la garantie légale comme n&apos;importe quel
                vendeur&nbsp;: «&nbsp;voyez avec la marque&nbsp;» n&apos;est pas
                une réponse. <br />
                En magasin, il n&apos;y a{' '}
                <strong className={fort}>pas de délai de rétractation</strong>.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6">
            <h4 className="mb-3 text-lg font-bold text-brown-900 dark:text-brown-300 md:text-xl">
              💻 En ligne
            </h4>
            <p className="mb-3">
              C&apos;est pratique et généralement moins cher, mais privilégie
              une boutique reconnue. Moi, c&apos;est{' '}
              <strong className={fort}>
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
            <p className="mb-2 font-semibold">
              À vérifier avant d&apos;acheter&nbsp;:
            </p>
            <ul className="mb-3 ml-4 list-disc space-y-1 pl-4">
              <li>
                <strong className={fort}>Qui vend réellement</strong>&nbsp;:
                Boulanger, Darty, Fnac, etc. sont des généralistes, pas des
                spécialistes de la gyroroue. Sur les marketplaces (comme Amazon,
                Cdiscount ou AliExpress), ce sont souvent des boutiques tierces
                dont il faut vérifier la réputation.
              </li>
              <li>
                <strong className={fort}>
                  Comment le joindre après la vente
                </strong>
                &nbsp;: un vendeur introuvable, c&apos;est une garantie
                qu&apos;on ne peut pas faire jouer.
              </li>
              <li>
                <strong className={fort}>Les frais de retour en SAV</strong>
                &nbsp;: une roue de 30kg avec sa batterie lithium ne
                s&apos;expédie pas comme un colis ordinaire.
              </li>
            </ul>
            <div className="rounded-xl border-l-4 border-emerald-500 bg-emerald-50 p-4 dark:border-emerald-400 dark:bg-emerald-950">
              <p className="mb-0">
                ✅ Tu as{' '}
                <strong className={fort}>
                  14&nbsp;jours après la réception pour changer d&apos;avis
                </strong>{' '}
                (art. <span className="whitespace-nowrap">L221-18</span>
                ). Préviens le vendeur par écrit. Le retour est à ta charge,
                sauf mention contraire.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/*----------------------------------------------*/}
      {/*        DIRECTEMENT AUPRÈS DES MARQUES          */}
      <details
        id="acheter-neuf-marques"
        className={`${decalageAncre} group rounded-2xl bg-white shadow-sm dark:bg-slate-900`}
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown-700 sm:p-6 [&::-webkit-details-marker]:hidden">
          <span className="flex flex-col gap-1">
            <span className="text-lg font-bold text-brown-900 dark:text-brown-300 md:text-xl">
              📦 Directement auprès des marques&nbsp;?
            </span>
            <span className="text-sm text-slate-600 dark:text-slate-300">
              Des apparences trompeuses (prix, SAV, nom).
            </span>
          </span>
          <span
            aria-hidden="true"
            className="shrink-0 rounded-full border border-brown-300 px-3 py-1 text-sm font-semibold text-brown-900 group-open:hidden dark:border-brown-800 dark:text-brown-200"
          >
            Lire
          </span>
          <span
            aria-hidden="true"
            className="hidden shrink-0 rounded-full border border-brown-300 px-3 py-1 text-sm font-semibold text-brown-900 group-open:inline dark:border-brown-800 dark:text-brown-200"
          >
            Replier
          </span>
        </summary>
        <div className="px-4 pb-4 sm:px-6 sm:pb-6">
          <p className="mb-3">
            <strong className={fort}>Acheter à l&apos;étranger</strong>&nbsp;:
            le prix affiché est souvent attractif, mais il y a peu de chances
            que ce soit le prix final. Si la roue arrive de Chine ou des
            États-Unis, il faudra y ajouter la TVA à l&apos;import (20&nbsp;%),
            d&apos;éventuels droits de douane, sans oublier le coût de
            transport. En cas de panne, le SAV se fait à distance, et faire
            valoir la garantie face à un vendeur hors d&apos;Europe est
            compliqué.
          </p>
          <p className="mb-3">
            <strong className={fort}>Attention aux noms</strong>&nbsp;: rares
            sont les{' '}
            <Link
              href="/choisir-gyroroue#marques-sitesweb"
              className="link-style"
            >
              fabricants
            </Link>{' '}
            qui vendent directement aux particuliers à l&apos;international. Un
            site «&nbsp;Marque France&nbsp;» ou «&nbsp;Marque Europe&nbsp;»
            n&apos;est pas forcément le fabricant. Ce sont souvent des
            importateurs ou des revendeurs qui reprennent le nom de la marque
            (pas leur représentant officiel).
            <br />
            Pour savoir à qui tu achètes vraiment, regarde les{' '}
            <strong className={fort}>mentions légales</strong> (raison sociale,
            adresse, SIRET).
          </p>
          <p className="mb-3">
            Begode est l&apos;exception&nbsp;: il expédie depuis ses entrepôts
            en Europe, aux États-Unis, ou en Chine. Le prix est attractif, mais
            tu achètes à une société chinoise,{' '}
            <Link
              href="https://www.begode.com/blogs/news/warranty"
              target="_blank"
              rel="noopener noreferrer"
              className="link-style font-semibold"
            >
              selon ses conditions
            </Link>{' '}
            (livraison, retours, garantie).
          </p>
          <p className="mb-3">
            Concrètement, ce mode de distribution est atypique et{' '}
            <strong className={fort}>
              loin d&apos;être simple pour le grand public
            </strong>
            &nbsp;: le <strong className={fort}>SAV se fait à distance</strong>{' '}
            (comme sur AliExpress), sans main-d&apos;œuvre (une fois la pièce
            reçue, à toi de mettre les mains dans la roue), avec des durées de
            garantie variables. Et les pièces peuvent être difficiles à trouver
            ailleurs.
          </p>
          <p className="mb-0">
            Les sites{' '}
            <Link
              href="https://kingsong.com"
              target="_blank"
              rel="noopener noreferrer"
              className="link-style"
            >
              kingsong.com
            </Link>{' '}
            et{' '}
            <Link
              href="https://inmotionworld.com"
              target="_blank"
              rel="noopener noreferrer"
              className="link-style"
            >
              inmotionworld.com
            </Link>{' '}
            vendent en ligne aux États-Unis, mais pas pour la France.
          </p>
        </div>
      </details>
    </article>
  )
}
