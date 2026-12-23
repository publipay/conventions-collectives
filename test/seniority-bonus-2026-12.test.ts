/**
 * The seniority bonuses (`prime d'ancienneté`) added on 23 December 2026, read through the Légifrance
 * API that day. The amounts are copied from the texts, not from the rules; the ones a text gives as a
 * rate are computed from the text's own scale.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

type Query = {
  field: string;
  level: string;
  years: number;
  /** The rule of the seniority, when it is not `ancienneté`. */
  seniority?: string;
  weeklyHours?: number;
  overtime?: number;
  salary?: number;
  executive?: boolean;
  date?: string;
};

async function load(agreement: string, version: string, value: string) {
  const versions = COMPILED_VERSIONS[agreement];
  const found = versions?.find((entry) => entry.version === version);
  assert.ok(versions && found, `${agreement} ${version} is compiled`);
  const rules: Record<string, Rule> = { ...modeleSocial };
  const choice = rules["paie . convention collective"] as Rule & { "une possibilité": string[] };
  rules["paie . convention collective"] = {
    ...choice,
    "une possibilité": [...new Set([...choice["une possibilité"], value])],
  } as Rule;
  Object.assign(rules, await found.loadRules());
  const engine = new Engine(rules, { logger: { log() {}, warn() {}, error() {} } });
  const namespace = `paie . convention collective . ${value}`;
  const bonus = (query: Query, rule = "prime d'ancienneté") => {
    engine.setSituation({
      "paie . convention collective": `'${value}'`,
      "paie . date": query.date ?? "01/12/2026",
      "paie . contrat . statut cadre": query.executive ? "oui" : "non",
      "paie . contrat . salaire de base": `${query.salary ?? 3000} €/mois`,
      ...(query.weeklyHours
        ? {
            "paie . contrat . temps de travail . temps partiel": "oui",
            "paie . contrat . temps de travail . temps partiel . heures par semaine": `${query.weeklyHours} heures/semaine`,
          }
        : {}),
      ...(query.overtime ? { "paie . temps de travail . heures supplémentaires": `${query.overtime} heures/mois` } : {}),
      [`${namespace} . ${query.field}`]: /^\d{3}$/.test(query.level) ? query.level : `'${query.level}'`,
      [`${namespace} . ${query.seniority ?? "ancienneté"}`]: `${query.years} années`,
    });
    return engine.evaluate(`${namespace} . ${rule}`).nodeValue as number;
  };
  /** The version adds its bonus to another one of the same dates, that it replaces. */
  const replaces = (previous: string, text: string) => {
    it(`${version} takes the dates of ${previous}, comes after it and cites the text`, () => {
      const before = versions.find((entry) => entry.version === previous);
      assert.ok(before);
      assert.equal(found.validFrom, before.validFrom);
      assert.equal(found.extension, before.extension);
      assert.ok(versions.indexOf(found) > versions.indexOf(before));
      assert.ok(found.sources.some((source: string) => source.includes(text)));
    });
  };
  return { bonus, replaces };
}

const close = (actual: number, expected: number, message?: string, tolerance = 0.005) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${message ?? ""} ${actual} != ${expected}`);

/** 35 hours a week over 52 weeks: the texts write 151.67. */
const LEGAL_HOURS = (35 * 52) / 12;
const STEPS = [3, 6, 9, 12, 15];

describe("1499: 3 to 15 % of the hourly minimum for the hours of the month (article 15)", async () => {
  const value = "miroiterie transformation négoce verre";
  for (const [version, previous, hourly] of [
    ["2025.3", "2025.2", { 140: 0.3564, 300: 0.4268, 330: 0.4583 }],
    ["2026.2", "2026.1", { 140: 0.3606, 300: 0.4302, 330: 0.462 }],
  ] as const) {
    const { bonus, replaces } = await load("1499-miroiterie", version, value);
    replaces(previous, "KALIARTI000005864107");
    it(`${version}: the annex's hourly amounts, times the step`, () => {
      for (const [level, amount] of Object.entries(hourly)) {
        STEPS.forEach((years, index) =>
          // The annex rounds the hourly amount to four decimals.
          close(bonus({ field: "coefficient", level, years }), amount * (index + 1) * LEGAL_HOURS, `${level} at ${years}`, 0.15),
        );
      }
    });
    it(`${version}: nothing before 3 years nor above coefficient 330`, () => {
      assert.equal(bonus({ field: "coefficient", level: "300", years: 2 }), 0);
      assert.equal(bonus({ field: "coefficient", level: "370", years: 20 }), 0);
    });
    it(`${version}: in proportion to the hours, overtime included`, () => {
      const full = bonus({ field: "coefficient", level: "300", years: 9 });
      close(bonus({ field: "coefficient", level: "300", years: 9, weeklyHours: 17.5 }), full / 2);
      close(bonus({ field: "coefficient", level: "300", years: 9, overtime: 10 }), (full * (LEGAL_HOURS + 10)) / LEGAL_HOURS);
    });
  }
});

