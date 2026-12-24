# Journalistes — IDCC 1480

> La version 2025.1 a été supprimée pendant la bêta, le 2 novembre 2026, et la version 2026.1 le 12 décembre 2026, remplacée à la même date par 2026.2 : aucune période à partir du 1er janvier 2026 ne les choisissait plus. Les passages qui les citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2025.1 entre en vigueur le **1er septembre 2025** pour les entreprises signataires et à compter du **19 septembre 2025** pour les autres entreprises, conformément à l'avenant n° 4 du 4 juillet 2025 et à son extension publiée au Journal officiel le 19 septembre 2025. La valeur Publicodes est `journalistes` ; les règles sont sous `paie . convention collective . journalistes`.

## Versions

| Version | Date d'effet | Contenu |
|---|---|---|
| `2025.1` | 1er septembre 2025 | Grille des agences de presse, appliquée à tous les journalistes |
| `2025.2` | 1er septembre 2025 (adhérents), extension du 19 septembre 2025 (`extension`) | Même grille, réservée aux agences de presse par `forme de presse` (`agences de presse` ou `autres formes de presse`) ; `grille applicable` ; pas de minimum pour les autres formes de presse |
| `2026.1` | supprimée le 12 décembre 2026 | Grille de l'avenant n° 5 |
| `2026.2` | 1er septembre 2026 (adhérents), extension du 30 septembre 2026 (`extension`) | Même grille ; minima de piges des agences de presse et minimum légal d'une pige d'images fixes (`piges`) |

