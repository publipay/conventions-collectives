# Distribution et commerce de gros des papiers-cartons — IDCC 3224

Le fichier [2025.1](3224-distribution-commerce-gros-papiers-cartons.2025.1.publicodes) reprend l'avenant n° 12 du 6 mars 2025 relatif aux salaires et minima conventionnels, applicable au 1er mars 2025 et étendu par arrêté du 21 juillet 2025 publié au Journal officiel du 1er août 2025.

La version [2026.1](3224-distribution-commerce-gros-papiers-cartons.2026.1.publicodes) reprend l'avenant n° 13 du 17 juin 2026 ([KALITEXT000055076816](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055076816), article 1er, [KALIARTI000055076820](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000055076820)), applicable au 1er juin 2026 pour les adhérents d'une organisation signataire et étendu par arrêté du 12 octobre 2026 (JORF du 15 octobre 2026, JORFTEXT000054983850, `extension: 2026-10-15`) : minima de 1 879,02 € (I.1) à 4 584,02 € (V.3) et garanties annuelles de 23 570,17 € à 58 308,73 €. Il ne change ni la prime de panier de nuit ni la part patronale de la santé. Textes lus sur Légifrance le 24 décembre 2026.

La valeur Publicodes est `distribution commerce gros papiers cartons` ; les règles sont sous `paie . convention collective . distribution commerce gros papiers cartons`.

## Règles implémentées

- `niveau et échelon` reçoit les 13 classifications I.1 à V.3 de l'avenant n° 12.
- `grille mensuelle` expose les salaires minima mensuels bruts à temps plein, de 1 811,80 € à 4 516,80 € (de 1 879,02 € à 4 584,02 € à partir du 1er juin 2026).
- `salaire minimum conventionnel` applique la quotité de travail une seule fois.
- `salaire minimum annuel conventionnel` expose les garanties annuelles brutes correspondantes en €/an, sans conversion en minimum mensuel.
- `financement patronal frais de santé` expose la part patronale minimale de 55 %.
- `prime panier de nuit` expose le montant conventionnel de 6,30 € par nuit, sans déclencher automatiquement son attribution.
- `niveau et échelon hors grille` détecte une classification absente.

## Limites et audit paie

Les conditions individuelles de la prime de panier, les dispositions propres aux commerciaux itinérants, les congés, les cotisations détaillées et les autres primes ne sont pas déduites automatiquement : elles nécessitent des données de contrat, d'activité ou d'entreprise supplémentaires. Le minimum conventionnel doit être comparé par l'application au SMIC lorsqu'il est plus favorable.

## Sources officielles

- [Avenant n° 12 du 6 mars 2025 — Légifrance](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000051947672?idConteneur=KALICONT000036605374)
- [Arrêté d'extension du 21 juillet 2025 — Journal officiel](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000052020326)

## Prime d'ancienneté

La révision `2025.2`, à la date d'effet de `2025.1`, et la version `2026.1` ont `prime d'ancienneté`, en €/mois (article 10.5, [KALIARTI000036232083](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000036232083), étendu), pour les ouvriers, employés, techniciens et agents de maîtrise (niveaux I à IV) : 3, 6, 9, 12 et 15 % après 3, 6, 9, 12 et 15 ans du **minimum du niveau I échelon 1**, quel que soit le niveau (1 811,80 €, puis 1 879,02 €). Elle suit les heures du mois, « toutes les heures étant comptées au taux normal » : les heures supplémentaires l'augmentent sans leur majoration. Les ingénieurs et cadres (niveau V) n'en ont pas. Entrée : `ancienneté` (années révolues). Textes lus sur Légifrance le 24 décembre 2026.
