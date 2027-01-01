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
Un administrateur peut aussi forcer la mise à jour à tout moment depuis
`/espace-bonheur`.

```bash
pnpm install
pnpm dev
```

Le site est accessible sur `http://localhost:3000`. Pour lancer Slice Machine :

```bash
pnpm run slicemachine
```

### Apparence

Par défaut, le site suit le thème clair ou sombre de l'appareil, y compris
ses changements. Le bouton de navigation permet de choisir un thème manuel,
mémorisé pendant 48 heures après le dernier clic. Après ce délai, le prochain
chargement du site rétablit le thème de l'appareil dans tous les onglets
ouverts, sans recharger leurs pages. Les anciens choix sans date enregistrée
expirent au prochain chargement.

### Attestation de vente

Le guide d'achat d'occasion propose une version PDF à consulter et un modèle
Word modifiable. Maintenir les deux fichiers synchronisés dans `public/5.guide`
lors de toute modification de l'attestation.

Le guide d'achat d'occasion propose aussi une checklist utilisable sur mobile
ou imprimable ; les cases cochées ne sont pas enregistrées.

### EUC-Game

Le jeu se contrôle au clavier après sélection de la zone de jeu, ou au toucher :
un nouvel appui en l'air déclenche un double saut, et un appui prolongé permet
de sauter plus haut et plus loin. Quatre bonus rapportent une vie. Le décor
comporte des nuages en parallaxe qui s'immobilisent en pause ; les jetons
apparaissent à différentes hauteurs et flottent pendant leur déplacement.
La pause s'active avec le bouton, la touche P ou lorsque la fenêtre perd le
focus ; le son peut être désactivé. Le record reste enregistré localement dans
le navigateur.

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
`src/app/espace-bonheur/contenu/onglets/` : `avis-du-site.tsx`, `messages-euc-game.tsx`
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
Un message EUC-Game est validé, modéré et enregistré avant l'envoi de la
notification administrateur, dans une seule requête ; la note technique vaut
toujours 5. Un échec de notification est journalisé sans supprimer le message
ni demander au visiteur de le renvoyer. La limitation des envois côté serveur
est en mémoire : elle est propre à chaque instance et ne constitue pas une
limite partagée entre instances. La route `/api/eucgame` gère les messages
récents et leur envoi ; `/api/eucgame-popup/paginated` alimente la liste paginée.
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

#### Ajouter un compte administrateur

L'inscription publique est fermée. L'ajout d'un administrateur se fait par une
personne de confiance dans la base Turso du site (`TURSO_DATABASE_URL`), après
avoir confirmé avec la personne qu'elle contrôle l'adresse e-mail à ajouter.
Faire une sauvegarde et vérifier soigneusement qu'il s'agit de la bonne base.

Dans `administration_user`, ajouter une ligne avec :

- `id` : identifiant unique ;
- `name` : pseudo de la personne ;
- `email` : adresse e-mail en minuscules ;
- `emailVerified` : `1` ;
- `role` : `admin` ;
- `banned` : `0` ;
- `createdAt` et `updatedAt` : date actuelle en millisecondes Unix.

`emailVerified = 1` déclare l'adresse vérifiée : ne jamais l'utiliser pour une
adresse non confirmée. Pour ajouter la ligne depuis la console SQL Turso, on
peut exécuter une seule fois la requête suivante en remplaçant le pseudo et
l'adresse :

```sql
WITH maintenant AS (
  SELECT CAST(strftime('%s', 'now') AS INTEGER) * 1000 AS date_ms
)
INSERT INTO administration_user (
  id, name, email, emailVerified, createdAt, updatedAt, role, banned
)
SELECT
  lower(hex(randomblob(16))),
  'Pseudo',
  'administrateur@example.com',
  1,
  date_ms,
  date_ms,
  'admin',
  0
FROM maintenant;
```

Ensuite, la personne ouvre `/espace-bonheur/mot-de-passe-oublie`, saisit cette
même adresse et suit le lien reçu pour choisir son mot de passe. Elle peut alors
se connecter à `/espace-bonheur`. Ne pas créer manuellement de ligne dans
`administration_account` ou `administration_verification` : l'authentification
crée les données nécessaires pendant la réinitialisation. Vérifier que l'envoi
d'e-mails est opérationnel et que les tables d'authentification, dont
`administration_limites_reinitialisation`, existent.

#### Retirer les droits d'un administrateur

1. Sauvegarder la base Turso du site et vérifier qu'un autre administrateur
   conserve l'accès.
2. Dans `administration_user`, identifier la personne par son adresse e-mail,
   relever son `id` et remplacer son `role` de `admin` par `user`.
3. Dans `administration_session`, supprimer les sessions dont `userId`
   correspond à cet `id`.

Le compte est conservé, mais n'a plus accès à l'administration et ne reçoit
plus ses nouvelles notifications. Les liens de validation d'idées déjà reçus
restent utilisables jusqu'à leur expiration ou leur utilisation.

Les pages privées sont exclues du sitemap ; la configuration prévoit les
en-têtes `noindex`, `no-referrer` et `no-store`. En développement, Next.js
remplace l'en-tête de cache par `no-cache, must-revalidate` : vérifier les
en-têtes en production avant activation.

## Licence

Ce projet est distribué sous [licence MIT](LICENSE.md).
