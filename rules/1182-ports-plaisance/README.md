# Personnels des ports de plaisance — IDCC 1182

> La version 2025.1 a été supprimée pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.

La version `2025.2` remplace `2025.1` (même date d'effet) et élargit la plage des coefficients aux employés de 155 à 220 ; la grille indiciaire de l'avenant du 18 octobre 2017 (article 6) les prévoit, et `2025.1` les rejetait. L'avenant de 2023 promet une revalorisation de 5 points des coefficients, dont aucun texte n'est publié sur Légifrance au 1er novembre 2026 : elle n'est pas modélisée.

La version `2025.1` modélise l'accord du **22 mai 2025 relatif aux mesures salariales**, étendu par arrêté du 9 octobre 2025. La valeur du point est fixée à **11,88 € à compter du 1er mai 2025**.

## Règles implémentées

- `coefficient` reçoit le coefficient contractuel ;
- `valeur du point` expose le paramètre officiel de 11,88 € ;
- `grille mensuelle` calcule le minimum par coefficient × valeur du point ;
- `salaire minimum conventionnel` prorate le minimum selon la quotité ;
- les coefficients hors de la plage explicitement publiée par la classification (155 à 605) sont signalés.

## Audit explicite des rubriques de paie

Les textes salariaux, de classification, de santé-prévoyance et de prime de transport ont été recherchés, ainsi que leurs arrêtés d'extension.

- **Cotisations salarié/employeur, taux et assiettes** : l'accord santé-prévoyance du 22 mai 2025 fixe 60 % employeur / 40 % salarié pour les cotisations obligatoires de prévoyance des non-cadres ; les cadres ont une participation employeur distincte. Le texte ne justifie pas un taux total générique ici ; seuls les pourcentages de répartition non-cadres sont exposés.
- **Plafonds, tranches et forfaits** : TA/TB sont explicitement rappelées pour la prévoyance ; aucune valeur de plafond ni forfait conventionnel autonome n'est fixée par les textes inspectés.
- **Santé** : l'accord est un texte autonome ; taux total et dispenses restent dépendants du contrat et des conditions légales, sans valeur inventée.
- **Prévoyance** : répartition 60/40 pour les non-cadres ; la participation cadre et l'obligation légale de 1,5 % TA restent distinguées, sans taux total inventé.
- **Formation professionnelle** : aucun taux conventionnel additionnel calculable n'a été identifié dans les textes inspectés ; contribution légale laissée au modèle social.
- **AT/MP** : aucun taux conventionnel ; détermination réglementaire selon l'activité, non calculée.
- **Primes et avantages** : l'accord distinct du 22 mai 2025 relatif à la prime de transport est applicable au plus tard en janvier 2026, avec mise en œuvre anticipée possible au 1er juillet 2025 ; son montant et ses conditions nécessitent des entrées de déplacement qui ne sont pas ajoutées au minimum salarial. La prime d'ancienneté est calculée depuis les révisions 2025.3, 2026.3 et 2026.4 (voir plus bas). Les autres primes, indemnités, avantages en nature et maintien maladie ne sont pas injectés automatiquement.
- **Base de comparaison** : le minimum modélisé est mensuel brut, coefficient × valeur du point, puis proratisé ; aucune assiette générique de comparaison n'est inventée.

## Sources officielles

- Accord du 22 mai 2025 relatif aux mesures salariales, Légifrance : `KALITEXT000052447538` (extension par arrêté du 9 octobre 2025).
- Avenant n° 74 du 9 décembre 2009 relatif aux classifications et à la grille indiciaire, étendu le 5 juillet 2012 : `KALIARTI000025115221`.
- Accord du 22 mai 2025 relatif à la santé-prévoyance : `KALITEXT000052447521`.
- Accord du 22 mai 2025 relatif à la prime de transport, étendu le 9 octobre 2025.

Les taux légaux, le taux total des contrats santé/prévoyance, les AT/MP, la formation légale et les rubriques conditionnelles restent fournis par les entrées appropriées de paie plutôt que par défaut dans ce modèle.

## Versions 2026.1 et 2026.2

- `2026.1`, applicable au **1er avril 2026** : valeur du point de **11,94 €** (accord du 2 avril 2026 relatif aux mesures salariales, [KALITEXT000055165897](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055165897)).
- `2026.2`, applicable au **1er septembre 2026** : valeur du point de **12,14 €** (accord du 15 septembre 2026, [KALITEXT000055165915](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055165915)).

Les deux accords sont étendus par arrêtés du 13 novembre 2026 (JORF du 18 novembre 2026) : les deux versions lient les employeurs hors organisation signataire à partir du **18 novembre 2026** (`extension`). L'accord du 15 septembre 2026 relatif à l'intégration de la prime de 5 points d'indice supplémentaires ([KALITEXT000055165906](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000055165906)) intègre ces points au coefficient de base au plus tard le 30 novembre 2026 : le coefficient est une saisie, qui les comprend une fois intégrés. Textes lus par l'API Légifrance le 6 décembre 2026.

## Prime d'ancienneté

Les révisions `2025.3`, `2026.3` et `2026.4`, aux dates d'effet de `2025.2`, `2026.1` et `2026.2`, ajoutent `prime d'ancienneté`, en €/mois (article 40, dans la rédaction de l'avenant du 11 mars 2015, [KALITEXT000030778527](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000030778527), étendu) : 1,5 % après 2 ans, 1,5 % de plus tous les 2 ans, 21 % au plus à 28 ans, à partir du mois civil qui suit.

- **Assiette** : « le salaire du coefficient », sans compléments ni points supplémentaires, donc notre `salaire minimum conventionnel` (coefficient × valeur du point, au prorata du temps partiel), et non le salaire réel. Elle change avec la valeur du point.

Entrée : `ancienneté` (années révolues). Textes lus sur Légifrance le 24 décembre 2026.
