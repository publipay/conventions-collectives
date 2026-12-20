# Vins, cidres, jus de fruits, sirops, spiritueux et liqueurs de France — IDCC 493

> La version 2026.1 a été supprimée pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.

Les fichiers 2026.1 et [2026.2](0493-vins-cidres-spiritueux.2026.2.publicodes) entrent en vigueur le 1er février 2026 et modélisent la grille de l'**avenant n° 31 du 13 février 2026** relatif aux salaires minima conventionnels (KALITEXT000054253980). Il lie les membres des organisations signataires dès le 1er février 2026, et les autres entreprises à compter du **1er juin 2026**, premier jour du mois suivant la publication de l'arrêté d'extension du 4 mai 2026 (JORF du 8 mai 2026, JORFTEXT000054048652).

La version `2026.2` remplace `2026.1` (même grille) : `2026.1` citait un « accord du 10 décembre 2025 » (KALITEXT000053863733, sans contenu sur Légifrance) et un arrêté d'extension d'une autre convention ; `2026.2` cite les bons textes et déclare l'extension (`extension: 2026-06-01`).

La version [2026.4](0493-vins-cidres-spiritueux.2026.4.publicodes) reprend la grille de l'**avenant n° 32 du 3 juillet 2026** ([KALITEXT000055051016](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055051016), lu sur Légifrance le 20 décembre 2026), de 1 888 € (1A) à 5 067 € (10A), soit 44 € de plus à chaque position. Elle lie les membres des organisations signataires dès le 1er juillet 2026 et les autres entreprises à partir du 1er octobre 2026 (arrêté du 22 septembre 2026, JORF du 30 septembre 2026 ; article 3).

La valeur Publicodes est `vins cidres spiritueux` ; les règles sont sous `paie . convention collective . vins cidres spiritueux`.

## Règles implémentées

- `position` reçoit l'une des 21 positions de la grille : `1A` à `6B`, `7A`, `8A`, `9A`, `9B` et `10A`.
- `salaire minimum conventionnel . grille` donne le minimum mensuel à temps complet, de 1 844 € pour la position 1A à 5 023 € pour la position 10A.
- `salaire minimum conventionnel` multiplie la grille par `paie . contrat . temps de travail . quotité` de `modele-social`. Le montant ne doit donc pas être proratisé une seconde fois.
- `position hors grille` signale une position absente ; la grille retourne alors `0 €/mois`.

## Limites

- Seuls les salaires minima mensuels de l'accord 2026 sont modélisés. Hors gratification annuelle (versions 2026.3 et 2026.4), les primes, indemnités, classifications détaillées, frais et autres dispositions de la convention ne le sont pas.
- La grille est applicable à compter du 1er février 2026 aux membres des organisations signataires, et du 1er juin 2026 aux autres entreprises. Les situations antérieures ne sont pas couvertes.
- Les montants sont ceux du barème officiel, en euros mensuels pour un temps complet.

## Gratification (13e mois)

La révision 2026.3 (version 2026.2), à dates d'effet identiques, et la version 2026.4 ajoutent la gratification de l'article III.3 ([KALIARTI000047585982](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000047585982), lu sur Légifrance le 20 décembre 2026) : le salaire minimum conventionnel de la position en vigueur au versement, au moins celui de la position 1B, après un an de présence continue ; au prorata du temps de travail effectif de l'année, les périodes assimilées pour les congés payés comprises, et à tout départ. Les règles `treizième mois` décrivent le droit, la base et les absences ; l'application de paie calcule le montant.

- Elle n'est pas due dans une entreprise dont les avantages similaires (prime de vacances, de fin d'année, 13e mois) sont supérieurs dans leur ensemble, et les complète sinon : l'application ne compare que le 13e mois saisi.
- Le versement est décrit en décembre, le texte ne fixant pas de date.