describe("1987: 3 to 15 % of the hourly scale of the bonus (annexe I, article 10)", async () => {
  const value = "pâtes alimentaires sèches et couscous non préparé";
  for (const [version, previous, scale] of [
    ["2024.4", "2024.3", { 135: 8.9, 200: 9.98, 340: 14.9 }],
    ["2026.4", "2026.3", { 135: 9.33, 200: 10.45, 340: 15.61 }],
  ] as const) {
    const { bonus, replaces } = await load("1987-pates-alimentaires-seches", version, value);
    const seniority = "ancienneté en années";
    replaces(previous, "KALIARTI000054356871");
    it(`${version}: the rate of the seniority on the hourly amount, for the hours of the month`, () => {
      for (const [level, hourly] of Object.entries(scale)) {
        for (const years of STEPS) {
          close(bonus({ field: "coefficient", level, years, seniority }), (hourly * years * LEGAL_HOURS) / 100, `${level} at ${years}`);
        }
      }
      close(bonus({ field: "coefficient", level: "200", years: 3, seniority, overtime: 10 }), scale[200] * 0.03 * (LEGAL_HOURS + 10));
    });
    it(`${version}: nothing above coefficient 340`, () => {
      assert.equal(bonus({ field: "coefficient", level: "350", years: 15, seniority }), 0);
    });
    it(`${version}: the hourly bonus has its own name`, () => {
      close(bonus({ field: "coefficient", level: "200", years: 15, seniority }, "prime ancienneté horaire"), scale[200] * 0.15);
    });
  }
});

describe("0200: the amounts per hour of the avenant n° 90", async () => {
  // Coefficient: va at 3, 6, 9, 12 and 15 years.
  const scale: Record<string, number[]> = {
    125: [0.196, 0.392, 0.589, 0.786, 0.982], 135: [0.198, 0.397, 0.596, 0.793, 0.991], 145: [0.2, 0.401, 0.601, 0.801, 1.003],
    155: [0.202, 0.406, 0.608, 0.812, 1.014], 175: [0.211, 0.419, 0.63, 0.841, 1.049], 195: [0.221, 0.442, 0.665, 0.886, 1.107],
    205: [0.226, 0.453, 0.682, 0.908, 1.133], 225: [0.244, 0.488, 0.732, 0.978, 1.222], 235: [0.26, 0.519, 0.781, 1.04, 1.3],
    245: [0.272, 0.542, 0.814, 1.085, 1.355], 265: [0.294, 0.587, 0.881, 1.174, 1.467], 275: [0.305, 0.608, 0.913, 1.216, 1.522],
    285: [0.316, 0.63, 0.946, 1.261, 1.578], 295: [0.326, 0.653, 0.98, 1.306, 1.633], 305: [0.337, 0.676, 1.013, 1.35, 1.688],
    315: [0.348, 0.697, 1.045, 1.395, 1.743], 335: [0.372, 0.74, 1.113, 1.484, 1.854], 345: [0.382, 0.764, 1.145, 1.527, 1.909],
  };
  for (const [version, previous] of [["2026.3", "2026.1"], ["2026.4", "2026.2"]] as const) {
    const { bonus, replaces } = await load("0200-exploitations-frigorifiques", version, "exploitations frigorifiques");
    replaces(previous, "KALITEXT000044159818");
    it(`${version}: d × va for the 18 coefficients`, () => {
      for (const [level, amounts] of Object.entries(scale)) {
        assert.equal(bonus({ field: "coefficient", level, years: 2 }), 0);
        amounts.forEach((va, index) =>
          close(bonus({ field: "coefficient", level, years: STEPS[index] as number }), va * LEGAL_HOURS, `${level} at ${STEPS[index]}`),
        );
      }
    });
    it(`${version}: 20 € more from 20 years, for a full time, and the overtime hours of the month`, () => {
      close(bonus({ field: "coefficient", level: "205", years: 20 }), 1.133 * LEGAL_HOURS + 20);
      close(bonus({ field: "coefficient", level: "205", years: 20, weeklyHours: 17.5 }), (1.133 * LEGAL_HOURS + 20) / 2);
      close(bonus({ field: "coefficient", level: "205", years: 20, overtime: 10 }), 1.133 * (LEGAL_HOURS + 10) + 20);
    });
    it(`${version}: nothing for the executives, from coefficient 355`, () => {
      assert.equal(bonus({ field: "coefficient", level: "355", years: 25 }), 0);
    });
  }
});

