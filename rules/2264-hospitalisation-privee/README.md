# Hospitalisation privée — IDCC 2264

> La version 2023.1 a été supprimée pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.
>
> Les versions 2023.3 et 2023.4 ont été supprimées pendant la bêta, le 13 novembre 2026 : aucune période à partir du 1er janvier 2026 ne les choisissait plus. Les passages qui les citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2023.3 entre en vigueur le 1er janvier 2023. Il reprend la grille de l’avenant n° 32 du 10 novembre 2022 pour les coefficients 176 à 242 et l’avenant du 22 février 2023 pour la valeur du point à 7,26 € à partir du coefficient 243. La valeur Publicodes est `hospitalisation privée` ; les règles sont sous `paie . convention collective . hospitalisation privée`.

La convention collective nationale de l’hospitalisation privée du 18 avril 2002 (brochure 3307, FHP, cliniques privées à but lucratif) ne fixe pas une grille par niveau : chaque emploi a un coefficient et le salaire de base est le coefficient multiplié par la valeur du point.

## Règles implémentées

- `coefficient` reçoit le coefficient de l’emploi occupé (défaut : 0).
- `valeur du point` vaut 7,26 € (avenant du 22 février 2023, applicable au 1er janvier 2023).
- `salaire minimum conventionnel . salaire indiciaire` applique la grille mensuelle forfaitaire des coefficients 176 à 242, puis multiplie le coefficient par la valeur du point à partir de 243.
- `salaire minimum annuel conventionnel` expose la rémunération annuelle garantie de la grille pour les coefficients 176 à 242.
- `salaire minimum conventionnel` multiplie ce salaire par `paie . contrat . temps de travail . quotité` de `modele-social`. Le montant ne doit donc pas être proratisé une seconde fois. Par exemple, le coefficient 300 vaut 2 178 €/mois à temps complet et 1 089 €/mois à mi-temps.
- `coefficient hors grille` signale un coefficient absent ou inférieur à 176 : le minimum vaut alors `0 €/mois` et l’application doit traiter l’anomalie.

Les coefficients de 243 à 256 (de 1 764,18 € à 1 858,56 €) donnent un salaire de base inférieur au SMIC mensuel de 1 867,02 € en vigueur depuis juin 2026 : l’application doit retenir le plus élevé des deux montants. Le coefficient 258 (1 873,08 €) est le premier à le dépasser, et 257 (1 865,82 €) reste inférieur.

## Limites

- Le texte de l’avenant n’a pas pu être lu : la valeur de 7,26 €, sa date et l’absence de revalorisation depuis 2023 viennent de pages de synthèse concordantes (fiche-paie.net, convention.fr). Son agrément ou son extension n’ont pas été vérifiés. À recouper avec l’avenant sur Légifrance.
- Les coefficients 176 à 242 sont modélisés avec les montants mensuels et annuels forfaitaires de l’annexe 1 de l’avenant n° 32. Le SMIC légal reste un plancher à appliquer par le moteur de paie lorsque le minimum conventionnel est inférieur.
- La grille des coefficients 176 à 242 est celle des établissements de santé ; les établissements accueillant des personnes âgées ont leur propre minimum depuis la révision `2023.6` (voir plus bas).
- L’avenant n° 33 de 2023, qui remplace la classification et le système de rémunération par 17 niveaux et une rémunération minimale annuelle de niveau (RMAN) avec éléments complémentaires (ECR), n’est pas modélisé. Son accord de transposition du 5 juillet 2023 (`KALITEXT000048151007`, « en vigueur non étendu », applicable au 1er janvier 2024 aux seuls adhérents des fédérations signataires) n’a pas encore remplacé le barème ci-dessus pour ces employeurs. Les grilles RMAN (annexes C et C ter de l’avenant n° 33) ne sont pas publiées sur Légifrance, qui ne donne que quelques exemples (niveau 1 : 20 512 €, niveau 2 : 23 500 €, niveau 10 : 30 000 €, niveau 17 : 47 000 €, au titre de l’année 2024) : vérifié le 1er novembre 2026.
- Les coefficients 176 à 242 absents de la grille, notamment 177 et 179, sont signalés hors grille ; tout coefficient à partir de 243 est accepté pour l’application de la valeur du point.
- Les valeurs du point antérieures au 1er janvier 2023, les primes et les compléments Ségur ne sont pas modélisés.

## Maintien de salaire

L’article 84 de la convention institue un régime de prévoyance collective obligatoire (incapacité de travail) géré par un organisme assureur : ce n’est pas un maintien de salaire par l’employeur, il n’est pas décrit ; le maintien légal s’applique.

## Financement du paritarisme

La révision 2023.4, à la date d'effet de la version 2023.3, ajoute `financement du paritarisme` : la contribution des entreprises, quel que soit leur effectif, à l'association paritaire de gestion (FONGESMES) : 0,007 % de la masse salariale brute (article 3 de l'accord du 26 février 2001, KALITEXT000005660662, étendu). Lu sur Légifrance le 8 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`. Le montant mensuel est une provision sur le brut du mois ; la régularisation annuelle n'est pas calculée.

## Contribution conventionnelle de formation

La révision 2023.5, à la date d'effet de la version 2023.4, ajoute `formation professionnelle conventionnelle` : contribution conventionnelle de formation professionnelle : 0,10 % de la masse salariale brute à partir de 2026 (accord du 3 juillet 2025), versée à l'OPCO Santé. Le montant mensuel est une provision : 0,10 % du brut du mois (KALITEXT000052299667). Lu sur Légifrance le 9 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`, à côté de la contribution légale ; la régularisation annuelle n'est pas calculée.

## Établissements accueillant des personnes âgées

La révision `2023.6`, aux dates d'effet de `2023.5`, ajoute `secteur` : `établissement de santé` (par défaut, sans changement : l'ancienneté y est dans le coefficient) ou `établissement pour personnes âgées`, pour l'annexe du 10 décembre 2002. Dans ces derniers, le minimum est le coefficient multiplié par la valeur du point de 7,26 € ([KALIARTI000047583119](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000047583119), étendu), même au-dessous de 243, majoré de 1 % par année d'ancienneté jusqu'à 35 % à 35 ans (article 73.1 bis, [KALIARTI000028455484](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000028455484), étendu). Quand le salaire du coefficient est inférieur au SMIC, la majoration, calculée sur ce salaire, s'ajoute au SMIC. L'ancienneté reprise à l'embauche (50 % de l'ancienneté acquise dans d'autres établissements, 100 % pour les soignants dans leur emploi, article 90.4 bis, [KALIARTI000028447094](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000028447094)) est à comprendre dans `ancienneté`. Le relèvement par emploi des coefficients les plus bas de cette annexe n'est pas contrôlé, et la rémunération annuelle garantie des établissements de santé ne s'y applique pas. Entrée : `ancienneté` (années révolues). Textes lus sur Légifrance le 24 décembre 2026.
