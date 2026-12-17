# Radiodiffusion — IDCC 1922

> La version 2025.1 a été supprimée pendant la bêta, le 13 novembre 2026 : la révision 2025.2, à la même date d'effet, la corrige et est seule choisie.

La version `2025.1` prend effet le **1er octobre 2025**, après l'extension de l'accord salarial du 27 juin 2025 par arrêté du 4 septembre 2025. Elle modélise la formule publiée pour les personnels de radiodiffusion hors journalistes : `SC = (120 × point A) + (Z × point B)`, avec `Z = indice - 120` lorsque l'indice est au moins 121.

## Règles calculées

- valeur du point A : **15,14 €** ;
- valeur du point B : **10,19 €** ;
- minimum mensuel : formule conventionnelle, proratisée par la quotité de travail ;
- indice inférieur à 120 : résultat hors grille, non calculable.

## Audit explicite des rubriques de paie

Les textes de la convention, l'accord salarial 2025, l'avenant santé-prévoyance du 17 janvier 2025, l'accord santé-prévoyance du 17 décembre 2015, l'accord formation du 28 janvier 2020 et les arrêtés d'extension associés ont été recherchés pour les rubriques suivantes :

- **Cotisations salarié/employeur, taux et assiettes** : aucune cotisation générale nouvelle calculable dans l'accord salarial ; la prévoyance conventionnelle est modélisée séparément.
- **Prévoyance** : non-cadres à **0,88 % de la tranche A**, répartis à parts égales (**0,44 % employeur / 0,44 % salarié**) ; cadres : obligation employeur minimale de **1,50 % de la tranche A**, le régime conventionnel de 0,88 % s'y imputant.
- **Santé** : prise en charge employeur minimale de **50 %** du socle obligatoire ; le montant dépend du régime général ou local et de la situation familiale, donc aucun montant forfaitaire n'est inventé.
- **Plafonds, tranches et forfaits** : la prévoyance est bornée à la tranche A ; aucun plafond ou forfait supplémentaire n'est calculé sans entrée de paie dédiée.
- **Retraite complémentaire** : aucune modification conventionnelle directement calculable dans les textes retenus ; règles de droit commun conservées.
- **Formation professionnelle** : l'accord dédié a été vérifié ; aucune assiette ou contribution additionnelle générique sûre n'est ajoutée au modèle salarial.
- **AT/MP** : aucun taux conventionnel ; tarification réglementaire liée à l'activité.
- **Primes, indemnités, avantages, exonérations et frais professionnels** : aucun montant universel calculable dans la version salariale ; dispositions conditionnelles et frais restent hors périmètre.

Aucun taux salarié/employeur, base, plafond ou forfait non sourcé n'est mis à zéro. Toutes les règles sont isolées sous `paie . convention collective . radiodiffusion`.

## Sources officielles

- Accord du 27 juin 2025 relatif aux salaires minimums conventionnels, Légifrance, KALITEXT000052283586.
- Arrêté du 4 septembre 2025 portant extension de l'accord salarial, Journal officiel du 12 septembre 2025.
- Avenant du 17 janvier 2025 relatif au régime de santé et de prévoyance, Légifrance, KALIARTI000051834668.
- Accord du 17 décembre 2015 relatif à la création d'un régime de santé et de prévoyance, Légifrance, KALIARTI000032241955.
- Accord du 28 janvier 2020 relatif à la formation professionnelle, Légifrance, KALIARTI000042598259.

La révision 2025.2, à la date d'effet de la version 2025.1, ajoute aux cotisations du bulletin la prévoyance des non-cadres : 0,88 % de la tranche A, à parts égales entre l'employeur et le salarié (`prévoyance non cadre . employeur` et `. salarié`, qui remplacent la cotisation conventionnelle de modele-social). Pour les cadres, la cotisation de 0,88 % est à la charge de l'employeur et s'impute sur les 1,50 % de la tranche A que modele-social calcule déjà : rien ne s'y ajoute. Article 10 de l'accord du 17 décembre 2015 ([KALIARTI000032241955](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000032241955)), relu sur Légifrance le 13 novembre 2026 ; les avenants de 2016, 2019, 2023 et 2025 ne modifient que le régime de frais de santé.

## Version 2026.1

`2026.1`, applicable au **1er décembre 2026** (premier jour du mois suivant la publication de l'extension, JORF du 24 novembre 2026), porte le point A à **15,41 €** et le point B à **10,22 €** (accord du 17 juillet 2026, [KALITEXT000055221611](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055221611)).

L'article 4 de l'accord reclasse les emplois de l'indice 121 à l'indice 122, et ceux de l'indice 124 à l'indice 125 : `indice` est une entrée, à mettre à jour pour les salariés concernés. L'annexe 1 du même accord laisse pourtant des emplois à l'indice 124 (aide comptable, employé de bureau…) : le modèle calcule l'indice saisi, sans trancher. Texte lu par l'API Légifrance le 17 décembre 2026.
