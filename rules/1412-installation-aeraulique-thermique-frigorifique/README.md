# Entreprises d'installation sans fabrication de matériel aéraulique, thermique et frigorifique — IDCC 1412

> La version 2026.1 a été supprimée pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.
>
> La version 2026.2 a été supprimée pendant la bêta, le 13 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2026.2 est applicable au 1er janvier 2026 et remplace la révision 2026.1 (même date d'effet), dont la grille annuelle était le mensuel multiplié par douze au lieu de la colonne « forfait annuel heures, base 1 607 heures » de l'annexe, et sans la colonne « forfait annuel jours, base 218 jours ». Il reprend l'avenant n° 77 du 26 mars 2026 relatif aux salaires minima, étendu par arrêté du 11 juin 2026 publié au Journal officiel du 27 juin 2026 (NOR TRST2615573A). Les références officielles figurent dans les métadonnées du fichier source.

La valeur Publicodes est `installation aeraulique thermique frigorifique` ; les règles sont sous `paie . convention collective . installation aeraulique thermique frigorifique`.

## Règles implémentées

- `coefficient` reçoit les 24 coefficients publiés par l'avenant n° 77, des niveaux I à VII.
- `salaire minimum conventionnel` donne le minimum mensuel brut à temps plein sur la base de 151,667 heures, proratisé une seule fois par la quotité de travail.
- `salaire minimum annuel conventionnel` expose les rémunérations annuelles des coefficients 370 à 700 de la colonne « forfait annuel heures, base 1 607 heures » ; cette valeur reste exprimée en €/an et est proratisée par la quotité.
- `salaire minimum annuel forfait jours conventionnel` expose la colonne « forfait annuel jours, base 218 jours » (coefficients 370 à 700), en €/an, proratisée par la quotité.
- `coefficient hors grille` signale une classification absente et retourne 0 pour les grilles concernées.

## Audit paie et limites

L'arrêté d'extension du 27 juin 2026 rend également obligatoire l'avenant n° 78 du 26 mars 2026 relatif à la prime d'ancienneté. Elle est calculée depuis les révisions `2026.6` et `2026.7` (voir « Prime d'ancienneté »). Les régimes de santé, de prévoyance, les astreintes et les autres primes ne sont pas modélisés ici.

Les montants des coefficients 370, 375 et 380 concernent les jeunes diplômés dans les conditions de l'article X-2 de la convention. Aucune classification absente n'est extrapolée.

## Sources officielles

- [Avenant n° 77 du 26 mars 2026 relatif à la fixation des salaires minima — Légifrance](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000054426537)
- [Grille de l'avenant n° 77 — Légifrance](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000054426545)
- [Arrêté du 11 juin 2026 portant extension des avenants n° 77 et n° 78 — Journal officiel](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054322388)

## Contribution conventionnelle de formation

La révision 2026.3, à la date d'effet de la version 2026.2, ajoute `formation professionnelle conventionnelle` : contribution conventionnelle de formation professionnelle des entreprises de moins de 11 salariés : 0,1 % du revenu d'activité, de 2026 à 2030 (avenant n° 4 du 22 mai 2025), versée à l'OPCO des entreprises de proximité. Le montant mensuel est une provision : 0,1 % du brut du mois (KALITEXT000052283480). Lu sur Légifrance le 9 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`, à côté de la contribution légale ; la régularisation annuelle n'est pas calculée.

## Version 2026.4

`2026.4`, applicable au **1er janvier 2026**, reprend la grille au 1er janvier 2026 de l'avenant n° 79 du 30 juin 2026 ([KALITEXT000055051133](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055051133)), qui corrige une erreur matérielle de l'avenant n° 77 : seule la colonne du forfait annuel en jours (base 218 jours) des cadres des niveaux VI et VII change, de 36 072,96 € (coefficient 370) à 81 710,76 € (700) ; les minima mensuels et la colonne de 1 607 heures sont inchangés. L'avenant corrige aussi la grille 2025 de l'avenant n° 75, que le package ne contient plus. Il est étendu par arrêté du 22 septembre 2026 (JORF du 30 septembre 2026, `extension: 2026-09-30`). Texte lu par l'API Légifrance le 26 novembre 2026.

## Version 2026.5

`2026.5`, applicable au **1er juillet 2026**, reprend la grille de l'avenant n° 80 du 30 juin 2026 ([KALITEXT000055051143](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055051143)), réévaluée de 1,34 % sur tous les coefficients (article 3) : minima mensuels de 1 897 € (176) à 6 000,41 € (700), forfait annuel de 1 607 heures de 31 788,12 € à 72 004,94 €, forfait de 218 jours de 36 556,34 € à 82 805,68 €. Elle garde la contribution conventionnelle de formation de la révision 2026.3. L'avenant est étendu par arrêté du 22 septembre 2026 (JORF du 30 septembre 2026, `extension: 2026-09-30`). Texte lu par l'API Légifrance le 26 novembre 2026.

## Prime d'ancienneté

Les révisions `2026.6` et `2026.7`, aux dates d'effet de `2026.4` et `2026.5`, ajoutent `prime d'ancienneté`, en €/mois, de l'article 3-6 de la convention ([KALIARTI000054433658](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000054433658), étendu) : le coefficient par la valeur du point (`valeur du point d'ancienneté`, 5,90 € à compter du 1er avril 2026, avenant n° 78, 5,80 € avant, avenant n° 76) et par le taux, 4 % à 3 ans, 6 % à 5 ans, puis un point de plus par an jusqu'à 10 % à 9 ans, 12 % à 10 ans, 13 % à 11 ans, 14 % à 12 ans, 15 % à 13 ans, 16 % à 14 ans et 18 % à 15 ans (`ancienneté`, années révolues). Au prorata du temps partiel ; « Les heures supplémentaires ne sont pas prises en compte ». Les cadres des niveaux VI et VII (coefficients 370 à 700) n'en ont pas (article 10-13). Textes lus par l'API Légifrance le 23 décembre 2026.
