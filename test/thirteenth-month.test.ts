// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

/**
 * The `treizième mois` rules of the agreements that have them: who is entitled, the salary of
 * reference, the share of each day of absence, with the conditions of each text (read on Légifrance
 * on 20 December 2026, see each version's sources), independent of the YAML.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

type Query = { months?: number; leaving?: string; date?: string; extra?: Record<string, string> };

async function thirteenthMonth(agreement: string, version: string, value: string) {
  const found = COMPILED_VERSIONS[agreement]?.find((entry) => entry.version === version);
  assert.ok(found, `${agreement} ${version} is compiled`);
  const rules: Record<string, Rule> = { ...modeleSocial };
  const choice = rules["paie . convention collective"] as Rule & { "une possibilité": string[] };
  if (!choice["une possibilité"].includes(value)) {
    rules["paie . convention collective"] = { ...choice, "une possibilité": [...choice["une possibilité"], value] } as Rule;
  }
  Object.assign(rules, await found.loadRules());
  const engine = new Engine(rules, { logger: { log() {}, warn() {}, error() {} } });
  const namespace = `paie . convention collective . ${value} . treizième mois`;
  const set = ({ months = 120, leaving = "aucun", date = "01/12/2026", extra = {} }: Query) =>
    engine.setSituation({
      "paie . convention collective": `'${value}'`,
      "paie . date": date,
      [`${namespace} . ancienneté`]: `${months} mois`,
      [`${namespace} . motif de départ`]: `'${leaving}'`,
      ...extra,
    });
  const read = (rule: string, query: Query = {}) => {
    set(query);
    return engine.evaluate(`${namespace} . ${rule}`).nodeValue;
  };
  return {
    version: found,
    read,
    minimum: (query: Query = {}) => {
      set(query);
      return engine.evaluate(`paie . convention collective . ${value} . salaire minimum conventionnel`).nodeValue;
    },
    eligible: (query: Query = {}) => read("éligible", query) === true,
    /** The share of a day of absence counted, in percent, for a reason and the share of the salary kept. */
    counted: (reason: string, kept = 0, assimilated = false, day: Record<string, string> = {}) =>
      read("jour d'absence compté", {
        extra: {
          [`${namespace} . motif d'absence`]: `'${reason}'`,
          [`${namespace} . taux de maintien de l'absence`]: `${kept}%`,
          [`${namespace} . absence assimilée à du travail effectif`]: assimilated ? "oui" : "non",
          ...Object.fromEntries(Object.entries(day).map(([name, value]) => [`${namespace} . ${name}`, value])),
        },
      }) as number,
    base: () => [read("salaire de référence"), read("prime d'ancienneté comprise"), read("heures supplémentaires contractuelles comprises")],
  };
}

