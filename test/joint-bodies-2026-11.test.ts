/**
 * Joint bodies (paritarisme) contributions added in November 2026 to 538, 843, 959, 993, 1090,
 * 1147, 1286 and 1316, then 1405, 1505, 1518, 1619, 1996, 2021, 2264, 2332, 3203 and 3237, then 292, 1261, 1501, 1517, 1631, 1686, 1978, 2098, 3127
 * and 3213, then 1267, 1285, 1516, 1534, 1951, 2336, 2941, 3097, 3241, 3242 and 3254, then 86, 637, 953, 1000, 1043, 1404, 1487, 1561, 1880, 2121, 2148, 2596, 2691,
 * 3013, 3032, 3168 and 3252, then 16 (employer share only), 184, 468, 489, 1424, 1527, 1790, 2002,
 * 2219, 3043, 3219 and 3255, then 733, 1539 and 3016, then 1979. Amounts are computed from the texts cited in each version's sources, for
 * a gross salary of 3 000 €/mois unless stated otherwise (2026 ceiling: 4 005 €/mois).
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

async function engineOf(model: string, value: string, revision: string) {
  const version = COMPILED_VERSIONS[model]?.find((entry) => entry.version === revision);
  assert.ok(version, `${model} ${revision}`);
  const extension = await version.loadRules();
  const rules: Record<string, Rule> = { ...modeleSocial };
  const choice = rules["salarié . convention collective"] as Rule & { "une possibilité": string[] };
  rules["salarié . convention collective"] = {
    ...choice,
    "une possibilité": [...new Set([...choice["une possibilité"], value])],
  } as Rule;
  for (const name of Object.keys(extension)) assert.ok(!(name in rules), `Duplicate rule: ${name}`);
  Object.assign(rules, extension);
  const engine = new Engine(rules, { logger: { log() {}, warn() {}, error() {} } });
  const evaluate = (rule: string, context: Record<string, string | number> = {}) => {
    engine.setSituation({
      "salarié . convention collective": `'${value}'`,
      "salarié . contrat . salaire brut": "3000 €/mois",
      "entreprise . salariés . effectif": 20,
      ...context,
    });
    const result = engine.evaluate(rule).nodeValue;
    return typeof result === "number" ? Math.round(result * 100) / 100 : result;
  };
  return { version, evaluate };
}

type Case = {
  model: string;
  value: string;
  /** The version without the contribution, when one is still published. */
  previous?: string;
  revision: string;
  source: string;
  /** The version's own date, when it does not keep the previous one. */
  validFrom?: string;
  /** Expected monthly amount for 3 000 € of gross salary and 20 employees. */
  amount: number;
  /** Other situations and their expected amount. */
  others?: [Record<string, string | number>, number | null][];
};

