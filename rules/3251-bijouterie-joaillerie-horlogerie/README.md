# Convention collective nationale de la bijouterie, joaillerie, orfèvrerie, horlogerie — IDCC 3251

Le fichier [2025.1](3251-bijouterie-joaillerie-horlogerie.2025.1.publicodes) reprend l'accord du 19 mars 2025 relatif aux salaires minima conventionnels, revalorisés de 1,5 % au 1er avril 2025 et étendu par arrêté du 12 septembre 2025.

## Règles implémentées

- `classification` accepte les niveaux 1 à 7 avec échelons 1 à 4 ;
- `salaire minimum conventionnel` expose le minimum mensuel brut à 151,67 heures et le prorate selon la quotité de travail ;
- `classification hors grille` bloque les classifications non couvertes et retourne 0 plutôt que d'extrapoler ;
- `audit paie` conserve explicitement les limites de l'audit des cotisations et autres rubriques.

## Audit paie et limites

L'accord salarial et son arrêté d'extension ont été examinés avec recherche dédiée des évolutions de cotisations salariales et patronales, assiettes, plafonds, tranches, forfaits, frais de santé, prévoyance, formation professionnelle, AT/MP, primes, indemnités, avantages en nature et remboursements de frais. Aucun taux conventionnel chiffré exploitable n'est ajouté : les régimes légalement applicables et les contrats d'entreprise restent gérés par `modele-social` ou par des entrées externes. Le taux AT/MP est notifié à l'employeur et les éléments de planning (nuit, dimanche, jours fériés, heures supplémentaires) ne sont pas déductibles de la seule grille salariale. Cette omission documentée ne vaut pas renonciation aux obligations conventionnelles.

Les niveaux hors grille ne sont pas extrapolés ; les catégories particulières, primes autres que celle d'ancienneté (voir plus bas) et avantages nécessitent des données supplémentaires et restent non automatisés.

## Sources officielles

- Accord du 19 mars 2025 relatif aux salaires minima conventionnels — Légifrance, texte `KALITEXT000052299815`.
- Arrêté du 12 septembre 2025 portant extension de l'accord — JORF du 19 septembre 2025.
- Convention collective nationale de la bijouterie, joaillerie, orfèvrerie, horlogerie du 3 octobre 2023 — Légifrance, conteneur `KALICONT000048984729`.

## Financement du paritarisme

L'accord du 10 décembre 2024 relatif à la contribution au dialogue social (KALITEXT000051295572), article 3.2, fixe une contribution annuelle forfaitaire selon la taille de l'entreprise : 500 € de moins de 10 salariés, 875 € de 11 à moins de 50, 1 250 € de 50 à moins de 100 et 1 875 € à partir de 100 salariés. Ce montant est dû par l'entreprise, non par salarié et par mois : il n'est pas calculé sur le bulletin et aucune version ne l'ajoute. Lu sur Légifrance le 9 novembre 2026.

## Version 2026.1

`2026.1`, applicable au **1er juillet 2026**, reprend les salaires minimaux de l'accord du 9 juin 2026 ([KALITEXT000055028592](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055028592)), article 2 : +1,9 % sur toute la grille, arrondi, de 1 900 € (1.1) à 6 684 € (7.4). L'accord s'applique aux adhérents au 1er juillet 2026 et aux autres au plus tard à son extension, par arrêté du 24 août 2026 (JORF du 4 septembre 2026, `extension: 2026-09-04`). Texte lu par l'API Légifrance le 26 novembre 2026.

## Prime d'ancienneté

Les révisions `2025.2` et `2026.2`, aux dates d'effet de `2025.1` et `2026.1`, ajoutent `prime d'ancienneté`, en €/mois (article 38, [KALIARTI000048974531](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000048974531), étendu), pour les salariés non cadres : 39 € après 3 ans, puis 13 € de plus par année jusqu'à 195 € à 15 ans, les mêmes pour tous les niveaux, au prorata du temps partiel. Une absence non rémunérée la réduit comme le salaire : l'application le fait.

Entrée : `ancienneté` (années révolues). L'article 19 y compte les contrats antérieurs et une mutation concertée dans le groupe : ils se saisissent comme ancienneté reprise. Elle ne compte pas dans la comparaison au minimum (article 34.2). Textes lus sur Légifrance le 24 décembre 2026.