Les autres formes de presse (presse quotidienne nationale et régionale, presse hebdomadaire régionale, presse magazine, presse d'information spécialisée, radiodiffusion, membres du Spiil…) ont leurs propres accords de salaires dans la convention ([KALICONT000005635444](https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000005635444)), non modélisés : `2025.2` ne leur donne aucun minimum plutôt que la grille des agences.

## Grille salariale implémentée

| Groupe | Minimum mensuel brut |
|---:|---:|
| 1 | 1 905,12 € |
| 2 | 2 105,71 € |
| 3 | 2 299,90 € |
| 4 | 2 506,54 € |
| 5 | 2 752,38 € |
| 6 | 3 010,45 € |
| 7 | 3 252,50 € |
| 8 | 3 612,64 € |

Le minimum est proratisé une seule fois par la quotité de travail. Un groupe absent de la grille est signalé par `groupe hors grille` et retourne zéro afin que l'appelant puisse traiter l'anomalie.

## Audit explicite du référentiel de paie

L'avenant n° 4 porte sur les salaires minima des journalistes permanents d'agences de presse et sur des barèmes de piges. Les sources officielles inspectées pour cette livraison ne fournissent pas de modification générique et calculable de l'assiette générale, des taux ou plafonds de cotisations, des tranches, forfaits, exonérations, avantages en nature, prévoyance, santé, formation professionnelle ou AT/MP. Aucun endpoint payroll-wide n'est donc redéfini sous ce namespace ; le test dédié vérifie l'absence de collision avec `modele-social` et l'isolation hors convention.

Les primes autres que le 13e mois, indemnités, droits d'auteur, intéressement, épargne salariale et dispositions de temps de travail ne sont pas calculés ici : ils nécessitent des entrées et des règles dédiées et restent explicitement hors périmètre plutôt que d'être assimilés au salaire minimum. Les piges ont leurs minima par unité depuis la version `2026.2` (voir plus bas), sans calcul de la rémunération du mois.

## Sources officielles

- Avenant n° 4 du 4 juillet 2025 à l'accord du 3 juillet 2019, Légifrance, KALIARTI000052299406.
- Arrêté du 12 septembre 2025 portant extension de l'avenant, Journal officiel, NOR TSST2525479A, JORFTEXT000052260481.
- Convention collective nationale des journalistes du 1er novembre 1976, IDCC 1480, Légifrance.

## Version 2026.1

`2026.1`, applicable au **1er septembre 2026**, reprend les salaires mensuels bruts minima garantis des journalistes d'agences de presse de l'avenant n° 5 du 6 juillet 2026 ([KALITEXT000055051246](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055051246)) : +3 % pour le groupe 1 et +1 % pour les groupes 2 à 8, de 1 962,27 € à 3 648,77 €. Les barèmes de piges (article 3) ne sont pas modélisés. L'avenant s'applique aux autres entreprises à partir de la publication de son arrêté d'extension, du 22 septembre 2026 (JORF du 30 septembre 2026, `extension: 2026-09-30`). Texte lu par l'API Légifrance le 26 novembre 2026.

## Version 2026.2

`2026.2`, à la même date que `2026.1`, qu'elle remplace (1er septembre 2026, extension du 30 septembre 2026), garde la grille et ajoute sous `piges` les salaires minima bruts d'une pige :

| Règle (`piges . …`) | Minimum brut | Source |
|---|---:|---|
| `agences de presse . photographique demi-journée` | 74,10 € | Avenant n° 5, annexe 2 |
| `agences de presse . photographique journée` | 147,46 € | idem |
| `agences de presse . écrite feuillet` (1 500 signes) | 60,60 € | idem |
| `agences de presse . radio son` | 47,47 € | idem |
| `agences de presse . radio papier` | 52,52 € | idem |
| `agences de presse . radio journée` (6 heures au plus) | 104,86 € | idem |
| `agences de presse . radio journée longue` (plus de 6 heures) | 120,59 € | idem |
| `agences de presse . audiovisuelle correspondance journée` (cas n° 1) | 104,86 € | idem |
| `agences de presse . audiovisuelle correspondance journée avec commentaire` (cas n° 1) | 120,59 € | idem |
| `agences de presse . audiovisuelle journée` (cas n° 2) | 136,32 € | idem |
| `image fixe minimum légal` | 75,66 €, puis 76,91 € à partir du 1er janvier 2027 | C. propr. intell. D132-28 et D132-29, arrêté du 9 mai 2017 modifié par les arrêtés du 8 juin 2026 et du 4 décembre 2026 ([JORFTEXT000055202117](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055202117)) |

Les barèmes des agences ne s'appliquent qu'à la forme de presse `agences de presse` ; le minimum légal d'une pige d'images fixes s'applique à toutes les formes de presse (hors Mayotte). Ce sont des montants par unité : le nombre de piges du mois et leur nature ne sont pas des entrées des règles, et aucune règle ne compare la rémunération versée à ces minima. Textes lus par l'API Légifrance le 12 décembre 2026.

## 13e mois

Les révisions 2025.3 (version 2025.2) et 2026.3 (version 2026.2), à dates d'effet identiques, ajoutent le 13e mois de l'article 25 ([KALIARTI000005786620](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000005786620), lu sur Légifrance le 20 décembre 2026) : le salaire de décembre avec la prime d'ancienneté, par douzièmes à l'embauche et au départ, après 3 mois de présence, un mois civil comptant en entier à partir de 15 jours. Les règles `treizième mois` le décrivent ; l'application de paie calcule le montant.

- Le texte ne règle le prorata que pour le licenciement, la démission et l'embauche : il est appliqué aux autres départs.
- Les absences, dont l'article ne dit rien, comptent comme pour les congés payés.
- Ne sont pas décrits : le versement de février ou de mars pour une embauche en novembre ou en décembre, et le douzième des salaires de l'année des collaborateurs occasionnels, pigistes ou au salaire variable, versé en janvier.

## Prime d'ancienneté

Les révisions `2025.4` et `2026.4`, aux dates d'effet de `2025.3` et `2026.3`, ajoutent `prime d'ancienneté`, en €/mois (articles 23, [KALIARTI000005786618](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000005786618), et 24, [KALIARTI000005786619](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000005786619), étendus), somme de deux taux appliqués au minimum du groupe, au prorata du temps partiel :

| Années | Dans la profession | Dans l'entreprise |
|---:|---:|---:|
| 5 | 3 % | 2 % |
| 10 | 6 % | 4 % |
| 15 | 9 % | 6 % |
| 20 | 11 % | 9 % |

Entrées : `ancienneté` (années révolues dans l'entreprise, en qualité de journaliste professionnel) et `ancienneté dans la profession` (années révolues d'exercice du métier, toutes entreprises, celle de l'employeur comprise).

- Les formes de presse autres que les agences, dont les barèmes ne sont pas décrits, ont une prime de 0 €.
- Les journalistes rémunérés à la pige ont leur propre prime, non décrite : 5, 10, 15 et 20 % selon la durée de détention de la carte de presse, sur le barème de piges ou un coefficient de référence (accord du 7 novembre 2008, [KALIARTI000020277608](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000020277608), étendu).
- Les heures supplémentaires, dont l'article 23 ne dit rien, ne l'augmentent pas.

Elle entre dans le 13e mois, égal au salaire de décembre. Textes lus sur Légifrance le 24 décembre 2026.
