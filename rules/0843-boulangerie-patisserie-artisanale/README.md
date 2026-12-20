# Boulangerie-pâtisserie artisanale — IDCC 843

> Les versions 2026.1, 2026.2 et 2026.3 ont été supprimées pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne les choisissait plus. Les passages qui les citent retracent l’historique des règles reprises par les versions suivantes.
>
> Les versions 2026.4 et 2026.5 ont été supprimées pendant la bêta, le 13 novembre 2026 : la révision 2026.6, à la même date d'effet, les corrige et est seule choisie.

Le fichier 2026.1 entre en vigueur le 1er février 2026. Le fichier 2026.2 ajoute la composante de rente éducation de prévoyance déjà étendue, sans modifier la grille salariale.

- l’avenant n° 139 du 14 janvier 2026 (grille nationale, applicable le 1er janvier 2026), étendu par arrêté du 10 avril 2026 (JORF n° 0091 du 17 avril 2026, NOR TRST2608824A) ;
- l’accord Île-de-France n° 61 du 22 janvier 2026 (applicable le 1er février 2026), étendu par arrêté du 8 avril 2026 (JORF n° 0091 du 17 avril 2026, texte n° 80) ;
- l’avenant n° 20 du 21 janvier 2026 des Bouches-du-Rhône (grille au 1er janvier 2026, effet « dès son extension »), étendu par arrêté du 2 avril 2026 (JORF n° 0091 du 17 avril 2026, texte n° 60).

La valeur Publicodes est `boulangerie-pâtisserie artisanale` ; les règles sont sous `paie . convention collective . boulangerie-pâtisserie artisanale`. La convention collective nationale du 19 mars 1976 (brochure 3117) couvre les entreprises artisanales. Elle ne couvre pas les activités industrielles de boulangerie-pâtisserie (IDCC 1747).

## Règles implémentées

- `niveau` reçoit le coefficient (`155`, `160`, `165`, `170`, `175`, `180`, `185`, `190`, `195` ou `240`) des personnels de fabrication, de vente et de services, ou `C1` et `C2` pour les cadres 1 et 2 (défaut : `non renseigné`).
- `zone` reçoit `Île-de-France`, `Bouches-du-Rhône` ou `national` (défaut), le territoire dont la grille s’applique.
- `taux horaire minimum` donne le salaire horaire minimum du coefficient dans la zone, de 12,41 €/heure (coefficient 155, national) à 17,42 €/heure (coefficient 240, Île-de-France). Il vaut `0 €/heure` pour les cadres.
- `rémunération minimale annuelle` donne la rémunération annuelle des cadres pour 218 jours de travail : 39 871 € (`C1`) et 57 206 € (`C2`) au niveau national et dans les Bouches-du-Rhône, 39 955 € et 57 328 € en Île-de-France. Elle vaut `0 €/an` pour les coefficients.
- `salaire minimum conventionnel` additionne les deux :
  - pour les coefficients, le taux horaire multiplié par `paie . contrat . temps de travail` de `modele-social`, soit 151,67 heures par mois pour un temps plein, comme le SMIC. Par exemple, le coefficient 170 national vaut 1 938,30 €/mois à temps complet ;
  - pour les cadres, un douzième du minimum annuel, multiplié par `paie . contrat . temps de travail . quotité`. Le montant ne doit donc pas être proratisé une seconde fois.
- `niveau hors grille` signale un coefficient ou un statut absent de la grille. Les deux grilles retournent alors zéro et l’application doit traiter l’anomalie.
- `prévoyance . rente éducation` expose uniquement la composante étendue de 0,065 % du salaire soumis à cotisations, plafonnée à la tranche A et intégralement patronale pour les non-cadres comme pour les cadres. Les autres garanties de prévoyance ne sont pas modélisées faute d'une assiette complète et de paramètres de contrat sûrs.

Les trois grilles donnent le même salaire pour un coefficient donné quelle que soit la catégorie (fabrication, vente, services) : seule l’union des coefficients est donc modélisée.

Tous les taux horaires sont supérieurs au SMIC horaire de 12,31 € en vigueur depuis juin 2026. L’application retient néanmoins le plus élevé des deux montants.

## Limites

