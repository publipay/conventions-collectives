# Sucreries, sucreries-distilleries et raffineries de sucre — IDCC 2728

La version `2026.2` modélise l'avenant n° 17 du **7 avril 2026** relatif aux rémunérations minimales annuelles garanties au **1er avril 2026**. La grille comporte les classes/groupes `1A` à `7B`, puis `8`, `9` et `10`.

La valeur Publicodes est `sucreries` et les règles sont sous `paie . convention collective . sucreries`.

## Périmètre juridique

- À compter du **1er avril 2026**, la version lie les employeurs adhérents d'une organisation signataire.
- À compter du **27 juin 2026**, date de publication de l'arrêté d'extension indiqué par Légifrance, le modèle accepte tous les employeurs, adhérents ou non.
- Métadonnée `extension: 2026-06-27` ; plus aucune entrée d'adhésion ni de date dans les règles.
- La classe est fournie par l'application. Le modèle ne la déduit pas du poste et ne couvre pas les classifications hors de la grille.

## Règles implémentées

- `grille annuelle` fournit les 17 montants annuels de l'accord, de 23 005,08 € (1A) à 61 807,31 € (10).
- `rémunération spécifique` fournit les minima annuels des agents de maîtrise et techniciens confirmés (31 370,10 €), ingénieurs et cadres confirmés (43 208,27 €) et cadres supérieurs (80 043,76 €), avec la condition de confirmation fournie explicitement pour les deux premières catégories.
- `montant de la prime de panier` fournit 6,02 € pour un poste de 8 heures et 7,59 € pour un poste de plus de 8 heures ; `prime de panier` multiplie ce montant par le nombre de postes renseigné.
- `prime de vacances` expose le forfait brut de 520,26 €.
- `salaire minimum annuel conventionnel` expose le minimum en `€/an`, sans inventer de conversion mensuelle.
- Les classes hors grille et les périodes ou champs juridiques non couverts rendent l'endpoint inapplicable.

## Sources officielles

- Avenant n° 17 du 7 avril 2026 relatif aux rémunérations minimales annuelles garanties, texte KALI `KALITEXT000054802118`.
- Convention collective nationale des sucreries, sucreries-distilleries et raffineries de sucre, IDCC 2728, conteneur KALI `KALICONT000005635183`.
- Arrêté d'extension publié au Journal officiel le 27 juin 2026, selon les métadonnées officielles de la convention sur Légifrance.

## Limites

Le modèle ne compare pas les éléments de rémunération effectivement versés avec le minimum annuel et ne modélise pas les autres primes, les avantages, absences, temps partiel, treizième mois ou modalités de comparaison prévues par la convention. Les versions antérieures ne sont pas modélisées.

## Prime d'ancienneté

La révision `2026.3`, à la date d'effet de `2026.2`, ajoute `prime d'ancienneté`, en €/mois (article 9.208, [KALIARTI000025201206](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000025201206), étendu), pour les classes 1 à 7 : après 3, 6, 9, 12 et 15 ans, le douzième d'un montant **annuel** par classe, de 453 € (1A, 3 ans) à 3 953 € (7B, 15 ans), au prorata du temps partiel (annexe IV, avenant n° 16 du 11 juin 2025, [KALITEXT000052283663](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000052283663), étendu, montants au 1er juillet 2025). L'avenant n° 17 du 7 avril 2026 les laisse inchangés et prévoit de les revaloriser en 2027. Les classes 8 à 10 n'en ont pas.

- **Versement** : l'annexe donne un montant par an sans dire quand il est payé ; la règle le répartit en douze mois.
- **Ancienneté** : l'article 9.208 compte celle acquise « dans la profession », donc aussi dans d'autres entreprises de la convention quand il n'y a pas eu d'interruption (article 8.104). `ancienneté` la reçoit en entier : elle se saisit comme ancienneté reprise.
- L'année comptée aux saisonniers pour trois campagnes (article 8.106) n'est pas décrite.

Entrée : `ancienneté` (années révolues). Elle s'ajoute à la rémunération minimale garantie. Textes lus sur Légifrance le 24 décembre 2026.
