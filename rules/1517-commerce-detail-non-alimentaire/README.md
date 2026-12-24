# Commerce de détail non alimentaire — IDCC 1517

> Les versions 2026.1 et 2026.2 ont été supprimées pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne les choisissait plus. Les passages qui les citent retracent l’historique des règles reprises par les versions suivantes.
>
> La version 2026.3 a été supprimée pendant la bêta, le 13 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2026.1 entre en vigueur le 1er juin 2026. Il est fondé sur l’avenant n° 15 du 6 février 2026 portant revalorisation de la rémunération minimale, applicable le premier jour du mois qui suit la publication de l’arrêté d’extension, soit le 1er juin 2026 : l’arrêté du 4 mai 2026 a été publié au JORF n° 0109 du 10 mai 2026 (texte n° 80, NOR TRST2610662A). Les références figurent dans ses métadonnées. La valeur Publicodes est `commerce de détail non alimentaire` ; les règles sont sous `paie . convention collective . commerce de détail non alimentaire`.

La convention collective nationale des commerces de détail non alimentaires du 14 juin 1988 (brochure 3251) couvre les entreprises relevant de l’IDCC 1517.

## Règles implémentées

- `niveau` reçoit le niveau de la classification du chapitre XII, de `1` à `9` (défaut : `non renseigné`).
- `salaire minimum conventionnel . grille` donne le salaire minimum mensuel des 9 niveaux, pour 151,67 heures, de 1 829 € (niveau 1) à 4 034 € (niveau 9).
- `salaire minimum conventionnel` multiplie la grille par `paie . contrat . temps de travail . quotité` de `modele-social`. Le montant ne doit donc pas être proratisé une seconde fois. Par exemple, le niveau 5 vaut 1 967 €/mois à temps complet et 983,50 €/mois à mi-temps.
- `niveau hors grille` signale un niveau absent des 9 positions. La grille retourne alors `0 €/mois` et l’application doit traiter l’anomalie.

Les niveaux 1 à 3 (de 1 829 € à 1 843 €) et le niveau 4 (1 867 €) sont inférieurs au SMIC mensuel de 1 867,02 € en vigueur depuis juin 2026 : l’avenant précise que l’employeur verse un complément pour atteindre le SMIC, et l’application doit retenir le plus élevé des deux montants.

## Limites

- Le niveau 1 est un niveau de débutant, qui ne peut être appliqué au-delà de 6 mois de présence dans l’entreprise, sauf pour les employés de nettoyage (rappel de l’avenant). Cette durée n’est pas contrôlée.
- Les rémunérations de l’avenant s’entendent pour 151,67 heures par mois et sont proratisées selon la quotité. Les cadres n’ont pas de minimum distinct : la grille est unique pour les 9 niveaux.
- Une page de synthèse du CDNA donne 1 836 € pour le niveau 2, alors que le texte de l’avenant, dans ses deux exemplaires consultés, donne 1 838 € : le texte est retenu.
- Les primes autres que la prime d'ancienneté, les majorations, la prévoyance et les autres éléments de la convention ne sont pas modélisés.
- Les grilles antérieures au 1er juin 2026, notamment celle de l’avenant n° 14 du 27 novembre 2024, ne sont pas modélisées : la première version couvre les périodes à partir de cette date.

## Maintien de salaire

La révision 2026.2 ajoute le maintien de salaire conventionnel (articles 1er et 2 du chapitre VII) sous `maintien de salaire`, lu sur Légifrance le 24 octobre 2026 : les durées, taux, carences et modalités sont dans les sources de la version et dans `test/salary-maintenance.test.ts`. L’interface est décrite dans le README du package.

La révision 2026.3 ajoute les indemnités de licenciement (article 4), de départ volontaire à la retraite (article 6) et de mise à la retraite (article 8) du chapitre VI, sous `indemnité de rupture`, lus sur Légifrance le 28 octobre 2026 : les barèmes, seuils d'ancienneté et plafonds sont dans les sources de la version et dans `test/termination-indemnity.test.ts`, en mois de salaire de référence. Aucun montant propre pour la rupture conventionnelle.

## Financement du paritarisme

La révision 2026.4, à la date d'effet de la version 2026.3, ajoute `financement du paritarisme` : la part de 0,07 % de la masse salariale brute de la contribution conventionnelle au dialogue social (article 3 de l'accord du 27 juin 2019, KALITEXT000041439724, étendu par arrêté du 6 novembre 2020). Le forfait de 50 € par établissement et les plafonds par établissement ne sont pas calculés. Lu sur Légifrance le 8 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`, en provision mensuelle sur le brut du mois ; la régularisation annuelle n'est pas calculée.

## Prime d'ancienneté

La révision `2026.5`, à la date d'effet de `2026.4`, ajoute `prime d'ancienneté`, en €/mois (article 2 du chapitre XIII, [KALIARTI000047011097](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000047011097), étendu) : 3, 6, 9, 12 et 15 % après 3, 6, 9, 12 et 15 ans, pour les niveaux 1 à 6, toujours du salaire minimum du niveau 1 (1 829 €), au prorata du temps partiel. Les heures supplémentaires ne l'augmentent pas. Entrée : `ancienneté` (années révolues). Textes lus sur Légifrance le 24 décembre 2026.
