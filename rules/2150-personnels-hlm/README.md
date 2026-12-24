# Personnels des sociétés anonymes et fondations d'HLM — IDCC 2150

La version `2026.1` modélise l'avenant n° **15 du 7 janvier 2026** relatif au barème de rémunérations minimales, applicable au **1er janvier 2026** et étendu par arrêté du **2 avril 2026**, publié au Journal officiel du 17 avril 2026.

La valeur Publicodes est `personnels hlm` et les règles sont sous `paie . convention collective . personnels hlm`.

## Règles implémentées

- `coefficient` reçoit le coefficient de classification (G1, EE, OE, EQ, OQ1, G2, GQ, AQ, OQ2, G3, GHQ, OHQ, G4, GS, CE, G5, G6, G7, G8 ou G9) ;
- `salaire minimum annuel conventionnel` expose les minima annuels bruts 2026 de l'avenant n° 15, proratisés selon la quotité de travail ;
- `prime de vacances annuelle` expose le montant brut de 900 € prévu par l'avenant, proratisé selon la quotité ;
- `coefficient hors grille` signale les coefficients non publiés et laisse les endpoints à zéro.

Dans la version `2026.1`, les minima sont annuels et bruts : ils ne sont pas convertis en minimum mensuel. La comparaison au salaire réel doit tenir compte des éléments inclus par les annexes de la convention ; cette assiette de comparaison n'est pas inventée dans ce modèle.

## Audit explicite des rubriques de paie

Les textes dédiés de la branche ont été recherchés en plus de l'avenant salarial : textes de prévoyance et de frais de santé, dispositions de formation professionnelle, accords relatifs aux avantages et primes, ainsi que les arrêtés d'extension disponibles. L'audit couvre explicitement :

- **Cotisations salarié/employeur, taux et assiettes** : l'avenant n° 15 modifie le barème annuel et la prime de vacances, pas les taux ou assiettes de cotisations. Aucun taux conventionnel générique n'est ajouté.
- **Plafonds, tranches et forfaits** : aucun changement calculable de plafond, tranche, forfait ou assiette conventionnelle n'est fixé par l'avenant n° 15 ; omission documentée.
- **Santé** : les garanties et cotisations de complémentaire santé relèvent de textes de protection sociale distincts et de paramètres d'adhésion ; aucun taux salarié/employeur calculable et sûr n'est rattaché au barème salarial ici.
- **Prévoyance** : les régimes et leurs cotisations sont organisés par des textes autonomes ; aucun changement de taux ou d'assiette directement introduit par l'avenant n° 15 n'est calculé.
- **Formation professionnelle** : les contributions légales et conventionnelles dépendent notamment de l'effectif et des dispositifs ; aucun taux additionnel calculable n'est fixé par l'avenant n° 15.
- **AT/MP** : aucun taux conventionnel n'est fixé par l'avenant salarial ; la tarification dépend de l'activité et du régime réglementaire. Non calculé.
- **Primes et avantages** : la prime de vacances est modélisée séparément à 900 € bruts annuels ; le treizième mois, les avantages en nature et les primes fixes ne sont pas calculés faute d'entrées et de conditions d'attribution suffisamment sûres ; la prime d'ancienneté l'est depuis la révision 2026.3 (voir plus bas). Le texte précise que certains éléments entrent dans la comparaison annuelle, sans justifier leur calcul automatique.
- **Bases de comparaison** : le minimum reste en `€/an`, pour un temps plein, et est proratisé uniquement par la quotité de travail ; aucune mensualisation ou base de cotisation implicite n'est ajoutée.

## Sources officielles

- Avenant n° 15 du 7 janvier 2026 relatif au barème de rémunérations minimales, IDCC 2150, NOR `ASET2650148M`, texte publié via la convention officielle Légifrance `KALICONT000005635331`.
- Arrêté du 2 avril 2026 portant extension de l'avenant n° 15, `JORFTEXT000053907654`, publié au Journal officiel du 17 avril 2026.
- Fédération des entreprises sociales pour l'habitat, page officielle « Convention collective et avenants », entrée du 7 janvier 2026 relative à l'avenant n° 15.

## Limites de la version 2026.1

Les dispositions autonomes de santé, prévoyance, formation, AT/MP, treizième mois et avantages en nature nécessitent leurs propres entrées, dates d'effet et périmètres. Elles sont auditées et explicitement omises plutôt que calculées avec des taux ou bases par défaut.

## Gratification de fin d'année, maintien de salaire et minimum mensuel (2026.2)

La version `2026.2`, à dates d'effet identiques à la `2026.1`, ajoute des règles étendues de la convention, lues sur Légifrance le 20 décembre 2026. Elle lève les limites écrites ci-dessus sur le treizième mois et la mensualisation du minimum.

- `treizième mois` : la gratification de l'article 28.1 ([KALIARTI000042354447](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000042354447)), égale au salaire de base de décembre avec la prime d'ancienneté, sans autre prime, heure supplémentaire ni avantage en nature. Elle est au prorata du temps de travail effectif à l'embauche et au départ. La maladie et l'accident de trajet comptent les jours où l'employeur complète le salaire ; les autres absences, celles que la loi assimile à du travail effectif.
- `maintien de salaire` : articles 29 ([KALIARTI000035831606](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000035831606)), 30 et 31. Maladie : 1 mois entier puis 45 jours à la moitié de l'indemnité, 3 mois et 3 mois à partir de 2 ans d'ancienneté, après 1 mois (G1, EE, OE), 6 mois (cadres) ou 3 mois (autres) de présence. La règle `seconde période . part de l'indemnité` (50 %) porte sur la différence entre le salaire et les indemnités journalières, non sur le salaire. Accident du travail jusqu'à la guérison, maternité et adoption pendant le congé légal : salaire entier, sans condition d'ancienneté.
- `salaire minimum mensuel conventionnel` : le barème annuel s'entend gratification et prime de vacances comprises ([KALIARTI000018892384](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000018892384)). Le minimum d'un mois est donc (minimum annuel − prime de vacances) / 13, soit 1 823,04 € au coefficient G1.

Deux lectures du texte : le complément de maladie est dû « dès que » les prestations de la sécurité sociale sont versées, soit après 3 jours de carence ; un mois vaut 30 jours. Ne sont pas décrits le versement par douzièmes, la substitution de l'article 28.3 et la prime de vacances comme ligne de paie.

## Prime d'ancienneté

La révision `2026.3`, à la date d'effet de `2026.2`, ajoute `prime d'ancienneté`, en €/mois (article 27, [KALIARTI000035831598](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000035831598), étendu), pour tout le personnel sauf les coefficients G7 à G9 : 0,6 % par année, par périodes de trois ans révolus, soit 1,8, 3,6, 5,4, 7,2, 9 et 10,8 % après 3, 6, 9, 12, 15 et 18 ans.

- **Ancienneté au même coefficient** : le texte compte les années « au même coefficient ». `ancienneté` n'est donc pas l'ancienneté dans l'entreprise : elle repart de zéro à chaque changement de coefficient, et l'application a besoin de la date d'arrivée au coefficient.
- **Assiette** : le salaire brut mensuel de base, sans prime ni gratification, avantage en nature ni heure supplémentaire.
- Un accord d'entreprise peut y déroger : l'application saisit alors le montant du salarié.

Elle ne compte pas dans la comparaison au minimum (annexe I, article 2, [KALIARTI000018892384](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000018892384)). La gratification de l'article 28.1 la comprend : elle augmente donc avec elle. Textes lus sur Légifrance le 24 décembre 2026.
