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
      <p className="mb-0">
        La gyroroue est un{' '}
        <strong className="text-brown-800 dark:text-brown-200">
          <Link
            href="/choisir-gyroroue#marques"
            className="link-style font-semibold"
          >
            marché de niche
          </Link>
        </strong>
        .
      </p>
      <p className="mb-0">
        Il faut donc rester réalistes&nbsp;: les{' '}
        <strong className="text-brown-800 dark:text-brown-200">
          boutiques spécialisées
        </strong>{' '}
        sont peu nombreuses et il s&apos;agit souvent de petites structures.
        Elles n&apos;ont pas toutes les mêmes moyens ni le même savoir-faire en
        réparation. Une prise en charge de garantie peut aussi demander des
        échanges avec un intermédiaire importateur ou directement avec le
        fabricant chinois.
        <br />
        sont peu nombreuses et souvent de petite taille. Leurs moyens et leur
        savoir-faire en réparation ne sont pas identiques. Pour faire jouer la
        garantie, il leur faut souvent échanger avec un intermédiaire
        importateur, ou contacter directement le fabricant.
      </p>

      <div className="rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400 dark:bg-amber-950">
        <p className="">
          💡 Le{' '}
          <strong className="text-brown-800 dark:text-brown-200">
            sérieux d&apos;un magasin{' '}
          </strong>
          se remarque surtout après l&apos;achat&nbsp;:{' '}
          <strong className="text-brown-800 dark:text-brown-200">
            lorsque tu as besoin du SAV ou d&apos;une réparation
          </strong>
          .
        </p>
      </div>

      <p className="mb-0">
        Choisis ton magasin selon tes besoins et le niveau d&apos;accompagnement
        que tu attends. Les avis clients peuvent t&apos;aider à te faire une
        idée, sans être une garantie&nbsp;: une mauvaise expérience peut aussi
        arriver chez un vendeur réputé.
        <br />
        Choisis ton magasin en fonction de tes attentes et de tes exigences.
        Renseigne-toi sur sa réputation. Les avis clients sont utiles, mais
        garde en tête que les mauvaises expériences peuvent arriver, même dans
        les magasins réputés.{' '}
      </p>
      <p>
        <strong className="text-brown-800 dark:text-brown-200">
          Le niveau de service dont tu as besoin dépend aussi de ton usage
        </strong>
        . Un{' '}
        <strong className="text-brown-800 dark:text-brown-200">
          simple objet de loisir
        </strong>{' '}
        (une roue utilisée de temps en temps) n&apos;a pas le même rôle
        qu&apos;un{' '}
        <strong className="text-brown-800 dark:text-brown-200">
          véhicule utilisé quotidiennement
        </strong>
        . Si tu dépends de ta roue pour te déplacer, renseigne-toi sur les
        délais de réparation et les solutions proposées en cas de panne.
      </p>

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

      {/*-------------------------------------------*/}
      {/*           BLOK DES 4 SECTION              */}
      <div className="grid gap-5 rounded-2xl md:grid-cols-2">
        <section className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6">
          <h3 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300">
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
            Avant d&apos;acheter, demande qui effectue les réparations et
            comment elles sont prises en charge. Renseigne-toi aussi sur la
            disponibilité des pièces et les délais habituels.
          </p>
        </section>

        <section className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6">
          <h3 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300">
            💻 En ligne
          </h3>
          <p className="mb-3">
            Acheter en ligne peut être pratique et parfois moins cher, mais
            privilégie une boutique reconnue&nbsp;:{' '}
            <strong className="text-brown-800 dark:text-brown-200">
              <Link
                href="/codes-promo"
                target="_blank"
                rel="noopener noreferrer"
                className="link-style"
              >
                moi c&apos;est MyEWheel les yeux fermés
              </Link>{' '}
            </strong>
            &nbsp;!
          </p>
          <p className="mb-0">
            Vérifie où se trouve le vendeur (les mentions légales du site
            doivent l&apos;indiquer) et{' '}
            <strong className="text-brown-800 dark:text-brown-200">
              comment le contacter après la vente
            </strong>
            . Sur une marketplace comme AliExpress, vérifie aussi
            l&apos;ancienneté et les avis du vendeur concerné&nbsp;: si sa
            boutique ferme, le service après-vente peut devenir compliqué.
          </p>
          <p>Méfie-toi des offres trop belles pour être vraies&nbsp;!</p>
        </section>

        <section className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6">
          <h3 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300">
            📦 Les sites des marques et la particularité Begode
          </h3>
          <p className="mb-3">
            Begode propose la vente directe aux particuliers. Sans
            intermédiaire, le prix est attractif, mais pas sans
            particularités&nbsp;: il s&apos;agit d&apos;un achat à
            l&apos;import, délais de livraison, fonctionnement du SAV, à
            distance avec l&apos;envoi de pièce à remplacer&nbsp;: vérifie les
            frais et les délais de livraison. Consulte les{' '}
            <Link
              href="https://www.begode.com/blogs/news/warranty"
              target="_blank"
              rel="noopener noreferrer"
              className="link-style font-semibold"
            >
              conditions de garantie
            </Link>{' '}
            du fabricant. Les pièces détachées peuvent être difficiles à trouver
            auprès d&apos;autres revendeurs.
          </p>
          <p className="mb-0">
            En cas de panne, le SAV peut t&apos;accompagner à distance pour
            remplacer une pièce. Si tu préfères passer par un professionnel,
            renseigne-toi avant de commander sur les solutions disponibles et
            leur coût. Suis les instructions du SAV avant toute intervention.
            <br />
            Le SAV peut se faire à distance, avec l&apos;envoi d&apos;une pièce
            à remplacer. Si tu préfères confier la réparation à un
            professionnel, renseigne-toi avant de commander sur les solutions et
            les coûts possibles. Suis les instructions du SAV avant toute
            intervention.
            <br />
            Les sites kingsong.com et inmotion.com proposent également de la
            vente mais pas pour la France.
          </p>
        </section>

        <section className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6">
          <h3 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300">
            🛠️ La garantie
          </h3>
          <p className="mb-3">
            En France et dans l&apos;Union européenne, si tu achètes auprès
            d&apos;un vendeur professionnel, la{' '}
            <Link
              href="https://www.economie.gouv.fr/particuliers/mes-droits-conso/bien-consommer/tout-savoir-sur-la-garantie-legale-de-conformite"
              target="_blank"
              rel="noopener noreferrer"
              className="link-style font-semibold"
            >
              garantie légale de conformité
            </Link>{' '}
            s&apos;exerce auprès de lui. Pour un achat à l&apos;étranger,
            vérifie quelles règles s&apos;appliquent et comment faire une
            réclamation. La garantie commerciale affichée ne résume pas
            nécessairement tous tes droits. Demande <br />
            s&apos;exerce auprès du vendeur professionnel. Pour un achat à
            l&apos;étranger, vérifie les conditions de prise en charge&nbsp;: la
            garantie commerciale affichée ne résume pas nécessairement tous tes
            droits. Demande{' '}
            <strong className="text-brown-800 dark:text-brown-200">
              qui répare, où, dans quels délais et à quels frais
            </strong>
            .
          </p>
          <p className="mb-0">
            Lis aussi les conditions de la garantie commerciale&nbsp;: la durée
            et la couverture peuvent varier selon les composants, notamment pour
            la batterie. Cette garantie ne remplace pas les garanties légales
            applicables.
            <br />
            Vérifie aussi les conditions de la garantie commerciale, notamment
            pour la batterie&nbsp;: sa durée de prise en charge peut différer de
            celle des autres pièces. Elle ne remplace pas les garanties légales
            applicables.
          </p>
        </section>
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
