# Professions regroupées du cristal, du verre et du vitrail — IDCC 1821

> Les versions 2026.1 et 2026.2 ont été supprimées pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne les choisissait plus. Les passages qui les citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier [2026.3](1821-cristal-verre-vitrail.2026.3.publicodes) entre en vigueur le 1er janvier 2026 et remplace les révisions 2026.1 et 2026.2, dont les montants ne correspondaient pas au texte. Il reprend l'article 2 (salaire minimum garanti mensuel) de l'accord du 3 mars 2026 relatif aux salaires minima pour l'année 2026 (Légifrance `KALITEXT000054426625`), étendu par arrêté du 11 juin 2026 (JORF du 27 juin 2026) à l'exclusion des entreprises de l'annexe B (industrie du vitrail). La valeur Publicodes est `cristal verre vitrail` ; les règles sont sous `paie . convention collective . cristal verre vitrail`.

## Règles implémentées

- `coefficient` reçoit l'un des coefficients de la grille publiée : 115, 125, 135, 145, 155, 160, 175, 190, 205, 220, 230, 245, 260, 275, 290, 295, 315, 330, 345, 385, 440, 490, 550, 660, 770 ou 880.
- `salaire minimum conventionnel . grille` donne le salaire minimum garanti mensuel à temps complet, selon l'article 2 de l'accord (coefficient 115 : 1 837,53 €, coefficient 880 : 7 342,60 €) ; il ne doit pas être inférieur au SMIC, qui reste fourni par le modèle légal.
- `salaire minimum conventionnel` proratisе le minimum selon la quotité de travail.
- L'accord exclut les entreprises relevant de l'annexe B (industrie du vitrail). `annexe B vitrail exclue` permet de rendre le modèle inapplicable à ce périmètre.

## Limites

- Les primes autres que la prime d'ancienneté et les autres éléments conventionnels ne sont pas modélisés.
- Le modèle ne calcule pas le SMIC : les coefficients dont le minimum conventionnel est inférieur au SMIC doivent être couverts par la règle légale du SMIC dans l'application consommatrice.

## Prime d'ancienneté

La révision `2026.4`, à la date d'effet de `2026.3`, ajoute `prime d'ancienneté`, en €/mois (articles 4 de l'annexe I, [KALIARTI000054438150](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000054438150), et 6 de l'annexe II, [KALIARTI000054438148](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000054438148), rédigés par l'avenant du 26 septembre 2025, étendu par arrêté du 11 juin 2026). Sa base n'est pas le salaire minimum garanti de la `grille`, mais le `salaire minimum professionnel` (SMP) de l'article 3 de l'accord du 3 mars 2026 ([KALIARTI000054426631](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000054426631)), bien plus bas : 738,59 € au coefficient 115, 1 575,14 € au 245.

| Ancienneté | 2026 | 2027 | À partir de 2028 |
|---|---:|---:|---:|
| 3, 6, 9, 12, 15 ans | 3, 6, 9, 12, 15 % | 3, 6, 9, 12, 15 % | 3, 6, 9, 12, 15 % |
| 20 ans | 15,3 % | 15,6 % | 16 % |
| 25 ans | 16,3 % | 16,6 % | 17 % |

Elle suit le temps de travail, les heures supplémentaires comptées avec leur majoration. Les ingénieurs et cadres n'en ont pas, ni les entreprises de l'annexe B (vitrail), que l'accord salarial exclut. Non décrit : le maintien de la base de l'ancienne catégorie après un reclassement pour inaptitude. Entrée : `ancienneté` (années révolues). Textes lus sur Légifrance le 24 décembre 2026.
