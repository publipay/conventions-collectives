# Détaillants en chaussures — IDCC 733

> La version 2026.1 a été supprimée pendant la bêta, le 13 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2026.1 entre en vigueur le 1er juillet 2026, premier jour du mois suivant la publication de l’arrêté d’extension du 11 juin 2026. Il est fondé sur l’avenant n° 108 du 9 mars 2026 relatif aux salaires minima, étendu par arrêté du 11 juin 2026 publié au Journal officiel du 27 juin 2026. La valeur Publicodes est `détaillants chaussures` ; les règles sont sous `paie . convention collective . détaillants chaussures`.

La convention collective nationale des détaillants en chaussures du 27 juin 1973 (brochure 3008) couvre les entreprises relevant de l’IDCC 733.

## Règles implémentées

- `niveau` reçoit l’une des neuf catégories de la grille de l’avenant n° 108 : `1` à `9`.
- `grille` donne le salaire minimum mensuel à temps plein pour 151,67 heures : 1 828 € en catégorie 1, 1 838 € en catégorie 2, 1 869 € en catégorie 3, 1 935 € en catégorie 4, 2 033 € en catégorie 5, 2 407 € en catégorie 6, 2 710 € en catégorie 7, 3 732 € en catégorie 8 et 4 302 € en catégorie 9.
- `salaire minimum conventionnel` multiplie la grille par `paie . contrat . temps de travail . quotité` de `modele-social`.
- `niveau hors grille` signale une classification absente de la grille. La grille retourne alors `0 €/mois` et l’application doit traiter l’anomalie.

## Limites

- Cette version modélise uniquement la grille des salaires minima de l’avenant n° 108 à compter du 1er juillet 2026 ; les grilles antérieures ne sont pas incluses.
- Les primes autres que la prime d'ancienneté, majorations, indemnités, classifications détaillées et autres obligations conventionnelles ne sont pas modélisés.
- Le texte est étendu à l’ensemble du champ de la convention à compter du 1er juillet 2026, sous réserve des réserves de l’arrêté d’extension ; aucune extrapolation à une autre convention n’est faite.

## Financement du paritarisme

La révision 2026.2, à la date d'effet de la version 2026.1, ajoute `financement du paritarisme` : partie proportionnelle de la contribution des entreprises au fonds du paritarisme : 0,1 % de la masse salariale brute (article 1er de l'avenant n° 46 du 23 novembre 1995). Le forfait de 350 F (53,36 €) par entreprise et le plafond de la masse salariale (2 150 000 F) ne sont pas calculés ; le montant mensuel est une provision : 0,1 % du brut du mois (KALITEXT000005683909). Lu sur Légifrance le 9 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`, en provision mensuelle ; la régularisation annuelle n'est pas calculée.

## Prime d'ancienneté

La révision `2026.3`, à la date d'effet de `2026.2`, ajoute `prime d'ancienneté`, en €/mois (article 28, [KALIARTI000031755901](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000031755901), étendu) : 3, 6, 9, 12 et 15 % du salaire minimum de la catégorie après 3, 6, 9, 12 et 15 ans, pour tous les salariés, cadres compris. `base de la prime d'ancienneté` est ce minimum ou le SMIC du mois s'il est plus élevé (« qui ne pourront être inférieurs au Smic »). Elle est au prorata du temps partiel ; le texte ne dit rien des heures supplémentaires, qui ne l'augmentent pas. Les majorations du minimum pour la pratique d'une langue étrangère, du même article, ne sont pas décrites. Entrée : `ancienneté` (années révolues). Textes lus sur Légifrance le 24 décembre 2026.