- La catégorie n’est pas demandée : un coefficient est accepté même s’il n’existe pas dans la catégorie de l’employé (par exemple 195 ou 240 pour le personnel de vente, 165 ou 180 pour la fabrication nationale, ou 175 et plus pour les services).
- Le tableau de l’accord Île-de-France n’est pas cohérent avec sa propre formule (point 0,0567977 et constante 3,720364) : elle donne par exemple 12,52 € pour le coefficient 155 là où le tableau donne 12,57 €, soit 0,05 à 0,07 € d’écart. Le tableau, valeur explicite de l’accord, est retenu.
- La date d’effet de l’avenant des Bouches-du-Rhône est celle de son extension (17 avril 2026), alors que sa grille mentionne le 1er janvier 2026 : les périodes de février à avril 2026 y sont à vérifier pour les employeurs non adhérents.
- Les Bouches-du-Rhône n’ont pas de montant propre pour les cadres : ceux de l’avenant national sont utilisés.
- Le minimum des cadres est annuel (forfait de 218 jours) et s’apprécie sur l’ensemble de la rémunération. Le modèle n’en donne que l’équivalent mensuel, un douzième, qui est une approximation.
- Les autres accords départementaux ou régionaux de salaires ne sont pas modélisés : la grille nationale s’applique partout ailleurs.
- Les primes autres que celle de fin d'année (version 2026.7), les majorations, la prévoyance et les autres éléments de la convention ne sont pas modélisés.
- Les grilles antérieures au 1er février 2026 ne sont pas modélisées : la première version couvre les périodes à partir de cette date.

## Maintien de salaire

La révision 2026.3 ajoute le maintien de salaire conventionnel (article 37.1) sous `maintien de salaire`, lu sur Légifrance le 24 octobre 2026 : les durées, taux, carences et modalités sont dans les sources de la version et dans `test/salary-maintenance-2.test.ts`. L’interface est décrite dans le README du package. L’ancienneté dans la profession est prise dans l’entreprise (reprise d’ancienneté comprise) ; le point de départ au 4e jour d’une affection de longue durée ou d’un accident de la vie privée de plus de 45 jours n’est pas repris.

La révision 2026.4 ajoute l'indemnité de départ ou de mise à la retraite (article 34), sous `indemnité de rupture`, lus sur Légifrance le 28 octobre 2026 : les barèmes, seuils d'ancienneté et plafonds sont dans les sources de la version et dans `test/termination-indemnity.test.ts`, en mois de salaire de référence. Le texte compte l'ancienneté dans la profession : l'ancienneté dans l'entreprise, seule connue, peut être inférieure. L'indemnité de licenciement relève de la loi.

## Financement du paritarisme

La révision 2026.5, à la date d'effet de la version 2026.4, ajoute `financement du paritarisme` : la cotisation des employeurs à l'association paritaire de la branche : 0,15 % des salaires entrant dans l'assiette des cotisations de sécurité sociale, plus 0,10 % depuis le 1er janvier 2026, soit 0,25 % (article 2 de l'accord du 13 juillet 2000, rédigé par l'avenant n° 4 du 26 février 2025, KALITEXT000051664619, étendu par arrêté du 15 mai 2025). Lu sur Légifrance le 8 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`. Le montant mensuel est une provision sur le brut du mois ; la régularisation annuelle et les éventuels minimums par entreprise ne sont pas calculés.

La révision 2026.6 corrige la 2026.5, à date d'effet identique : la rente éducation des non-cadres (0,065 % du salaire plafonné à la tranche A) est appelée à 0,043 % pour l'employeur et 0,022 % pour le salarié, selon l'article 1er de l'avenant n° 130 du 15 novembre 2022 ([KALITEXT000047211990](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000047211990)), relu sur Légifrance le 13 novembre 2026 ; celle des cadres reste à la charge de l'employeur (article 2). La source citée jusque-là (« avenant n° 130 du 13 juin 2024 ») est corrigée. La composante n'est toujours pas ajoutée aux cotisations du bulletin : le modèle ne couvre pas les autres garanties du régime.

## Prime de fin d'année (13e mois)

La révision 2026.7 (version 2026.6), à date d'effet identique, ajoute la prime de fin d'année de l'article 42 ([KALIARTI000049356038](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000049356038), avenant n° 133 du 14 décembre 2023, lu sur Légifrance le 20 décembre 2026) : 4,75 % du salaire brut payé du 1er janvier au 31 décembre 2026, 5 % à partir de 2027, après un an de présence. Les règles `treizième mois` la décrivent ; l'application de paie donne le brut de l'année.

- Elle est due au salarié occupé le 31 décembre et, au départ, pour la retraite et le licenciement économique seulement.
- Ne sont pas décrits : le départ au service militaire et le prorata du salarié embauché à la suite d'un licenciement économique.
- Dans les Bouches-du-Rhône, l'avenant n° 18 du 2 mai 2024 fixe 4,5 % : le taux national, plus élevé depuis 2026, est retenu. Son acompte de 50 % entre le 15 novembre et le 15 décembre n'est pas décrit.
