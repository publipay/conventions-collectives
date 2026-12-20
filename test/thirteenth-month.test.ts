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
