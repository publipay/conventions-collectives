# Produits pharmaceutiques — IDCC 1555

La version `2026.1` modélise l’accord du 28 janvier 2026 relatif aux rémunérations minimales conventionnelles au 1er mars 2026. L’accord distingue les rémunérations minimales mensuelles garanties (RMMG) des niveaux I.1 à II.7 et les rémunérations annuelles garanties (RAG) des niveaux III.1 à III.10.

La valeur Publicodes est `produits pharmaceutiques` et les règles sont sous `paie . convention collective . produits pharmaceutiques`.

## Périmètre juridique

- Du **1er mars 2026** au **7 mai 2026 inclus**, la version ne lie que les employeurs adhérents d'une organisation signataire.
- À compter du **8 mai 2026**, date de publication de l'arrêté d'extension au Journal officiel, le modèle accepte tous les employeurs, adhérents ou non.
- Métadonnée `extension: 2026-05-08` ; plus aucune entrée d'adhésion ni de date dans les règles.
- Les apprentis, contrats de professionnalisation, classifications individuelles et éléments de rémunération à comparer ne sont pas déduits par ce modèle.

## Règles implémentées

- `niveau` reçoit le niveau de classification fourni par l'application.
- `salaire minimum conventionnel` fournit les 13 RMMG mensuelles des niveaux I.1 à II.7 et applique une seule fois la quotité du contrat.
- `salaire minimum annuel conventionnel` fournit les 10 RAG annuelles des niveaux III.1 à III.10, sans conversion mensuelle.
- Les niveaux hors grille et les périodes ou champs juridiques non couverts rendent les deux endpoints inapplicables.

## Sources officielles

- Accord du 28 janvier 2026 relatif aux rémunérations minimales conventionnelles, texte KALI `KALITEXT000054262136`.
- Arrêté d'extension du 28 avril 2026, publié au Journal officiel le 8 mai 2026, texte `JORFTEXT000054048732`.

## Limites

Le modèle ne compare pas les éléments de rémunération effectivement versés avec les RMMG ou RAG : primes, treizième mois, avantages, exclusions et règles de proratisation spécifiques doivent être traités par l'application consommatrice. Les versions antérieures ne sont pas modélisées.

## Version 2026.2

`2026.2`, applicable au **1er juin 2026**, reprend les RMMG et RAG de l'accord du 8 juillet 2026 ([KALITEXT000055057334](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055057334)), article 2, qui annule et remplace l'accord du 28 janvier 2026 à cette date : RMMG de 1 875 € (I.1) à 3 006,36 € (II.7) ; les RAG des niveaux III.1 à III.10 sont inchangées. L'accord est opposable aux adhérents avec effet au 1er juin 2026 et aux autres à partir de la publication de son arrêté d'extension, du 8 octobre 2026 (JORF du 13 octobre 2026, `extension: 2026-10-13`). Texte lu par l'API Légifrance le 26 novembre 2026.

## Prime d'ancienneté

Les révisions `2026.3` et `2026.4`, aux dates d'effet de `2026.1` et `2026.2`, ajoutent `prime d'ancienneté`, en €/mois (article 16.2, [KALIARTI000037768279](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000037768279), étendu), pour les ouvriers, employés, techniciens et agents de maîtrise (niveaux I.1 à II.7) : 3 % de la RMMG du niveau après 3 ans, puis 1 % de plus par année, 15 % au plus, « proportionnellement au nombre d'heures effectives de travail », les heures supplémentaires comptées avec leur majoration. Les niveaux III.1 à III.10 n'en ont pas. Elle ne compte pas dans la comparaison au minimum. Entrée : `ancienneté` (années révolues). Textes lus sur Légifrance le 24 décembre 2026.
