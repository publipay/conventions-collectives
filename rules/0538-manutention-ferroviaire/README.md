# Manutention ferroviaire et travaux connexes — IDCC 538

> La version 2026.1 a été supprimée pendant la bêta, le 13 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2026.1 entre en vigueur le 1er mars 2026. Grilles de l'accord du 27 novembre 2025 au 1er mars 2026. Pour les agents de maîtrise et cadres, l'ancienneté en années révolues remplace les tranches du texte ; avant un an, le montant retenu est celui de la première tranche publiée (0 à 6 mois pour le contremaître, 6 mois à 1 an pour les autres emplois).

La valeur Publicodes est `manutention ferroviaire` ; les règles sont sous `paie . convention collective . manutention ferroviaire`.

## Règles implémentées

- `classification` : « ouvrier 156 » à « ouvrier 196 » (coefficient de l'ouvrier, qui intègre son ancienneté dans la catégorie), « employé niveau 1 » à « employé niveau 7 », ou un emploi de maîtrise et d'encadrement : « contremaître », « chef de bordée », « chef de chantier », « chef de service ».
- `ancienneté` : ancienneté dans l'entreprise en années révolues, qui fixe la tranche de la grille et le taux de la prime d'ancienneté des employés.
- `salaire minimum conventionnel` : minimum brut à temps plein de la grille (mensuel), multiplié par `paie . contrat . temps de travail . quotité` de modele-social ; le montant ne doit donc pas être proratisé une seconde fois.
- `classification hors grille` signale une classification absente de la grille (minimum à 0).

## Limites

- Seuls les minima de salaire, la prime de fin d'année (versions 2026.4 et 2026.5) et la prime d'ancienneté des employés (versions 2026.6 et 2026.7) sont modélisés : autres primes, majorations, maintien de salaire, indemnités de rupture, santé et prévoyance ne le sont pas.
- Le SMIC reste un plancher à appliquer par le moteur de paie lorsque le minimum conventionnel lui est inférieur.

## Sources

- Accord du 27 novembre 2025 relatif aux salaires garantis et aux autres éléments de rémunération pour l'année 2026, annexe 1 (grilles de salaires : taux horaires des ouvriers par coefficient, nettoyage et manutention ; salaires mensuels des employés de chantiers ; salaires mensuels des agents de maîtrise et cadres par ancienneté), applicable le premier jour du mois suivant la publication de l'arrêté d'extension, étendu par arrêté du 5 février 2026 (JORF du 10 février 2026), soit le 1er mars 2026. Les taux horaires sont convertis en minima mensuels pour 151,67 heures, arrondis au centime.
- https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000053504132
- Convention collective nationale du personnel des entreprises de manutention ferroviaire et travaux connexes du 6 janvier 1970, conteneur KALICONT000005635702.

## Financement du paritarisme

La révision 2026.2, à la date d'effet de la version 2026.1, ajoute `financement du paritarisme` : la contribution mutualisée aux frais du paritarisme versée à l'AGFP-MF : 0,0085 % de la masse salariale brute (article 3.7-d de l'accord du 12 février 2019, rédigé par l'article 3 de l'accord du 27 octobre 2021, KALITEXT000045111041, étendu par arrêté du 4 février 2022 et appliqué depuis le 1er mars 2022). Elle n'est pas due par les entreprises de 1 à 10 salariés (article 7). La CPPNI peut revoir le taux chaque année ; aucune révision n'est publiée dans KALI. La contribution conventionnelle de formation, dont l'assiette sert de base, n'est pas modélisée. Lu sur Légifrance le 8 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`. Le montant mensuel est une provision sur le brut du mois ; la régularisation annuelle et les éventuels minimums par entreprise ne sont pas calculés.

## Version 2026.3

`2026.3`, applicable au **1er novembre 2026**, reprend les grilles de l'accord du 29 juillet 2026 ([KALITEXT000055057226](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055057226)), revalorisées de 1,40 % : taux horaires des ouvriers de 12,31 € (coefficient 156) à 13,53 € (196), convertis en minima mensuels pour 151,67 heures ; employés de chantiers de 1 866,39 € à 2 087,01 € ; agents de maîtrise et cadres par ancienneté, avec la même lecture des tranches que la version 2026.1. L'accord s'applique au premier jour du mois suivant la publication de son arrêté d'extension, du 8 octobre 2026 (JORF du 15 octobre 2026) : la version lie tous les employeurs dès le 1er novembre 2026, sans `extension`. Les primes et indemnités de son article 2 ne sont pas modélisées. Elle garde la contribution mutualisée aux frais du paritarisme de la révision 2026.2. Texte lu par l'API Légifrance le 26 novembre 2026.

## Prime de fin d'année (13e mois)

Les révisions 2026.4 (version 2026.2) et 2026.5 (version 2026.3), à dates d'effet identiques, ajoutent la prime de fin d'année de l'article 46 ([KALIARTI000045807500](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000045807500), lu sur Légifrance le 20 décembre 2026) : le salaire mensuel de base de la grille en vigueur au 1er décembre, pour un salarié présent le 31 décembre ayant un an d'ancienneté. Les règles `treizième mois` décrivent le droit, la base et les absences ; l'application de paie calcule le montant.

- Au départ, elle est due au prorata pour un licenciement, une démission ou une retraite, que l'article nomme ; une rupture conventionnelle ou un autre départ n'y ouvre pas droit.
- Jusqu'à 30 jours calendaires d'absence dans l'année, elle est entière ; au-delà, toutes les absences la réduisent, hors accident du travail ou de trajet et maladie professionnelle. La maternité n'est pas exceptée par le texte.
- Ne sont pas décrits : l'ancienneté sur le chantier (article 12), à saisir comme ancienneté reprise, et la prime de vacances (article 47).

## Prime d'ancienneté

Les révisions `2026.6` et `2026.7`, aux dates d'effet de `2026.4` et `2026.5`, ajoutent `prime d'ancienneté`, en €/mois (article 33 rédigé par l'accord du 12 juin 2019, [KALIARTI000045807484](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000045807484), étendu) : pour les employés (niveaux 1 à 7), 3, 6, 9, 12 et 15 % du salaire garanti du niveau à 3, 6, 9, 12 et 15 ans, au prorata du temps partiel. Elle vaut 0 pour les autres : l'ancienneté des ouvriers est dans leur coefficient, et les majorations des agents de maîtrise et cadres (3 à 18 %) sont déjà dans les salaires garantis par tranche de l'annexe 1. L'ancienneté sur le chantier (article 12) se saisit comme ancienneté reprise. Textes lus sur Légifrance le 24 décembre 2026.
