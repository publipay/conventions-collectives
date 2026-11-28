# Prestataires de services dans le domaine du secteur tertiaire — IDCC 2098

> Les versions 2026.1, 2026.2 et 2026.3 ont été supprimées pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne les choisissait plus. Les passages qui les citent retracent l’historique des règles reprises par les versions suivantes.
>
> Les versions 2026.4 et 2026.5 ont été supprimées pendant la bêta, le 13 novembre 2026 : aucune période à partir du 1er janvier 2026 ne les choisissait plus. Les passages qui les citent retracent l’historique des règles reprises par les versions suivantes.

Ce répertoire contient le modèle Publicodes de la convention collective nationale du personnel des prestataires de services dans le domaine du secteur tertiaire (IDCC 2098).

## Versions `2026.1` et `2026.2`

`2026.1` reprend la grille antérieure applicable au 1er août 2026. `2026.2` corrige la source et la grille à la suite de l'accord du **27 mai 2026**, étendu par arrêté du 28 juillet 2026 publié le 31 juillet 2026 ; cette grille est applicable au **1er août 2026**.

## Salaire minimum conventionnel

La convention fixe des minima mensuels pour 151,67 heures, par coefficient :

- ETAM : 120 à 300 ;
- cadres : 320 à 500.

La règle attend le **coefficient conventionnel réellement applicable**, puis prorate une seule fois le minimum par la quotité de travail. Les libellés de classification A1 à B4 et C1 à C4 ne sont pas convertis automatiquement : la grille nationale ne fournit pas une correspondance unique et mécanique avec chacun des coefficients salariaux.

Le minimum doit être comparé à la rémunération mensuelle contractuelle selon le périmètre de l'accord salarial. Les majorations d'heures supplémentaires, de nuit, de dimanche ou de jour férié, ainsi que les primes annuelles ou exceptionnelles, ne doivent pas compenser un salaire de base inférieur au minimum conventionnel.

## Travail de nuit

L'accord prévoit une plage conventionnelle de 22 h à 7 h (pouvant être fixée à 21 h–6 h par accord collectif), une majoration de 25 % pour le travail de nuit occasionnel et un repos compensateur de 4 % pour les travailleurs de nuit. Le statut de travailleur de nuit reste une entrée fournie par l'application appelante.

## Périmètre non modélisé

Cette version ne modélise pas les compléments dépendant d'annexes sectorielles, notamment les règles de prestations événementielles, les indemnités de transport afférentes, les majorations de dimanche et jours fériés spécifiques, ni les accords d'entreprise plus favorables.

## Sources

- [Accord du 27 mai 2026 relatif aux salaires et à la valeur de point](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000054936719)
- [Article relatif aux salaires](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000054936744)
- [Arrêté d'extension du 28 juillet 2026](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054570646)
- [Classification des emplois](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000024922383)
- [Accord relatif au travail de nuit](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000005680405)

## Maintien de salaire

La révision 2026.3 ajoute le maintien de salaire conventionnel (article 18.1 B) sous `maintien de salaire`, lu sur Légifrance le 24 octobre 2026 : les durées, taux, carences et modalités sont dans les sources de la version et dans `test/salary-maintenance-2.test.ts`. L’interface est décrite dans le README du package. La levée de la carence en cas d’hospitalisation n’est pas reprise ; la maternité reçoit les mêmes durées, sans carence.

La révision 2026.4 ajoute l'indemnité de licenciement (article 19.2) et les indemnités de départ et de mise à la retraite (article 19.3), sous `indemnité de rupture`, lus sur Légifrance le 28 octobre 2026 : les barèmes, seuils d'ancienneté et plafonds sont dans les sources de la version et dans `test/termination-indemnity.test.ts`, en mois de salaire de référence. Aucun montant propre pour la rupture conventionnelle.

## Financement du paritarisme

La révision 2026.5, à la date d'effet de la version 2026.4, ajoute `financement du paritarisme` : la contribution des entreprises au fonds commun d'aide au paritarisme : 0,03 % de la masse salariale brute (article 2 de l'accord du 28 octobre 2003, KALITEXT000005680490). Le minimum de 23 € par an n'est pas calculé. Lu sur Légifrance le 8 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`, en provision mensuelle sur le brut du mois ; la régularisation annuelle n'est pas calculée.

## Contribution conventionnelle de formation

La révision 2026.6, à la date d'effet de la version 2026.5, ajoute `formation professionnelle conventionnelle` : contribution conventionnelle de formation professionnelle selon l'effectif : 0,20 % jusqu'à 10 salariés, 0,10 % de 11 à 49, 0,05 % à partir de 50 (avenant du 24 mars 2026, exercices 2025 et 2026), versée à l'OPCO des entreprises de proximité. Le montant mensuel est une provision sur le brut du mois, jusqu'en 2026 (KALITEXT000054337542). Lu sur Légifrance le 9 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`, à côté de la contribution légale ; la régularisation annuelle n'est pas calculée.

L'accord calcule la contribution d'une année sur la masse salariale de l'année précédente : la provision mensuelle applique le taux de l'année civile du bulletin aux salaires de cette année, sans décalage d'un an (choix du 9 novembre 2026).
