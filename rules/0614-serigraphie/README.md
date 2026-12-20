# Industries de la sérigraphie et procédés d'impression numérique connexes — IDCC 614

Le fichier [2023.1](0614-serigraphie.2023.1.publicodes) entre en vigueur le 1er septembre 2023 ; il lie les entreprises non adhérentes aux organisations signataires à partir du 22 septembre 2023. Salaires mensuels minima de l'accord du 21 juin 2023 ; les positions A et B sont sous le SMIC de 2026.

La valeur Publicodes est `sérigraphie` ; les règles sont sous `paie . convention collective . sérigraphie`.

## Règles implémentées

- `position` : Position A à I de la grille des salaires mensuels minima.
- `salaire minimum conventionnel` : minimum brut à temps plein de la grille (mensuel), multiplié par `paie . contrat . temps de travail . quotité` de modele-social ; le montant ne doit donc pas être proratisé une seconde fois.
- `position hors grille` signale une classification absente de la grille (minimum à 0).

## Limites

- Seuls les minima de salaire sont modélisés : primes, majorations, maintien de salaire, indemnités de rupture, santé et prévoyance ne le sont pas.
- Le SMIC reste un plancher à appliquer par le moteur de paie lorsque le minimum conventionnel lui est inférieur.

## Sources

- Accord du 21 juin 2023 relatif aux salaires mensuels minima conventionnels, applicable à compter du 1er septembre 2023, étendu par arrêté du 4 septembre 2023 (JORF du 22 septembre 2023). Aucun accord de salaires postérieur n'est publié sur Légifrance au 2 novembre 2026.
- https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000048052361
- Convention collective nationale des industries de la sérigraphie et des procédés d'impression numérique connexes du 23 mars 1971, conteneur KALICONT000005635648.

## Prime annuelle (13e mois)

La révision 2023.2 (version 2023.1), à dates d'effet identiques, ajoute la prime annuelle de l'article 119 ([KALIARTI000005769397](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000005769397), lu sur Légifrance le 20 décembre 2026) : deux parties, au 30 juin et au 31 décembre, égales à la moitié du salaire normal de juin et de décembre, à raison de 1/12 par mois de présence, y compris au départ. Les règles `treizième mois` la décrivent ; l'application de paie calcule le montant.

- Le texte ne dit pas quelles absences réduisent la prime : celles qui ne sont pas assimilées à du travail effectif pour les congés payés.
- Non décrit : le licenciement pour faute lourde, qui la fait perdre.
