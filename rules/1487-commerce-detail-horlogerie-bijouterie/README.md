# Commerce de détail de l'horlogerie-bijouterie — IDCC 1487

> La version 2026.1 a été supprimée pendant la bêta, le 13 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.

La version `2026.1` modélise la grille des salaires minima conventionnels mensuels applicable au **1er janvier 2026** pour 151,67 heures. Elle reprend l'avenant n° 33 du 21 novembre 2025, étendu par arrêté du 17 février 2026 publié au Journal officiel le 24 février 2026.

La valeur Publicodes est `commerce de détail horlogerie bijouterie` et les règles sont sous `paie . convention collective . commerce de détail horlogerie bijouterie`.

## Règles implémentées

- `niveau` reçoit l'un des dix niveaux de la grille : `A` à `J`.
- `salaire minimum conventionnel` expose le minimum mensuel correspondant pour 151,67 heures, proratisé selon `paie . contrat . temps de travail . quotité`.
- Les niveaux absents de la grille rendent le minimum nul et exposent `niveau hors grille` à `vrai`.

## Sources officielles

- Avenant n° 33 du 21 novembre 2025 relatif aux salaires minima conventionnels, texte KALI `KALITEXT000054033785`, article `KALIARTI000054033788`.
- Arrêté du 17 février 2026 portant extension de l'avenant n° 33, publié au Journal officiel le 24 février 2026, JORF du 24 février 2026.

## Limites

Le modèle ne déduit pas le niveau du poste et ne modélise pas les primes autres que celles de fin d'année (version 2026.3) et d'ancienneté (version 2026.4), les majorations ou les autres dispositions de la convention.

## Tests

`test/commerce-detail-horlogerie-bijouterie.test.ts` vérifie la date et les sources, les dix niveaux de la grille, la proratisation à temps partiel, les niveaux hors grille et l'inapplicabilité pour une autre convention.

## Financement du paritarisme

La révision 2026.2, à la date d'effet de la version 2026.1, ajoute `financement du paritarisme` : contribution des entreprises au financement du paritarisme : 0,08 % de la masse salariale brute (article 1er de l'accord du 10 octobre 2018). Le plancher de 60 € et les plafonds par entreprise au-delà de 200 salariés ne sont pas calculés (KALITEXT000038616327). Lu sur Légifrance le 8 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`, en provision mensuelle ; la régularisation annuelle n'est pas calculée.

## Prime de fin d'année (13e mois)

La révision 2026.3 (version 2026.2), à dates d'effet identiques, ajoute la prime de fin d'année de l'article 38 ([KALIARTI000019299201](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000019299201), lu sur Légifrance le 20 décembre 2026) : 1/24 des salaires bruts du 1er décembre de l'année précédente au 30 novembre, ou de l'embauche au 31 décembre pour un salarié embauché dans l'année. Les règles `treizième mois` la décrivent.

- Elle suppose huit mois d'activité (121 jours calendaires d'absence au plus, maternité et adoption non comptées) et aucun jour ouvrable d'absence la semaine avant la Saint-Valentin, les deux semaines avant la fête des mères, ces deux jours compris, et en décembre ; pour une embauche dans l'année, en décembre seulement.
- Y font perdre la prime : la maladie, l'accident du travail ou de trajet, l'absence injustifiée et la mise à pied. Les congés accordés par l'employeur ou ouverts par la loi sont lus comme des absences autorisées.
- La grève ne la fait pas perdre : l'arrêté d'extension réserve l'article L. 2511-1 du code du travail, et le texte, qui excepte les absences autorisées, ne traite pas toutes les absences de la même façon.

## Prime d'ancienneté

La révision `2026.4`, à la date d'effet de `2026.3`, ajoute `prime d'ancienneté`, en €/mois (article 37, [KALIARTI000036529082](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000036529082), étendu), pour les salariés non cadres : 25, 40, 55, 65, 85 et 100 € après 3, 6, 9, 12, 15 et 18 ans, les mêmes pour tous les niveaux. Les montants sont ceux de l'avenant n° 35 du 2 mars 2017 ([KALITEXT000035590493](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000035590493)), à partir du 1er janvier 2018 ; aucun texte plus récent ne les change.

Le texte ne dit rien du temps partiel : la prime suit le temps de travail, comme le salaire (C. trav. L3123-5). Entrée : `ancienneté` (années révolues). Elle ne compte pas dans la comparaison au minimum (article 36, [KALIARTI000005839983](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000005839983)). Textes lus sur Légifrance le 24 décembre 2026.