const CASES: Case[] = [
  {
    model: "0538-manutention-ferroviaire",
    value: "manutention ferroviaire",
    validFrom: "2026-03-01",
    revision: "2026.2",
    source: "KALITEXT000045111041",
    // 3 000 € × 0.0085 % = 0.255 €; not due by the companies of 1 to 10 employees.
    amount: 0.26,
    others: [[{ "entreprise . salariés . effectif": 10 }, null]],
  },
  {
    model: "0843-boulangerie-patisserie-artisanale",
    value: "boulangerie-pâtisserie artisanale",
    revision: "2026.6",
    source: "KALITEXT000051664619",
    // 3 000 € × (0.15 % + 0.10 %).
    amount: 7.5,
  },
  {
    model: "0959-laboratoires-biologie-medicale",
    value: "laboratoires biologie médicale",
    validFrom: "2026-06-01",
    revision: "2026.2",
    source: "KALITEXT000038014422",
    // 3 000 € × 0.04 %; above the ceiling, 4 005 € × 0.04 % = 1.602 €.
    amount: 1.2,
    others: [[{ "salarié . contrat . salaire brut": "6000 €/mois" }, 1.6]],
  },
  {
    model: "0993-prothesistes-dentaires",
    value: "prothésistes dentaires",
    validFrom: "2026-10-01",
    revision: "2026.3",
    source: "KALITEXT000029954440",
    // 3 000 € × 0.15 %.
    amount: 4.5,
  },
  {
    model: "1090-services-automobile",
    value: "services automobile",
    validFrom: "2026-05-01",
    revision: "2026.4",
    source: "KALITEXT000005685156",
    // 3 000 € × 0.08 %; above four ceilings, 16 020 € × 0.08 % = 12.816 €; apprentices excluded.
    amount: 2.4,
    others: [
      [{ "salarié . contrat . salaire brut": "20000 €/mois" }, 12.82],
      [{ "salarié . contrat": "'apprentissage'" }, null],
    ],
  },
  {
    model: "1147-cabinets-medicaux",
    value: "cabinets médicaux",
    validFrom: "2024-01-01",
    revision: "2024.3",
    source: "KALITEXT000024983918",
    // 3 000 € × 0.02 %.
    amount: 0.6,
  },
  {
    model: "1286-confiserie-chocolaterie-biscuiterie-detaillants",
    value: "confiserie chocolaterie détaillants",
    validFrom: "2026-04-01",
    revision: "2026.2",
    source: "KALITEXT000051947464",
    // 3 000 € × 0.15 %, whatever the headcount.
    amount: 4.5,
    others: [[{ "entreprise . salariés . effectif": 1 }, 4.5]],
  },
  {
    model: "1316-tourisme-social-familial",
    value: "tourisme social et familial",
    validFrom: "2026-01-01",
    revision: "2026.3",
    source: "KALITEXT000005684557",
    // 3 000 € × 0.05 %.
    amount: 1.5,
  },  {
    model: "1405-expedition-exportation-fruits-legumes",
    value: "expédition exportation fruits légumes",
    validFrom: "2026-04-01",
    revision: "2026.3",
    source: "KALITEXT000049100265",
    // 3 000 € × 1 ‰.
    amount: 3,
  },
  {
    model: "1505-commerce-detail-alimentaire-non-specialise",
    value: "commerce de détail alimentaire non spécialisé",
    validFrom: "2026-08-01",
    revision: "2026.10",
    source: "KALITEXT000053049839",
    // 3 000 € × 0.15 %.
    amount: 4.5,
  },
  {
    model: "3237-commerce-detail-alimentaire-specialise",
    value: "commerce de détail alimentaire spécialisé",
    validFrom: "2026-10-01",
    revision: "2026.5",
    source: "KALITEXT000044085496",
    // 3 000 € × 0.15 %.
    amount: 4.5,
  },
  {
    model: "1518-eclat",
    value: "éclat",
    validFrom: "2026-01-01",
    revision: "2026.4",
    source: "KALITEXT000048052461",
    // 3 000 € × 0.1 %.
    amount: 3,
  },
  {
    model: "3203-structures-associatives-peche",
    value: "structures associatives de pêche de loisir et de protection du milieu aquatique",
    validFrom: "2026-01-01",
    revision: "2026.3",
    source: "KALITEXT000051447117",
    // 3 000 € × 0.10 %, the target rate from 2026.
    amount: 3,
  },
  {
    model: "1619-cabinets-dentaires",
    value: "cabinets dentaires",
    validFrom: "2026-01-01",
    revision: "2026.2",
    source: "KALITEXT000017579573",
    // 3 000 € × 0.05 %.
    amount: 1.5,
  },
  {
    model: "1996-pharmacie-officine",
    value: "pharmacie",
    validFrom: "2026-04-17",
    revision: "2026.2",
    source: "KALITEXT000005671176",
    // 3 000 € × 0.03 %.
    amount: 0.9,
  },
  {
    model: "2021-golf",
    value: "golf",
    validFrom: "2026-04-01",
    revision: "2026.4",
    source: "KALITEXT000021747679",
    // 3 000 € × 0.05 %.
    amount: 1.5,
  },
  {
    model: "2264-hospitalisation-privee",
    value: "hospitalisation privée",
    validFrom: "2023-01-01",
    revision: "2023.5",
    source: "KALITEXT000005660662",
    // 3 000 € × 0.007 %.
    amount: 0.21,
  },
  {
    model: "2332-entreprises-architecture",
    value: "entreprises d'architecture",
    validFrom: "2026-01-01",
    revision: "2026.3",
    source: "KALITEXT000048954007",
    // 3 000 € × 0.11 %.
    amount: 3.3,
  },
  {
    model: "0292-plasturgie",
    value: "plasturgie",
    validFrom: "2026-03-01",
    revision: "2026.3",
    source: "KALITEXT000026484169",
    // 3 000 € × 0.05 %; the minimum and caps per establishment are not computed.
    amount: 1.5,
  },
  {
    model: "1261-acteurs-lien-social-familial",
    value: "acteurs du lien social et familial",
    validFrom: "2026-05-01",
    revision: "2026.13",
    source: "KALITEXT000005677524",
    // 3 000 € × 0.08 %.
    amount: 2.4,
  },
  {
    model: "1501-restauration-rapide",
    value: "restauration rapide",
    revision: "2026.11",
    source: "KALITEXT000027195000",
    // 3 000 € × 0.012 %.
    amount: 0.36,
  },
  {
    model: "1501-restauration-rapide",
    value: "restauration rapide",
    revision: "2027.3",
    source: "KALITEXT000055028206",
    validFrom: "2027-01-01",
    // 3 000 € × 0.01 %, from January 2027.
    amount: 0.3,
  },
  {
    model: "1517-commerce-detail-non-alimentaire",
    value: "commerce de détail non alimentaire",
    validFrom: "2026-06-01",
    revision: "2026.4",
    source: "KALITEXT000041439724",
    // 3 000 € × 0.07 %; the 50 € per establishment are not computed.
    amount: 2.1,
  },
  {
    model: "1631-hotellerie-plein-air",
    value: "hôtellerie de plein air",
    validFrom: "2026-05-01",
    revision: "2026.3",
    source: "KALITEXT000024629512",
    // 3 000 € × 0.03 %; the 25 € per SIRET are not computed.
    amount: 0.9,
  },
  {
    model: "1686-commerces-services-audiovisuel",
    value: "audiovisuel électronique équipement ménager",
    validFrom: "2026-05-01",
    revision: "2026.3",
    source: "KALITEXT000038201342",
    // 3 000 € × 0.02 %.
    amount: 0.6,
  },
  {
    model: "1978-fleuristes-animaux",
    value: "fleuristes animaux",
    validFrom: "2026-08-01",
    revision: "2026.3",
    source: "KALITEXT000054426672",
    // 3 000 € × 0.10 %; the 48 € are not computed.
    amount: 3,
  },
  {
    model: "2098-prestataires-tertiaire",
    value: "prestataires tertiaires",
    validFrom: "2026-08-01",
    revision: "2026.6",
    source: "KALITEXT000005680490",
    // 3 000 € × 0.03 %.
    amount: 0.9,
  },
  {
    model: "3127-services-personne",
    value: "services à la personne",
    validFrom: "2024-06-20",
    revision: "2024.3",
    source: "KALITEXT000022271536",
    // 3 000 € × 0.10 %.
    amount: 3,
  },
  {
    model: "3213-economistes-construction",
    value: "économistes de la construction et métreurs-vérificateurs",
    validFrom: "2026-01-01",
    revision: "2026.3",
    source: "KALITEXT000005654344",
    // 3 000 € × 0.06 %.
    amount: 1.8,
  },
  {
    model: "1267-patisserie",
    value: "pâtisserie",
    validFrom: "2026-01-01",
    revision: "2026.2",
    source: "KALITEXT000050792316",
    // 3 000 € × (0.20 % + 0.08 %).
    amount: 8.4,
  },
  {
    model: "1285-entreprises-artistiques-culturelles",
    value: "entreprises artistiques et culturelles",
    validFrom: "2026-08-01",
    revision: "2026.2",
    source: "KALITEXT000049150216",
    // 3 000 € × 0.25 %.
    amount: 7.5,
  },
  {
    model: "1516-organismes-formation",
    value: "organismes de formation",
    validFrom: "2025-01-01",
    revision: "2025.2",
    source: "KALITEXT000024891249",
    // 3 000 € × 0.05 %.
    amount: 1.5,
  },
  {
    model: "1516-organismes-formation",
    value: "organismes de formation",
    validFrom: "2027-01-01",
    revision: "2027.2",
    source: "KALITEXT000024891249",
    // 3 000 € × 0.05 %.
    amount: 1.5,
  },
  {
    model: "1534-industrie-commerces-gros-viandes",
    value: "industrie et commerces en gros des viandes",
    validFrom: "2026-02-01",
    revision: "2026.2",
    source: "KALITEXT000043925608",
    // 3 000 € × (0.1 % + 0.01 %).
    amount: 3.3,
  },
  {
    model: "1951-expertises-automobile",
    value: "expertises automobile",
    validFrom: "2025-01-01",
    revision: "2025.2",
    source: "KALITEXT000018084898",
    // 3 000 € × 0.008 % + 1 % × 4 005 € / 12 = 0.24 € + 3.3375 €.
    amount: 3.58,
  },
  {
    model: "2336-habitat-logement-accompagnes",
    value: "habitat logement accompagnés",
    validFrom: "2026-01-01",
    revision: "2026.4",
    source: "KALITEXT000037079586",
    // 3 000 € × 0.29 %.
    amount: 8.7,
  },
  {
    model: "2941-aide-soins-domicile",
    value: "aide et soins à domicile",
    validFrom: "2026-06-01",
    revision: "2026.4",
    source: "KALITEXT000033106206",
    // 3 000 € × 0.040 %.
    amount: 1.2,
  },
  {
    model: "3097-production-cinematographique",
    value: "production cinématographique",
    validFrom: "2026-02-01",
    revision: "2026.2",
    source: "KALITEXT000032426289",
    // 3 000 € × 0.045 %.
    amount: 1.35,
  },
  {
    model: "3241-telediffusion",
    value: "télédiffusion",
    validFrom: "2026-06-01",
    revision: "2026.5",
    source: "KALITEXT000047046214",
    // 3 000 € × 0.03 %.
    amount: 0.9,
  },
  {
    model: "3242-presse-regions",
    value: "presse en régions",
    validFrom: "2024-12-01",
    revision: "2024.4",
    source: "KALITEXT000051367412",
    // 3 000 € × 0.07 %.
    amount: 2.1,
  },
  {
    model: "3254-boucherie-poissonnerie",
    value: "boucherie poissonnerie",
    validFrom: "2026-06-01",
    revision: "2026.3",
    source: "KALITEXT000050700202",
    // 3 000 € × 0.15 %.
    amount: 4.5,
  },
  {
    model: "3254-boucherie-poissonnerie",
    value: "boucherie poissonnerie",
    validFrom: "2026-10-01",
    revision: "2026.4",
    source: "KALITEXT000050700202",
    // 3 000 € × 0.15 %.
    amount: 4.5,
  },
  {
    model: "0086-publicite",
    value: "publicité",
    validFrom: "2025-06-19",
    revision: "2025.5",
    source: "KALITEXT000038418066",
    // 3 000 € × 0.03 %.
    amount: 0.9,
  },
  {
    model: "0637-industries-commerce-recuperation",
    value: "récupération",
    validFrom: "2026-01-01",
    revision: "2026.2",
    source: "KALITEXT000050974559",
    // 3 000 € × 0.06 %.
    amount: 1.8,
  },
  {
    model: "0953-charcuterie-detail",
    value: "charcuterie de détail",
    validFrom: "2026-01-01",
    revision: "2026.2",
    source: "KALITEXT000017842201",
    // 3 000 € × 0.45 %.
    amount: 13.5,
  },
  {
    model: "1000-cabinets-avocats",
    value: "cabinets d'avocats",
    validFrom: "2025-01-01",
    revision: "2025.2",
    source: "KALITEXT000047865919",
    // 3 000 € × 0.06 %; above the ceiling, 4 005 € × 0.06 % = 2.403 €.
    amount: 1.8,
    others: [[{ "salarié . contrat . salaire brut": "8000 €/mois" }, 2.4]],
  },
  {
    model: "1043-gardiens-concierges-employes-immeubles",
    value: "gardiens concierges et employés d'immeubles",
    validFrom: "2026-01-01",
    revision: "2026.7",
    source: "KALITEXT000021180979",
    // 3 000 € × 0.02 %.
    amount: 0.6,
  },
  {
    model: "1043-gardiens-concierges-employes-immeubles",
    value: "gardiens concierges et employés d'immeubles",
    validFrom: "2026-05-01",
    revision: "2026.8",
    source: "KALITEXT000021180979",
    // 3 000 € × 0.02 %.
    amount: 0.6,
  },
  {
    model: "1404-maintenance-distribution-location",
    value: "maintenance distribution location",
    validFrom: "2026-03-01",
    revision: "2026.2",
    source: "KALITEXT000025202009",
    // 3 000 € × 0.07 %.
    amount: 2.1,
  },
  {
    model: "1487-commerce-detail-horlogerie-bijouterie",
    value: "commerce de détail horlogerie bijouterie",
    validFrom: "2026-01-01",
    revision: "2026.2",
    source: "KALITEXT000038616327",
    // 3 000 € × 0.08 %.
    amount: 2.4,
  },
  {
    model: "1561-cordonnerie-multiservice",
    value: "cordonnerie multiservice",
    validFrom: "2026-01-01",
    revision: "2026.2",
    source: "KALITEXT000026696198",
    // 3 000 € × 0.15 %.
    amount: 4.5,
  },
  {
    model: "1880-commerce-ameublement",
    value: "commerce de l'ameublement",
    validFrom: "2026-05-01",
    revision: "2026.2",
    source: "KALITEXT000023556576",
    // 3 000 € × 0.02 %.
    amount: 0.6,
  },
  {
    model: "2121-edition",
    value: "édition",
    validFrom: "2026-07-01",
    revision: "2026.3",
    source: "KALITEXT000052483087",
    // 3 000 € × 0.07 %.
    amount: 2.1,
  },
  {
    model: "2121-edition",
    value: "édition",
    validFrom: "2026-06-01",
    revision: "2026.4",
    source: "KALITEXT000052483087",
    // 3 000 € × 0.07 %.
    amount: 2.1,
  },
  {
    model: "2148-telecommunications",
    value: "télécommunications",
    validFrom: "2026-01-23",
    revision: "2026.3",
    source: "KALITEXT000052119246",
    // 3 000 € × 0.023 % = 0.69 €; the companies of fewer than 11 employees pay a flat amount instead.
    amount: 0.69,
    others: [[{ "entreprise . salariés . effectif": 10 }, null]],
  },
  {
    model: "2596-coiffure",
    value: "coiffure",
    validFrom: "2026-03-01",
    revision: "2026.4",
    source: "KALITEXT000021213086",
    // 3 000 € × 0.15 %.
    amount: 4.5,
  },
  {
    model: "2691-enseignement-prive-independant",
    value: "enseignement privé indépendant",
    validFrom: "2026-03-01",
    revision: "2026.2",
    source: "KALITEXT000053504343",
    // 3 000 € × 0.07 %.
    amount: 2.1,
  },
  {
    model: "3013-librairie",
    value: "librairie",
    validFrom: "2026-04-01",
    revision: "2026.5",
    source: "KALITEXT000018878622",
    // 3 000 € × 0.05 %.
    amount: 1.5,
  },
  {
    model: "3032-esthetique-cosmetique",
    value: "esthétique cosmétique",
    validFrom: "2026-06-01",
    revision: "2026.2",
    source: "KALITEXT000027036235",
    // 3 000 € × 0.06 %.
    amount: 1.8,
  },
  {
    model: "3168-professions-photographie",
    value: "photographie",
    validFrom: "2024-03-01",
    revision: "2024.2",
    source: "KALITEXT000018562985",
    // 3 000 € × 0.05 %.
    amount: 1.5,
  },
  {
    model: "3252-entreprises-creation-evenement",
    value: "entreprises au service de la création et de l'événement",
    validFrom: "2025-06-01",
    revision: "2025.4",
    source: "KALITEXT000050299244",
    // 3 000 € × 0.1 %.
    amount: 3,
  },
  {
    model: "3252-entreprises-creation-evenement",
    value: "entreprises au service de la création et de l'événement",
    validFrom: "2026-10-01",
    revision: "2026.2",
    source: "KALITEXT000050299244",
    // 3 000 € × 0.1 %.
    amount: 3,
  },
  {
    model: "0016-transports-routiers",
    value: "transports routiers",
    validFrom: "2026-06-01",
    revision: "2026.7",
    source: "KALITEXT000038545362",
    // half of 0.05 % (employer share), capped at three ceilings: 3 000 € × 0.025 %.
    amount: 0.75,
    others: [[{ "salarié . contrat . salaire brut": "15000 €/mois" }, 3], [{ "salarié . contrat": "'apprentissage'" }, null], [{ "salarié . contrat": "'professionnalisation'" }, null]],
  },
  {
    model: "0184-imprimeries",
    value: "imprimeries de labeur et industries graphiques",
    validFrom: "2026-04-01",
    revision: "2026.2",
    source: "KALITEXT000032080921",
    // 3 000 € × 0.04 %.
    amount: 1.2,
  },
  {
    model: "0468-commerce-succursaliste-chaussure",
    value: "commerce succursaliste de la chaussure",
    validFrom: "2025-01-01",
    revision: "2025.2",
    source: "KALITEXT000054871719",
    // 3 000 € × 0.11 %.
    amount: 3.3,
  },
  {
    model: "0468-commerce-succursaliste-chaussure",
    value: "commerce succursaliste de la chaussure",
    validFrom: "2026-08-01",
    revision: "2026.2",
    source: "KALITEXT000054871719",
    // 3 000 € × 0.11 %.
    amount: 3.3,
  },
  {
    model: "0489-industries-cartonnage",
    value: "industries du cartonnage",
    validFrom: "2025-05-01",
    revision: "2025.5",
    source: "KALITEXT000051843319",
    // 3 000 € × 0.02 %.
    amount: 0.6,
  },
  {
    model: "1424-reseaux-transports-publics-urbains",
    value: "réseaux de transports urbains",
    validFrom: "2025-01-01",
    revision: "2025.3",
    source: "KALITEXT000018772924",
    // 3 000 € × 0.1 %.
    amount: 3,
  },
  {
    model: "1424-reseaux-transports-publics-urbains",
    value: "réseaux de transports urbains",
    validFrom: "2026-01-01",
    revision: "2026.3",
    source: "KALITEXT000018772924",
    // 3 000 € × 0.1 %.
    amount: 3,
  },
  {
    model: "1527-immobilier",
    value: "immobilier",
    validFrom: "2026-06-01",
    revision: "2026.5",
    source: "KALITEXT000052018210",
    // 3 000 € × 0.0075 % (11 to 49 employees).
    amount: 0.23,
    others: [[{ "entreprise . salariés . effectif": 5 }, 0.38], [{ "entreprise . salariés . effectif": 60 }, 0.15], [{ "entreprise . salariés . effectif": 300 }, 0.05]],
  },
  {
    model: "1790-espaces-loisirs",
    value: "espaces loisirs",
    validFrom: "2026-04-01",
    revision: "2026.4",
    source: "KALITEXT000005660387",
    // 3 000 € × 0.05 %.
    amount: 1.5,
  },
  {
    model: "1790-espaces-loisirs",
    value: "espaces loisirs",
    validFrom: "2026-07-06",
    revision: "2026.5",
    source: "KALITEXT000005660387",
    // 3 000 € × 0.05 %.
    amount: 1.5,
  },
  {
    model: "2002-blanchisserie-teinturerie",
    value: "blanchisserie teinturerie",
    validFrom: "2025-01-01",
    revision: "2025.2",
    source: "KALITEXT000035532466",
    // 3 000 € × 0.15 %; apprentices excluded.
    amount: 4.5,
    others: [[{ "salarié . contrat": "'apprentissage'" }, null]],
  },
  {
    model: "2002-blanchisserie-teinturerie",
    value: "blanchisserie teinturerie",
    validFrom: "2026-01-01",
    revision: "2026.2",
    source: "KALITEXT000035532466",
    // 3 000 € × 0.15 %; apprentices excluded.
    amount: 4.5,
    others: [[{ "salarié . contrat": "'apprentissage'" }, null]],
  },
  {
    model: "2219-taxis",
    value: "taxis",
    validFrom: "2025-06-01",
    revision: "2025.3",
    source: "KALITEXT000054951926",
    // 3 000 € × 0.15 %; apprentices excluded.
    amount: 4.5,
    others: [[{ "salarié . contrat": "'apprentissage'" }, null]],
  },
  {
    model: "2219-taxis",
    value: "taxis",
    validFrom: "2026-10-01",
    revision: "2026.2",
    source: "KALITEXT000054951926",
    // 3 000 € × 0.15 %; apprentices excluded.
    amount: 4.5,
    others: [[{ "salarié . contrat": "'apprentissage'" }, null]],
  },
  {
    model: "3043-entreprises-proprete",
    value: "propreté",
    validFrom: "2026-04-01",
    revision: "2026.5",
    source: "KALITEXT000038184099",
    // 3 000 € × 0.01 %.
    amount: 0.3,
  },
  {
    model: "3219-portage-salarial",
    value: "portage salarial",
    previous: "2024.3",
    revision: "2024.4",
    source: "KALITEXT000038330663",
    // 3 000 € × 0.01 %.
    amount: 0.3,
  },
  {
    model: "3255-boulangerie-industrielle",
    value: "boulangerie industrielle",
    validFrom: "2025-12-01",
    revision: "2025.2",
    source: "KALITEXT000046100116",
    // 3 000 € × 0.04 %; the 300 € flat part is not computed.
    amount: 1.2,
  },
  {
    model: "3255-boulangerie-industrielle",
    value: "boulangerie industrielle",
    validFrom: "2026-03-01",
    revision: "2026.2",
    source: "KALITEXT000046100116",
    // 3 000 € × 0.04 %; the 300 € flat part is not computed.
    amount: 1.2,
  },
  {
    model: "0733-detaillants-chaussures",
    value: "détaillants chaussures",
    validFrom: "2026-07-01",
    revision: "2026.2",
    source: "KALITEXT000005683909",
    // 3 000 € × 0.1 %; the 350 F per company and the cap are not computed.
    amount: 3,
  },
  {
    model: "1539-bureau-numerique",
    value: "bureau et numérique",
    validFrom: "2025-09-01",
    revision: "2025.3",
    source: "KALITEXT000005644329",
    // 3 000 € × 0.05 %; the minimum of 40 € per company is not computed.
    amount: 1.5,
  },
  {
    model: "3016-ateliers-chantiers-insertion",
    value: "ateliers et chantiers d'insertion",
    validFrom: "2026-06-01",
    revision: "2026.4",
    source: "KALITEXT000027181040",
    // 3 000 € × 0.1 %.
    amount: 3,
  },
  {
    model: "1979-hotels-cafes-restaurants",
    value: "hôtels cafés restaurants",
    validFrom: "2024-12-01",
    revision: "2024.7",
    source: "KALITEXT000049508705",
    // 3 000 € × 0.05 %; the minimum of 50 € of 2025 is not computed.
    amount: 1.5,
  },
  {
    model: "1979-hotels-cafes-restaurants",
    value: "hôtels cafés restaurants",
    validFrom: "2026-11-01",
    revision: "2026.6",
    source: "KALITEXT000049508705",
    // 3 000 € × 0.05 %; the minimum of 50 € of 2025 is not computed.
    amount: 1.5,
  },
];

