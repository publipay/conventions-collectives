# Plasturgie — IDCC 292

> Les versions 2026.1 et 2026.2 ont été supprimées pendant la bêta, le 13 novembre 2026 : aucune période à partir du 1er janvier 2026 ne les choisissait plus. Les passages qui les citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2026.1 entre en vigueur le 1er mars 2026. Il est fondé sur l’accord du 19 février 2026 relatif aux salaires (article 3-1), étendu par arrêté du 23 septembre 2026 (JORF n° 0231 du 3 octobre 2026, texte n° 83, NOR TRST2612629A), cités dans ses métadonnées. La valeur Publicodes est `plasturgie` ; les règles sont sous `paie . convention collective . plasturgie`.

La convention collective nationale de la plasturgie du 1er juillet 1960 (brochure 3066) classe les salariés par coefficient, de 700 à 940.

## Règles implémentées

- `coefficient` reçoit le coefficient hiérarchique : 700, 710, 720, 730, 740, 750, 800, 810, 820, 830, 900, 910, 920, 930 ou 940 (défaut : 0).
- `salaire minimum conventionnel . grille` donne le salaire mensuel minimum des 15 coefficients, pour 35 heures par semaine (151,67 heures), de 1 835 € (700) à 6 543 € (940).
- `salaire minimum conventionnel` multiplie la grille par `paie . contrat . temps de travail . quotité` de `modele-social`. Le montant ne doit donc pas être proratisé une seconde fois. Par exemple, le coefficient 800 vaut 2 266 €/mois à temps complet et 1 133 €/mois à mi-temps.
- `coefficient hors grille` signale un coefficient absent des 15 positions. La grille retourne alors `0 €/mois` et l’application doit traiter l’anomalie.

Les coefficients 700 et 710 (1 835 € et 1 848 €) sont inférieurs au SMIC mensuel de 1 867,02 € en vigueur depuis juin 2026 : l’arrêté d’extension étend l’article 3-1 sous réserve de l’application des dispositions réglementaires sur le SMIC, et l’application doit retenir le plus élevé des deux montants.

## Limites

- Le texte de l’accord n’a pas pu être lu : les PDF consultés n’étaient pas exploitables. Les 15 montants viennent de deux pages de synthèse concordantes (juristique.org et travail-industrie.com), les références de l’arrêté de Légifrance. À recouper avec l’accord.
- L’accord s’applique à compter du 1er mars 2026 aux employeurs adhérents à la fédération signataire ; pour les autres, l’arrêté ne le rend applicable qu’à compter de sa publication (3 octobre 2026). Cette distinction n’est pas modélisée.
- Les exclusions du minimum (heures supplémentaires, primes d’ancienneté, treizième mois, primes de poste et de danger, primes exceptionnelles, remboursements de frais) sont celles que décrit une page de synthèse, non vérifiées sur le texte.
- La prime d'ancienneté est calculée depuis la révision 2026.4 (voir plus bas). Les autres primes, les majorations, la prévoyance et les autres éléments de la convention ne sont pas modélisés.
- Les grilles antérieures au 1er mars 2026 ne sont pas modélisées : la première version couvre les périodes à partir de cette date.

## Financement du paritarisme

La révision 2026.2, à la date d'effet de la version 2026.1, ajoute `financement du paritarisme` : la contribution annuelle des entreprises de 0,05 % de la masse salariale brute (article 2 de l'accord du 20 juin 2012, KALITEXT000026484169, étendu par arrêté du 19 décembre 2012). Le minimum de 150 € par établissement et les plafonds de 8 000 € par établissement et 15 000 € par société ne sont pas calculés. Lu sur Légifrance le 8 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`, en provision mensuelle sur le brut du mois ; la régularisation annuelle n'est pas calculée.

## Contribution conventionnelle de formation

La révision 2026.3, à la date d'effet de la version 2026.2, ajoute `formation professionnelle conventionnelle` : contribution conventionnelle supplémentaire de formation professionnelle des entreprises de 10 salariés et plus : 0,15 % de la masse salariale brute (article 20.2.2 de l'accord du 25 mars 2015, avenant n° 3 du 29 juin 2023), versée à l'OPCO de la branche. Le montant mensuel est une provision : 0,15 % du brut du mois (KALITEXT000048150449). Lu sur Légifrance le 9 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`, à côté de la contribution légale ; la régularisation annuelle n'est pas calculée.

## Prime d'ancienneté

La révision `2026.4`, à la date d'effet de `2026.3`, ajoute `prime d'ancienneté`, en €/mois (article 14 de l'avenant « Ouvriers, collaborateurs, employés, techniciens, dessinateurs et agents de maîtrise », [KALIARTI000024774034](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000024774034), dans la rédaction de l'accord du 28 juin 2011, [KALITEXT000024769733](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000024769733), étendu) : 0,80 % du salaire de base par année, par paliers de 3, 6, 9, 12 et 15 ans, soit 2,40, 4,80, 7,20, 9,60 et 12 %.

- **Assiette** : le salaire de base du contrat, différentiel de réduction du temps de travail compris s'il existe. Les heures supplémentaires et les autres primes ne comptent pas.
- **Bénéficiaires** : les coefficients 700 à 830. L'accord du 16 décembre 2004 ([KALITEXT000005682169](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000005682169)) donne le statut de cadre aux coefficients 900 à 940, hors de l'avenant : ils n'en ont pas.
- Un montant supérieur acquis avant l'accord de 2011 est conservé : l'application saisit le montant du salarié.

Entrée : `ancienneté` (années révolues). Elle ne compte pas dans la comparaison au minimum. Textes lus sur Légifrance le 24 décembre 2026.
