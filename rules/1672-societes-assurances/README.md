# Sociétés d’assurances — IDCC 1672

> Les versions 2026.4 et 2026.5 ont été supprimées pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne les choisissait plus. Les passages qui les citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2026.4 entre en vigueur le 1er janvier 2026. Il est fondé sur le protocole d’accord du 10 juin 2026 relatif aux rémunérations minimales annuelles (RMA) du personnel administratif, applicable à compter du 1er janvier 2026, publié par Légifrance comme texte en vigueur non étendu. La valeur Publicodes est `sociétés assurances` ; les règles sont sous `paie . convention collective . sociétés assurances`.

## Version 2026.4 (correction)

Les révisions `2026.1` et `2026.3` (supprimées) portaient par erreur le barème **2025** (22 230 € à 60 690 €) alors qu'elles citaient le protocole du 10 juin 2026. La version `2026.4`, de même date d'effet (1er janvier 2026) et donc prioritaire, reprend le barème lu dans l'annexe du protocole (KALITEXT000054887698) : classes 1 à 7 = 22 680, 24 120, 25 580, 30 140, 35 430, 45 030, 60 940 €.

Le protocole est « en vigueur non étendu » : la version n'a pas de métadonnée `extension` : l'application de paie ne la charge que pour un employeur adhérent. Clés, unités et noms de règles sont ceux de l'ancienne 2026.3. Le barème 2025 (protocole du 16 juin 2025, KALITEXT000052226828) n'est pas modélisé en version propre. Il est lui aussi « en vigueur non étendu » : pour un non-adhérent, aucun barème RMA ne s'applique et le SMIC reste le minimum.

La convention collective nationale des sociétés d’assurances du 27 mai 1992 (brochure 3265) fixe une rémunération minimale annuelle par classe, de 1 à 4 pour les non-cadres et de 5 à 7 pour les cadres. Le personnel commercial et les inspecteurs relèvent d’autres conventions de la branche.

## Règles implémentées

- `niveau` reçoit la classe, de `1` à `7` (défaut : `non renseigné`).
- `salaire minimum conventionnel . grille annuelle` donne la RMA à temps plein, de 22 230 € (classe 1) à 60 690 € (classe 7).
- `salaire minimum annuel conventionnel` expose la RMA annuelle, proratisée selon la quotité ; c’est l’endpoint de comparaison principal.
- `salaire minimum conventionnel` donne seulement un équivalent mensuel indicatif (RMA / 12), multiplié par `paie . contrat . temps de travail . quotité` et arrondi au centime. La classe 3 vaut ainsi 25 070 € / 12 = 2 089,17 €/mois à temps complet ; le modèle ne déduit pas de treizième mois.
- `niveau hors grille` signale une classe absente des sept classes. La grille retourne alors `0` et l’application doit traiter l’anomalie.

Les classes 1 (1 852,50 € par mois en équivalent indicatif) est inférieure au SMIC mensuel de 1 867,02 € en vigueur depuis juin 2026 : l’application doit retenir le plus élevé des deux montants.

## Limites

- Le protocole est non étendu : il ne doit pas être présenté comme obligatoire pour les employeurs non signataires ou non adhérents. Le texte officiel et la fiche conventionnelle sont cités dans les métadonnées du fichier.
- La RMA est un minimum annuel ; l’équivalent mensuel / 12 est informatif et ne remplace pas la comparaison annuelle, qui dépend notamment des éléments de rémunération retenus par le protocole.
- Le personnel commercial et les inspecteurs d’assurance, les primes autres que la prime d'expérience, la prévoyance et les autres éléments de la convention ne sont pas modélisés.
- Les grilles antérieures au 1er janvier 2026 ne sont pas modélisées : la première version couvre les périodes à partir de cette date.

## Maintien de salaire

La révision 2026.5 ajoute le maintien de salaire conventionnel (articles 82 c et 86 c) sous `maintien de salaire`, lu sur Légifrance le 24 octobre 2026 : les durées, taux, carences et modalités sont dans les sources de la version et dans `test/salary-maintenance-2.test.ts`. L’interface est décrite dans le README du package. Les arrêts d’une même maladie ne pouvant être identifiés, les arrêts de l’année civile sont cumulés ; l’adoption relève de la loi ; la réduction de la condition de présence à 3 mois n’est pas reprise.

La révision 2026.6 ajoute l'indemnité de licenciement (article 92) et les indemnités de départ et de mise à la retraite (article 93), sous `indemnité de rupture`, lus sur Légifrance le 28 octobre 2026 : les barèmes, seuils d'ancienneté et plafonds sont dans les sources de la version et dans `test/termination-indemnity.test.ts`, en mois de salaire de référence. Les mises à la retraite dans la période d'anticipation ne sont pas reprises.

## Financement du paritarisme

Le protocole d'accord du 10 décembre 2021 relatif au dialogue social (KALITEXT000045695423), commun aux sociétés d'assurances (1672) et à l'inspection d'assurance (1679), fixe la contribution annuelle de chaque société à 5 € par salarié présent dans l'effectif au 31 décembre de l'année précédente. Ce montant est dû par l'entreprise, non par salarié et par mois : il n'est pas calculé sur le bulletin et aucune version ne l'ajoute. Lu sur Légifrance le 9 novembre 2026.

## Prime d'expérience (ancienneté)

La révision `2026.7`, à la date d'effet de `2026.6`, ajoute `prime d'ancienneté`, en €/mois : la « prime d'expérience » de l'article 35 ([KALIARTI000005792023](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000005792023)), pour les classes 1 à 4. Son montant annuel est de 1 % de la RMA de la classe par année de présence, à partir du premier jour du mois qui suit la troisième année révolue, dans la limite de 20 années en classe 1, 15 en classe 2, 10 en classe 3 et 5 en classe 4. Interprétation : elle est « versée mensuellement selon la périodicité de paiement des salaires propre à chaque entreprise » ; le modèle en paie un douzième par mois. Elle est au prorata du temps partiel. L'article 35 est étendu, mais les RMA ne le sont pas : comme la grille, la prime n'est calculée que pour un employeur adhérent. Elle ne compte pas dans la comparaison au minimum. Entrée : `ancienneté` (années révolues). Textes lus sur Légifrance le 24 décembre 2026.
