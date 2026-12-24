# Cabinets médicaux — IDCC 1147

> La version 2024.1 a été supprimée pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.
>
> La version 2024.2 a été supprimée pendant la bêta, le 13 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2024.1 entre en vigueur le 1er janvier 2024. Le fichier 2024.2 ajoute le régime de prévoyance applicable depuis le 1er avril 2023. Les sources sont citées dans les métadonnées. La valeur Publicodes est `cabinets médicaux` ; les règles sont sous `paie . convention collective . cabinets médicaux`.

La convention collective nationale du personnel des cabinets médicaux du 14 octobre 1981 (brochure 3168) classe les emplois en positions de 4 à 16 depuis la réforme de 2020, sans valeur de point.

## Règles implémentées

- `niveau` reçoit la position, de `4` à `16` (défaut : `non renseigné`).
- `salaire minimum conventionnel . grille` donne le salaire mensuel minimum des 13 positions, pour 151,67 heures, de 1 782,14 € (position 4) à 4 530,83 € (position 16).
- `salaire minimum conventionnel` multiplie la grille par `paie . contrat . temps de travail . quotité` de `modele-social`. Le montant ne doit donc pas être proratisé une seconde fois. Par exemple, la position 8 vaut 2 050,62 €/mois à temps complet et 1 025,31 €/mois à mi-temps.
- `niveau hors grille` signale une position absente des 13 positions. La grille retourne alors `0 €/mois` et l’application doit traiter l’anomalie.
- `prévoyance` calcule la cotisation globale (2,56 % pour les non-cadres, répartie à 1,54 % employeur / 1,02 % salarié ; 3,13 % pour les cadres, répartie à 2,14 % / 0,99 %) sur le salaire brut jusqu’à quatre plafonds de sécurité sociale. `prévoyance . rente éducation` expose la composante dédiée (0,06 % employeur non-cadre, 0,10 % employeur cadre) sans la compter deux fois dans le total.

Les positions 4 et 5 (1 782,14 € et 1 815,79 €) sont inférieures au SMIC mensuel de 1 867,02 € en vigueur depuis juin 2026 : l’application doit retenir le plus élevé des deux montants.

## Limites

- Le texte de l’avenant n’a pas pu être lu (PDF inexploitable) : les 13 montants viennent de deux pages de synthèse concordantes (convention.fr et payfit.com), les références de l’arrêté de Légifrance. À recouper avec l’avenant.
- Aucun avenant de salaires postérieur à celui du 14 décembre 2023 n’a été trouvé, sans que son absence soit établie : la grille date de 2024.
- L’arrêté d’extension produit ses effets à compter de sa publication (1er juin 2024) : pour les employeurs non adhérents aux organisations signataires, la grille n’est opposable qu’à partir de cette date, ce qui n’est pas modélisé.
- La prime d’ancienneté est calculée depuis la révision 2024.4 (voir plus bas). Les jours de congés supplémentaires et les autres éléments de la convention ne sont pas modélisés.
- Les garanties, dispenses et organismes du régime de prévoyance restent contractuels et ne sont pas modélisés.
- Les grilles antérieures au 1er janvier 2024 ne sont pas modélisées : la première version couvre les périodes à partir de cette date.

## Financement du paritarisme

La révision 2024.3, à la date d'effet de la version 2024.2, ajoute `financement du paritarisme` : la cotisation annuelle des employeurs au fonds pour le paritarisme : 0,02 % de la masse salariale brute (avenant n° 56 du 24 août 2011, KALITEXT000024983918, étendu par arrêté du 2 avril 2012). Lu sur Légifrance le 8 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`. Le montant mensuel est une provision sur le brut du mois ; la régularisation annuelle et les éventuels minimums par entreprise ne sont pas calculés.

## Prime d'ancienneté

La révision `2024.4`, à la date d'effet de `2024.3`, ajoute `prime d'ancienneté`, en €/mois (article 14, [KALIARTI000005856074](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000005856074), étendu), pour tout le personnel : 4, 7, 10, 13, 16, 18 et 20 % après 3, 6, 9, 12, 15, 18 et 20 ans.

- **Assiette** : l'article 14 ne la donne pas. Le salaire de base du contrat est retenu, et non le minimum de la position. Les heures supplémentaires et les autres primes ne comptent pas.
- **Reprise** : la moitié de l'ancienneté acquise dans le cabinet précédent est reprise ; elle se saisit comme ancienneté reprise. Elle compte aussi pour l'indemnité de licenciement (Cass. soc., 1er juillet 2026, n° 25-15.732, [JURITEXT000054392403](https://www.legifrance.gouv.fr/juri/id/JURITEXT000054392403)).

Entrée : `ancienneté` (années révolues). Textes lus sur Légifrance le 24 décembre 2026.
