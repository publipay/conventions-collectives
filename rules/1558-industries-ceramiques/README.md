# Industries céramiques de France — IDCC 1558

> La version 2025.1 a été supprimée pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2025.1 reprend l'accord du 14 janvier 2025 relatif à l'évolution des salaires minima conventionnels, applicable au 1er janvier 2025 et étendu par arrêté du 17 avril 2025 publié le 26 avril 2025.

La révision [2025.2](1558-industries-ceramiques.2025.2.publicodes), même date d'effet, corrige deux défauts de 2025.1 : `niveau hors grille` ne testait que la grille mensuelle, si bien que les cadres NG à J étaient hors grille, et la grille annuelle comparait `forfait annuel en jours` aux textes `'oui'` et `'non'` alors que sa valeur par défaut est le booléen `non`. En 2025.2, l'entrée est comparée comme un booléen et seule une classification absente des deux barèmes est hors grille.

La version [2026.1](1558-industries-ceramiques.2026.1.publicodes) reprend l'accord du 26 février 2026 (valeur du point 1,26, valeur de base 1 830), applicable au 1er janvier 2026 (article 7) et étendu par arrêté du 19 mai 2026 publié au JORF du 29 mai 2026 : mêmes niveaux, mêmes règles et mêmes clés que 2025.2 (par exemple NA-E1 : 1 831,26 €/mois ; J : 59 382 €/an). Les versions 2025.1 et 2025.2 restent valables pour les périodes antérieures au 1er janvier 2026.

La valeur Publicodes est `industries céramiques` ; les règles sont sous `paie . convention collective . industries céramiques`.

## Règles implémentées

- `classification` accepte les niveaux NA-E1 à NF-E3 de la grille ouvriers, employés, techniciens et agents de maîtrise.
- `salaire minimum conventionnel` expose les minima mensuels des niveaux NA à NF, pour 151,67 heures et proratisés selon la quotité de travail.
- `salaire minimum annuel conventionnel` expose les minima annuels des cadres NG-E1, NG-E2, H, I et J ; `forfait annuel en jours` sélectionne la colonne forfait jours publiée par l'accord.
- `indemnité de panier` expose 16 €/jour lorsque l'application déclare l'éligibilité ; le nombre de jours et les autres conditions de paie restent des entrées de l'application.
- `niveau hors grille` détecte une classification absente des deux barèmes (à partir de 2025.2).

## Audit des effets de paie

L'accord salarial revalorise les minima et fixe l'indemnité de panier à 16 € à compter du 1er janvier 2025. La prime d'ancienneté est calculée depuis les révisions 2025.3, 2026.3 et 2026.4 (voir plus bas). Le treizième mois, les majorations de travail posté, la santé/prévoyance, la formation professionnelle, l'AT/MP et les éventuels dispositifs d'assiette ne sont pas calculés automatiquement : leurs conditions ou bases nécessitent des entrées supplémentaires qui ne sont pas fournies par ce texte salarial seul. Aucun taux conventionnel n'est inventé dans ce modèle.

Le modèle ne calcule pas le SMIC : lorsque le minimum conventionnel est inférieur au SMIC applicable, la règle légale du modèle social doit prévaloir.

## Version 2026.2

`2026.2`, applicable au **1er juin 2026**, reprend les grilles de l'accord du 29 juin 2026 ([KALITEXT000055046143](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055046143)) : valeur de base portée à 1 871, valeur du point maintenue à 1,26 ; minima mensuels de 1 872,26 € (NA-E1) à 2 847,50 € (NF-E3) (annexe I) et minima annuels des cadres de 33 111,60 € (NG-E1) à 59 874 € (J), au forfait de 35 429,41 € à 65 861,40 € (annexe II). L'indemnité de panier de 16 €, que l'accord ne mentionne pas, est inchangée. L'accord est étendu par arrêté du 7 septembre 2026 (JORF du 19 septembre 2026, `extension: 2026-09-19`). Texte lu par l'API Légifrance le 26 novembre 2026.

## Prime d'ancienneté

Les révisions `2025.3`, `2026.3` et `2026.4`, aux dates d'effet de `2025.2`, `2026.1` et `2026.2`, ajoutent `prime d'ancienneté`, en €/mois (articles O 18, [KALIARTI000020213200](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000020213200), et E 18, [KALIARTI000020213202](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000020213202), étendus), pour les ouvriers, employés, techniciens et agents de maîtrise (NA à NF) : un montant par niveau et échelon après 3, 6 et 9 ans, puis chaque année de 10 à 15 ans, de 21,42 € (NA-E1, 3 ans) à 254,20 € (NF-E3, 15 ans) pour 151,67 heures. Les cadres (NG à J) n'en ont pas.

Le barème est celui de l'annexe III de l'avenant du 29 septembre 2015 ([KALITEXT000031915546](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000031915546), étendu), à partir du 1er janvier 2017 ; les accords de salaires suivants, jusqu'à celui du 29 juin 2026, ne le changent pas.

- **Heures** : la prime des ouvriers suit « l'horaire effectif », sans majoration pour heures supplémentaires, celle des ETAM « l'horaire habituel ». La classification ne distingue pas un ouvrier d'un employé : les heures supplémentaires du mois l'augmentent pour tous, sans leur majoration (`heures de la prime d'ancienneté`).
- Les montants supérieurs acquis avant le barème de 2017, conservés par l'article 6.2 de l'avenant, ne sont pas décrits : l'application saisit le montant du salarié.

Entrée : `ancienneté` (années révolues). Textes lus sur Légifrance le 24 décembre 2026.
