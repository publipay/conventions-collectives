# Conventions collectives françaises en publicodes

L’objectif de ce projet est de mettre à disposition **l’ensemble des conventions collectives françaises en langage [publicodes](https://publi.codes)**, sous une forme lisible, versionnée et réutilisable dans des outils de calcul.

Le dépôt contient les modèles de conventions collectives, leurs références juridiques, leur compilateur et leurs tests. Il produit le package [`conventions-collectives`](https://www.npmjs.com/package/conventions-collectives), qui complète les règles légales de [`paie-francaise`](https://www.npmjs.com/package/paie-francaise), elles-mêmes dérivées de [`modele-social`](https://www.npmjs.com/package/modele-social).

> **Bêta.** Le package est en cours de constitution : tant que dure la bêta, une version déjà publiée (version de modèle ou version npm) peut encore être corrigée ou réécrite. Les versions npm portent le suffixe `-beta` (par exemple `2026.10.1-beta`), où `2026.10` est l’année et le mois de publication.

**Deux cent sept conventions** sont actuellement représentées, avec **quatre cent quatre-vingt-dix-sept versions de modèles**. Leur couverture porte sur les salaires minima, la classification nécessaire à leur calcul et certains compléments de rémunération ; la présence d’une convention ne signifie pas que toutes ses dispositions sont déjà modélisées. Elles sont regroupées par thème, puis classées par numéro IDCC.

**[Parcourir les conventions](https://publipay.github.io/conventions-collectives/)** : les conventions par thème, avec pour chacune ses versions et, dans sa dernière version, ses règles (documentation, définition, règles utilisées et utilisatrices, historique), reliées aux [règles de paie-francaise](https://publipay.github.io/paie-francaise/).

**Les contributions sont les bienvenues !** Vous pouvez proposer une nouvelle convention, enrichir une convention existante, ajouter des tests, améliorer les références aux textes ou la documentation.

## Conventions déjà présentes

Le détail de chaque thème (convention, IDCC, versions et dates d’effet, règles présentes) figure dans un README par thème :

| Thème | IDCC couvertes |
|---|---|
| [Services, ingénierie & numérique](themes/services-ingenierie-numerique/README.md) | 32 |
| [Hôtellerie, restauration & alimentation](themes/hotellerie-restauration-alimentation/README.md) | 24 |
| [Commerce & distribution (non alimentaire)](themes/commerce-distribution-non-alimentaire/README.md) | 24 |
| [Industrie, métallurgie & chimie](themes/industrie-metallurgie-chimie/README.md) | 31 |
| [Bâtiment & travaux publics](themes/batiment-travaux-publics/README.md) | 13 |
| [Transport & logistique](themes/transport-logistique/README.md) | 9 |
| [Santé & action sociale](themes/sante-action-sociale/README.md) | 14 |
| [Banque, assurance & finance](themes/banque-assurance-finance/README.md) | 19 |
| [Culture, médias & autres](themes/culture-medias-autres/README.md) | 39 |
| [Immobilier & habitat](themes/immobilier-habitat/README.md) | 2 |
| **Total** | **207** |

Les références des accords et de leurs arrêtés d’extension figurent dans les métadonnées de chaque fichier source.

## Organisation du dépôt

Les répertoires suivent le format `<idcc>-<nom-français-de-la-convention>` et les fichiers le format `<idcc>-<nom>.année.révision.publicodes`. Les noms de chemins utilisent des minuscules et des tirets, sans accents.

Une version commune à plusieurs conventions vit dans `rules/commun/<nom>/<nom>.année.révision.publicodes` : ses métadonnées listent les conventions qui la publient (`agreements`), et la compilation la publie sous chacune, comme si chaque répertoire avait le fichier. Une convention ne peut pas avoir à la fois son propre fichier et un fichier commun pour la même version. Exemple : le bâtiment (`rules/commun/batiment/`).

La page qui permet de [parcourir les conventions](https://publipay.github.io/conventions-collectives/) est générée dans `site/` par `npm run build-site` (`scripts/build-site.ts` et le gabarit `scripts/site/index.html`). Elle s’ouvre aussi en local, et le workflow `pages.yml`, lancé à la main, la publie sur GitHub Pages.

## Fonctionnement

### Sources et métadonnées

Chaque fichier `.publicodes` contient deux documents YAML séparés par `---` :

1. Les métadonnées de la version : `validFrom`, sa date d’entrée en vigueur, et `sources`, les références juridiques utilisées.
2. Les règles publicodes : paramètres, grilles et formules de calcul.

Les règles restent en français et sont regroupées sous l’espace de noms `paie . convention collective . <valeur>`. Elles s’appuient sur les règles de `paie-francaise`, par exemple pour le statut cadre ou le temps de travail du contrat.

Les contributions que plusieurs conventions connaissent portent le même nom sous leur espace de noms, pour qu’une application les lise sans les connaître une à une : `financement du paritarisme` (part employeur, avec une éventuelle `part salariale`) et `formation professionnelle conventionnelle`. Quand la contribution a un taux sur une assiette, son assiette est la sous-règle `assiette` (le brut soumis à cotisations, plafonné le cas échéant), que la formule utilise : l’application l’affiche comme base de la ligne. Les métadonnées de la règle donnent le libellé à imprimer sur le bulletin, quand il diffère du libellé usuel de la contribution, et la date à partir de laquelle l’Urssaf recouvre la contribution, quand l’accord étendu lui en confie la collecte (elle est alors déclarée dans la DSN) :

```yaml
paie . convention collective . optique-lunetterie de détail . financement du paritarisme:
  titre: Contribution au financement du paritarisme
  meta:
    libellé bulletin: Financement du paritarisme (ADPOLD)
    recouvrement Urssaf: "2026-01-01"
  produit:
    - assiette
    - 0.08%

paie . convention collective . optique-lunetterie de détail . financement du paritarisme . assiette:
  unité: €/mois
  valeur: assiettes . cotisations
```

`meta` est l’emplacement des métadonnées libres de publicodes ; il fait partie de l’empreinte de la version.

### Compilation et chargement

La commande `npm run compile-rules` :

- Vérifie le nom et le répertoire de chaque fichier, sa date d’effet et la présence de références juridiques.
- Vérifie le verrouillage des versions déjà enregistrées.
- Convertit les règles YAML en fichiers JSON dans `src/compiled/`.
- Génère un index des versions, triées par date d’effet puis par année et révision.

La commande `npm run build` lance cette compilation, puis produit le JavaScript ESM et les déclarations TypeScript dans `dist/`. Les fichiers générés ne sont pas suivis par Git.

Le package expose `COMPILED_VERSIONS`. Chaque version fournit `version`, `validFrom`, `contentHash`, `sources` et une fonction asynchrone `loadRules()`. Les règles JSON sont chargées à la demande : aucun parseur YAML n’est nécessaire dans l’application qui les consomme.

### Versions immuables

`rules/versions.lock.json` conserve l’empreinte de chaque version. Une version publiée ne doit jamais être modifiée ou supprimée : une correction ou une nouvelle grille donne lieu à un nouveau fichier, par exemple `1486-syntec.2025.2.publicodes`.

L’empreinte est calculée à partir de la date d’effet et des règles : SHA-256 de `JSON.stringify({ validFrom, rules })`, tronqué à 16 caractères hexadécimaux. Ce format conserve les empreintes historiques. Les références juridiques sont exportées, mais ne font pas partie de cette empreinte.

Une nouvelle version est ajoutée au verrou lors de sa première compilation. Pendant son développement, vous pouvez retirer son entrée du verrou pour poursuivre les modifications, **uniquement si elle n’a jamais été publiée**. La compilation refuse une modification des règles ou de la date d’effet d’une version verrouillée, ainsi que la disparition de son fichier.

La version du package, par exemple `0.1.0`, est distincte des versions des conventions, comme `2025.1` : une distribution du package contient plusieurs conventions et leurs versions historiques.

### Intégration avec un moteur de calcul

Ces modèles complètent `paie-francaise`. Le package ne crée pas de moteur Publicodes et ne calcule pas, à lui seul, un bulletin de paie.

L’application qui l’utilise choisit la version applicable à la date souhaitée, ajoute si nécessaire la convention aux choix de `paie . convention collective`, puis fusionne ses règles avec celles de `paie-francaise`. Elle doit refuser les définitions de règles en double. Pour modifier une règle de base, les modèles utilisent les mécanismes publicodes `remplace` ou `rend non applicable`.

## Utiliser le package

Le package est publié sur le registre npm, en bêta :

```sh
npm install conventions-collectives
```

Chaque étiquette Git `v*` publie une version : `v2026.10.1-beta` publie `2026.10.1-beta` sous l’étiquette npm `latest`. Une plage comme `^2026.10.1-beta` n’inclut pas les versions bêta suivantes : épinglez une version exacte. Les versions `2026.11.0` à `2026.11.12-beta`, numérotées par erreur avec le mois de novembre, sont dépréciées : elles restent supérieures aux versions `2026.10.x-beta` dans l’ordre de npm, mais l’étiquette `latest` désigne toujours la dernière version publiée. Le package peut aussi être installé depuis le dépôt public ; pour une installation reproductible, remplacez `<commit>` par le hash complet du commit choisi :

```sh
npm install "git+https://github.com/publipay/conventions-collectives.git#<commit>"
```

L’installation depuis Git construit le package grâce au script `prepare`. Elle nécessite Node.js 24 ou plus récent, npm et Git. Les applications consommatrices doivent également disposer de versions compatibles de `publicodes` et de `paie-francaise` ; les tests actuels utilisent `publicodes@1.10.4` et la version de `paie-francaise` épinglée dans `package.json`.

Exemple de chargement d’une version précise :

```ts
import { COMPILED_VERSIONS } from "conventions-collectives";

const version = COMPILED_VERSIONS["1486-syntec"]?.find(
  (candidate) => candidate.version === "2025.1",
);
if (!version) throw new Error("Unknown agreement version");

const rules = await version.loadRules();
```

Le package distribue les règles JSON, le JavaScript, les déclarations TypeScript et les sources `.publicodes`. `npm pack` construit une archive installable localement, sans publication sur le registre npm.

## Développer et lancer les tests

Avec Node.js 24 ou plus récent :

```sh
git clone https://github.com/publipay/conventions-collectives.git
cd conventions-collectives
npm ci
npm test
```

`npm ci` installe les dépendances verrouillées et construit le package. `npm test` compile d’abord les sources, puis exécute tous les fichiers `test/**/*.test.ts` avec le moteur de tests intégré à Node.js. Une erreur de compilation ou un test en échec fait échouer la commande.

Pour exécuter uniquement les tests des modèles :

```sh
npm run compile-rules
node --test test/models.test.ts
```

Pour exécuter uniquement les tests du compilateur :

```sh
node --test test/compile-collective-agreements.test.ts
```

Avant de proposer une contribution, lancez également :

```sh
npm run typecheck
npm run build
npm pack --dry-run
```

Ces commandes vérifient respectivement les types TypeScript, la construction du package et la liste des fichiers inclus dans son archive. La CI GitHub exécute les tests et ces vérifications lorsqu’on la lance manuellement (onglet Actions, « Run workflow ») : elle ne se déclenche plus d’elle-même à chaque push ou pull request.

### Veille des nouveaux textes

`npm run check-new-texts` interroge l’[API Légifrance](https://piste.gouv.fr) de la DILA et liste, pour chaque convention, les textes en vigueur que ses sources ne citent pas encore et qui ont été signés après le plus récent des textes qu’elle cite : nouvel avenant de salaires, de prévoyance, de paritarisme… Un texte est cité quand son identifiant `KALITEXT` figure dans le dossier de la convention ou dans un fichier commun qui la concerne, ou quand ces fichiers le nomment (« avenant n° 36 du 4 juin 2026 », « accord du 17 juin 2026 »), les sources liant souvent l’arrêté d’extension plutôt que le texte. Il signale aussi les textes cités par identifiant qui ne sont plus en vigueur ou ne sont pas étendus, et ceux qui n’apparaissent dans la liste des textes d’aucune des conventions concernées. Quand l’API échoue sur un IDCC, le script essaie les identifiants `KALICONT` cités par la convention.

Il faut une application PISTE abonnée à l’API Légifrance, dont l’identifiant et le secret sont passés en variables d’environnement :

```sh
PISTE_CLIENT_ID=… PISTE_CLIENT_SECRET=… npm run check-new-texts            # toutes les conventions
PISTE_CLIENT_ID=… PISTE_CLIENT_SECRET=… npm run check-new-texts -- 2511 1486
```

Sur macOS, sans ces variables, le script les lit dans le trousseau (mots de passe génériques `piste-client-id` et `piste-client-secret`), enregistrés une fois avec `security add-generic-password -a "$USER" -s piste-client-id -w` puis `-s piste-client-secret` (la commande demande la valeur sans l’afficher).

`--all` liste tous les textes en vigueur non cités, quelle que soit leur date ; `--json` produit un rapport JSON ; `--sandbox` utilise le bac à sable de PISTE. Le script ne modifie rien et ne dit pas si un texte change un montant : chaque texte signalé est à lire sur Légifrance avant d’en tirer une nouvelle version.

## Contribuer

Les contributions sont les bienvenues, qu’il s’agisse d’une nouvelle convention, d’une nouvelle grille, de dispositions encore absentes ou d’une amélioration des tests et de la documentation. Vous pouvez ouvrir une issue pour discuter d’un sujet ou proposer directement une pull request.

Pour ajouter ou enrichir un modèle :

1. Identifiez la convention, son IDCC, les textes applicables et leur date d’effet. Renseignez les accords et arrêtés d’extension dans `sources`.
2. Créez le répertoire et le fichier correspondant au nommage du dépôt. Pour une convention existante, ajoutez une nouvelle version sans modifier les versions publiées.
3. Écrivez les règles dans l’espace de noms de la convention, avec les conditions d’applicabilité nécessaires.
4. Ajoutez des cas de test dont les montants attendus viennent des textes de référence, indépendamment du fichier YAML. Étendez `test/models.test.ts` pour couvrir la nouvelle version.
5. Exécutez les tests et les vérifications ci-dessus, puis incluez le verrou mis à jour dans votre pull request.
6. Ajoutez la convention au tableau du README de son thème (`themes/<thème>/README.md`) et mettez à jour le nombre d’IDCC de ce thème, ici et dans le README du thème.

Une nouvelle convention est automatiquement ajoutée à l’index lors de la compilation. Son intégration à une application de paie peut demander des adaptations supplémentaires dans cette application.
