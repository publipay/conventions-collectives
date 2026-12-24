# Mareyeurs-expéditeurs — IDCC 1589

- [2024.1](1589-mareyeurs-expediteurs.2024.1.publicodes) : 1er décembre 2024, autres employeurs à partir du 18 mars 2025 (avenant du 29 novembre 2024).
- [2026.1](1589-mareyeurs-expediteurs.2026.1.publicodes) : 1er janvier 2026, autres employeurs à partir du 17 avril 2026 (avenant du 18 décembre 2025).

La valeur Publicodes est `mareyeurs expéditeurs` ; les règles sont sous `paie . convention collective . mareyeurs expéditeurs`.

## Règles implémentées

- `niveau` : niveau de I à VIII de la grille.
- `salaire minimum conventionnel` : salaire mensuel de la grille pour 151,67 heures, multiplié par `paie . contrat . temps de travail . quotité` de modele-social ; le montant ne doit donc pas être proratisé une seconde fois.
- `niveau hors grille` signale un niveau absent de la grille.

## Limites

- Le passage du niveau I au niveau II après 6 mois d'ancienneté (article 2 des avenants) n'est pas automatique : le niveau reste à saisir.
- Seuls les minima de salaire et la prime d'ancienneté (versions 2024.2, 2026.3 et 2026.4) sont modélisés : autres primes, dont la prime de fin d'année, majorations, maintien de salaire, indemnités de rupture, santé et prévoyance ne le sont pas.
- Le SMIC reste un plancher à appliquer par le moteur de paie.

## Sources

- Avenant du 29 novembre 2024 : https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000051314709 (arrêté du 25 février 2025, JORF du 18 mars 2025).
- Avenant du 18 décembre 2025 : https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000054066611 (arrêté du 8 avril 2026, JORF du 17 avril 2026).
- Convention collective nationale du 15 mai 1990, conteneur KALICONT000005635209.

## Version 2026.2

`2026.2`, applicable au **1er juillet 2026**, reprend les salaires mensuels de l'avenant du 24 juin 2026 relatif aux salaires minima au 1er juillet 2026 ([KALITEXT000055076752](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055076752)), article 1er : de 1 867,06 € (niveau I) à 3 499,03 € (niveau VIII) pour 151,67 heures. L'avenant est étendu par arrêté du 8 octobre 2026 (JORF du 13 octobre 2026, `extension: 2026-10-13`). Texte lu par l'API Légifrance le 26 novembre 2026.

## Prime d'ancienneté

Les révisions `2024.2`, `2026.3` et `2026.4`, aux dates d'effet de `2024.1`, `2026.1` et `2026.2`, ajoutent `prime d'ancienneté`, en €/mois (annexe II, points 2 et 6, rédigée par l'avenant n° 44 du 18 mai 2017, [KALIARTI000035744677](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000035744677), étendu) : 1, 3, 4, 6, 8 et 10 % du salaire minimum du niveau à 1, 3, 6, 9, 12 et 15 ans, au prorata du temps partiel, sans les heures supplémentaires. Les cadres (niveaux VII et VIII) n'en ont pas. Entrée : `ancienneté` (années révolues). Textes lus sur Légifrance le 24 décembre 2026.
