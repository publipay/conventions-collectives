# Professions de la photographie — IDCC 3168

> La version 2024.1 a été supprimée pendant la bêta, le 13 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2024.1 entre en vigueur le 1er mars 2024 ; il lie les entreprises non adhérentes aux organisations signataires à partir du 1er juin 2024. Salaires minima mensuels de l'avenant du 15 février 2024 ; les premiers coefficients sont sous le SMIC de 2026.

La valeur Publicodes est `photographie` ; les règles sont sous `paie . convention collective . photographie`.

## Règles implémentées

- `coefficient` : Coefficient de 150 à 450 de la grille.
- `salaire minimum conventionnel` : minimum brut à temps plein de la grille (mensuel), multiplié par `paie . contrat . temps de travail . quotité` de modele-social ; le montant ne doit donc pas être proratisé une seconde fois.
- `coefficient hors grille` signale une classification absente de la grille (minimum à 0).

## Limites

- Seuls les minima de salaire et la prime d'ancienneté sont modélisés : les autres primes, majorations, maintien de salaire, indemnités de rupture, santé et prévoyance ne le sont pas.
- Le SMIC reste un plancher à appliquer par le moteur de paie lorsque le minimum conventionnel lui est inférieur.

## Sources

- Avenant du 15 février 2024 relatif aux salaires minima, article 1er (salaires minima mensuels bruts pour 151,67 heures, coefficients 150 à 450), applicable le 1er mars 2024 aux entreprises adhérentes aux organisations signataires et, pour les autres, le premier jour du mois suivant la publication de l'arrêté d'extension (arrêté du 13 mai 2024, JORF du 31 mai 2024), soit le 1er juin 2024. Aucun accord de salaires postérieur n'est publié sur Légifrance au 2 novembre 2026.
- https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000049605869
- Convention collective nationale des professions de la photographie du 13 février 2013, conteneur KALICONT000027961162.

## Financement du paritarisme

La révision 2024.2, à la date d'effet de la version 2024.1, ajoute `financement du paritarisme` : contribution des entreprises au financement de l'amélioration de la négociation et de l'information : 0,05 % de la masse salariale brute (accord du 12 juin 2007). Le minimum annuel n'est pas calculé (KALITEXT000018562985). Lu sur Légifrance le 8 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`, en provision mensuelle ; la régularisation annuelle n'est pas calculée.

## Prime d'ancienneté

La révision `2024.3`, à la date d'effet de `2024.2`, ajoute `prime d'ancienneté`, en €/mois (article 24, [KALIARTI000027751261](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000027751261), et tableau de l'annexe, [KALIARTI000027751329](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000027751329), étendus) : 2 % du salaire minimum du coefficient à 3 ans, 2,5 % à 4 ans, 3,5 % à 5 ans, 4 % à 6 ans, 4,5 % à 7 ans, 5 % à 8 ans, 5,5 % à 9 ans, 6,5 % à 10 ans, 7 % à 11 ans, 7,5 % à 12 ans, 8 % à 13 ans, 9 % à 14 ans et 10 % à 15 ans, sauf pour les cadres (`paie . contrat . statut cadre`). `base de la prime d'ancienneté` est ce minimum ou le SMIC du mois s'il est plus élevé (« qui ne peut être inférieur au Smic »). Elle est au prorata du temps partiel ; le texte ne dit rien des heures supplémentaires, qui ne l'augmentent pas. Le « point PA » de l'accord du 15 juillet 2008 (KALITEXT000019747323) n'est pas repris : la convention de 2013, postérieure, fixe ce calcul en pourcentage. Entrée : `ancienneté` (années révolues). Textes lus sur Légifrance le 24 décembre 2026.
