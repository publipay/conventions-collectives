# Distributeurs conseils hors domicile — IDCC 1536

Le fichier [2026.1](1536-distributeurs-conseils-hors-domicile.2026.1.publicodes) entre en vigueur le 1er mars 2026. Il est fondé sur l’avenant n° 2026/1 du 3 mars 2026 relatif aux salaires minima conventionnels et sur l’arrêté d’extension du 20 mai 2026, publié au Journal officiel du 29 mai 2026. Les textes officiels ont été consultés sur Légifrance.

La convention collective nationale des distributeurs conseils hors domicile (IDCC 1536, brochure 3086) couvre les entreprises relevant de son champ. La valeur Publicodes est `distributeurs conseils hors domicile` ; les règles sont sous `paie . convention collective . distributeurs conseils hors domicile`.

## Règles implémentées

- `classification` reçoit le niveau et l’échelon sous la forme `I.1` à `VI.4`.
- `grille` donne le salaire minimum mensuel à temps plein pour 151,67 heures : 1 844 € à 4 632 € selon les 24 positions de l’avenant n° 2026/1.
- `salaire minimum conventionnel` multiplie la grille par `paie . contrat . temps de travail . quotité` de `modele-social`.
- `classification hors grille` signale une classification absente de la grille. La grille retourne alors `0 €/mois` et l’application doit traiter l’anomalie.

## Limites

- Cette version modélise uniquement la grille des salaires minima de l’avenant n° 2026/1 ; les grilles antérieures ne sont pas incluses.
- Les primes, majorations, indemnités, classifications détaillées et autres obligations conventionnelles ne sont pas modélisés.
- La date d’application au 1er mars 2026 est celle indiquée par l’avenant ; l’arrêté d’extension du 20 mai 2026 est le texte qui étend l’avenant au champ de la convention.

## Sources officielles

- [Avenant n° 2026/1 relatif aux salaires minima — Légifrance](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000052796605)
- [Convention collective nationale IDCC 1536 — Légifrance](https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000005635789)

## Version 2026.2

`2026.2`, applicable au **1er juin 2026**, reprend la grille de l'avenant n° 2026/3 du 29 juin 2026 relatif aux salaires minima au 1er juin 2026 ([KALITEXT000055126678](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055126678)), article 1er, qui remplace celle de l'avenant n° 2026/1 rattrapée par le SMIC du 1er juin 2026 : de 1 879 € (I.1) à 4 667 € (VI.4), sur les mêmes 24 positions. L'avenant est étendu par arrêté du 19 octobre 2026 (JORF du 22 octobre 2026, `extension: 2026-10-22`). Texte lu par l'API Légifrance le 26 novembre 2026.

## Gratification annuelle (13e mois)

Les révisions 2026.3 (version 2026.1) et 2026.4 (version 2026.2), à dates d'effet identiques, ajoutent la gratification annuelle de l'article 4.5 ([KALIARTI000042363483](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000042363483), lu sur Légifrance le 20 décembre 2026) : un douzième des rémunérations brutes des onze premiers mois de l'année civile, pour le personnel présent au moment du versement, décrit en décembre. Les règles `treizième mois` la décrivent ; l'application de paie calcule le montant.

- Elle vaut au moins le salaire minimum conventionnel au prorata du temps de travail effectif (`salaire mensuel plancher`). Le texte réserve ce plancher aux salariés qui ont eu des périodes assimilées à du travail effectif : les congés payés en étant, il est appliqué à tous.
- Une absence compte pour ce que l'employeur paie, sans les indemnités journalières.
- Non décrits : les avantages en nature, primes et heures supplémentaires ponctuelles, qui entrent dans l'assiette (`éléments variables de l'année` le signale).
