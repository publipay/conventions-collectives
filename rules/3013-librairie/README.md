# Librairie — IDCC 3013

> Les versions 2026.1 et 2026.2 ont été supprimées pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne les choisissait plus. Les passages qui les citent retracent l’historique des règles reprises par les versions suivantes.
>
> Les versions 2026.3 et 2026.4 ont été supprimées pendant la bêta, le 13 novembre 2026 : aucune période à partir du 1er janvier 2026 ne les choisissait plus. Les passages qui les citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2026.1 entre en vigueur le **1er avril 2026**, soit le premier jour du mois suivant la publication de l'arrêté d'extension du 24 février 2026 au Journal officiel du 5 mars 2026. La valeur Publicodes est `librairie` ; les règles sont sous `paie . convention collective . librairie`.

Le fichier 2026.2, en vigueur à la même date, corrige `niveau hors grille` : dans la version 2026.1, la règle comparait `grille` à zéro, une référence que publicodes résout vers la règle elle-même, si bien qu’elle ne valait jamais vrai. Elle compare désormais `salaire minimum conventionnel . grille`.

Le fichier 2026.3, en vigueur à la même date et qui remplace `2026.2`, corrige la grille et la source. Les versions précédentes citaient un « avenant n° 14 du 5 novembre 2025 » (KALITEXT000053926509) sans contenu sur Légifrance et une grille inexacte aux niveaux 2 à 7 et 9 à 12 ; le texte réel est l'**accord du 25 novembre 2025 relatif aux salaires minima et à la prime d'ancienneté** (KALITEXT000054034034), étendu par arrêté du 24 février 2026 (JORF du 5 mars 2026) et applicable le 1er avril 2026 (article 7). Les clés et les noms de règles ne changent pas. La prime d'ancienneté des articles 4.1 et 4.2 n'est pas modélisée.

## Grille salariale (versions 2026.1 et 2026.2, inexactes)

| Niveau | Minimum mensuel brut |
|---:|---:|
| 1 | 1 834 € |
| 2 | 1 840 € |
| 3 | 1 871 € |
| 4 | 1 900 € |
| 5 | 1 963 € |
| 6 | 2 041 € |
| 7 | 2 150 € |
| 8 | 2 426 € |
| 9 | 2 758 € |
| 10 | 3 103 € |
| 11 | 3 542 € |
| 12 | 3 993 € |

## Grille salariale de la version 2026.3

| Niveau | Minimum mensuel brut |
|---:|---:|
| 1 | 1 834 € |
| 2 | 1 848 € |
| 3 | 1 862 € |
| 4 | 1 876 € |
| 5 | 1 952 € |
| 6 | 2 037 € |
| 7 | 2 209 € |
| 8 | 2 426 € |
| 9 | 2 635 € |
| 10 | 3 175 € |
| 11 | 3 620 € |
| 12 | 3 965 € |

Le minimum est proratisé une seule fois par la quotité de travail. Un niveau absent de la grille est signalé par `niveau hors grille` et retourne zéro afin que l'appelant puisse traiter l'anomalie.

## Audit explicite du référentiel de paie

L'accord du 25 novembre 2025 porte sur les salaires minima conventionnels. Les sources officielles inspectées pour cette livraison ne fournissent pas de modification générique et calculable de l'assiette générale, des taux ou plafonds de cotisations, des tranches, forfaits, exonérations, avantages en nature, prévoyance, santé, formation professionnelle ou AT/MP. Aucun endpoint payroll-wide n'est donc redéfini sous ce namespace ; le test dédié vérifie l'absence de collision avec `modele-social` et l'isolation hors convention.

La prime d'ancienneté est calculée depuis la révision `2026.6`. Les autres primes, indemnités, treizième mois, intéressement, épargne salariale et dispositions de temps de travail ne sont pas calculés ici : ils nécessitent des entrées et des règles dédiées et restent explicitement hors périmètre plutôt que d'être assimilés au salaire minimum.

## Sources officielles

- Accord du 25 novembre 2025 relatif aux salaires minima et à la prime d'ancienneté, Légifrance, KALITEXT000054034034.
- Arrêté d'extension du 24 février 2026, Journal officiel du 5 mars 2026, Légifrance.
- Convention collective nationale de la librairie du 24 mars 2011, IDCC 3013, Légifrance.

## Financement du paritarisme

La révision 2026.4, à la date d'effet de la version 2026.3, ajoute `financement du paritarisme` : cotisation des entreprises au fonds de développement du paritarisme : 0,05 % des salaires soumis à cotisations (accord du 5 décembre 2005). Le montant mensuel est une provision : 0,05 % du brut du mois (KALITEXT000018878622). Lu sur Légifrance le 8 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`, en provision mensuelle ; la régularisation annuelle n'est pas calculée.

## Contribution conventionnelle de formation

La révision 2026.5, à la date d'effet de la version 2026.4, ajoute `formation professionnelle conventionnelle` : contribution conventionnelle de formation professionnelle des employeurs de 10 à 299 salariés : 0,1 % de la masse salariale (accord du 16 septembre 2015). Le montant mensuel est une provision : 0,1 % du brut du mois (KALITEXT000032003321). Lu sur Légifrance le 9 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`, à côté de la contribution légale ; la régularisation annuelle n'est pas calculée.

## Prime d'ancienneté

La révision `2026.6`, à la date d'effet de `2026.5`, ajoute `prime d'ancienneté`, en €/mois, de l'accord du 25 novembre 2025 ([KALITEXT000054034034](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000054034034), étendu, articles 2, 4.1 et 4.2), pour 151,67 heures et au prorata du temps partiel. Niveaux 1 à 8 : 30, 50, 60, 80, 100 et 120 € à 3, 6, 9, 12, 15 et 20 ans. Niveaux 9 à 12, à 12, 15 et 20 ans : 26, 33 et 40 € à partir du 1er avril 2026, 53, 66 et 80 € à partir du 1er avril 2027, 80, 100 et 120 € à partir du 1er avril 2028. Entrée : `ancienneté` (années révolues). Textes lus par l'API Légifrance le 23 décembre 2026.
