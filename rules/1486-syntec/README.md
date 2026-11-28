# Bureaux d’études techniques, cabinets d’ingénieurs-conseils et sociétés de conseils — IDCC 1486 (Syntec)

> Les versions 2025.1, 2026.1, 2026.2, 2026.3 et 2026.4 ont été supprimées pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne les choisissait plus. Les passages qui les citent retracent l’historique des règles reprises par les versions suivantes.
>
> Les versions 2026.5 et 2026.6 ont été supprimées pendant la bêta, le 13 novembre 2026 : aucune période à partir du 1er janvier 2026 ne les choisissait plus. Les passages qui les citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2025.1 entre en vigueur le 1er janvier 2025. Le fichier 2026.1 entre en vigueur le 1er janvier 2026 et ajoute la contribution conventionnelle de formation professionnelle. Le fichier 2026.2, en vigueur à la même date, la corrige : la version 2026.1 remplaçait la contribution légale par la contribution conventionnelle au lieu de l’y ajouter. Les métadonnées citent l’accord salarial du 26 juin 2024 et les textes de formation et de protection sociale de la branche. La valeur Publicodes de la convention est `syntec` ; les règles sont dans `paie . convention collective . syntec` et ne s’appliquent que lorsque cette convention est sélectionnée.

## Règles implémentées

- `coefficient` reçoit le coefficient de classification (défaut : `0`). La grille ETAM contient 240, 250, 275, 310, 355, 400, 450 et 500. Celle des ingénieurs et cadres contient 95, 100, 105, 115, 130, 150, 170, 210 et 270. L’application doit déterminer le coefficient à partir de la position conventionnelle ; elle doit notamment distinguer le coefficient 105 réservé à la position 2.1 avant 26 ans du coefficient 115 à partir de 26 ans.
- `salaire minimum conventionnel` donne le minimum brut mensuel à temps plein. La règle utilise `paie . contrat . statut cadre` de `modele-social` pour choisir `grille ingénieurs et cadres` ou `grille ETAM`. Par exemple, le coefficient ETAM 355 donne 2 045 €/mois et le coefficient cadre 130 donne 2 850 €/mois. Les montants ne sont pas proratisés par cette règle.
- `coefficient hors grille` vaut vrai lorsque le coefficient est absent de la grille correspondant au statut cadre. Dans ce cas, le minimum vaut `0 €/mois` : l’application doit signaler la classification manquante ou incohérente.
- `cotisations . formation professionnelle` ajoute à la contribution légale de `modele-social` la `contribution conventionnelle` Syntec : `0,05 %` de l’assiette pour les entreprises de moins de 50 salariés et `0,10 %` à partir de 50 salariés (dans la version 2026.1, ce taux remplaçait à tort la contribution légale). Le plancher annuel de 25 € par entreprise n'est pas calculé par un endpoint salarié mensuel.

- `congés payés . jours supplémentaires` (à partir de la révision 2026.3, en vigueur à la même date que 2026.2) donne les congés d'ancienneté de l'article 5.1, en jours ouvrés : 1 jour après 5 ans d'ancienneté, 2 après 10 ans, 3 après 15 ans, 4 après 20 ans. L'application renseigne `congés payés . ancienneté`, l'ancienneté acquise à l'ouverture de la période de prise des congés (le 1er mai à défaut de stipulation différente), et ajoute ces jours aux congés de la période. Les jours de fractionnement de l'article 5.1 (en jours ouvrés : 1 jour pour 3 ou 4 jours pris hors du 1er mai au 31 octobre, 2 jours à partir de 5, la cinquième semaine exclue) ne sont pas dans ce fichier.

Les primes, les majorations, la complémentaire santé et la prévoyance ne sont pas calculées par ce fichier. Les taux de prévoyance 2026 sont publiés pour les entreprises adhérentes au régime de branche, mais l'accord ne fixe pas une répartition employeur/salarié exploitable génériquement par le modèle ; ils restent donc à renseigner par le contrat. La sélection de version et la vérification du minimum applicable restent à la charge de l’application consommatrice. Les références juridiques détaillées figurent dans les métadonnées des fichiers Publicodes.

## Maintien de salaire

La révision 2026.4 ajoute le maintien de salaire conventionnel (articles 9.2 et 9.3) sous `maintien de salaire`, lu sur Légifrance le 24 octobre 2026 : les durées, taux, carences et modalités sont dans les sources de la version et dans `test/salary-maintenance.test.ts`. L’interface est décrite dans le README du package. La limite du complément de paternité à la valeur journalière du plafond de la sécurité sociale n’est pas reprise.

La révision 2026.5 ajoute les indemnités de licenciement (article 4.5), de départ volontaire à la retraite et de mise à la retraite (articles 4.6 et 4.8), sous `indemnité de rupture`, lus sur Légifrance le 28 octobre 2026 : les barèmes, seuils d'ancienneté et plafonds sont dans les sources de la version et dans `test/termination-indemnity.test.ts`, en mois de salaire de référence. Aucun montant propre pour la rupture conventionnelle.

## Contribution au dialogue social et au paritarisme

La révision 2026.6, en vigueur à la même date, ajoute `financement du paritarisme` : la contribution conventionnelle annuelle versée à l'ADESATT, de 0,2 ‰ (0,02 %) de la masse salariale brute de l'année précédente déclarée dans la DSN, due par toutes les entreprises de la branche quel que soit leur effectif (article 3.1 de l'accord du 25 octobre 2007, rédigé par l'article 3.5 de l'accord du 28 avril 2021, KALITEXT000044159279, étendu par arrêté du 4 février 2022), lu sur Légifrance le 8 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`, à côté de la contribution patronale légale au dialogue social de `modele-social` (0,016 %), dont elle est distincte. Le montant mensuel est une provision de 0,02 % de l'assiette du mois ; la régularisation sur la masse salariale déclarée de l'année précédente n'est pas calculée.

## Contribution conventionnelle de formation

La révision 2026.7, à la date d'effet de la version 2026.6, sort la part conventionnelle de la contribution de formation professionnelle (0,05 % de l'assiette des cotisations sous 50 salariés, 0,10 % à partir de 50) de la contribution légale : `formation professionnelle conventionnelle` s'ajoute à `paie . cotisations . total employeur`, et `paie . cotisations . autres employeur . formation professionnelle` redevient la seule contribution légale. Le montant total est inchangé.
