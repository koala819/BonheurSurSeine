# Bonheur Sur Seine

Site consacré à la gyroroue, avec avis, messages EUC-Game, boîte à idées et
espace d'administration.

## Technologies et organisation

- Next.js, React, TypeScript et Tailwind CSS.
- Prismic et Slice Machine pour les contenus.
- Turso/libSQL pour les données du site et, séparément, le cache YouTube.
- Better Auth pour l'authentification administrateur.
- `src/app` : pages, API et administration ; `src/components` : composants ;
  `src/lib` : services et accès aux données ; `public` : ressources statiques.

## Configuration et lancement

Le projet utilise pnpm 10.14.0. Configurer les variables nécessaires dans
`.env.local` et dans l'hébergement, sans publier les secrets :

| Variables | Utilisation |
| --- | --- |
| `CLIENT_URL` | Origine du site, par exemple `http://localhost:3000` en local |
| `GA_TRACKING_ID` | Identifiant Google Analytics |
| `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`, `MAIL_PWD` | Envoi d'e-mails |
| `MAIL_FROM` | Expéditeur des e-mails de l'administration |
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | Base du site et de l'administration |
| `ADMIN_BONHEUR_AUTH_SECRET` | Secret de l'authentification administrateur |
| `TURSO_YOUTUBE_DATABASE_URL`, `TURSO_YOUTUBE_AUTH_TOKEN` | Base séparée du cache YouTube |
| `YOUTUBE_API_KEY` | Accès à l'API YouTube Data v3 |
| `BATCH_LISTE_YTBE_SECRET` | Autorisation de la mise à jour planifiée du cache YouTube |

Sur Vercel, l'administration utilise automatiquement `VERCEL_URL` en
environnement Preview, afin que Better Auth accepte le domaine propre au
déploiement. En local et en production, elle utilise `CLIENT_URL`.

La tâche `/api/videos-youtube/batch_liste_ytbe` est appelée le vendredi à
20 h et 21 h UTC ; elle ne met à jour le cache qu'à 22 h, heure de Paris.

```bash
pnpm install
pnpm dev
```

Le site est accessible sur `http://localhost:3000`. Pour lancer Slice Machine :

```bash
pnpm run slicemachine
```

### Administration

L'espace contributeur et les paiements ne font pas partie du site actif.

L'administration `/espace-bonheur` utilise des comptes et des sessions distincts
de l'espace contributeur, dans des tables `administration_*` de la base du
site (`TURSO_DATABASE_URL`). Elle exige une session dont l'adresse est vérifiée
et dont le rôle est exactement `admin`. Sa connexion, les avis et la
boîte à idées ne dépendent ni de la base contributeur ni de Stripe.

L'administration affiche un tableau de bord des avis, messages et idées, puis sépare
les avis du site, les messages EUC-Game et la boîte à idées en trois onglets.
Le contenu de chaque onglet dispose de son fichier dans
`src/app/espace-bonheur/onglets/` : `avis-du-site.tsx`, `messages-euc-game.tsx`
et `boite-a-idees.tsx`. Chaque onglet possède une interface autonome
(affichage, filtres, styles et boutons), sans composant d'interface mutualisé.
Seuls les services serveur de lecture et de modération restent communs.
Ces onglets sont distincts des cartes du tableau de bord.
Dans les avis du site, les filtres de statut, de notes et de période se
combinent ; tous les résultats correspondants sont affichés sans pagination.
Ces trois filtres s'appliquent immédiatement dans l'onglet, sans navigation
ni rechargement de la page ; changer de statut conserve les notes et la période.
Ils sont regroupés dans un bloc à trois colonnes (statut, notes, période),
avec les 12 derniers mois sélectionnés par défaut, mois courant de Paris inclus.
Les notes proposées vont de 1 à 5 : boutons multisélection compacts sur mobile,
cases à cocher sur ordinateur, avec les mêmes choix conservés au redimensionnement.
Un histogramme trimestriel de tous les avis datés
accompagne le double curseur ; la période sélectionnée met les trimestres en évidence.
Les avis sans date valide sont inclus uniquement pour tout l'historique.
Les messages EUC-Game disposent des mêmes filtres locaux de statut et de période,
du double curseur et de l'histogramme trimestriel, avec 12 mois par défaut et
sans pagination. Ils n'affichent ni note ni filtre de note ; la valeur technique
en base n'intervient pas dans leur filtrage. Leur interface et leur fichier
`messages-euc-game-filtre.ts` restent indépendants de ceux des avis du site.
La boîte à idées charge également toutes les propositions, sans pagination,
et applique localement ses filtres de statut, de participation (avec ou sans
votes), de période et sa recherche dans le titre et la description. Le tri
propose les plus récentes, les plus anciennes ou les plus soutenues. La période
initiale couvre tout l'historique, y compris les dates inconnues, car une
ancienne idée peut rester pertinente.
Les avis peuvent être publiés, masqués ou supprimés définitivement après
confirmation. Les idées peuvent être publiées ou masquées : une idée masquée
conserve ses votes et peut être republiée ou remise en attente selon son état
initial. Elle n'est pas visible et ne peut pas recevoir de votes ; les liens de
validation par e-mail ne fonctionnent que si l'idée est en attente et non
masquée. Le masquage utilise la table `boite_a_idees_archives` dans la base du
site, sans déplacer les données vers la base contributeur.
Le parcours d'une idée suit l'ordre « En attente → Publiée → Réalisée ».
Le masquage reste indépendant et possible à chacune de ces étapes.
Une idée publiée non masquée peut être marquée comme réalisée, puis remise
en publiée. La réalisation est conservée dans `boite_a_idees_realisees`, table
créée si nécessaire par l'initialisation existante des idées. L'idée reste
visible publiquement avec un badge « Réalisée » et peut toujours recevoir des
votes. Masquer une idée réalisée conserve son état et ses votes ; la republier
rétablit son affichage avec le badge. Le filtre « Publiées » désigne les idées
publiées non réalisées ; « Réalisées » et « Masquées » sont des listes distinctes.

La récupération de mot de passe utilise `MAIL_HOST`, `MAIL_PORT`, `MAIL_USER`,
`MAIL_PWD` et `MAIL_FROM`. La limitation des demandes repose sur l'adresse IP
transmise par Vercel ; elle doit être adaptée pour un autre hébergement.
Les notifications d'avis du site, de messages EUC-Game et de nouvelles idées
sont envoyées aux comptes de `administration_user` dont le rôle est
`admin`, l'adresse vérifiée et le compte non banni.
Ne pas communiquer les secrets ni les enregistrer dans Git.

Configurer sur l'hébergement `ADMIN_BONHEUR_AUTH_SECRET`, un secret aléatoire
d'au moins 32 caractères, sans le publier ni le changer après le déploiement.
Le service d'e-mail doit être configuré pour récupérer un mot de passe oublié.

La création d'un premier administrateur sans compte existant reste une
opération manuelle de confiance à définir et vérifier avant mise en production ;
aucune inscription administrateur publique n'est ouverte.

Les pages privées sont exclues du sitemap ; la configuration prévoit les
en-têtes `noindex`, `no-referrer` et `no-store`. En développement, Next.js
remplace l'en-tête de cache par `no-cache, must-revalidate` : vérifier les
en-têtes en production avant activation.

## Licence

Ce projet est distribué sous [licence MIT](LICENSE.md).
