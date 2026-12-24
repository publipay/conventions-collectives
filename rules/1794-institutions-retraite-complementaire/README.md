# Personnel des institutions de retraite complémentaire — IDCC 1794

Le fichier [2025.1](1794-institutions-retraite-complementaire.2025.1.publicodes) entre en vigueur le 1er janvier 2025 ; il lie les entreprises non adhérentes aux organisations signataires à partir du 31 mai 2025. Rémunération mensuelle minimale garantie 2025 par classe.

La valeur Publicodes est `institutions de retraite complémentaire` ; les règles sont sous `paie . convention collective . institutions de retraite complémentaire`.

## Règles implémentées

- `classe` : Classe de la grille (1A à 8D ; pas de 7A, et les classes 8A et 8B n'ont pas de minimum publié).
- `salaire minimum conventionnel` : minimum brut à temps plein de la grille (mensuel), multiplié par `paie . contrat . temps de travail . quotité` de modele-social ; le montant ne doit donc pas être proratisé une seconde fois.
- `classe hors grille` signale une classification absente de la grille (minimum à 0).

## Limites

- Seuls les minima de salaire et la prime d'ancienneté sont modélisés : les autres primes, majorations, maintien de salaire, indemnités de rupture, santé et prévoyance ne le sont pas.
- Le SMIC reste un plancher à appliquer par le moteur de paie lorsque le minimum conventionnel lui est inférieur.

## Sources

- Accord du 21 mars 2025 relatif à la rémunération mensuelle minimale garantie pour l'année 2025 (RMMG par classe), applicable au 1er janvier 2025, étendu par arrêté du 27 mai 2025 (JORF du 31 mai 2025) ; la clause de garantie de l'article 9.1 de l'annexe IV est suspendue pour 2025. Aucun accord de salaires postérieur n'est publié sur Légifrance au 2 novembre 2026.
- https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000051787131
- Convention collective nationale de travail du personnel des institutions de retraite complémentaire, conteneur KALICONT000005635698.

## Prime d'ancienneté

La révision `2025.2`, à la date d'effet de `2025.1`, ajoute `prime d'ancienneté`, en €/mois (annexe IV, article 8.1, [KALIARTI000019324816](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000019324816), étendu) : 1 % par année d'ancienneté de la rémunération mensuelle minimale garantie de la **classe 1 niveau A** (1 803 €), quelle que soit la classe, au prorata du temps partiel, dans la limite de 20 % pour les classes 1 à 3, 15 % pour les classes 4 et 5 et 10 % pour les classes 6 et 7. La classe 8 n'en a pas.

- La base reste la RMMG de la classe 1 niveau A même si elle est inférieure au SMIC.
- L'ancienneté reprise de l'ancienne classification au 1er janvier 2009, conservée pour son montant et qui évolue comme la même RMMG (délibération n° 28 du 1er juin 2018, [KALIARTI000038283564](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000038283564)), n'est pas ajoutée : l'application saisit le montant du salarié.
- L'ancienneté comprend celle acquise dans les institutions du groupe, ou dans une autre après une mutation (article 5) : elle se saisit comme ancienneté reprise.

Entrée : `ancienneté` (années révolues). Elle ne compte pas dans la comparaison au minimum (annexe IV, article 6.1). Textes lus sur Légifrance le 24 décembre 2026.
