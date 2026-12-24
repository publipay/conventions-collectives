# Opérateurs de voyages et des guides — IDCC 3245

Le fichier [2025.1](3245-operateurs-voyages-guides.2025.1.publicodes) reprend l'accord du 31 janvier 2025 relatif aux salaires minima hiérarchiques, applicables au 1er janvier 2025, publié au Bulletin officiel des conventions collectives 2025/08.

La valeur Publicodes est `opérateurs voyages et guides` ; les règles sont sous `paie . convention collective . opérateurs voyages et guides`.

## Règles implémentées

- `groupe` reçoit les groupes A à G de la grille de l'accord du 31 janvier 2025.
- `grille mensuelle` expose les minima mensuels bruts à temps plein, de 1 819,82 € à 3 075,50 €.
- `salaire minimum conventionnel` applique la quotité de travail une seule fois.
- `groupe hors grille` détecte une classification absente de la grille.

## Limites et audit paie

Le modèle expose la grille salariale et la prime d'ancienneté, qui sont les dispositions calculables avec les données représentées. Les primes et majorations liées aux dimanches, jours fériés, travail de nuit ou déplacements, les congés, les cotisations, la santé, la prévoyance, la formation et l'AT/MP ne sont pas automatisés : leurs conditions nécessitent des données de contrat, d'activité ou d'entreprise supplémentaires. Le minimum conventionnel doit être comparé par l'application au SMIC lorsqu'il est plus favorable.

## Sources officielles

- [Accord du 31 janvier 2025 relatif aux salaires minima — Légifrance, IDCC 3245](https://www.legifrance.gouv.fr/conv_coll/id/KALITEXT000051447495)
- Arrêté d'extension publié au Journal officiel du 18 juillet 2026, texte officiel consultable sur Légifrance.

## Prime d'ancienneté

La révision `2025.2`, à la date d'effet de `2025.1`, ajoute `prime d'ancienneté`, en €/mois (article 12.3.2, [KALIARTI000046076495](https://www.legifrance.gouv.fr/conv_coll/article/KALIARTI000046076495), étendu) : 3 % du salaire minimum du groupe après 3 ans dans l'entreprise, puis 1 % de plus par année, jusqu'à 20 % à 20 ans, pour les groupes A à G, au prorata du temps partiel. Les heures supplémentaires ne l'augmentent pas. Pour les guides et accompagnateurs en contrat à durée déterminée qui n'en avaient pas, l'ancienneté ne part que du 19 avril 2022 : ce cas n'est pas décrit. Entrée : `ancienneté` (années révolues). Textes lus sur Légifrance le 24 décembre 2026.