describe("0959: 3 to 15 % of the minimum of the job (article 14)", async () => {
  for (const [version, previous] of [["2024.2", "2024.1"], ["2026.3", "2026.2"]] as const) {
    const { bonus, replaces } = await load("0959-laboratoires-biologie-medicale", version, "laboratoires biologie médicale");
    replaces(previous, "KALIARTI000005842682");
    it(`${version}: in proportion to the hours of the month, executives included`, () => {
      for (const level of ["250", "300", "400", "600"]) {
        const minimum = bonus({ field: "coefficient", level, years: 0 }, "minimum mensuel de la grille");
        assert.ok(minimum > 1700, `${level}: ${minimum}`);
        assert.equal(bonus({ field: "coefficient", level, years: 2 }), 0);
        for (const years of STEPS) close(bonus({ field: "coefficient", level, years, executive: level === "600" }), (minimum * years) / 100);
        close(bonus({ field: "coefficient", level, years: 9, weeklyHours: 17.5 }), minimum * 0.045);
        close(bonus({ field: "coefficient", level, years: 9, overtime: 10 }), (minimum * 0.09 * (LEGAL_HOURS + 10)) / LEGAL_HOURS);
      }
    });
  }
});

describe("1077: 3 to 10 % of the actual gross salary (avenant of 4 July 2023)", async () => {
  const value = "négoce et industrie des produits du sol, engrais et produits connexes";
  const { bonus, replaces } = await load("1077-negoce-produits-du-sol-engrais", "2025.2", value);
  replaces("2025.1", "KALITEXT000048436923");
  it("follows the salary paid, not the minimum", () => {
    const rates = [[2, 0], [3, 3], [6, 4], [9, 5], [12, 6], [15, 7], [20, 8], [25, 9], [30, 10]] as const;
    for (const [years, rate] of rates) close(bonus({ field: "coefficient", level: "200", years, salary: 3000 }), 30 * rate, `${years}`);
  });
  it("counts the overtime pay, with its majoration", () => {
    // 10 hours at 125 % of 3 000 € / 151.67 h.
    close(bonus({ field: "coefficient", level: "200", years: 15, salary: 3000, overtime: 10 }), 0.07 * (3000 + (3000 / LEGAL_HOURS) * 12.5), "", 0.02);
  });
});

describe("1412: coefficient × point × rate (article 3-6)", async () => {
  const value = "installation aeraulique thermique frigorifique";
  const rates = [[2, 0], [3, 4], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 12], [11, 13], [12, 14], [13, 15], [14, 16], [15, 18], [30, 18]] as const;
  for (const [version, previous] of [["2026.6", "2026.4"], ["2026.7", "2026.5"]] as const) {
    const { bonus, replaces } = await load("1412-installation-aeraulique-thermique-frigorifique", version, value);
    replaces(previous, "KALIARTI000054433658");
    it(`${version}: 5.90 € from 1 April 2026, 5.80 € before`, () => {
      for (const [years, rate] of rates) {
        close(bonus({ field: "coefficient", level: "245", years }), (245 * 5.9 * rate) / 100, `${years}`);
        close(bonus({ field: "coefficient", level: "245", years, date: "01/03/2026" }), (245 * 5.8 * rate) / 100, `${years}`);
      }
    });
    it(`${version}: prorated for a part time, without the overtime hours, nothing for levels VI and VII`, () => {
      close(bonus({ field: "coefficient", level: "365", years: 10, weeklyHours: 28 }), 365 * 5.9 * 0.12 * 0.8);
      close(bonus({ field: "coefficient", level: "365", years: 10, overtime: 10 }), 365 * 5.9 * 0.12);
      assert.equal(bonus({ field: "coefficient", level: "370", years: 15, executive: true }), 0);
    });
  }
});