const AGREEMENTS = [
  ["2150-personnels-hlm", "2026.2", "personnels hlm", "2026-01-01", "2026-04-17", ["dernier mois", true, false]],
  ["2205-notariat", "2026.2", "notariat", "2026-03-01", "2026-03-01", ["dernier mois", true, true]],
  ["2205-notariat", "2026.3", "notariat", "2026-03-01", undefined, ["dernier mois", true, true]],
  ["2272-assainissement-maintenance-industrielle", "2026.4", "assainissement et maintenance industrielle", "2026-04-01", "2026-05-16", ["dernier mois", false, false]],
  ["2272-assainissement-maintenance-industrielle", "2026.5", "assainissement et maintenance industrielle", "2026-10-01", "2026-11-21", ["dernier mois", false, false]],
  ["0843-boulangerie-patisserie-artisanale", "2026.7", "boulangerie-pâtisserie artisanale", "2026-02-01", undefined, ["brut", true, true]],
  ["1487-commerce-detail-horlogerie-bijouterie", "2026.3", "commerce de détail horlogerie bijouterie", "2026-01-01", "2026-02-24", ["brut", true, true]],
  ["1501-restauration-rapide", "2025.2", "restauration rapide", "2025-06-01", "2025-08-07", ["barème de la convention", false, false]],
  ["1501-restauration-rapide", "2026.12", "restauration rapide", "2026-01-01", "2026-06-03", ["barème de la convention", false, false]],
  ["1501-restauration-rapide", "2026.13", "restauration rapide", "2026-06-04", undefined, ["barème de la convention", false, false]],
  ["1501-restauration-rapide", "2027.4", "restauration rapide", "2027-01-01", undefined, ["barème de la convention", false, false]],
  ["1909-organismes-tourisme", "2026.6", "organismes de tourisme", "2026-01-01", "2026-04-17", ["année", false, false]],
  ["2198-commerce-distance", "2026.2", "commerce à distance", "2026-04-01", "2026-05-10", ["brut", true, true]],
  ["3043-entreprises-proprete", "2026.6", "propreté", "2026-04-01", undefined, ["minimum de la convention", false, false]],
  ["3254-boucherie-poissonnerie", "2026.5", "boucherie poissonnerie", "2026-06-01", undefined, ["brut", true, true]],
  ["3254-boucherie-poissonnerie", "2026.6", "boucherie poissonnerie", "2026-10-01", undefined, ["brut", true, true]],
  ["0112-industrie-laitiere", "2026.3", "industrie laitière", "2026-02-01", "2026-05-10", ["minimum de la convention", false, false]],
  ["0493-vins-cidres-spiritueux", "2026.3", "vins cidres spiritueux", "2026-02-01", "2026-06-01", ["minimum de la convention", false, false]],
  ["0493-vins-cidres-spiritueux", "2026.4", "vins cidres spiritueux", "2026-07-01", "2026-10-01", ["minimum de la convention", false, false]],
  ["0538-manutention-ferroviaire", "2026.4", "manutention ferroviaire", "2026-03-01", undefined, ["minimum de la convention", false, false]],
  ["0538-manutention-ferroviaire", "2026.5", "manutention ferroviaire", "2026-11-01", undefined, ["minimum de la convention", false, false]],
  ["1405-expedition-exportation-fruits-legumes", "2026.4", "expédition exportation fruits légumes", "2026-04-01", "2026-05-29", ["minimum de la convention", false, false]],
  ["1405-expedition-exportation-fruits-legumes", "2026.5", "expédition exportation fruits légumes", "2026-10-01", "2026-12-19", ["minimum de la convention", false, false]],
  ["1534-industrie-commerces-gros-viandes", "2026.3", "industrie et commerces en gros des viandes", "2026-02-01", "2026-06-06", ["minimum de la convention", false, false]],
  ["0915-societes-expertises-evaluations", "2026.3", "sociétés d'expertises et d'évaluations", "2026-05-29", undefined, ["année", false, true]],
  ["0275-transport-aerien-personnel-sol", "2025.5", "transport aérien personnel au sol", "2025-11-01", "2025-06-29", ["dernier mois", false, true]],
  ["1316-tourisme-social-familial", "2026.4", "tourisme social et familial", "2026-01-01", "2026-02-24", ["dernier mois", false, true]],
  ["1480-journalistes", "2025.3", "journalistes", "2025-09-01", "2025-09-19", ["dernier mois", true, true]],
  ["1480-journalistes", "2026.3", "journalistes", "2026-09-01", "2026-09-30", ["dernier mois", true, true]],
  ["1938-industries-transformation-volailles", "2025.2", "industries de la transformation des volailles", "2025-02-01", "2025-04-26", ["dernier mois", false, false]],
  ["1938-industries-transformation-volailles", "2026.2", "industries de la transformation des volailles", "2026-02-01", "2026-04-17", ["dernier mois", false, false]],
  ["2336-habitat-logement-accompagnes", "2026.6", "habitat logement accompagnés", "2025-12-21", "2025-12-20", ["année", true, true]],
  ["2336-habitat-logement-accompagnes", "2026.7", "habitat logement accompagnés", "2026-01-01", "2026-07-10", ["année", true, true]],
  ["2336-habitat-logement-accompagnes", "2026.8", "habitat logement accompagnés", "2026-08-01", "2026-09-30", ["année", true, true]],
  ["3225-editeurs-presse-magazine", "2024.3", "presse magazine", "2024-07-01", "2024-09-12", ["année", true, true]],
  ["3230-presse-information-specialisee", "2024.2", "presse information spécialisée", "2024-01-01", "2024-01-24", ["année", true, true]],
  ["3230-presse-information-specialisee", "2025.2", "presse information spécialisée", "2025-12-01", "2026-01-17", ["année", true, true]],
  ["3233-industrie-fabrication-ciments", "2026.3", "industrie de la fabrication des ciments", "2026-07-09", undefined, ["dernier mois", false, false]],
  ["3233-industrie-fabrication-ciments", "2026.4", "industrie de la fabrication des ciments", "2026-01-01", "2026-07-09", ["dernier mois", false, false]],
  ["3242-presse-regions", "2024.5", "presse en régions", "2024-12-01", undefined, ["année", true, true]],
  ["0915-societes-expertises-evaluations", "2026.2", "sociétés d'expertises et d'évaluations", "2026-05-29", undefined, ["année", false, true]],
  ["1307-exploitation-cinematographique", "2025.3", "exploitation cinématographique", "2025-02-01", "2025-06-07", ["dernier mois", true, true]],
  ["1307-exploitation-cinematographique", "2026.2", "exploitation cinématographique", "2026-06-01", "2026-09-19", ["dernier mois", true, true]],
  ["1536-distributeurs-conseils-hors-domicile", "2026.3", "distributeurs conseils hors domicile", "2026-03-01", "2026-05-29", ["année", true, true]],
  ["1536-distributeurs-conseils-hors-domicile", "2026.4", "distributeurs conseils hors domicile", "2026-06-01", "2026-10-22", ["année", true, true]],
  ["2216-commerce-detail-gros-predominance-alimentaire", "2025.3", "commerce alimentaire", "2025-08-01", undefined, ["novembre", false, true]],
  ["2216-commerce-detail-gros-predominance-alimentaire", "2026.7", "commerce alimentaire", "2026-08-01", undefined, ["novembre", false, true]],
  ["3205-cooperatives-consommateurs", "2026.4", "coopératives de consommateurs", "2026-02-01", "2026-05-10", ["dernier mois", false, true]],
  ["3205-cooperatives-consommateurs", "2026.5", "coopératives de consommateurs", "2026-05-01", "2026-07-10", ["dernier mois", false, true]],
  ["3205-cooperatives-consommateurs", "2026.6", "coopératives de consommateurs", "2026-07-01", "2026-09-19", ["dernier mois", false, true]],
  ["3221-agences-presse", "2026.3", "agences de presse", "2026-07-01", "2026-09-04", ["dernier mois", true, true]],
  ["0184-imprimeries", "2026.3", "imprimeries de labeur et industries graphiques", "2026-04-01", undefined, ["dernier mois", true, true]],
  ["0614-serigraphie", "2023.2", "sérigraphie", "2023-09-01", "2023-09-22", ["dernier mois", true, true]],
  ["1611-logistique-communication-ecrite-directe", "2026.2", "logistique communication écrite directe", "2026-05-01", undefined, ["dernier mois", false, false]],
  ["1043-gardiens-concierges-employes-immeubles", "2026.9", "gardiens concierges et employés d'immeubles", "2026-01-01", undefined, ["dernier mois", true, true]],
  ["1043-gardiens-concierges-employes-immeubles", "2026.10", "gardiens concierges et employés d'immeubles", "2026-05-01", undefined, ["dernier mois", true, true]],
  ["1266-restauration-collective", "2025.5", "restauration collective", "2025-07-01", undefined, ["année", false, true]],
  ["1527-immobilier", "2026.6", "immobilier", "2026-06-01", "2026-09-19", ["dernier mois", true, true]],
  ["1671-maisons-etudiants", "2026.4", "maisons d'étudiants", "2026-01-01", "2026-10-03", ["année", true, true]],
  ["1930-transformation-grains", "2026.5", "métiers de la transformation des grains", "2026-06-01", undefined, ["dernier mois", false, false]],
  ["2149-activites-dechet", "2026.5", "activités du déchet", "2026-01-01", undefined, ["dernier mois", true, true]],
  ["2149-activites-dechet", "2026.6", "activités du déchet", "2026-01-01", "2026-11-24", ["dernier mois", true, true]],
  ["2149-activites-dechet", "2026.7", "activités du déchet", "2026-07-01", "2026-11-24", ["dernier mois", true, true]],
  ["3253-cabinets-avocats-salaries", "2025.3", "cabinets d'avocats salariés", "2025-10-01", undefined, ["meilleur mois", true, true]],
  ["3253-cabinets-avocats-salaries", "2026.4", "cabinets d'avocats salariés", "2026-05-01", undefined, ["meilleur mois", true, true]],
  ["3253-cabinets-avocats-salaries", "2026.5", "cabinets d'avocats salariés", "2026-07-01", "2026-09-30", ["meilleur mois", true, true]],
  ["3255-boulangerie-industrielle", "2026.4", "boulangerie industrielle", "2026-08-01", "2026-09-30", ["année", false, true]],
] as const;

describe("versions with a 13th month", () => {
  for (const [agreement, version, value, validFrom, extension, base] of AGREEMENTS) {
    it(`${agreement}.${version}: same dates as the version it replaces, base of the text`, async () => {
      const rules = await thirteenthMonth(agreement, version, value);
      assert.equal(rules.version.validFrom, validFrom);
      assert.equal(rules.version.extension, extension);
      assert.deepEqual(rules.base(), [...base]);
      assert.ok(rules.version.sources.some((source: string) => /KALIARTI\d+/.test(source) && source.includes("20 décembre 2026")));
    });
  }
});

describe("1043 and 1527: the absences paid at 90 % count as presence", async () => {
  for (const rules of [
    await thirteenthMonth("1043-gardiens-concierges-employes-immeubles", "2026.10", "gardiens concierges et employés d'immeubles"),
    await thirteenthMonth("1527-immobilier", "2026.6", "immobilier"),
  ]) {
    it(`${rules.version.version}: without any seniority, at any departure`, () => {
      assert.ok(rules.eligible({ months: 0 }));
      assert.ok(rules.eligible({ months: 2, leaving: "démission" }));
    });
    it(`${rules.version.version}: counts a day kept at 90 % and leaves out the others`, () => {
      assert.equal(rules.counted("maladie", 90, true), 100);
      assert.equal(rules.counted("maternité", 100, true), 100);
      assert.equal(rules.counted("maladie", 66.67, true), 0);
      assert.equal(rules.counted("maladie", 0, true), 0);
      assert.equal(rules.counted("congé sans solde"), 0);
    });
  }
});

describe("1266: article 16.3", async () => {
  const rules = await thirteenthMonth("1266-restauration-collective", "2025.5", "restauration collective");
  it("needs a complete year, the presence counting from there", () => {
    assert.ok(!rules.eligible({ months: 11 }));
    assert.ok(rules.eligible({ months: 12 }));
    assert.ok(rules.eligible({ months: 12, leaving: "démission" }));
    assert.equal(rules.read("ancienneté du premier jour compté"), 12);
  });
  it("counts the absences that give right to paid leave", () => {
    assert.equal(rules.counted("maladie", 0, true), 100);
    assert.equal(rules.counted("congé sans solde"), 0);
  });
});

