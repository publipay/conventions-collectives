# Industrie laitière — IDCC 0112

> La version 2026.1 a été supprimée pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2026.1 est applicable à partir du 1er février 2026 et couvre les salaires minima mensuels. Le fichier [2026.2](0112-industrie-laitiere.2026.2.publicodes) ajoute les rémunérations annuelles minimales et les minima de l'encadrement au forfait annuel, applicables au 1er janvier 2026, sans convertir les montants annuels en mensualités. Les textes sont étendus par arrêté du 4 mai 2026 (JORF du 10 mai 2026) ; les références figurent dans les métadonnées. La valeur Publicodes est `industrie laitière` ; les règles sont sous `paie . convention collective . industrie laitière`.

La convention collective nationale de l'industrie laitière du 20 mai 1955 (brochure 3124) couvre les entreprises relevant de l'IDCC 0112.

## Règles implémentées

- `niveau` reçoit la classification au format `niveau.échelon` : `1.1` à `5.3` pour les ouvriers et employés, `6.1` à `8.3` pour les techniciens et agents de maîtrise, puis `9.1`, `9.2`, `10`, `11` et `12` pour les cadres.
- `salaire minimum conventionnel . grille` fournit les 28 salaires minima mensuels à temps plein de l'annexe I.
- `salaire minimum conventionnel` multiplie ce montant par `paie . contrat . temps de travail . quotité` de `modele-social`. Il ne faut donc pas appliquer un second prorata : par exemple, le niveau `7.2` vaut 2 235,92 € à temps plein et 1 117,96 € à mi-temps.
- `niveau hors grille` indique une classification absente de la grille ; le minimum est alors `0 €/mois` afin que l'application signale l'anomalie.

Les niveaux les plus bas sont inférieurs au SMIC mensuel applicable : l'application doit retenir le montant le plus favorable.

## Limites

La version 2026.2 couvre les salaires minima mensuels, les rémunérations annuelles minimales et les minima annuels spécifiques de l'encadrement au forfait annuel. Le forfait est une entrée explicite et n'est pas déduit du seul statut cadre. Les autres dispositions de la convention, hors prime annuelle (version 2026.3) et prime d'ancienneté (version 2026.4), ne sont pas encore calculées.

Le régime de prévoyance étendu au 1er juillet 2025 et l'accord de formation étendu en 2026 ont été vérifiés. Ils nécessitent des données de catégorie, de contrat, d'assiette ou de contribution qui ne peuvent pas être appliquées génériquement par ce modèle ; aucun taux, plafond, exonération, AT/MP ou forfait de cotisation n'est donc redéfini.

## Prime annuelle (13e mois)

La révision 2026.3 (version 2026.2), à dates d'effet identiques, ajoute la prime annuelle de l'article 6.7 ([KALIARTI000033115687](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000033115687), lu sur Légifrance le 20 décembre 2026) : le salaire minimum mensuel de la classification, et non le salaire payé, après un an d'ancienneté, au prorata du temps de travail effectif de l'année, les périodes assimilées pour les congés payés comprises ; la fraction acquise est due à tout départ. Les règles `treizième mois` décrivent le droit, la base et les absences ; l'application de paie calcule le montant.

- La période de référence et la date de versement sont fixées par l'établissement : l'année civile et décembre sont décrits.
- La prime s'impute sur les primes annuelles non aléatoires de l'entreprise : l'application ne compare que le 13e mois saisi.

## Prime d'ancienneté

La révision `2026.4`, à la date d'effet de `2026.3`, ajoute `prime d'ancienneté`, en €/mois (article 6.6, [KALIARTI000033115684](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000033115684), et article 8 de l'annexe II pour l'encadrement, étendus) : un montant par niveau, le même pour tous les échelons, au prorata du temps partiel, fixé par l'annexe I quater (avenant n° 12 du 22 janvier 2026, [KALITEXT000054261919](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000054261919), étendu) au 1er février 2026.

- Niveaux 1 à 8 : après 3, 6, 9, 12 et 15 ans, de 42,09 € (niveau 1, 3 ans) à 329,33 € (niveau 8, 15 ans).
- Niveaux 9 à 12 : chaque année de 2 à 10 ans, de 73,05 € (niveau 9, 2 ans) à 719,32 € (niveau 12, 10 ans).
- L'article 5.5 apprécie l'ancienneté au premier jour du mois de l'anniversaire : un palier compte **dès le mois où il est atteint**, et non à partir du mois suivant. C'est à l'application d'en tenir compte dans `ancienneté`.

Le barème change chaque année avec les salaires. Entrée : `ancienneté` (années révolues). Elle ne compte pas dans la comparaison au minimum (article 6.3), ni dans la prime annuelle, calculée sur le minimum. Textes lus sur Légifrance le 24 décembre 2026.