describe("3013: the amounts of the accord of 25 November 2025", async () => {
  const { bonus, replaces } = await load("3013-librairie", "2026.6", "librairie");
  replaces("2026.5", "KALITEXT000054034034");
  const amounts = (level: string, years: number[], date?: string) => years.map((y) => bonus({ field: "niveau", level, years: y, date }));
  it("levels 1 to 8: 30 to 120 €", () => {
    for (const level of ["1", "8"]) assert.deepEqual(amounts(level, [2, 3, 6, 9, 12, 15, 20]), [0, 30, 50, 60, 80, 100, 120]);
  });
  it("levels 9 to 12: from 12 years, in three yearly steps", () => {
    for (const level of ["9", "12"]) {
      assert.deepEqual(amounts(level, [11, 12, 15, 20], "01/12/2026"), [0, 26, 33, 40]);
      assert.deepEqual(amounts(level, [11, 12, 15, 20], "01/04/2027"), [0, 53, 66, 80]);
      assert.deepEqual(amounts(level, [11, 12, 15, 20], "01/04/2028"), [0, 80, 100, 120]);
    }
  });
  it("is prorated for a part time", () => {
    close(bonus({ field: "niveau", level: "3", years: 9, weeklyHours: 17.5 }), 30);
  });
});

describe("3216: the scale of article 2.3.3", async () => {
  const scale: Record<string, number[]> = {
    165: [38.51, 77.02, 115.53, 154.05, 192.56], 170: [38.82, 77.65, 116.48, 155.3, 194.13], 180: [39.53, 79.06, 118.59, 158.13, 197.65],
    195: [40.93, 81.86, 122.78, 163.72, 204.65], 210: [42.32, 84.65, 126.99, 169.3, 211.64], 225: [43.73, 87.45, 131.18, 174.91, 218.63],
    245: [45.59, 91.18, 136.77, 182.37, 227.95], 250: [46.06, 92.12, 138.17, 184.23, 230.29], 270: [47.92, 95.85, 143.77, 191.7, 239.61],
    290: [49.79, 99.58, 149.36, 199.15, 248.94], 310: [51.64, 103.3, 154.95, 206.61, 258.26], 330: [53.52, 107.03, 160.56, 214.07, 267.59],
    350: [55.38, 110.77, 166.14, 221.53, 276.91],
  };
  for (const [version, previous] of [["2025.3", "2025.2"], ["2026.2", "2026.1"]] as const) {
    const { bonus, replaces } = await load("3216-negoce-materiaux-construction", version, "négoce des matériaux de construction");
    replaces(previous, "KALIARTI000032593661");
    it(`${version}: the 13 coefficients`, () => {
      for (const [level, amounts] of Object.entries(scale)) {
        assert.equal(bonus({ field: "coefficient", level, years: 2 }), 0);
        amounts.forEach((amount, index) => close(bonus({ field: "coefficient", level, years: STEPS[index] as number }), amount, `${level} at ${STEPS[index]}`));
      }
    });
    it(`${version}: in proportion to the hours of the month, nothing for the executives`, () => {
      close(bonus({ field: "coefficient", level: "245", years: 9, weeklyHours: 17.5 }), 136.77 / 2);
      close(bonus({ field: "coefficient", level: "245", years: 9, overtime: 10 }), (136.77 * (LEGAL_HOURS + 10)) / LEGAL_HOURS);
      assert.equal(bonus({ field: "coefficient", level: "350", years: 15, executive: true }), 0);
    });
  }
});

