# Activités du déchet — IDCC 2149

> La version 2026.1 a été supprimée pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier [2026.2](2149-activites-dechet.2026.2.publicodes) entre en vigueur le 1er janvier 2026. Il retient la dernière valeur du point officiellement publiée, 18,67 € au 1er janvier 2025, faute de texte officiel 2026 opposable à l'ensemble du champ. La convention distingue les minima mensuels des coefficients 100 à 132 et les minima annuels des coefficients 150 à 170.

La convention collective nationale des activités du déchet du 16 avril 2019 (brochure 3156) classe les emplois par coefficient, de 100 à 170. La valeur Publicodes est `activités du déchet` ; les règles sont sous `paie . convention collective . activités du déchet`.

## Règles implémentées

- `coefficient` reçoit le coefficient, parmi les onze valeurs suivantes (défaut : 0) :

| Coefficient | Niveau et position | Minimum mensuel (151,67 h) |
|---|---|---|
| `100` | I | 1 867,00 € |
| `104` | II.1 | 1 941,68 € |
| `107` | II.2 | 1 997,69 € |
| `110` | II.3 | 2 053,70 € |
| `114` | III.1 | 2 128,38 € |
| `118` | III.2 | 2 203,06 € |
| `125` | III.3 | 2 333,75 € |
| `132` | III.4 | 2 464,44 € |
| `150` | IV.1 | 33 606,00 € / an |
| `167` | IV.2 | 37 414,68 € / an |
| `170` | V | 38 086,80 € / an |

- `valeur du point` vaut 18,67 €, dernière valeur officiellement publiée et utilisée faute de nouvelle valeur opposable.
- `salaire minimum conventionnel` couvre les coefficients 100 à 132 et multiplie le coefficient par la valeur du point, puis par `paie . contrat . temps de travail . quotité` de `modele-social`. Le montant ne doit donc pas être proratisé une seconde fois. Par exemple, le coefficient 125 vaut 2 333,75 €/mois à temps complet et 1 166,88 €/mois à mi-temps.
- `salaire minimum annuel conventionnel` couvre les coefficients 150 à 170, en €/an, et applique la quotité une seule fois.
- `coefficient hors grille` signale un coefficient absent des onze coefficients : le minimum vaut alors `0 €/mois` et l’application doit traiter l’anomalie.

Les minima mensuels de la grille sont comparés au SMIC par `modele-social`; les coefficients IV et V sont exposés en annuel.

## Limites

- Dans `2026.2`, la valeur de 18,67 € est celle du 1er janvier 2025 ; les valeurs de 2026 sont dans `2026.3` et `2026.4`.
- Les indemnités (salissure, repas) et les primes de la convention autres que le 13e mois et la prime d'ancienneté ne sont pas modélisées.
- Les coefficients absents du tableau, notamment ceux des cadres, ne sont pas repris.

## Versions 2026.3 et 2026.4

- `2026.3`, applicable au **1er janvier 2026** : valeur du point de **18,90 €** (avenant n° 82 du 15 décembre 2025, [KALITEXT000055221665](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055221665)), soit 1 890 €/mois au coefficient 100.
- `2026.4`, applicable au **1er juillet 2026** : valeur du point de **19,13 €** (avenant n° 85 du 11 juin 2026, [KALITEXT000055221720](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055221720)), soit 1 913 €/mois au coefficient 100.

Les deux avenants sont étendus par arrêté du 23 novembre 2026 (JORF du 24 novembre 2026) : les employeurs hors organisation signataire restent sur `2026.2` (18,67 €) jusqu'au **24 novembre 2026** (`extension`). L'avenant n° 84 du 20 mai 2026 ([KALITEXT000055221703](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055221703)), qui rend mensuel le minimum des coefficients 150 à 167 au 1er janvier 2027, n'est pas étendu et n'est pas modélisé. Textes lus par l'API Légifrance le 17 décembre 2026.

## 13e mois

Les révisions 2026.5 (version 2026.2), 2026.6 (version 2026.3) et 2026.7 (version 2026.4), à dates d'effet identiques, ajoutent le 13e mois (article 3.16, [KALIARTI000043222996](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000043222996), lu sur Légifrance le 20 décembre 2026) : un mois de salaire après 6 mois d'ancienneté pour un salarié présent au 31 décembre, pro rata temporis à l'embauche, et au départ à la retraite sans condition de présence. Le texte laisse les absences à l'entreprise : elles sont comptées comme pour les congés payés. Le changement de titulaire d'un marché public, autre cas de prorata, n'est pas décrit.

L'application de paie renseigne l'ancienneté, le motif d'un départ avant le 31 décembre et chaque jour d'absence de l'année (motif, part du salaire maintenue, assimilation au travail effectif pour les congés payés), lit sous `treizième mois` le droit (`éligible`), le salaire de référence et ce qu'il comprend, la part due et la part de présence d'un jour d'absence, et calcule le montant. Les chiffres et conditions du texte sont vérifiés par `test/thirteenth-month.test.ts`.

## Prime d'ancienneté

Les révisions `2026.8`, `2026.9` et `2026.10`, aux dates d'effet de `2026.5`, `2026.6` et `2026.7`, ajoutent `prime d'ancienneté`, en €/mois (article 3.15, [KALIARTI000043222872](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000043222872), étendu) : 2, 4, 6, 8, 9, 10, 13, 15 et 16 % après 2, 4, 6, 8, 10, 12, 14, 16 et 20 ans du salaire mensuel conventionnel (le coefficient multiplié par la valeur du point), pour les niveaux I à IV ; rien pour le niveau V (coefficient 170). Les heures supplémentaires étant calculées sur le salaire de base majoré de la prime (article 3.7, [KALIARTI000043222498](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000043222498)), elle suit les heures du mois, les heures supplémentaires avec leur majoration. Elle entre dans le salaire de référence du 13e mois. Entrée : `ancienneté` (années révolues). Textes lus sur Légifrance le 24 décembre 2026.
