# Production agricole et CUMA — IDCC 7024

> Les versions 2025.1 et 2025.2 ont été supprimées pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne les choisissait plus. Les passages qui les citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2025.1 reprend l'avenant n° 9 du 12 mars 2025, étendu par arrêté du 4 juin 2025 publié au Journal officiel du 11 juin 2025. La grille est applicable au 1er juillet 2025.

La révision 2025.2, même date d'effet, corrige `coefficient hors grille` : en 2025.1, la règle exigeait un coefficient à la fois inférieur à 9 et supérieur à 400, et n'était donc jamais vraie. En 2025.2, seul un coefficient inférieur à 9 est hors grille, le palier 12 couvrant 400 points et plus. La révision [2025.3](7024-production-agricole-cuma.2025.3.publicodes) a les mêmes règles et source les bornes des paliers sur le texte officiel de l'article 4.5 (Légifrance, `KALIARTI000042949918`) : palier 1 de 9 à 11, palier 12 à partir de 400 sans borne supérieure.

La version [2026.1](7024-production-agricole-cuma.2026.1.publicodes) reprend l'avenant n° 10 du 20 janvier 2026 (Légifrance `KALITEXT000054162294`), étendu par arrêté du 1er avril 2026 publié au Journal officiel du 4 avril 2026 : elle est applicable au **1er mai 2026**, premier jour du mois civil suivant la parution de l'arrêté. Les règles sont celles de 2025.3 et les taux horaires passent de 11,88 € - 23,88 € à 12,02 € - 24,16 €. L'avenant n° 11 du 2 juillet 2026, qui prévoit une nouvelle grille, n'était ni étendu ni publié sur Légifrance à la date de cette version : il n'est pas modélisé.

## Règles implémentées

- `coefficient` couvre les paliers 1 (coefficients 9 à 11) à 12 (400 points et plus) ;
- `salaire minimum conventionnel` expose les minima horaires bruts de 2025.1 à 2025.3 (11,88 €, 11,97 €, 12,14 €, 12,40 €, 12,93 €, 13,54 €, 14,33 €, 15,32 €, 16,58 €, 18,36 €, 20,90 € et 23,88 €) et ceux de 2026.1 (12,02 €, 12,11 €, 12,28 €, 12,55 €, 13,08 €, 13,70 €, 14,50 €, 15,50 €, 16,78 €, 18,58 €, 21,15 € et 24,16 €) ;
- `coefficient hors grille` signale un coefficient inférieur à 9 (à partir de 2025.2).

La source fixe un minimum horaire. Aucune conversion automatique en minimum mensuel ou annuel n'est effectuée : la durée réellement rémunérée et les règles de paie agricoles doivent rester fournies par le calcul appelant.

## Audit paie et limites

Les salariés de cette convention relèvent du régime agricole (Mutualité sociale agricole). Ce modèle ne couvre que la grille conventionnelle : combiné à `modele-social`, il donne les cotisations du régime général, et non celles de la MSA.

L'avenant salarial, le conteneur officiel IDCC 7024, les accords de protection sociale et de formation professionnelle ainsi que leurs éventuels arrêtés d'extension ont été recherchés pour les changements de cotisations salarié et employeur, assiettes, taux, plafonds, tranches, forfaits, santé, prévoyance, retraite complémentaire, formation professionnelle, AT/MP, primes, indemnités, frais et avantages en nature. Aucun taux ou assiette conventionnel générique supplémentaire, applicable à toute la branche et calculable avec les seules entrées de ce modèle, n'a été retenu. Les cotisations légales, la santé, la prévoyance, la retraite, la formation, l'AT/MP et les contributions conventionnelles éventuelles restent externes et ne sont pas remplacées par zéro.

La prime d'ancienneté de la Bretagne est calculée depuis les révisions 2025.4 et 2026.2 (voir plus bas). Celles des autres territoires, les primes et indemnités liées aux travaux agricoles, déplacements, repas, astreintes, heures supplémentaires, congés, avantages en nature et frais dépendent de la situation et des accords territoriaux ou filières ; ils ne sont pas extrapolés. Les accords régionaux ou départementaux et les filières agricoles ayant des garanties plus favorables nécessitent une entrée de périmètre distincte.

## Sources officielles

- Avenant n° 10 du 20 janvier 2026 relatif aux salaires, Légifrance, texte `KALITEXT000054162294`, étendu par arrêté du 1er avril 2026 (JORF du 4 avril 2026, `JORFTEXT000053762935`).
- Avenant n° 9 du 12 mars 2025 relatif aux salaires minima, Légifrance, texte `KALITEXT000051787305`.
- Arrêté du 4 juin 2025 portant extension, publié au Journal officiel du 11 juin 2025.
- Conteneur officiel de la convention, Légifrance, IDCC 7024.
- Recherche des textes officiels dédiés aux cotisations salarié/employeur, assiettes, plafonds, tranches, forfaits, santé, prévoyance, retraite, formation, AT/MP, primes, avantages et frais : aucune règle calculable additionnelle retenue.

## Prime d'ancienneté

Les révisions `2025.4` et `2026.2`, aux dates d'effet de `2025.3` et `2026.1`, ajoutent `prime d'ancienneté`, en €/mois, pour la **Bretagne seulement** (accord territorial du 30 août 2023, [KALITEXT000049337609](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000049337609), étendu, en vigueur le 1er juillet 2024, article 7, [KALIARTI000049337629](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000049337629)) : 1 % après 2 ans, 2 % après 3 ans, 0,5 % de plus par an, 8 % au plus à 15 ans, à partir du premier jour du mois suivant.

- **Territoire** : `département`, que l'application renseigne d'après le code postal de l'établissement, vaut 22, 29, 35 ou 56. Ailleurs, ou sans code postal, la règle donne 0 € : les autres accords territoriaux ne sont pas décrits.
- **Assiette** : la « rémunération brute de base », hors heures supplémentaires et autres majorations ou primes.
- **Entreprises sans prime auparavant** (article 8.1) : l'ancienneté n'y compte que depuis le 1er janvier 2025. L'application saisit alors le montant du salarié.
- Les centres équestres, les parcs zoologiques et deux conventions voisines (7009 et 8526) sont hors du champ de l'accord.

Entrée : `ancienneté` (années révolues). Textes lus sur Légifrance le 24 décembre 2026.
