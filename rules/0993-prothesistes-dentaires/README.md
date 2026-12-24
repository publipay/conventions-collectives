# Prothésistes dentaires — IDCC 993

> La version 2026.1 a été supprimée pendant la bêta, le 2 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.
>
> La version 2026.2 a été supprimée pendant la bêta, le 13 novembre 2026 : aucune période à partir du 1er janvier 2026 ne la choisissait plus. Les passages qui la citent retracent l’historique des règles reprises par les versions suivantes.

Le fichier 2026.1 entre en vigueur le **1er octobre 2026**, premier jour du mois suivant la publication au JORF du 4 septembre 2026 de l’arrêté du 24 août 2026 portant extension de l’accord du 15 juin 2026.

Le fichier 2026.2, en vigueur à la même date, corrige `niveau hors grille` : dans la version 2026.1, la règle comparait `grille` à zéro, une référence que publicodes résout vers la règle elle-même, si bien qu’elle ne valait jamais vrai. Elle compare désormais `salaire minimum conventionnel . grille`.

La valeur Publicodes est `prothésistes dentaires` et les règles sont sous `paie . convention collective . prothésistes dentaires`.

## Grille salariale implémentée

| Code | Emploi ou qualification | Minimum mensuel brut |
|---|---|---:|
| `personnel-service` | Personnel de service | 1 892 € |
| `secretaire-aide-comptable` | Secrétaire administratif / aide-comptable | 1 896 € |
| `comptable` | Comptable | 2 002 € |
| `employe-prothese` | Employé en prothèse dentaire | 1 895 € |
| `auxiliaire-prothese` | Auxiliaire en prothèse dentaire | 1 903 € |
| `TQ1`, `TQ2`, `TQ3` | Technicien qualifié | 1 935 €, 2 118 €, 2 246 € |
| `PHQ1`, `PHQ2` | Prothésiste dentaire hautement qualifié | 2 293 €, 2 522 € |
| `responsable-secteur` | Responsable de secteur | 2 755 € |
| `chef-laboratoire` | Chef de laboratoire | 3 300 € |

Le minimum est proratisé une seule fois par la quotité de travail. Une qualification hors grille est signalée par `niveau hors grille` et retourne zéro afin que l’appelant puisse traiter l’anomalie.

## Audit explicite du référentiel de paie

L’accord du 15 juin 2026 porte sur les salaires minima et les primes liées aux qualifications. L’extension ne modifie pas l’assiette générale, les taux ou plafonds des cotisations, les tranches, forfaits, exonérations, avantages en nature, prévoyance, santé, formation professionnelle ou AT dans le périmètre de ce modèle. Aucun changement de ces rubriques n’est donc ajouté sous le namespace de la convention : le test dédié vérifie l’absence de collision avec `modele-social` et l’isolation des endpoints de paie.

Ne sont pas calculées ici : les primes de qualification elles-mêmes, l’apprentissage et les dispositions de temps de travail. Elles nécessitent des entrées dédiées et restent explicitement hors périmètre plutôt que d’être assimilées au salaire minimum.

## Sources officielles

- Accord du 15 juin 2026 relatif aux salaires minima et aux primes de qualification, publié au Bulletin officiel des conventions collectives.
- Arrêté du 24 août 2026 portant extension, publié au **Journal officiel n° 0206 du 4 septembre 2026**, Légifrance.

## Financement du paritarisme

La révision 2026.3, à la date d'effet de la version 2026.2, ajoute `financement du paritarisme` : la cotisation annuelle des employeurs au fonds d'aide au paritarisme : 0,15 % de la masse salariale brute servant d'assiette aux cotisations sociales (article 3 de l'accord du 27 juin 2008, rédigé par l'avenant n° 1 du 10 octobre 2014, KALITEXT000029954440, étendu par arrêté du 9 avril 2015). Lu sur Légifrance le 8 novembre 2026. Elle s'ajoute à `paie . cotisations . total employeur`. Le montant mensuel est une provision sur le brut du mois ; la régularisation annuelle et les éventuels minimums par entreprise ne sont pas calculés.

## Prime d'ancienneté

La révision `2026.4`, à la date d'effet de `2026.3`, ajoute `prime d'ancienneté`, en €/mois (article 33 rédigé par l'avenant du 15 mars 2024, [KALIARTI000049612068](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000049612068), étendu) : 1 % du salaire minimum de l'emploi après 2 ans dans le laboratoire, puis 1 % de plus par an, soit 20 % au plus à 21 ans, pour tous les salariés. Elle suit le temps de travail du contrat, sans les heures supplémentaires ni complémentaires. Les années d'apprentissage dans l'entreprise comptent, comme l'ancienneté d'un salarié licencié puis réembauché : à saisir comme ancienneté reprise si l'embauche est postérieure. Entrée : `ancienneté` (années révolues). Textes lus sur Légifrance le 24 décembre 2026.