describe("1671: avenant n° 74", async () => {
  const rules = await thirteenthMonth("1671-maisons-etudiants", "2026.4", "maisons d'étudiants");
  it("is due from 1 July 2026, without any seniority", () => {
    assert.ok(!rules.eligible({ months: 0, leaving: "démission", date: "01/06/2026" }));
    assert.ok(rules.eligible({ months: 0, leaving: "démission", date: "01/07/2026" }));
    assert.ok(rules.eligible({ months: 0 }));
  });
  it("is a third in 2026, two thirds in 2027 and whole from 2028", () => {
    const rate = (date: string) => Math.round((rules.read("taux", { date }) as number) * 1000) / 1000;
    assert.deepEqual([rate("01/12/2026"), rate("01/12/2027"), rate("01/12/2028")], [33.333, 66.667, 100]);
  });
  it("leaves out the daily allowances, except those of the parental leaves", () => {
    assert.equal(rules.counted("maladie", 90, true), 40);
    assert.equal(rules.counted("maladie", 0, true), 0);
    assert.equal(rules.counted("accident du travail", 90, true), 30);
    assert.equal(rules.counted("maternité", 0, true), 100);
    assert.equal(rules.counted("congé de naissance"), 100);
    assert.equal(rules.counted("grève"), 0);
  });
});

describe("1930: article 41", async () => {
  const rules = await thirteenthMonth("1930-transformation-grains", "2026.5", "métiers de la transformation des grains");
  it("needs 6 months and a contract in force on 31 December", () => {
    assert.ok(!rules.eligible({ months: 5 }));
    assert.ok(rules.eligible({ months: 6 }));
    assert.ok(!rules.eligible({ leaving: "départ volontaire à la retraite" }));
  });
  it("counts the absences assimilated for the paid leave", () => {
    assert.equal(rules.counted("accident du travail", 0, true), 100);
    assert.equal(rules.counted("congé parental"), 0);
  });
});

describe("2149: article 3.16", async () => {
  const rules = await thirteenthMonth("2149-activites-dechet", "2026.7", "activités du déchet");
  it("needs 6 months and the presence on 31 December, except for a retirement", () => {
    assert.ok(!rules.eligible({ months: 5 }));
    assert.ok(rules.eligible({ months: 6 }));
    assert.ok(!rules.eligible({ leaving: "licenciement économique" }));
    assert.ok(!rules.eligible({ months: 5, leaving: "mise à la retraite" }));
    assert.ok(rules.eligible({ leaving: "mise à la retraite" }));
    assert.ok(rules.eligible({ leaving: "départ volontaire à la retraite" }));
  });
});

describe("3253: article 59", async () => {
  const rules = await thirteenthMonth("3253-cabinets-avocats-salaries", "2026.5", "cabinets d'avocats salariés");
  it("is due to everyone, at any departure, the sick leaves counting as work", () => {
    assert.ok(rules.eligible({ months: 0, leaving: "démission" }));
    assert.equal(rules.counted("maladie", 0, true), 100);
    assert.equal(rules.counted("absence injustifiée"), 0);
  });
});

describe("3255: article 23", async () => {
  const rules = await thirteenthMonth("3255-boulangerie-industrielle", "2026.4", "boulangerie industrielle");
  it("needs 3 years in 2026, 2 in 2027 and 1 from 2028", () => {
    assert.ok(!rules.eligible({ months: 35 }));
    assert.ok(rules.eligible({ months: 36 }));
    assert.ok(!rules.eligible({ months: 23, date: "01/12/2027" }));
    assert.ok(rules.eligible({ months: 24, date: "01/12/2027" }));
    assert.ok(!rules.eligible({ months: 11, date: "01/12/2028" }));
    assert.ok(rules.eligible({ months: 12, date: "01/12/2028" }));
  });
  it("is lost at any departure", () => {
    assert.ok(!rules.eligible({ leaving: "départ volontaire à la retraite" }));
    assert.ok(!rules.eligible({ leaving: "licenciement" }));
  });
  it("deducts every absence but those of the list", () => {
    assert.equal(rules.counted("maladie", 100, true), 0);
    assert.equal(rules.counted("accident de trajet", 100, true), 0);
    assert.equal(rules.counted("accident du travail", 0, true), 100);
    assert.equal(rules.counted("maternité", 0, true), 100);
    assert.equal(rules.counted("deuil", 0, true), 100);
  });
});

/** The whole months of presence in the year, and in the half-year of the departure. */
const presence = (value: string, year: number, halfYear?: number) => ({
  [`paie . convention collective . ${value} . treizième mois . mois entiers de présence`]: `${year} mois`,
  ...(halfYear !== undefined && {
    [`paie . convention collective . ${value} . treizième mois . mois entiers du semestre du départ`]: `${halfYear} mois`,
  }),
});
const DUE = "part de l'année due";

describe("184: annex IV bis", async () => {
  const value = "imprimeries de labeur et industries graphiques";
  const rules = await thirteenthMonth("0184-imprimeries", "2026.3", value);
  it("needs a month of service at a departure", () => {
    assert.ok(rules.eligible({ months: 0 }));
    assert.ok(!rules.eligible({ months: 0, leaving: "démission" }));
    assert.ok(rules.eligible({ months: 1, leaving: "démission" }));
  });
  it("is prorated by whole months, the half-year being whole for a retirement after 2 months", () => {
    assert.equal(rules.read(DUE, { leaving: "démission", extra: presence(value, 9, 3) }), 75);
    assert.equal(rules.read(DUE, { leaving: "départ volontaire à la retraite", extra: presence(value, 9, 3) }), 100);
    assert.equal(rules.read(DUE, { leaving: "mise à la retraite", extra: presence(value, 3, 3) }), 50);
    assert.equal(rules.read(DUE, { leaving: "départ volontaire à la retraite", extra: presence(value, 1, 1) })?.toString().slice(0, 5), "8.333");
  });
  it("is reduced by 1/312 a working day, 3 months of sick leave counting", () => {
    assert.deepEqual([rules.read("jours de l'année"), rules.read("décompte des absences")], [312, "jours ouvrables"]);
    assert.equal(rules.read("maladie comptée au plus"), 78);
    assert.equal(rules.counted("maladie", 0, true), 100);
    assert.equal(rules.counted("accident de trajet", 0, true), 100);
    assert.equal(rules.counted("congé sans solde"), 0);
    assert.equal(rules.counted("grève"), 0);
  });
  it("is worth at least 152.25 hours, half of it advanced in June", () => {
    assert.equal(rules.read("horaire du salaire plancher"), 152.25);
    assert.equal(rules.read("versement de juin"), "acompte");
  });
});

describe("614: article 119", async () => {
  const value = "sérigraphie";
  const rules = await thirteenthMonth("0614-serigraphie", "2023.2", value);
  it("is due to everyone, a twelfth a month, in two halves", () => {
    assert.ok(rules.eligible({ months: 0, leaving: "démission" }));
    const due = (months: number) =>
      rules.read(DUE, { extra: { [`paie . convention collective . ${value} . treizième mois . mois de présence`]: `${months} mois` } });
    assert.deepEqual([due(12), due(6), due(4.5)], [100, 50, 37.5]);
    assert.equal(rules.read("versement de juin"), "moitié");
  });
  it("counts the absences assimilated for the paid leave", () => {
    assert.equal(rules.counted("maladie", 0, true), 100);
    assert.equal(rules.counted("congé sans solde"), 0);
  });
});

describe("1611: article 51", async () => {
  const value = "logistique communication écrite directe";
  const rules = await thirteenthMonth("1611-logistique-communication-ecrite-directe", "2026.2", value);
  it("needs 6 months, and is prorated by whole months", () => {
    assert.ok(!rules.eligible({ months: 5 }));
    assert.ok(rules.eligible({ months: 6, leaving: "démission" }));
    assert.equal(rules.read(DUE, { extra: presence(value, 9) }), 75);
  });
  it("is reduced by 1/260 a business day, the sick leaves included", () => {
    assert.deepEqual([rules.read("jours de l'année"), rules.read("décompte des absences")], [260, "jours ouvrés"]);
    assert.equal(rules.counted("maladie", 100, true), 0);
    assert.equal(rules.counted("accident du travail", 0, true), 100);
    assert.equal(rules.counted("maternité", 0, true), 100);
    assert.equal(rules.counted("absence injustifiée"), 0);
  });
});

