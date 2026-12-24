# Industrie de la fabrication des ciments — IDCC 3233

Le fichier [2026.2](3233-industrie-fabrication-ciments.2026.2.publicodes) est applicable à compter du 1er janvier 2026 : l’article 4.2 de l’avenant du 16 avril 2026 relatif aux salaires minima garantis 2026 prévoit qu’il « prend effet rétroactivement à compter du 1er janvier 2026 ». Le fichier [2026.1](3233-industrie-fabrication-ciments.2026.1.publicodes), publié avec la date du 9 juillet 2026 (JORF de l’arrêté d’extension), porte la même grille ; il est conservé car une version publiée ne change jamais, et la version 2026.2 couvre la période du 1er janvier au 8 juillet 2026.

La convention collective nationale de l’industrie de la fabrication des ciments du 2 octobre 2019 couvre les entreprises relevant de l’IDCC 3233.

## Règles implémentées

- `catégorie` distingue les ouvriers et employés, techniciens et agents de maîtrise (`ouvriers et ETAM`) des ingénieurs et cadres (`ingénieurs et cadres`).
- `coefficient` reçoit les coefficients publiés dans les sous-titres II.D et III.B.
- `salaire minimum conventionnel` donne le SMH mensuel des ouvriers et ETAM, ou le SMB mensuel des ingénieurs et cadres, proratisé selon la quotité de travail.
- `salaire minimum annuel conventionnel` donne le SMAG annuel des ouvriers et ETAM ou le SAB annuel des ingénieurs et cadres, proratisé selon la quotité de travail.
- `coefficient hors grille` vaut vrai pour un coefficient absent de la grille de la catégorie ; les minima retournent alors `0`.

## Grille 2026.1 et 2026.2 (identiques)

### Ouvriers et ETAM

| Coefficient | SMH mensuel | SMAG annuel à l'embauche |
|---:|---:|---:|
| 140 | 1 851 € | 25 618,30 € |
| 150 | 1 861 € | 25 751,30 € |
| 160 | 1 873 € | 25 910,90 € |
| 170 | 1 886 € | 26 083,80 € |
| 180 | 1 900 € | 26 270,00 € |
| 190 | 1 919 € | 26 522,70 € |
| 205 | 1 993 € | 27 506,90 € |
| 215 | 2 089 € | 28 783,70 € |
| 225 | 2 185 € | 30 060,50 € |
| 235 | 2 283 € | 31 363,90 € |
| 245 | 2 387 € | 32 747,10 € |
| 255 | 2 569 € | 35 167,70 € |
| 270 | 2 626 € | 35 925,80 € |
| 290 | 2 824 € | 38 559,20 € |
| 310 | 3 029 € | 41 285,70 € |
| 335 | 3 275 € | 44 557,50 € |
| 360 | 3 539 € | 48 068,70 € |

### Ingénieurs et cadres

| Coefficient | SMB mensuel | SAB annuel |
|---:|---:|---:|
| 185 | 1 896 € | 24 648 € |
| 210 | 2 152 € | 27 976 € |
| 230 | 2 357 € | 30 641 € |
| 250 | 2 562 € | 33 306 € |
| 270 | 2 767 € | 35 971 € |
| 290 | 2 971 € | 38 623 € |
| 310 | 3 176 € | 41 288 € |
| 330 | 3 381 € | 43 953 € |
| 350 | 3 586 € | 46 618 € |
| 360 | 3 689 € | 47 957 € |
| 370 | 3 791 € | 49 283 € |
| 380 | 3 893 € | 50 609 € |
| 390 | 3 996 € | 51 948 € |
| 400 | 4 098 € | 53 274 € |
| 600 | 6 147 € | 79 911 € |

## Sources officielles

- [Avenant du 16 avril 2026 relatif aux salaires minima garantis 2026 — Légifrance](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000054872436)
- [Arrêté du 6 juillet 2026 portant extension — Journal officiel](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054400063), publié le 9 juillet 2026.

## Limites

- Seules les grilles de salaires minima de l’avenant n° 18 sont modélisées ; les autres dispositions de la convention ne le sont pas.
- Les minima des ouvriers et ETAM sont modélisés comme minima mensuels pour un temps complet ; les minima des ingénieurs et cadres restent disponibles dans leur unité annuelle et sont aussi exposés au douzième par la règle mensuelle.
- La prime d'ancienneté est calculée depuis les révisions 2026.5 et 2026.6 (voir plus bas). Les mécanismes de comparaison annuelle, les autres primes et les autres compléments conventionnels ne sont pas modélisés.
- Les classifications ou coefficients absents des annexes restent inapplicables ; aucune valeur n’est extrapolée.

## Treizième mois et allocation de fin d'année

Les révisions 2026.3 (version 2026.1) et 2026.4 (version 2026.2), à dates d'effet identiques, ajoutent, pour les ouvriers et ETAM, la prime de treizième mois de l'article II.2.3 ([KALIARTI000041685891](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000041685891), lu sur Légifrance le 20 décembre 2026), 100 % du salaire mensuel de base, et l'allocation de fin d'année de l'article II.2.4 ([KALIARTI000041685892](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000041685892)), 30 % de ce treizième mois pour un salarié inscrit à l'effectif le 31 décembre : le `taux` vaut 130 % en décembre et 100 % à un départ. Les règles `treizième mois` le décrivent ; l'application de paie calcule le montant.

- L'absence compte comme elle est payée (article II.6.4) : en entier à plein traitement, pour la moitié à demi-traitement, 2, 3 ou 4 mois chacun selon l'ancienneté (2, 5, 10 ans). Les 6 jours de carence de la maladie et de l'accident de trajet ne comptent pas. Entre 1 et 2 ans, la part de l'indemnité légale.
- Les durées sont comptées dans l'année civile, après une seule carence.
- Le titre III des ingénieurs et cadres ne prévoit pas de treizième mois.
- La prime de vacances n'est pas décrite.

## Prime d'ancienneté

Les révisions `2026.5` et `2026.6`, aux dates d'effet de `2026.3` et `2026.4`, ajoutent `prime d'ancienneté`, en €/mois (article II.2.5, [KALIARTI000041685893](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000041685893), étendu), pour les ouvriers et ETDAM : 3, 6, 9, 12, 15 et 18 % du salaire de base réel après 3, 6, 9, 12, 15 et 18 ans. Le titre III, celui des ingénieurs et cadres, n'en prévoit pas.

- **Assiette** : le salaire de base du contrat, « primes et accessoires exclus », sans les heures supplémentaires. La prime de polyvalence de niveau supérieur s'y ajoute selon l'article 3.I.g de l'annexe des classifications ([KALIARTI000041686025](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000041686025)) : l'application ne la connaît pas, elle n'est pas comptée.
- **Minimum** : l'article II.2.1 compare au minimum mensuel le seul salaire de base, sans la prime. La garantie annuelle de l'article II.2.2 ([KALIARTI000041685890](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000041685890)), elle, la comprend ; elle n'est pas vérifiée.
- **13e mois** : il porte sur le salaire mensuel de base (article II.2.3), sans la prime.

Entrée : `ancienneté` (années révolues). La durée des contrats antérieurs dans l'entreprise se saisit comme ancienneté reprise. Textes lus sur Légifrance le 24 décembre 2026.
