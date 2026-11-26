# Entreprises artistiques et culturelles (emplois non artistiques) — IDCC 1285

> La version 2026.1 a été supprimée pendant la bêta, le 13 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2026.1 entre en vigueur le 1er août 2026 ; il lie les entreprises non adhérentes aux organisations signataires à partir du 19 septembre 2026. Minima mensuels des emplois non artistiques au 1er août 2026 ; les artistes (cachets, services, minima mensuels) ne sont pas modélisés.

La valeur Publicodes est `entreprises artistiques et culturelles` ; les règles sont sous `salarié . convention collective . entreprises artistiques et culturelles`.

## Règles implémentées

- `groupe et échelon` : Groupe 1 à 9 et échelon 1 à 12 des emplois non artistiques (par exemple 5.3).
- `salaire minimum conventionnel` : minimum brut à temps plein de la grille (mensuel), multiplié par `salarié . contrat . temps de travail . quotité` de modele-social ; le montant ne doit donc pas être proratisé une seconde fois.
- `groupe et échelon hors grille` signale une classification absente de la grille (minimum à 0).

## Limites

- Seuls les minima de salaire sont modélisés : primes, majorations, maintien de salaire, indemnités de rupture, santé et prévoyance ne le sont pas.
- Le SMIC reste un plancher à appliquer par le moteur de paie lorsque le minimum conventionnel lui est inférieur.

## Sources

- Accord du 1er juillet 2026 relatif aux salaires pour l'année 2026, article 1.2 (salaires mensuels bruts minima des emplois non artistiques, groupes 1 à 9, échelons 1 à 12), minima applicables au 1er août 2026, étendu par arrêté du 7 septembre 2026 (JORF du 19 septembre 2026). Les minima des artistes (articles 1.1.1 à 1.1.4 : cachets, services, mensuels) ne sont pas modélisés.
- https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000054981887
- Convention collective nationale des entreprises artistiques et culturelles (Syndeac), conteneur KALICONT000005635964.

## Financement du paritarisme

La révision 2026.2, à la date d'effet de la version 2026.1, ajoute `financement du paritarisme` : la contribution des entreprises au fonds commun d'aide au paritarisme (FCAP) : 0,25 % des salaires bruts, collectée mensuellement (article II.2 de la convention, rédigé par l'avenant du 17 novembre 2023, KALITEXT000049150216). Les contributions dues au GUSO à l'issue de chaque contrat ne sont pas distinguées. Lu sur Légifrance le 8 novembre 2026. Elle s'ajoute à `salarié . cotisations . employeur`, en provision mensuelle ; la régularisation annuelle n'est pas calculée.

## Version 2026.3

`2026.3`, applicable au **1er août 2026**, reprend la grille des emplois non artistiques de l'avenant du 16 juillet 2026 à l'accord du 1er juillet 2026 ([KALITEXT000055100774](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055100774)), qui récrit son article 1.2 : seuls les douze échelons du groupe 8 changent, de 1 884,35 € (8.1) à 2 506,18 € (8.12). Elle garde la contribution au fonds commun d'aide au paritarisme de la révision 2026.2. L'avenant est étendu par arrêté du 22 septembre 2026 (JORF du 30 septembre 2026, `extension: 2026-09-30`) : un employeur non adhérent garde la révision 2026.2 du 19 au 29 septembre 2026. Texte lu par l'API Légifrance le 26 novembre 2026.
