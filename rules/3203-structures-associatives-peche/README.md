# Structures associatives de pêche de loisir et de protection du milieu aquatique — IDCC 3203

> La version 2026.2 a été supprimée pendant la bêta, le 13 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2026.2 entre en vigueur le **1er janvier 2026**. Il modélise l’avenant n° 16 du 17 décembre 2025 relatif aux salaires minima conventionnels.

## Sources officielles

- [Convention collective et textes salaires IDCC 3203 sur Légifrance](https://www.legifrance.gouv.fr/conv_coll/id/KALICONT000029100418)
- [Texte publié de l’avenant n° 16](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000054802134)

L’avenant est pris dans son champ signataire ou adhérent, avant extension. Le modèle ne présume pas d’une extension ultérieure.

## Règles implémentées

- `niveau et échelon` reçoit le positionnement publié : `I`, `II.1` à `VI.3`.
- `salaire minimum conventionnel . grille` donne le minimum mensuel brut à temps plein (151,67 heures), de 1 855 € à 3 355 €.
- `salaire minimum conventionnel` prorate la grille selon la quotité de travail.
- `niveau hors grille` signale les positionnements absents et la grille retourne alors `0 €/mois`.
- L'avenant n'étant pas étendu, `2026.2` (qui remplace `2026.1`, supprimée) n'a pas de métadonnée `extension` : l'application de paie ne la charge que pour un employeur adhérent d'une organisation signataire, les autres n'ont aucun minimum au titre de l'avenant. Aucun avenant de salaires antérieur n'est étendu non plus (avenants n° 13 à 15 « en vigueur non étendu » sur Légifrance) : pour un non-adhérent, le SMIC s'applique.

## Audit des effets de paie

L’avenant salarial consulté chiffre uniquement les minima mensuels. Aucun taux, plafond, forfait, prime, avantage, régime de santé ou de prévoyance, contribution de formation ou cotisation AT/MP directement modélisable n’est ajouté. Les autres dispositions de la convention restent hors périmètre de cette version.

## Financement du paritarisme

La révision 2026.3, à la date d'effet de la version 2026.2, ajoute `financement du paritarisme` : la cotisation au fonds du paritarisme de la convention ÉCLAT, au taux cible de 0,10 % de la masse salariale brute à compter du 1er janvier 2026 (article 6.1 de l'avenant n° 197 du 11 mai 2023, rédigé par l'article 4 de l'avenant n° 207 du 20 novembre 2024, KALITEXT000051447117, étendu par arrêté du 15 mai 2025). La montée progressive vers ce taux avant 2026 n'est pas modélisée. Lu sur Légifrance le 8 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`. Le montant mensuel est une provision sur le brut du mois ; la régularisation annuelle n'est pas calculée.
