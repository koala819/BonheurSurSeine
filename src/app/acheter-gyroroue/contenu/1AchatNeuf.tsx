import Link from 'next/link'

export default function AchatNeuf() {
  return (
    <article id="neuf" className="scroll-mt-24 space-y-5 print:hidden">
      <h2 className="mb-0 text-2xl font-bold text-brown-900 dark:text-brown-200">
        Acheter une roue neuve
      </h2>
      <p className="mb-0">
        En magasin, en ligne ou directement auprès d’un fabricant&nbsp;: il n’y
        a pas une seule façon d’acheter. L’important est de savoir{' '}
        <strong className="text-brown-800 dark:text-brown-200">
          qui t’accompagnera après la vente
        </strong>
        , en fonction de tes besoins.
      </p>

      <div className="grid gap-5 rounded-2xl bg-brown-50 p-4 dark:bg-slate-950/40 sm:p-6 md:grid-cols-2">
        <section className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6">
          <h3 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300">
            🏪 En magasin
          </h3>
          <p className="mb-3">
            Un magasin peut te conseiller et parfois te proposer un essai.
            Mais son sérieux se voit surtout{' '}
            <strong className="text-brown-800 dark:text-brown-200">
              quand tu as besoin du SAV
            </strong>
            . Avant d’acheter, demande comment les réparations sont prises en
            charge et renseigne-toi sur les retours d’autres clients.
          </p>
          <p className="mb-0">
            Les boutiques sont souvent de petites structures&nbsp;: une
            demande de garantie peut nécessiter des échanges avec un
            importateur ou un fabricant à l’étranger, et prendre du temps.
          </p>
        </section>

        <section className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6">
          <h3 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300">
            💻 En ligne et sur les marketplaces
          </h3>
          <p className="mb-3">
            Acheter en ligne peut être pratique. Privilégie une boutique
            reconnue ou recommandée et vérifie{' '}
            <strong className="text-brown-800 dark:text-brown-200">
              qui est le vendeur
            </strong>
            , où il se trouve et comment le contacter après la vente.
          </p>
          <p className="mb-0">
            Sur une marketplace comme AliExpress, regarde aussi l’ancienneté et
            les avis de la boutique&nbsp;: si elle ferme, obtenir un SAV peut
            devenir compliqué. Méfie-toi des offres trop belles pour être
            vraies.
          </p>
        </section>

        <section className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6">
          <h3 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300">
            📦 En direct chez Begode
          </h3>
          <p className="mb-3">
            Begode propose aussi la vente directement aux particuliers. Sans
            intermédiaire, le prix peut être attractif, mais il s’agit d’un
            achat à l’import&nbsp;: vérifie les frais, les conditions de
            livraison et la disponibilité des pièces. Selon le modèle, trouver
            la roue ou ses pièces ailleurs peut être difficile.
          </p>
          <p className="mb-0">
            Le SAV peut se faire à distance, avec l’envoi d’une pièce à
            remplacer. Si tu préfères confier la réparation à un professionnel,
            renseigne-toi avant de commander sur les solutions et les coûts
            possibles. Consulte les{' '}
            <Link
              href="https://www.begode.com/blogs/news/warranty"
              target="_blank"
              rel="noopener noreferrer"
              className="link-style font-semibold"
            >
              conditions de garantie Begode
            </Link>{' '}
            et suis les instructions du SAV avant toute intervention, sans
            ouvrir les packs batterie.
          </p>
        </section>

        <section className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 sm:p-6">
          <h3 className="mb-3 text-xl font-bold text-brown-800 dark:text-brown-300">
            🛠️ Une garantie adaptée à ton usage
          </h3>
          <p className="mb-3">
            Pour une roue de loisir ou un véhicule utilisé tous les jours, tes
            attentes ne sont pas forcément les mêmes. Demande{' '}
            <strong className="text-brown-800 dark:text-brown-200">
              qui répare, où, dans quels délais et à quels frais
            </strong>
            .
          </p>
          <p className="mb-0">
            En France, la{' '}
            <Link
              href="https://www.economie.gouv.fr/particuliers/mes-droits-conso/bien-consommer/tout-savoir-sur-la-garantie-legale-de-conformite"
              target="_blank"
              rel="noopener noreferrer"
              className="link-style font-semibold"
            >
              garantie légale de conformité
            </Link>{' '}
            s’exerce auprès du vendeur professionnel. Pour un achat à
            l’étranger, vérifie les droits applicables et les conditions de
            prise en charge&nbsp;: la garantie commerciale affichée ne résume
            pas nécessairement tous tes droits.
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