const RANK = "rang du jour d'absence";
const START = "ancienneté au début de l'absence";

describe("915: article 15", async () => {
  const value = "sociétés d'expertises et d'évaluations";
  const rules = await thirteenthMonth("0915-societes-expertises-evaluations", "2026.2", value);
  const level = (name: string) => ({ extra: { [`paie . convention collective . ${value} . niveau`]: `'${name}'` } });
  it("is for the levels 1 to 5, without any seniority, at any departure", () => {
    for (const name of ["N 1", "N 5"]) assert.ok(rules.eligible({ months: 0, leaving: "démission", ...level(name) }));
    for (const name of ["N 6", "N 10"]) assert.ok(!rules.eligible(level(name)));
  });
  it("is a twelfth of each month, the absences assimilated for the paid leave counting", () => {
    assert.equal(rules.read("calcul par douzièmes"), true);
    assert.equal(rules.counted("maladie", 0, true), 100);
    assert.equal(rules.counted("congé sans solde"), 0);
  });
});

describe("1307: article 40", async () => {
  const value = "exploitation cinématographique";
  const rules = await thirteenthMonth("1307-exploitation-cinematographique", "2026.2", value);
  const sick = (months: number, rank: number, kept = 0) =>
    rules.counted("maladie", kept, true, { [START]: `${months} mois`, [RANK]: `${rank} jours` });
  it("needs a year, and is prorated by the months of 16 days", () => {
    assert.ok(!rules.eligible({ months: 11 }));
    assert.ok(rules.eligible({ months: 12, leaving: "démission" }));
    const due = { extra: { [`paie . convention collective . ${value} . treizième mois . mois de plus de 15 jours de présence`]: "9 mois" } };
    assert.equal(rules.read(DUE, due), 75);
    assert.equal(rules.read("décompte des absences"), "mois civils");
  });
  it("counts the sick leave for the periods of article 54, or while the salary is kept", () => {
    assert.deepEqual([sick(23, 1), sick(23, 1, 90)], [0, 100]);
    assert.deepEqual([sick(24, 180), sick(24, 181)], [100, 0]);
    assert.deepEqual([sick(120, 270), sick(120, 271)], [100, 0]);
  });
  it("counts the maternity and the accidents, not the parental leave", () => {
    for (const reason of ["maternité", "adoption", "accident du travail", "accident de trajet", "deuil"]) assert.equal(rules.counted(reason), 100);
    assert.equal(rules.counted("congé parental"), 0);
  });
});

describe("1536: article 4.5", async () => {
  const value = "distributeurs conseils hors domicile";
  const rules = await thirteenthMonth("1536-distributeurs-conseils-hors-domicile", "2026.4", value);
  it("is for the employees present at the payment", () => {
    assert.ok(rules.eligible({ months: 0 }));
    assert.ok(!rules.eligible({ leaving: "départ volontaire à la retraite" }));
  });
  it("is a twelfth of eleven months, at least the minimum of the classification", () => {
    assert.deepEqual([rules.read("calcul par douzièmes"), rules.read("période de référence")], [true, "janvier à novembre"]);
    assert.equal(
      rules.read("salaire mensuel plancher", { extra: { [`paie . convention collective . ${value} . classification`]: "'III.1'" } }),
      2037,
    );
  });
  it("leaves out the daily allowances", () => {
    assert.equal(rules.counted("maladie", 90, true), 40);
    assert.equal(rules.counted("accident du travail", 90, true), 30);
    assert.equal(rules.counted("maternité", 100, true), 0);
  });
});

describe("2216: article 3.6", async () => {
  const rules = await thirteenthMonth("2216-commerce-detail-gros-predominance-alimentaire", "2026.7", "commerce alimentaire");
  it("needs a year and a contract in force, except for a retirement or an economic dismissal", () => {
    assert.ok(!rules.eligible({ months: 11 }));
    assert.ok(rules.eligible({ months: 12 }));
    for (const leaving of ["mise à la retraite", "départ volontaire à la retraite", "licenciement économique"]) assert.ok(rules.eligible({ leaving }));
    for (const leaving of ["démission", "licenciement", "rupture conventionnelle"]) assert.ok(!rules.eligible({ leaving }));
  });
  it("is November's salary, at the average hours of a part-time employee", () => {
    assert.equal(rules.read("période de référence"), "décembre à novembre");
    assert.equal(rules.read("salaire de référence", { leaving: "licenciement économique" }), "année");
    assert.equal(rules.read("horaire moyen retenu"), false);
    assert.equal(rules.read("horaire moyen retenu", { extra: { "paie . contrat . temps de travail . temps partiel": "oui" } }), true);
  });
  it("counts the absences of article 3.6.3", () => {
    assert.deepEqual([rules.counted("maladie", 0, true), rules.counted("maladie", 90, true)], [0, 100]);
    for (const reason of ["maternité", "paternité", "adoption", "deuil", "enfant malade"]) assert.equal(rules.counted(reason), 100);
    const unpaid = (days: number) => rules.counted("congé sans solde", 0, false, { "jours ouvrés d'absence du motif": `${days} jours` });
    assert.deepEqual([unpaid(10), unpaid(11)], [100, 0]);
    assert.equal(rules.counted("grève"), 0);
  });
});

describe("3205: article 18", async () => {
  const rules = await thirteenthMonth("3205-cooperatives-consommateurs", "2026.6", "coopératives de consommateurs");
  it("needs 3 months and a contract in force, except for a retirement or an economic dismissal", () => {
    assert.ok(!rules.eligible({ months: 2 }));
    assert.ok(rules.eligible({ months: 3 }));
    assert.ok(rules.eligible({ leaving: "licenciement économique" }));
    assert.ok(!rules.eligible({ leaving: "démission" }));
  });
  it("counts 3 months of sick leave, none when it lasted the whole year", () => {
    const sick = (rank: number, total: number) =>
      rules.counted("maladie", 0, true, { [RANK]: `${rank} jours`, "jours d'absence du motif": `${total} jours` });
    assert.deepEqual([sick(91, 200), sick(92, 200), sick(1, 365)], [100, 0, 0]);
    assert.equal(rules.counted("accident du travail"), 100);
    assert.equal(rules.counted("absence injustifiée"), 0);
  });
});

describe("3221: article 6.5", async () => {
  const rules = await thirteenthMonth("3221-agences-presse", "2026.3", "agences de presse");
  it("is due to everyone, by twelfths", () => {
    assert.ok(rules.eligible({ months: 0, leaving: "démission" }));
    const due = { extra: { "paie . convention collective . agences de presse . treizième mois . mois de plus de 15 jours de présence": "3 mois" } };
    assert.equal(rules.read(DUE, due), 25);
  });
  it("counts the sick leave and the work accident as their salary maintenance", () => {
    const off = (reason: string, months: number, rank: number) =>
      rules.counted(reason, 0, true, { [START]: `${months} mois`, [RANK]: `${rank} jours` });
    for (const reason of ["maladie", "accident du travail"]) {
      assert.deepEqual([off(reason, 5, 1), off(reason, 6, 91), off(reason, 6, 92), off(reason, 6, 182), off(reason, 6, 183)], [0, 100, 75, 75, 0]);
    }
  });
  it("counts the other absences as for the paid leave", () => {
    assert.equal(rules.counted("maternité", 0, true), 100);
    assert.equal(rules.counted("enfant malade"), 100);
    assert.equal(rules.counted("congé sans solde"), 0);
  });
});

/** A day of absence: the seniority when it began, its rank in the year, and in the absence for a waiting period. */
const dayOf = (months: number, rank: number, inStop?: number): Record<string, string> => ({
  [START]: `${months} mois`,
  [RANK]: `${rank} jours`,
  ...(inStop !== undefined && { "rang du jour dans l'absence": `${inStop} jours` }),
});

