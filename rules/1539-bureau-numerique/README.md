# Entreprises du bureau et du numérique — IDCC 1539

> La version 2025.1 a été supprimée pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.
>
> La version 2025.2 a été supprimée pendant la bêta, le 13 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2025.2 corrige l’identifiant de brochure officiel (3252) et reprend les règles entrées en vigueur le 1er septembre 2025. Le fichier 2025.1 est conservé comme version publiée historique. Il est fondé sur l’accord du 2 avril 2025 relatif à la grille des salaires minima, étendu par arrêté du 31 juillet 2025 (JORF du 7 août 2025), cités dans ses métadonnées. La valeur Publicodes est `bureau et numérique` ; les règles sont sous `paie . convention collective . bureau et numérique`.

La convention collective nationale du commerce de détail de papeterie, fournitures de bureau, de bureautique et informatique et de librairie (15 décembre 1988) s’intitule désormais « entreprises du bureau et du numérique – commerces et services » (brochure 3252). Elle ne doit pas être confondue avec la convention [1517](../1517-commerce-detail-non-alimentaire/README.md), celle du commerce de détail non alimentaire.

## Règles implémentées

- `niveau` reçoit le niveau de classification : `A1` à `A5`, `B1` à `B3`, `C1` à `C4` (défaut : `non renseigné`).
- `salaire minimum conventionnel . grille` donne le salaire mensuel minimum des 12 niveaux, pour 151,67 heures, de 1 835 € (`A1`, coefficient 140) à 4 720 € (`C4`, coefficient 500).
- Un salarié du niveau `A1` qui a au moins un an d’ancienneté perçoit le minimum du niveau `A2` (1 855 €), comme le prévoit l’arrêté d’extension. L’ancienneté est celle de `modele-social` (`paie . contrat . ancienneté`), calculée depuis la date d’embauche : elle compte le premier jour et des années de 365 jours.
- `salaire minimum conventionnel` multiplie la grille par `paie . contrat . temps de travail . quotité` de `modele-social`. Le montant ne doit donc pas être proratisé une seconde fois. Par exemple, `A3` vaut 1 875 €/mois à temps complet et 937,50 €/mois à mi-temps.
- `niveau hors grille` signale un niveau absent des 12 positions. La grille retourne alors `0 €/mois` et l’application doit traiter l’anomalie.

Les niveaux `A1` et `A2` (1 835 € et 1 855 €) sont inférieurs au SMIC mensuel de 1 867,02 € en vigueur depuis juin 2026 : l’application doit retenir le plus élevé du SMIC et du minimum conventionnel.

## Limites

- Ni le texte de l’accord ni celui de l’arrêté n’ont été lus directement : les montants viennent de pages de synthèse concordantes (juristique.org, convention.fr), les dates de l’arrêté (31 juillet 2025, JORF du 7 août 2025) de pages de presse spécialisée. Le numéro de texte et le NOR ne sont pas vérifiés. À recouper avec l’accord sur Légifrance.
- Les pages consultées en 2026 donnent la même grille : aucune revalorisation postérieure au 1er septembre 2025 n’a été trouvée, sans que son absence soit établie.
- La modulation (jusqu’à 42 heures en haute saison), les primes autres que celle d’ancienneté (révision 2025.4), les majorations, la prévoyance et les autres éléments de la convention ne sont pas modélisés.
- Les grilles antérieures au 1er septembre 2025 ne sont pas modélisées : la première version couvre les périodes à partir de cette date.

## Financement du paritarisme

La révision 2025.3, à la date d'effet de la version 2025.2, ajoute `financement du paritarisme` : contribution des employeurs au financement de la négociation collective et des instances paritaires : 0,05 % de la masse salariale brute (article 2 de l'avenant du 22 février 2006, modifié le 3 juillet 2019). Le minimum de 40 € par entreprise et par an n'est pas calculé ; le montant mensuel est une provision : 0,05 % du brut du mois (KALITEXT000005644329). Lu sur Légifrance le 9 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`, en provision mensuelle ; la régularisation annuelle n'est pas calculée.

## Prime d'ancienneté

La révision `2025.4`, à la date d'effet de `2025.3`, ajoute `prime d'ancienneté`, en €/mois (article 6.3, [KALIARTI000005775054](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000005775054), étendu), pour les salariés non cadres : 24, 42, 50, 65 et 80 € après 3, 6, 9, 12 et 15 ans, les mêmes pour tous les niveaux, au prorata du temps partiel. Les montants sont ceux de l'accord du 21 mars 2012, article 3 ([KALITEXT000026167488](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000026167488), étendu) ; les accords de salaires suivants, jusqu'à celui de 2025, n'en disent rien.

Les non-cadres sont les niveaux A1 à B3 : la classification du 4 décembre 2024 ([KALITEXT000051367244](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000051367244)) réserve C1 à C4 aux cadres.

Entrée : `ancienneté` (années révolues). Le minimum du niveau A1 continue, lui, de lire `paie . contrat . ancienneté`. Elle ne compte pas dans la comparaison au minimum (article 6.4). Textes lus sur Légifrance le 24 décembre 2026.
