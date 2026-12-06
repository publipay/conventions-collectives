# Assainissement et maintenance industrielle — IDCC 2272

> La version 2026.1 a été supprimée pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.

La version `2026.2` (qui remplace `2026.1`, même date d'effet) modélise la grille des salaires minima conventionnels mensuels applicable au **1er avril 2026** pour 151,67 heures. Elle reprend l'avenant n° 45 du 20 février 2026, étendu par arrêté du 5 mai 2026 publié au Journal officiel le 16 mai 2026.

La valeur Publicodes est `assainissement et maintenance industrielle` et les règles sont sous `paie . convention collective . assainissement et maintenance industrielle`.

## Règles implémentées

- `coefficient` reçoit l'un des coefficients de la classification modélisée : `170`, `185`, `200`, `215`, `230`, `245`, `260`, `280`, `320`, `430`, `500`, `580`, `760`, `1120` ou `1470`.
- `salaire minimum conventionnel` expose le minimum mensuel pour 151,67 heures, proratisé selon `paie . contrat . temps de travail . quotité`.
- La grille reprend telle quelle le tableau publié à l'article I de l'avenant (partie fixe `1 052,484 €`, valeur du point `4,632 €`, montants exceptionnels 2026 de `1 863 €` pour le coefficient 170 et `1 913,63 €` pour le coefficient 185). Le tableau publié est de quelques centimes supérieur à la formule `1 052,484 € + coefficient × 4,632 €` (la version `2026.1` appliquait cette formule). Pour les coefficients 760, 1 120 et 1 470, le texte donne un montant annuel (54 875,85 €, 74 886,40 €, 94 341,59 €), divisé par 12.
- Les coefficients absents de la grille rendent le minimum nul et exposent `coefficient hors grille` à `vrai`.

## Sources officielles

- Avenant n° 45 du 20 février 2026 relatif à la réévaluation des salaires minima conventionnels au 1er avril 2026, texte KALI `KALITEXT000054303965`, articles `KALIARTI000054303969` et `KALIARTI000054303970`.
- Arrêté du 5 mai 2026 portant extension de l'avenant, publié au Journal officiel le 16 mai 2026, `JORFTEXT000054104243`.

## Audit paie et limites

L'avenant modélisé porte sur les salaires minima. Le modèle ne déduit pas le coefficient du poste et ne calcule pas les primes, majorations, indemnités, frais, prévoyance ou autres obligations conventionnelles ; ces éléments nécessitent des données contractuelles ou des règles distinctes.

## Tests

`test/assainissement-maintenance-industrielle-2026-2.test.ts` (version `2026.2`) et `test/assainissement-maintenance-industrielle.test.ts` (version `2026.1`, conservée) vérifient la date et les sources, les coefficients de la grille, la formule et les exceptions 2026, la proratisation, les coefficients hors grille et l'inapplicabilité pour une autre convention.

## Version 2026.3

`2026.3`, applicable au **1er octobre 2026** pour les adhérents des organisations signataires et au **21 novembre 2026** pour les autres (`extension`, arrêté du 20 novembre 2026, JORF du 21 novembre 2026), reprend la grille de l'avenant n° 46 du 15 septembre 2026 ([KALITEXT000055165968](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055165968)) : partie fixe portée à 1 065,114 €, valeur du point inchangée à 4,632 €, coefficients 170 = 1 885,36 € et 185 = 1 936,59 €, jusqu'à 580 = 3 751,67 € par mois ; cadres 760, 1 120 et 1 470 = 55 025,21 €, 75 035,45 € et 94 489,85 € par an. Texte lu par l'API Légifrance le 6 décembre 2026.
