# Personnel au sol des entreprises de transport aérien — IDCC 0275

> Les versions 2025.2 et 2025.3 ont été supprimées pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne les choisissait plus. Les passages qui les citent retracent l’historique des règles reprises par les versions suivantes.

Les modèles `2025.2`, `2025.3` et `2025.4` transposent l'avenant n° 100 du **2 avril 2025** relatif aux salaires de la convention collective nationale du personnel au sol des entreprises de transport aérien (brochure 3177). Cet avenant a été **étendu par arrêté du 2 juin 2025** (JORF du 27 juin 2025) : la grille s'applique à tous les employeurs du champ, signataires ou non.

| Version | Date d'effet | Grille |
|---|---|---|
| `2025.2` | 1er avril 2025 | grille du 1er avril 2025 (160 : 1 836 € … 750 : 5 906 €) |
| `2025.3` | 1er septembre 2025 | grille du 1er septembre 2025 (245 : 2 096 €, 360 : 2 976 €, 750 : 5 916 €) |
| `2025.4` | 1er novembre 2025 | grille du 1er novembre 2025 (160 : 1 845 € … 750 : 5 925 €) |

La version `2025.1` (même date d'effet que `2025.2`) était erronée : elle appliquait dès le 1er avril 2025 les montants du 1er novembre 2025 aux coefficients 160 à 235 et 360 à 750, et ne s'appliquait qu'aux employeurs signataires ou adhérents. Elle est remplacée par `2025.2`.

## Règles calculées

- `coefficient` est le coefficient de classification fourni par l'application (160, 165, 175, 185, 190, 195, 200, 220, 235, 245, 260, 270, 290, 295, 300, 360, 420, 510, 600, 750).
- `grille` donne le minimum hiérarchique mensuel brut à temps plein ; `salaire minimum conventionnel` applique une seule fois `paie . contrat . temps de travail . quotité`.
- `coefficient hors grille` vaut `oui` lorsque le coefficient n'est pas dans la grille ; le minimum est alors non applicable.
- `indemnité de panier` expose séparément `7,40 €/jour` (article 2, au lieu de 7,10 €, à compter du 1er avril 2025) ; elle n'est pas ajoutée au salaire minimum.
- Les révisions `2025.2` à `2025.4` portent `extension: 2025-06-29` (arrêté du 2 juin 2025, JORF du 27 juin 2025 ; article 7 : application aux non-adhérents un jour franc après la publication). La révision `2025.1`, qui portait les règles d'adhésion, est supprimée.

## Limites

- Le palier du 1er novembre est écrit « au 1er novembre 2025 ou à la date d'application du prochain arrêté relatif au relèvement du Smic » ; le modèle retient le 1er novembre 2025.
- L'article 7 prévoit l'application aux non-adhérents un jour franc après la publication de l'arrêté d'extension (27 juin 2025) ; les dates d'effet retenues sont celles de l'avenant, ce qui pour les employeurs non adhérents ne diffère que sur la période antérieure à cette application.
- Aucune base, taux de cotisation, plafond, forfait, santé, prévoyance, formation ou AT/MP générique n'est créé par cet avenant : ces rubriques restent héritées de `modele-social`. Une nouvelle version devra être ajoutée pour tout accord salarial ultérieur (aucun texte plus récent dans Légifrance).

## Sources

- Avenant n° 100 du 2 avril 2025, KALITEXT000051909575 : https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000051909575
- Convention collective nationale, conteneur KALICONT000005635872 : https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000005635872

## Gratification annuelle (13e mois)

La révision 2025.5 (version 2025.4), à dates d'effet identiques, ajoute la gratification annuelle de l'article 36 ([KALIARTI000005872054](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000005872054), lu sur Légifrance le 20 décembre 2026) : au moins 100 % du salaire mensuel, dont les modalités sont fixées par chaque entreprise. Les règles `treizième mois` le décrivent ; l'application de paie calcule le montant.

- Le texte ne prévoit aucun prorata au départ : la gratification n'est décrite que pour un salarié présent le 31 décembre. Une embauche en cours d'année la réduit au prorata des jours.
- La maladie et l'accident comptent pendant les périodes payées par l'employeur (article 26), à plein et à demi-traitement, au total par année civile : 4, 5, 6 ou 8 mois selon l'ancienneté (1, 5, 10, 15 ans), et 6, 8, 10 ou 12 mois pour un cadre. Les durées des agents d'encadrement et techniciens (5, 6, 8 et 10 mois) ne sont pas distinguées de celles des employés.
- Les heures complémentaires d'un temps partiel entrent dans le calcul : `éléments variables de l'année` le signale, sans les compter.
- Le versement est décrit en décembre.

## Prime d'ancienneté

La révision `2025.6`, à la date d'effet de `2025.5`, ajoute `prime d'ancienneté`, en €/mois (articles 9 de l'annexe II, [KALIARTI000005872140](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000005872140), et 10 de l'annexe III, [KALIARTI000005872199](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000005872199), étendus) : 1 % du minimum du coefficient par année d'ancienneté révolue, dès la première et jusqu'à 15 % à 15 ans, au prorata du temps partiel, pour les ouvriers, employés, techniciens et agents d'encadrement (coefficients 160 à 295). Les cadres (coefficients 300 à 750, annexe I) n'en ont pas. Le texte ne dit rien des heures supplémentaires, qui ne l'augmentent pas ; elle n'entre pas dans la gratification annuelle, égale au salaire forfaitaire mensuel. L'ancienneté reprend les contrats antérieurs, sauf ceux rompus pour faute grave ou par le salarié (article 35, [KALIARTI000026343716](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000026343716)) : ils se saisissent comme ancienneté reprise. Entrée : `ancienneté` (années révolues). Textes lus sur Légifrance le 24 décembre 2026.