const employer = "salarié . cotisations . employeur";

for (const testCase of CASES) {
  describe(`${testCase.model} ${testCase.revision}, joint bodies contribution`, async () => {
    const current = await engineOf(testCase.model, testCase.value, testCase.revision);
    const previous = testCase.previous === undefined ? undefined : await engineOf(testCase.model, testCase.value, testCase.previous);
    const joint = `salarié . convention collective . ${testCase.value} . financement du paritarisme`;

    it("has the expected date and cites the text", () => {
      const validFrom = testCase.validFrom ?? previous?.version.validFrom;
      if (validFrom !== undefined) assert.equal(current.version.validFrom, validFrom);
      assert.ok(current.version.sources.some((source) => source.includes(testCase.source)));
    });

    it(`charges ${testCase.amount} € for 3 000 € and adds it to the employer contributions`, () => {
      assert.equal(current.evaluate(joint), testCase.amount);
      const before = previous?.evaluate(employer) ?? current.evaluate(employer, { [joint]: 0 });
      const added = (current.evaluate(employer) as number) - (before as number);
      assert.equal(Math.round(added * 100) / 100, testCase.amount);
    });

    for (const [context, expected] of testCase.others ?? []) {
      it(`gives ${expected} for ${JSON.stringify(context)}`, () => {
        assert.equal(current.evaluate(joint, context), expected);
      });
    }

    it("does not apply to another agreement", () => {
      assert.equal(current.evaluate(joint, { "salarié . convention collective": "'droit commun'" }), null);
    });
  });
}

