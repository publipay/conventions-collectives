# Import-export — IDCC 0043

Le fichier [2026.1](0043-import-export.2026.1.publicodes) entre en vigueur le 1er mars 2026. Il est fondé sur l’accord du 10 février 2026 relatif aux salaires minima conventionnels, étendu par arrêté du 4 mai 2026 publié au Journal officiel le 13 mai 2026. Les références officielles figurent dans les métadonnées du fichier source.

La valeur Publicodes est `import-export` ; les règles sont sous `paie . convention collective . import-export`.

## Règles implémentées

- `coefficient` reçoit l'un des 20 coefficients de la grille : `E1` à `E8`, `M9` à `M12` ou `C13` à `C20`.
- `grille mensuelle` donne le minimum brut mensuel pour 151,67 heures, de 1 879 € (`E1`) à 5 668 € (`C20`).
- `salaire minimum conventionnel` applique la quotité de travail de `modele-social` une seule fois.
- `coefficient hors grille` signale une classification absente et retourne `0 €/mois` pour cette classification.

## Limites

- Le modèle couvre uniquement les minima mensuels de l'accord salarial cité ; les primes autres que la prime d'ancienneté, les majorations, les classifications détaillées et les autres dispositions de la convention ne sont pas modélisées.
- Le minimum conventionnel est comparé par l'application au SMIC lorsqu'il est plus favorable.
- L'accord est modélisé à compter de son entrée en vigueur étendue du 1er mars 2026 ; les périodes antérieures ne sont pas couvertes.

## Financement du paritarisme

L'accord du 30 septembre 2013 relatif au fonctionnement et au financement du dialogue social (KALITEXT000028465577), étendu par arrêté du 29 décembre 2014, institue une contribution annuelle entièrement à la charge de l'employeur, forfaitaire selon l'effectif : 85 € de 1 à moins de 5 salariés, 110 € de 5 à moins de 10, 150 € de 10 à moins de 20, 250 € de 20 à moins de 50, 350 € de 50 à moins de 500 et 500 € à partir de 500 salariés. Ce montant est dû par l'entreprise, non par salarié et par mois : il n'est pas calculé sur le bulletin et aucune version ne l'ajoute. Lu sur Légifrance le 9 novembre 2026.

## Prime d'ancienneté

La révision `2026.2`, à la date d'effet de `2026.1`, ajoute `prime d'ancienneté`, en €/mois (article 28, [KALIARTI000046118920](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000046118920), étendu) : pour les employés (E1 à E8), 2, 4, 6, 8, 10, 12, 14, 15, 17 et 20 % du salaire minimum du coefficient après 2, 4, 6, 8, 10, 12, 14, 15, 17 et 20 ans ; pour les agents de maîtrise (M9 à M12), les mêmes taux jusqu'à 15 % à 15 ans. L'article étend « ces dispositions » aux cadres d'un coefficient inférieur à C15 sans dire lequel des deux barèmes : C13 et C14 suivent ici celui des agents de maîtrise, qui ne diffère de l'autre qu'à partir de 17 ans. Les cadres à partir de C15 n'en ont pas. Elle est au prorata du temps partiel ; le texte ne dit rien des heures supplémentaires, qui ne l'augmentent pas. Entrée : `ancienneté` (années révolues). Textes lus sur Légifrance le 24 décembre 2026.
