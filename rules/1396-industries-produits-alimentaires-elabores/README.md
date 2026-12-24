# Industries de produits alimentaires élaborés — IDCC 1396

Le fichier [2026.1](1396-industries-produits-alimentaires-elabores.2026.1.publicodes) entre en vigueur le 1er février 2026. Il est fondé sur l’accord n° 123 du 30 janvier 2026 relatif aux salaires minima conventionnels, étendu par arrêté du 8 avril 2026 publié au Journal officiel le 17 avril 2026, cités dans ses métadonnées. La valeur Publicodes est `industries de produits alimentaires élaborés` ; les règles sont sous `paie . convention collective . industries de produits alimentaires élaborés`.

La convention collective nationale des industries de produits alimentaires élaborés du 17 janvier 1952 (IDCC 1396, brochure 3127) couvre les entreprises de la branche concernée.

## Règles implémentées

- `coefficient` reçoit le coefficient hiérarchique, de 120 à 345 pour les salariés non cadres et de 350 à 700 pour les cadres.
- `minimum mensuel` donne le minimum mensuel à temps complet des 24 coefficients 120 à 345, de 1 829,14 € à 3 235,12 €.
- `rémunération minimale annuelle` donne le minimum annuel à temps complet des 37 coefficients cadres 350 à 700, de 39 003,23 € à 76 512,98 €.
- `salaire minimum conventionnel` utilise le minimum mensuel pour les coefficients 120 à 345 et le douzième du minimum annuel pour les cadres, puis applique `paie . contrat . temps de travail . quotité`.
- `coefficient hors grille` signale les coefficients absents. Les deux grilles retournent alors zéro et l’application doit traiter l’anomalie.

## Limites

- Seuls les minima de l’accord n° 123, applicables à compter du 1er février 2026, sont modélisés ; les grilles historiques et les autres éléments de rémunération de la convention ne le sont pas.
- Les minima annuels cadres sont conservés en `€/an` dans leur règle dédiée et convertis uniquement dans le minimum mensuel conventionnel.
- La prime d'ancienneté est calculée depuis la révision 2026.2 (voir plus bas). Le modèle ne calcule pas les autres primes, majorations, indemnités ou dispositifs de protection sociale de la branche.

## Prime d'ancienneté

La révision `2026.2`, à la date d'effet de `2026.1`, ajoute `prime d'ancienneté`, en €/mois : 3, 6, 9, 12 et 15 % après 3, 6, 9, 12 et 15 ans, pour toutes les catégories.

- **Ouvriers et employés** (coefficients 120 à 195) : article 31, dans la rédaction de l'accord n° 117 du 17 janvier 2024 ([KALIARTI000049445266](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000049445266), étendu). L'assiette est la rémunération mensuelle effective de l'article 21 ([KALIARTI000005834542](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000005834542)), adaptée à l'horaire et qui « supporte » les majorations pour heures supplémentaires : le salaire de base et les heures supplémentaires ou complémentaires du mois, majorations comprises.
- **Techniciens et agents de maîtrise** (205 à 345) : article 8 de l'annexe B ([KALIARTI000005834645](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000005834645), étendu). **Cadres** (350 à 700) : article 9 de l'annexe A ([KALITEXT000005672762](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000005672762), étendu). Les mêmes taux sur le « salaire effectif » jusqu'au plafond mensuel de la sécurité sociale, la moitié au-delà (`assiette retenue de la prime d'ancienneté`). Ces annexes ne définissent pas le salaire effectif : l'assiette des ouvriers et employés est reprise, heures supplémentaires comprises, et le plafond n'est pas réduit pour un temps partiel.
- **Accord n° 48 du 2 décembre 1998** : les entreprises qui l'ont appliqué ont gelé la prime ou en ont une réduite ; l'application saisit alors le montant du salarié.
- Les coefficients de chaque catégorie sont ceux de l'accord du 18 novembre 1992 ([KALITEXT000005672734](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000005672734)).

Entrée : `ancienneté` (années révolues). Textes lus sur Légifrance le 24 décembre 2026.