// Revision 2026.7 of 16: the employee half of the contribution (0.025 % capped at three ceilings),
// withheld from the net pay, deducted neither from the taxable net nor from the net social amount.
describe("0016-transports-routiers 2026.7, employee half of the joint bodies contribution", async () => {
  const value = "transports routiers";
  const current = await engineOf("0016-transports-routiers", value, "2026.7");
  const employeeShare = `salarié . convention collective . ${value} . financement du paritarisme . part salariale`;
  const difference = (rule: string) =>
    Math.round(
      ((current.evaluate(rule) as number) - (current.evaluate(rule, { [employeeShare]: 0 }) as number)) * 100,
    ) / 100;

  it("cites the accord and keeps the date of the previous grid (1 June 2026)", () => {
    assert.equal(current.version.validFrom, "2026-06-01");
    assert.ok(current.version.sources.some((source) => source.includes("KALITEXT000038545362")));
  });

  it("withholds 0.75 € for 3 000 € and adds it to the employee contributions", () => {
    assert.equal(current.evaluate(employeeShare), 0.75);
    assert.equal(difference("salarié . cotisations . salarié"), 0.75);
    assert.equal(difference("salarié . rémunération . net . à payer avant impôt"), -0.75);
    assert.equal(difference("salarié . cotisations . employeur"), 0);
  });

  it("leaves the taxable net and the net social amount unchanged", () => {
    assert.equal(difference("salarié . rémunération . net . imposable"), 0);
    assert.equal(difference("salarié . rémunération . montant net social"), 0);
  });

  it("is capped at three ceilings and spares apprentices and work-study contracts", () => {
    // 3 × 4 005 € × 0.025 % = 3.00 €.
    assert.equal(current.evaluate(employeeShare, { "salarié . contrat . salaire brut": "15000 €/mois" }), 3);
    assert.equal(current.evaluate(employeeShare, { "salarié . contrat": "'apprentissage'" }), null);
    assert.equal(current.evaluate(employeeShare, { "salarié . contrat": "'professionnalisation'" }), null);
  });

  it("does not apply to another agreement", () => {
    assert.equal(current.evaluate(employeeShare, { "salarié . convention collective": "'droit commun'" }), null);
  });
});
