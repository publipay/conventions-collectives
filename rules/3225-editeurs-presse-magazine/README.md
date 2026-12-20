# Éditeurs de la presse magazine, employés et cadres — IDCC 3225

> La version 2024.1 a été supprimée pendant la bêta, le 13 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2024.1 entre en vigueur le 1er juillet 2024 ; il lie les entreprises non adhérentes aux organisations signataires à partir du 12 septembre 2024. Barèmes de l'accord du 17 juin 2024, le dernier publié sur Légifrance au 5 novembre 2026.

La valeur Publicodes est `presse magazine` ; les règles sont sous `paie . convention collective . presse magazine`.

## Règles implémentées

- `groupe` : groupes 1 à 5 pour les employés, 6 à 9 pour les cadres.
- `ancienneté dans l'entreprise` : paliers à 3, 6 et 10 ans.
- `salaire minimum conventionnel` : montant du barème à temps plein, multiplié par `paie . contrat . temps de travail . quotité` de modele-social.
- `groupe hors grille` signale un groupe absent du barème.

## Limites

- Seuls les minima de salaire sont modélisés : primes, maintien de salaire, indemnités de rupture, santé et prévoyance ne le sont pas.
- Les premiers montants de 2024 sont inférieurs au SMIC de 2026, qui reste un plancher à appliquer par le moteur de paie.

## Sources

- Accord du 17 juin 2024 : https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000050298949 (arrêté du 4 septembre 2024, JORF du 12 septembre 2024).

## Contribution conventionnelle de formation

La révision 2024.2, à la date d'effet de la version 2024.1, ajoute `formation professionnelle conventionnelle` : contribution conventionnelle mutualisée de formation professionnelle des entreprises de 11 salariés et plus : 0,1 % des salaires de 11 à 49 salariés, 0,4 % à partir de 50, de 2026 à 2028 (article 9 de l'accord du 8 décembre 2025), versée à l'Afdas. Le montant mensuel est une provision sur le brut du mois (KALITEXT000053721776). Lu sur Légifrance le 9 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`, à côté de la contribution légale ; la régularisation annuelle n'est pas calculée.

## Treizième mois

La révision 2024.3 (version 2024.2), à dates d'effet identiques, ajoute le treizième mois de l'article 11 ([KALIARTI000036564165](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000036564165), lu sur Légifrance le 20 décembre 2026) : un douzième du salaire de l'année, au moins le salaire minimum garanti de la qualification et de l'ancienneté, au prorata du temps passé dans l'entreprise. Les règles `treizième mois` le décrivent ; l'application de paie calcule le montant.

- La maladie et l'accident du travail comptent comme leur maintien de salaire (articles 22 et 23) : après 6 mois de présence, en entier pendant 91 jours, puis pour 75 % jusqu'au 182e jour. Ces jours sont comptés dans l'année civile, et non sur douze mois glissants.
- L'enfant malade compte pour les 3 jours ouvrés payés par année (article 21).
- Non décrits : les heures supplémentaires et primes régulières de l'année (signalées), la période d'essai non concluante, et un accord d'entreprise (réserve de l'extension).
