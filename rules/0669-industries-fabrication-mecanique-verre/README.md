# Industries de fabrication mécanique du verre — IDCC 669

Le fichier [2025.1](0669-industries-fabrication-mecanique-verre.2025.1.publicodes) entre en vigueur le 1er avril 2025, conformément à l'accord du 6 mars 2025 relatif aux salaires minima, étendu par arrêté du 1er juillet 2025. La valeur Publicodes est `industries fabrication mecanique verre` ; les règles sont sous `paie . convention collective . industries fabrication mecanique verre`.

## Règles implémentées

- `coefficient` reçoit l'un des 22 coefficients publiés dans l'annexe de l'accord.
- `salaire minimum conventionnel` fournit l'appointement mensuel garanti à temps plein et le prorata selon la quotité de travail.
- `salaire minimum professionnel horaire` expose le SMP horaire conventionnel de 5,265 €.
- Les éléments inclus dans la comparaison sont explicités dans la description ; les majorations de dimanche, jours fériés, nuit, heures supplémentaires et la prime d'ancienneté sont exclues conformément à l'accord.
- `coefficient hors grille` détecte un coefficient non publié et ramène le minimum à zéro.

## Audit explicite des rubriques de paie

La convention et les textes salariaux officiellement consultés ont été recherchés pour : taux salarié et employeur, assiettes, plafonds et tranches, forfaits, santé, prévoyance, retraite complémentaire, formation professionnelle, AT/MP, primes, avantages en nature et frais professionnels. Aucun taux ou assiette conventionnel distinct, ni forfait, plafond, tranche, régime santé/prévoyance, cotisation de retraite, contribution de formation, taux AT/MP, prime, avantage ou indemnité de frais calculable n'a été identifié dans les textes officiels retenus pour cette version. Ces rubriques restent donc celles du modèle légal ou des accords applicables séparément et ne sont pas inventées dans ce modèle.

## Limites

- Le modèle ne calcule pas les cotisations légales ou les régimes collectifs qui ne sont pas propres à l'IDCC 669.
- Le SMP horaire est exposé séparément ; il ne remplace pas le calcul du salaire mensuel.
- Le modèle ne calcule pas le SMIC : le minimum légal reste fourni par le modèle légal.

## Prime d'ancienneté

La révision `2025.2`, à dates d'effet identiques, ajoute `prime d'ancienneté`, en €/mois (article 8 de l'annexe I, [KALIARTI000005780649](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000005780649), et article 7 de l'annexe II, [KALIARTI000005780667](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000005780667), étendus) : 3, 5, 7, 9, 11, 13 et 15 % à partir de 3, 5, 7, 9, 11, 13 et 15 ans (`ancienneté`, années révolues), pour les ouvriers, les employés, les agents de maîtrise et les techniciens ; rien pour les cadres.

Sa base est les « appointements minima » de l'article 31 des clauses générales ([KALIARTI000030187408](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000030187408)), le salaire minimal professionnel horaire (5,265 €) multiplié par le coefficient divisé par 100, et non les appointements mensuels garantis de la grille, que l'article en distingue et qui sont plus élevés. Elle suit les heures du mois, les heures supplémentaires avec leur majoration : « La prime d'ancienneté est prise en compte pour le calcul des majorations pour heures supplémentaires ». Textes lus par l'API Légifrance le 23 décembre 2026.