describe("3221: the amounts of annex 4 of the avenant n° 10", async () => {
  const { bonus, replaces } = await load("3221-agences-presse", "2026.4", "agences de presse");
  replaces("2026.3", "KALITEXT000054886460");
  it("group 6 at 4 and 5 years: 90.88 € and 113.60 €", () => {
    close(bonus({ field: "groupe", level: "6", years: 4, executive: true }), 90.88);
    close(bonus({ field: "groupe", level: "6", years: 5, executive: true }), 113.6);
  });
  it("3 to 20 % of the guaranteed minimum of the group", () => {
    for (const level of ["1", "5", "9"]) {
      const minimum = bonus({ field: "groupe", level, years: 0 }, "salaire minimum conventionnel");
      for (const [years, rate] of [[2, 0], [3, 3], [4, 4], [5, 5], [6, 6], [8, 6], [9, 9], [12, 12], [15, 15], [18, 18], [20, 20]] as const) {
        close(bonus({ field: "groupe", level, years }), (minimum * rate) / 100, `${level} at ${years}`);
      }
      close(bonus({ field: "groupe", level, years: 20, weeklyHours: 17.5 }), minimum * 0.1);
    }
  });
});

describe("3222: annex 1 of the accords of 8 April and 17 June 2026", async () => {
  const scale: Record<string, number[]> = {
    "N1 E unique": [36.44, 72.89, 109.33, 145.79, 182.23], "N2 E1": [37.4, 74.8, 112.2, 149.57, 186.98], "N2 E2": [37.72, 75.42, 113.14, 150.86, 188.57],
    "N2 E3": [38.03, 76.07, 114.08, 152.11, 190.15], "N3 E1": [38.66, 77.31, 115.98, 154.66, 193.3], "N3 E2": [38.97, 77.96, 116.94, 155.91, 194.88],
    "N3 E3": [39.62, 79.22, 118.82, 158.43, 198.06], "N4 E1": [40.24, 80.48, 120.74, 160.97, 201.22], "N4 E2": [40.87, 81.75, 122.63, 163.5, 204.37],
    "N4 E3": [41.51, 83.02, 124.52, 166.03, 207.53], "N5 E unique": [46.3, 92.6, 138.89, 185.19, 231.51], "N5 E1": [45.07, 90.16, 135.23, 180.33, 225.4],
    "N5 E2": [46.3, 92.6, 138.89, 185.19, 231.51], "N5 E3": [51.17, 102.34, 153.51, 204.69, 255.87], "N6 E1": [56.06, 112.09, 168.14, 224.19, 280.23],
    "N6 E2": [64.58, 129.16, 193.71, 258.3, 322.88], "N6 E3": [73.1, 146.21, 219.31, 292.41, 365.52], "N7 E unique": [75.54, 151.08, 226.63, 302.16, 377.7],
  };
  const value = "menuiseries charpentes constructions industrialisées portes planes";
  for (const [version, previous, text] of [["2026.3", "2026.1", "KALITEXT000054825878"], ["2026.4", "2026.2", "KALITEXT000055101097"]] as const) {
    const { bonus, replaces } = await load("3222-menuiseries-charpentes-portes-planes", version, value);
    replaces(previous, text);
    it(`${version}: the 18 classifications of the workers, employees and supervisors`, () => {
      for (const [level, amounts] of Object.entries(scale)) {
        assert.ok(bonus({ field: "classification", level, years: 0 }, "grille mensuelle") > 1800, level);
        assert.equal(bonus({ field: "classification", level, years: 2 }), 0);
        amounts.forEach((amount, index) => close(bonus({ field: "classification", level, years: STEPS[index] as number }), amount, `${level} at ${STEPS[index]}`));
      }
    });
    it(`${version}: prorated for a part time`, () => {
      close(bonus({ field: "classification", level: "N3 E1", years: 9, weeklyHours: 17.5 }), 57.99);
    });
  }
});