describe("915: article 14, the monthly minimum", async () => {
  const value = "sociétés d'expertises et d'évaluations";
  const found = COMPILED_VERSIONS["0915-societes-expertises-evaluations"]!.find(({ version }) => version === "2026.3")!;
  const engine = new Engine({ ...modeleSocial, ...(await found.loadRules()) } as Record<string, Rule>, { logger: { log() {}, warn() {}, error() {} } });
  const minimum = (level: string) => {
    engine.setSituation({ "paie . convention collective": `'${value}'`, [`paie . convention collective . ${value} . niveau`]: `'${level}'` });
    return Math.round((engine.evaluate(`paie . convention collective . ${value} . salaire minimum mensuel conventionnel`).nodeValue as number) * 100) / 100;
  };
  it("is a thirteenth of the annual one for the levels 1 to 5, a twelfth above", () => {
    assert.deepEqual([minimum("N 1"), minimum("N 5"), minimum("N 6"), minimum("N 10")], [1833.15, 2079.92, 2415.83, 4411.92]);
  });
});

describe("275: article 36", async () => {
  const rules = await thirteenthMonth("0275-transport-aerien-personnel-sol", "2025.5", "transport aérien personnel au sol");
  it("is for the employees present at the end of the year", () => {
    assert.ok(rules.eligible({ months: 0 }));
    assert.ok(!rules.eligible({ leaving: "démission" }));
  });
  it("counts the sick leave the employer pays: 4, 5, 6 or 8 months in a year", () => {
    const sick = (months: number, rank: number) => rules.counted("maladie", 0, true, dayOf(months, rank));
    assert.deepEqual([sick(11, 1), sick(12, 122), sick(12, 123)], [0, 100, 0]);
    assert.deepEqual([sick(60, 152), sick(60, 153), sick(120, 182), sick(120, 183), sick(180, 243), sick(180, 244)], [100, 0, 100, 0, 100, 0]);
    assert.equal(rules.counted("accident du travail", 66.67, true, dayOf(0, 1)), 100);
  });
  it("counts the maternity, not the unpaid leave", () => {
    assert.equal(rules.counted("maternité", 0, true), 100);
    assert.equal(rules.counted("congé sans solde"), 0);
  });
  it("leaves out the additional hours of a part-time employee", () => {
    assert.equal(rules.read("éléments variables de l'année"), false);
    assert.equal(rules.read("éléments variables de l'année", { extra: { "paie . contrat . temps de travail . temps partiel": "oui" } }), true);
  });
});

describe("1316: article 30", async () => {
  const rules = await thirteenthMonth("1316-tourisme-social-familial", "2026.4", "tourisme social et familial");
  it("needs a year, the presence counting from there, at any departure", () => {
    assert.ok(!rules.eligible({ months: 11 }));
    assert.ok(rules.eligible({ months: 12, leaving: "démission" }));
    assert.equal(rules.read("ancienneté du premier jour compté"), 12);
  });
});

describe("1480: article 25", async () => {
  const rules = await thirteenthMonth("1480-journalistes", "2026.3", "journalistes");
  it("needs 3 months, and is a twelfth for a month of at least 15 days", () => {
    assert.ok(!rules.eligible({ months: 2 }));
    assert.ok(rules.eligible({ months: 3, leaving: "licenciement" }));
    assert.equal(rules.read(DUE, { extra: { "paie . convention collective . journalistes . treizième mois . mois d'au moins 15 jours de présence": "9 mois" } }), 75);
  });
});

describe("1938: article 74 bis", async () => {
  const rules = await thirteenthMonth("1938-industries-transformation-volailles", "2026.2", "industries de la transformation des volailles");
  it("needs a year, at any departure, for the effective work", () => {
    assert.ok(!rules.eligible({ months: 11 }));
    assert.ok(rules.eligible({ months: 12, leaving: "licenciement pour faute grave" }));
    assert.equal(rules.counted("maladie", 0, true), 100);
    assert.equal(rules.counted("congé parental"), 0);
  });
});

describe("2336: article 16.6", async () => {
  const value = "habitat logement accompagnés";
  const rules = await thirteenthMonth("2336-habitat-logement-accompagnes", "2026.8", value);
  it("is for everyone under the HLA system", () => {
    assert.ok(rules.eligible({ months: 0, leaving: "démission" }));
    assert.ok(!rules.eligible({ extra: { [`paie . convention collective . ${value} . système de rémunération`]: "'FSJT'" } }));
  });
  it("counts the employer's share of the sick leaves and accidents", () => {
    const off = (reason: string, months: number, rank: number) => rules.counted(reason, 100, true, dayOf(months, rank));
    assert.deepEqual([off("maladie", 11, 30), off("maladie", 11, 31), off("maladie", 12, 60), off("maladie", 12, 61)], [50, 0, 50, 0]);
    assert.deepEqual([off("accident du travail", 0, 28), off("accident du travail", 0, 29), off("accident du travail", 0, 61)], [40, 20, 0]);
  });
  it("counts the daily allowances of the maternity and the paternity", () => {
    for (const reason of ["maternité", "paternité", "adoption"]) {
      assert.deepEqual([rules.counted(reason, 0, true, dayOf(11, 1)), rules.counted(reason, 0, true, dayOf(12, 1))], [79, 100]);
    }
    assert.deepEqual([rules.counted("enfant malade", 0, false, dayOf(0, 4)), rules.counted("enfant malade", 0, false, dayOf(0, 5))], [100, 0]);
    assert.equal(rules.counted("deuil"), 100);
    assert.equal(rules.counted("congé parental"), 0);
  });
});

describe("3225: article 11", async () => {
  const value = "presse magazine";
  const rules = await thirteenthMonth("3225-editeurs-presse-magazine", "2024.3", value);
  it("is due to everyone, at least the minimum of the qualification and seniority", () => {
    assert.ok(rules.eligible({ months: 0, leaving: "démission" }));
    const extra = { [`paie . convention collective . ${value} . groupe`]: "1", [`paie . convention collective . ${value} . ancienneté dans l'entreprise`]: "10 an" };
    assert.equal(rules.read("salaire mensuel plancher", { extra }), 1990.91);
    assert.equal(rules.read("plancher des jours comptés"), true);
  });
  it("counts the sick leave and the work accident as their salary maintenance", () => {
    for (const reason of ["maladie", "accident du travail"]) {
      const off = (months: number, rank: number) => rules.counted(reason, 0, true, dayOf(months, rank));
      assert.deepEqual([off(5, 1), off(6, 91), off(6, 92), off(6, 182), off(6, 183)], [0, 100, 75, 75, 0]);
    }
    const child = (days: number) => rules.counted("enfant malade", 0, false, { "jours ouvrés d'absence du motif": `${days} jours` });
    assert.deepEqual([child(3), child(4)], [100, 0]);
  });
});

describe("3230: article 15", async () => {
  const rules = await thirteenthMonth("3230-presse-information-specialisee", "2025.2", "presse information spécialisée");
  const sick = (months: number, rank: number, inStop = rank) => rules.counted("maladie", 0, true, dayOf(months, rank, inStop));
  it("is due to everyone, the stable pay alone, at least the minimum", () => {
    assert.ok(rules.eligible({ months: 0, leaving: "licenciement" }));
    assert.equal(rules.read("salaire mensuel plancher"), 1827);
  });
  it("counts 100 %, 75 % then 62.5 % of the sick leave, after 3 days", () => {
    assert.deepEqual([sick(11, 10), sick(12, 3), sick(12, 4), sick(12, 94), sick(12, 95), sick(12, 185), sick(12, 186), sick(12, 276), sick(12, 277)], [0, 0, 100, 100, 75, 75, 62.5, 62.5, 0]);
  });
  it("counts the 3 days of the first sick leave after 3 years", () => {
    assert.deepEqual([sick(36, 1), sick(36, 11, 1)], [100, 0]);
  });
  it("counts the work accident from the first day, after 6 months", () => {
    const off = (months: number, rank: number) => rules.counted("accident du travail", 0, true, dayOf(months, rank, rank));
    assert.deepEqual([off(5, 1), off(6, 1), off(6, 92), off(6, 183), off(6, 274)], [0, 100, 75, 62.5, 0]);
  });
});

describe("3233: articles II.2.3 and II.2.4", async () => {
  const value = "industrie de la fabrication des ciments";
  const rules = await thirteenthMonth("3233-industrie-fabrication-ciments", "2026.4", value);
  const category = (name: string) => ({ extra: { [`paie . convention collective . ${value} . catégorie`]: `'${name}'` } });
  it("is for the workers and ETAM, with 30 % more on 31 December", () => {
    assert.ok(rules.eligible({ months: 0, leaving: "démission", ...category("ouvriers et ETAM") }));
    assert.ok(!rules.eligible(category("ingénieurs et cadres")));
    assert.equal(rules.read("taux"), 130);
    assert.equal(rules.read("taux", { leaving: "démission" }), 100);
  });
  it("counts a half of the days paid at half the salary", () => {
    const off = (reason: string, months: number, rank: number, kept = 0) => rules.counted(reason, kept, true, dayOf(months, rank, rank));
    assert.deepEqual([off("accident du travail", 0, 61), off("accident du travail", 0, 62), off("accident du travail", 0, 123)], [100, 50, 0]);
    assert.deepEqual([off("accident du travail", 60, 91), off("accident du travail", 120, 122), off("accident du travail", 120, 243)], [100, 100, 50]);
    assert.deepEqual([off("maladie", 24, 6), off("maladie", 24, 7), off("maladie", 24, 67), off("maladie", 24, 68), off("maladie", 24, 129)], [0, 100, 100, 50, 0]);
    assert.deepEqual([off("maladie", 12, 20, 90), off("maladie", 5, 20)], [90, 0]);
  });
});

describe("3242: article 5.7", async () => {
  const rules = await thirteenthMonth("3242-presse-regions", "2024.5", "presse en régions");
  it("needs 6 months, at any departure", () => {
    assert.ok(!rules.eligible({ months: 5 }));
    assert.ok(rules.eligible({ months: 6, leaving: "démission" }));
  });
  it("is left out of the version of the employers bound by the extension alone, who have 3 years", () => {
    const extended = COMPILED_VERSIONS["3242-presse-regions"]!.find(({ version }) => version === "2023.5");
    assert.ok(extended);
    assert.equal(extended.extension, "2025-11-01");
    assert.ok(!COMPILED_VERSIONS["3242-presse-regions"]!.some(({ version }) => version === "2023.6"));
  });
});

/** The classification of an agreement whose 13th month is its minimum salary. */
const classified = (value: string, levels: Record<string, string>) => ({
  extra: Object.fromEntries(Object.entries(levels).map(([rule, level]) => [`paie . convention collective . ${value} . ${rule}`, `'${level}'`])),
});
const FULL_TIME = "salaire minimum à temps plein";

describe("112: article 6.7", async () => {
  const value = "industrie laitière";
  const rules = await thirteenthMonth("0112-industrie-laitiere", "2026.3", value);
  it("is the minimum of the level and step after a year, at any departure", () => {
    assert.ok(!rules.eligible({ months: 11 }));
    assert.ok(rules.eligible({ months: 12, leaving: "démission" }));
    assert.equal(rules.read(FULL_TIME, classified(value, { niveau: "7.2" })), 2235.92);
  });
  it("counts the absences assimilated for the paid leave", () => {
    assert.deepEqual([rules.counted("maladie", 0, true), rules.counted("congé sans solde", 0, false)], [100, 0]);
  });
});

describe("493: article III.3", async () => {
  const value = "vins cidres spiritueux";
  const july = await thirteenthMonth("0493-vins-cidres-spiritueux", "2026.4", value);
  const february = await thirteenthMonth("0493-vins-cidres-spiritueux", "2026.3", value);
  it("is the minimum of the position, at least the one of 1B", () => {
    const minimum = (rules: typeof july, position: string) => rules.read(FULL_TIME, classified(value, { position }));
    assert.deepEqual(["1A", "1B", "1C", "10A"].map((position) => minimum(july, position)), [1923, 1923, 1957, 5067]);
    assert.deepEqual(["1A", "1B", "1C", "10A"].map((position) => minimum(february, position)), [1879, 1879, 1913, 5023]);
  });
  it("has the grid of the avenant n° 32, 44 € above the avenant n° 31 at every position", () => {
    const grid = { "1A": 1888, "1B": 1923, "1C": 1957, "2A": 1967, "2B": 1998, "2C": 2030, "3A": 2040, "3B": 2070, "3C": 2101, "4A": 2143, "4B": 2195, "5A": 2277, "5B": 2359, "5C": 2442, "6A": 2577, "6B": 2732, "7A": 2711, "8A": 2918, "9A": 3331, "9B": 4189, "10A": 5067 };
    const monthly = (rules: typeof july, position: string) => rules.minimum(classified(value, { position }));
    for (const [position, expected] of Object.entries(grid)) {
      assert.equal(monthly(july, position), expected, position);
      assert.equal(monthly(february, position), expected - 44, position);
    }
  });
  it("needs a year of presence, at any departure", () => {
    assert.ok(!july.eligible({ months: 11 }));
    assert.ok(july.eligible({ months: 12, leaving: "rupture conventionnelle" }));
  });
});

describe("538: article 46", async () => {
  const value = "manutention ferroviaire";
  const rules = await thirteenthMonth("0538-manutention-ferroviaire", "2026.5", value);
  it("is the base salary of the grid in force on 1 December", async () => {
    const spring = await thirteenthMonth("0538-manutention-ferroviaire", "2026.4", value);
    const level = classified(value, { classification: "ouvrier 156" });
    // 12.31 € an hour from 1 November 2026, 12.14 € before, for 151.67 hours.
    assert.deepEqual([rules.read(FULL_TIME, level), spring.read(FULL_TIME, level)], [1867.06, 1841.27]);
  });
  it("is for a dismissal, a resignation or a retirement, after a year", () => {
    assert.ok(!rules.eligible({ months: 11 }));
    for (const leaving of ["aucun", "licenciement", "démission", "départ volontaire à la retraite"]) assert.ok(rules.eligible({ months: 12, leaving }), leaving);
    for (const leaving of ["rupture conventionnelle", "autre"]) assert.ok(!rules.eligible({ leaving }), leaving);
  });
  it("is whole up to 30 days of absence, but for the work accidents", () => {
    const off = (reason: string, days: number) => rules.counted(reason, 0, true, { "jours d'absence décomptés": `${days} jours` });
    assert.deepEqual([off("maladie", 30), off("maladie", 31), off("maternité", 31), off("accident du travail", 200)], [100, 0, 0, 100]);
    const listed = (reason: string) => rules.read("absence décomptée", { extra: { [`paie . convention collective . ${value} . treizième mois . motif d'absence`]: `'${reason}'` } });
    assert.deepEqual([listed("maladie"), listed("congé sans solde"), listed("accident du travail"), listed("accident de trajet")], [true, true, false, false]);
  });
});