describe("0489: 2, 4 and 6 % of the monthly minimum (article 32)", async () => {
  const { bonus, replaces } = await load("0489-industries-cartonnage", "2025.6", "industries du cartonnage");
  replaces("2025.5", "KALIARTI000038907623");
  it("in proportion to the hours of the month, nothing for an executive's coefficient", () => {
    const minimum = bonus({ field: "coefficient", level: "200", years: 0 }, "grille mensuelle");
    assert.ok(minimum > 1700, String(minimum));
    for (const [years, rate] of [[2, 0], [3, 2], [5, 2], [6, 4], [8, 4], [9, 6], [30, 6]] as const) {
      close(bonus({ field: "coefficient", level: "200", years }), (minimum * rate) / 100, `${years}`);
    }
    close(bonus({ field: "coefficient", level: "200", years: 9, weeklyHours: 17.5 }), minimum * 0.03);
    close(bonus({ field: "coefficient", level: "200", years: 9, overtime: 10 }), (minimum * 0.06 * (LEGAL_HOURS + 10)) / LEGAL_HOURS);
    assert.equal(bonus({ field: "coefficient", level: "600", years: 9, executive: true }), 0);
  });
});

describe("0669: 3 to 15 % of the minimum pay of article 31, not of the guaranteed pay", async () => {
  const { bonus, replaces } = await load("0669-industries-fabrication-mecanique-verre", "2025.2", "industries fabrication mecanique verre");
  replaces("2025.1", "KALIARTI000005780649");
  it("5.265 € × the coefficient / 100, for the hours of the month", () => {
    for (const [years, rate] of [[2, 0], [3, 3], [5, 5], [7, 7], [9, 9], [11, 11], [13, 13], [15, 15]] as const) {
      close(bonus({ field: "coefficient", level: "200", years }), 5.265 * 2 * LEGAL_HOURS * (rate / 100), `${years}`);
    }
    close(bonus({ field: "coefficient", level: "200", years: 15, weeklyHours: 17.5 }), (5.265 * 2 * 0.15 * LEGAL_HOURS) / 2);
  });
  it("with the majoration of the overtime hours, nothing for the executives", () => {
    close(bonus({ field: "coefficient", level: "200", years: 15, overtime: 10 }), 5.265 * 2 * 0.15 * (LEGAL_HOURS + 12.5));
    assert.equal(bonus({ field: "coefficient", level: "660", years: 15, executive: true }), 0);
  });
});

describe("0787: 3 to 15 times the base point, a year (article 5.1.2)", async () => {
  for (const [version, previous, point] of [["2024.2", "2024.1", 127.83], ["2026.5", "2026.4", 131.54]] as const) {
    const { bonus, replaces } = await load("0787-experts-comptables", version, "experts-comptables");
    replaces(previous, "KALIARTI000029786934");
    it(`${version}: a twelfth a month, whatever the hours of a full time`, () => {
      for (const [years, times] of [[2, 0], [3, 3], [6, 6], [9, 9], [12, 12], [15, 15], [30, 15]] as const) {
        close(bonus({ field: "coefficient", level: "220", years }), (times * point) / 12, `${years}`);
      }
      close(bonus({ field: "coefficient", level: "220", years: 9, overtime: 10 }), (9 * point) / 12);
      close(bonus({ field: "coefficient", level: "220", years: 9, weeklyHours: 28 }), ((9 * point) / 12) * 0.8);
      close(bonus({ field: "coefficient", level: "500", years: 9, executive: true }), (9 * point) / 12);
    });
  }
});

describe("1388: 1 % of the hierarchical minimum a year of seniority, up to 20 % (article 405)", async () => {
  const { bonus, replaces } = await load("1388-industrie-petrole", "2026.3", "industrie pétrole");
  replaces("2026.2", "KALIARTI000020406810");
  // Coefficient 215: 215 × 9.9749 € + (880 - 215) × 0.2517 €.
  const minimum = 2311.98;
  it("from 1 to 20 years", () => {
    for (const years of [0, 1, 2, 3, 10, 19, 20]) close(bonus({ field: "coefficient", level: "215", years }), (minimum * years) / 100, `${years}`);
    close(bonus({ field: "coefficient", level: "215", years: 25 }), minimum * 0.2);
  });
  it("with the majoration of the overtime hours, half for a half time, nothing for the executives", () => {
    close(bonus({ field: "coefficient", level: "215", years: 10, overtime: 10 }), (minimum * 0.1 * (LEGAL_HOURS + 12.5)) / LEGAL_HOURS);
    close(bonus({ field: "coefficient", level: "215", years: 10, weeklyHours: 17.5 }), minimum * 0.05);
    assert.equal(bonus({ field: "coefficient", level: "400", years: 10, executive: true }), 0);
  });
});