describe("1405: accord du 14 septembre 2023", async () => {
  const value = "expédition exportation fruits légumes";
  const rules = await thirteenthMonth("1405-expedition-exportation-fruits-legumes", "2026.5", value);
  const main = { secteur: "fruits et légumes", niveau: "ouvrier/employé III" };
  it("needs three years, and leaves out the annex of the ready-to-eat vegetables", () => {
    assert.ok(!rules.eligible({ months: 35, ...classified(value, main) }));
    assert.ok(rules.eligible({ months: 36, leaving: "démission", ...classified(value, main) }));
    assert.ok(!rules.eligible(classified(value, { secteur: "légumes frais prêt à l’emploi", niveau: "III.1" })));
  });
  it("is phased in over four years, its least amount too", () => {
    for (const [year, rate, least] of [[2025, 25, 62.5], [2026, 50, 125], [2027, 75, 187.5], [2028, 100, 250]] as const) {
      const query = { date: `01/12/${year}`, ...classified(value, main) };
      assert.equal(rules.read("taux", query), rate);
      assert.equal(rules.read("montant minimal", query), least);
    }
  });
  it("takes the grids of 1 October 2026", () => {
    assert.equal(rules.read(FULL_TIME, classified(value, main)), 1920.23);
    const annex = (niveau: string) => rules.read(FULL_TIME, classified(value, { secteur: "légumes frais prêt à l’emploi", niveau }));
    assert.deepEqual([annex("I.1"), annex("VII.3"), annex("XI.2")], [1872.33, 2372.8, 3180.25]);
    for (const [niveau, expected] of [
      ["ouvrier/employé I", 1867.02],
      ["ouvrier/employé I bis", 1891.54],
      ["ouvrier/employé II", 1906.81],
      ["ouvrier/employé IV", 1972.47],
      ["ouvrier/employé V", 1990.5],
      ["technicien/AM I", 2244.4],
      ["technicien/AM II", 2418.26],
      ["cadre I", 3483.72],
      ["cadre de direction II", 4117.3],
    ] as const) assert.equal(rules.minimum(classified(value, { secteur: "fruits et légumes", niveau })), expected, niveau);
  });
  it("leaves out the sick leaves, not the accidents nor the leaves for a child", () => {
    const off = (reason: string, assimilated: boolean) => rules.counted(reason, 90, assimilated);
    assert.deepEqual([off("maladie", true), off("accident du travail", true), off("congé de naissance", false), off("congé sans solde", false)], [0, 100, 100, 0]);
  });
});

describe("1534: article 43", async () => {
  const value = "industrie et commerces en gros des viandes";
  const rules = await thirteenthMonth("1534-industrie-commerces-gros-viandes", "2026.3", value);
  it("is the minimum of the level and step after a year, at any departure", () => {
    assert.ok(!rules.eligible({ months: 11 }));
    assert.ok(rules.eligible({ months: 12, leaving: "autre" }));
    assert.equal(rules.read(FULL_TIME, classified(value, { niveau: "IV.2" })), 2050);
  });
  it("is whole up to two months of suspension, and lost for a whole year", () => {
    const off = (reason: string, days: number, year = days) =>
      rules.counted(reason, 0, true, { "jours d'absence décomptés": `${days} jours`, "jours d'absence de l'année": `${year} jours` });
    assert.deepEqual([off("maladie", 61), off("maladie", 62), off("maternité", 0, 112), off("accident du travail", 0, 364), off("accident du travail", 0, 365)], [100, 0, 100, 100, 0]);
  });
});

describe("843: article 42", async () => {
  const rules = await thirteenthMonth("0843-boulangerie-patisserie-artisanale", "2026.7", "boulangerie-pâtisserie artisanale");
  it("is 4.75 % of the gross in 2026, 5 % from 2027", () => {
    assert.deepEqual([rules.read("taux", { date: "01/12/2026" }), rules.read("taux", { date: "01/12/2027" })], [4.75, 5]);
  });
  it("needs a year, and is for a retirement or an economic dismissal at a departure", () => {
    assert.ok(!rules.eligible({ months: 11 }));
    const leaving = ["aucun", "licenciement économique", "départ volontaire à la retraite", "mise à la retraite", "licenciement", "démission", "rupture conventionnelle"];
    assert.deepEqual(leaving.map((reason) => rules.eligible({ months: 12, leaving: reason })), [true, true, true, true, false, false, false]);
  });
});

describe("1487: article 38", async () => {
  const value = "commerce de détail horlogerie bijouterie";
  const rules = await thirteenthMonth("1487-commerce-detail-horlogerie-bijouterie", "2026.3", value);
  const inputs = (values: Record<string, string>) => ({
    extra: Object.fromEntries(Object.entries(values).map(([name, input]) => [`paie . convention collective . ${value} . treizième mois . ${name}`, input])),
  });
  it("is 1/24 of the gross from December to November, or of the year of the hire", () => {
    assert.equal(Number((rules.read("taux") as number).toFixed(4)), 4.1667);
    assert.equal(rules.read("période de référence"), "décembre à novembre");
    assert.equal(rules.read("période de référence", inputs({ "embauche en cours d'année": "oui" })), "année");
  });
  it("needs eight months of activity, or December for a hire in the year", () => {
    const absent = (days: number) => inputs({ "jours d'absence décomptés": `${days} jours` });
    assert.deepEqual([rules.eligible(absent(121)), rules.eligible(absent(122))], [true, false]);
    const hired = { "embauche en cours d'année": "oui", "jours d'absence décomptés": "200 jours" };
    assert.deepEqual([rules.eligible({ months: 1, ...inputs(hired) }), rules.eligible({ months: 0, ...inputs(hired) })], [true, false]);
    assert.ok(!rules.eligible({ leaving: "démission" }));
    assert.ok(!rules.eligible(inputs({ "jours d'absence excluant la prime": "1 jour" })));
  });
  it("is lost for a day of absence that is not authorised in the busy periods", () => {
    const loses = (reason: string, values: Record<string, string>) => rules.read("absence excluant la prime", inputs({ "motif d'absence": `'${reason}'`, ...values }));
    const valentine = (days: number) => loses("maladie", { "jours jusqu'à la Saint-Valentin": `${days} jours` });
    assert.deepEqual([valentine(8), valentine(7), valentine(0), valentine(-1)], [false, true, true, false]);
    const mothers = (days: number) => loses("maladie", { "jours jusqu'à la fête des mères": `${days} jours` });
    assert.deepEqual([mothers(15), mothers(14), mothers(0), mothers(-1)], [false, true, true, false]);
    const december = { "mois du jour d'absence": "12" };
    for (const reason of ["maladie", "accident du travail", "absence injustifiée", "mise à pied"]) assert.equal(loses(reason, december), true, reason);
    for (const reason of ["maternité", "adoption", "paternité", "deuil", "congé sans solde", "grève"]) assert.equal(loses(reason, december), false, reason);
    assert.equal(loses("maladie", { "embauche en cours d'année": "oui", "jours jusqu'à la Saint-Valentin": "0 jours" }), false);
  });
});

describe("1501: article 44.1 and avenant n° 68", async () => {
  for (const version of ["2025.2", "2026.12", "2026.13", "2027.4"]) {
    const rules = await thirteenthMonth("1501-restauration-rapide", version, "restauration rapide");
    it(`${version} has the amounts of the avenant n° 68 by seniority`, () => {
      const amount = (months: number) => rules.read("montant à temps plein", { months });
      assert.deepEqual([12, 35, 36, 59, 60, 119, 120, 179, 180].map(amount), [215, 215, 285, 285, 365, 365, 475, 475, 525]);
      assert.deepEqual([rules.eligible({ months: 11 }), rules.eligible({ months: 12 }), rules.eligible({ leaving: "démission" })], [false, true, false]);
    });
  }
  const rules = await thirteenthMonth("1501-restauration-rapide", "2026.13", "restauration rapide");
  it("leaves out the absences the text lists, beyond their first days", () => {
    const off = (reason: string, rank: number) => rules.counted(reason, 0, true, { "rang du jour d'absence": `${rank} jours` });
    assert.deepEqual([off("absence injustifiée", 3), off("absence injustifiée", 4)], [100, 0]);
    assert.deepEqual([off("maladie", 10), off("maladie", 11), off("congé sans solde", 10), off("congé sans solde", 11)], [100, 0, 100, 0]);
    for (const reason of ["congé parental", "création d’entreprise", "congé sabbatique", "enfant malade"]) assert.equal(off(reason, 1), 0, reason);
    for (const reason of ["maternité", "paternité", "adoption", "présence parentale", "grève"]) assert.equal(off(reason, 100), 100, reason);
    const accident = (rank: number) => rules.counted("accident du travail", 0, true, { "rang du jour dans l'absence": `${rank} jours` });
    assert.deepEqual([accident(365), accident(366)], [100, 0]);
  });
});

describe("1909: articles 21 and 16.1", async () => {
  const rules = await thirteenthMonth("1909-organismes-tourisme", "2026.6", "organismes de tourisme");
  it("is 17.5 % of the average salary after six months, for an employee present", () => {
    assert.equal(rules.read("taux"), 17.5);
    assert.deepEqual([rules.eligible({ months: 5 }), rules.eligible({ months: 6 }), rules.eligible({ leaving: "démission" })], [false, true, false]);
  });
  it("counts three months of sick leave after a year of presence", () => {
    const sick = (months: number, rank: number) => rules.counted("maladie", 0, true, dayOf(months, rank));
    assert.deepEqual([sick(11, 1), sick(12, 91), sick(12, 92)], [0, 100, 0]);
    assert.deepEqual([rules.counted("maternité", 0, true), rules.counted("congé sans solde"), rules.counted("accident du travail", 0, true, dayOf(0, 1, 366))], [100, 0, 0]);
  });
});

describe("2198: article 30", async () => {
  const rules = await thirteenthMonth("2198-commerce-distance", "2026.2", "commerce à distance");
  it("is two thirds of a twelfth, for an employee present", () => {
    assert.equal(Number((rules.read("taux") as number).toFixed(4)), 5.5556);
    assert.deepEqual([rules.eligible({ months: 0 }), rules.eligible({ leaving: "licenciement" })], [true, false]);
  });
  it("counts a work accident as work, another absence for what is paid", () => {
    assert.deepEqual([rules.counted("accident du travail", 66.67, true), rules.counted("maladie", 66.67, true), rules.counted("congé sans solde")], [100, 66.67, 0]);
  });
});

describe("3043: accord du 3 mars 2015", async () => {
  const value = "propreté";
  const rules = await thirteenthMonth("3043-entreprises-proprete", "2026.6", value);
  it("is a percentage of the minimum of ASP A for every classification, paid in November", () => {
    for (const niveau of ["ASP-B", "AQS1-A", "CA3"]) assert.equal(Number((rules.read(FULL_TIME, classified(value, { niveau })) as number).toFixed(2)), 1898.91);
    assert.deepEqual([239, 240].map((months) => Number((rules.read("taux", { months }) as number).toFixed(4))), [18.6405, 27.8398]);
    assert.deepEqual([rules.read("mois de versement"), rules.read("période de référence")], ["novembre", "décembre à novembre"]);
    assert.deepEqual([rules.eligible({ months: 11 }), rules.eligible({ months: 12, leaving: "démission" })], [false, true]);
  });
  it("is whole up to 10 % of the twelve months, and for effective work", () => {
    const off = (assimilated: boolean, days: number) => rules.counted("congé sans solde", 0, assimilated, { "jours d'absence décomptés": `${days} jours` });
    assert.deepEqual([off(false, 36), off(false, 37), off(true, 200)], [100, 0, 100]);
  });
});

describe("3254: article 72", async () => {
  const value = "boucherie poissonnerie";
  for (const version of ["2026.5", "2026.6"]) {
    const rules = await thirteenthMonth("3254-boucherie-poissonnerie", version, value);
    it(`${version} is 2 % of the gross for the butchers, at any departure`, () => {
      const butcher = classified(value, { niveau: "I-A" });
      assert.equal(rules.read("taux", butcher), 2);
      assert.ok(rules.eligible({ months: 0, leaving: "démission", ...butcher }));
      assert.deepEqual([rules.read("période de référence", butcher), rules.read("période de référence", { leaving: "démission", ...butcher })], ["décembre à novembre", "décembre au départ"]);
    });
  }
  it("is not for the fishmongers, classified by a coefficient", async () => {
    const rules = await thirteenthMonth("3254-boucherie-poissonnerie", "2026.6", value);
    assert.ok(!rules.eligible({ extra: { [`paie . convention collective . ${value} . coefficient`]: "130" } }));
  });
});

describe("2150: article 28.1, the absences indemnified or assimilated to work count", async () => {
  const { eligible, counted } = await thirteenthMonth("2150-personnels-hlm", "2026.2", "personnels hlm");
  it("is due to everyone, whatever the departure", () => {
    for (const leaving of ["aucun", "démission", "licenciement pour faute grave", "autre"]) assert.ok(eligible({ months: 0, leaving }), leaving);
  });
  it("counts the sick days the employer indemnifies, even at half the supplement, and no other", () => {
    assert.deepEqual([counted("maladie", 100), counted("maladie", 66), counted("maladie", 0, true)], [100, 100, 0]);
    assert.deepEqual([counted("accident de trajet", 100), counted("accident de trajet", 0, true)], [100, 0]);
    assert.deepEqual([counted("accident du travail", 0, true), counted("maternité", 0, true), counted("congé sans solde")], [100, 100, 0]);
  });
});

describe("2205: article 14.7, acquired as far as the salary is paid", async () => {
  for (const version of ["2026.2", "2026.3"]) {
    const { eligible, counted, read } = await thirteenthMonth("2205-notariat", version, "notariat");
    it(`${version}: is due to everyone and counts a day for the part of the salary kept`, () => {
      assert.ok(eligible({ months: 0, leaving: "démission" }));
      assert.deepEqual([counted("maladie", 100), counted("maladie", 90), counted("maladie", 0, true)], [100, 90, 0]);
      assert.deepEqual([counted("maternité", 100), counted("paternité", 0, true), counted("congé sans solde")], [100, 0, 0]);
    });
    it(`${version}: follows the hours of each month and the leave not taken, and signals the variable pay`, () => {
      assert.equal(read("horaire moyen retenu"), true);
      assert.equal(read("congés non pris comptés"), true);
      assert.equal(read("éléments variables de l'année"), true);
    });
  }
});

describe("2272: article 5.6", async () => {
  for (const version of ["2026.4", "2026.5"]) {
    const { eligible, counted } = await thirteenthMonth(
      "2272-assainissement-maintenance-industrielle",
      version,
      "assainissement et maintenance industrielle",
    );
    it(`${version}: needs the presence on 31 December, but for a retirement or the employer's termination`, () => {
      for (const leaving of ["aucun", "licenciement", "licenciement économique", "licenciement pour faute grave", "mise à la retraite", "départ volontaire à la retraite"]) {
        assert.ok(eligible({ months: 3, leaving }), leaving);
      }
      for (const leaving of ["démission", "rupture conventionnelle", "autre"]) assert.equal(eligible({ months: 120, leaving }), false, leaving);
    });
    it(`${version}: stops counting an illness where the provident scheme takes over`, () => {
      const day = (inAbsence: number, seniority: number, kept = 0, reason = "maladie") =>
        counted(reason, kept, false, { "rang du jour dans l'absence": `${inAbsence} jours`, "ancienneté au début de l'absence": `${seniority} mois` });
      // After a year of service: the three waiting days and the 90 days of the employer.
      assert.deepEqual([day(1, 24), day(3, 24), day(4, 24, 90), day(93, 24, 90), day(94, 24)], [100, 100, 100, 100, 0]);
      // Before: the provident scheme pays from the 91st day.
      assert.deepEqual([day(90, 11), day(91, 11)], [100, 0]);
      assert.deepEqual([day(120, 24, 0, "accident du travail"), counted("maternité", 0, true), counted("congé sans solde")], [0, 100, 0]);
    });
  }
});
