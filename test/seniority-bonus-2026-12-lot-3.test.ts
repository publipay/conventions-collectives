// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

/**
 * The seniority bonuses of eleven agreements added on 24 December 2026 (second lot of the survey),
 * from the texts read on Légifrance that day. The rates and the amounts of the bases are copied from
 * the texts, not from the rules.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { close, LEGAL_HOURS, load, STEPS } from "./seniority-bonus.ts";

type Steps = readonly (readonly [years: number, rate: number])[];

/** Every year from 0 to 40 with the rate of the last step reached. */
function everyYear(steps: Steps, check: (years: number, rate: number) => void) {
  for (let years = 0; years <= 40; years++) {
    check(years, steps.filter(([from]) => years >= from).at(-1)?.[1] ?? 0);
  }
}
const FIVE_STEPS: Steps = STEPS.map((years) => [years, years] as const);
/** 3 % after 3 years, 1 % more each year, up to `last` years. */
const yearly = (last: number): Steps => Array.from({ length: last - 2 }, (_, index) => [index + 3, index + 3] as const);
/** The minimum wage of December 2026: 12.51 € an hour, 35 hours a week. */
const SMIC = 12.51 * LEGAL_HOURS;

describe("0043: article 28", async () => {
  const { bonus, replaces } = await load("0043-import-export", "2026.2", "import-export");
  replaces("2026.1", "KALIARTI000046118920");
  const supervisors: Steps = [[2, 2], [4, 4], [6, 6], [8, 8], [10, 10], [12, 12], [14, 14], [15, 15]];
  it("2 to 20 % of the minimum of the employees, up to 20 years", () => {
    for (const [level, minimum] of [["E1", 1879], ["E8", 2065]] as const) {
      everyYear([...supervisors, [17, 17], [20, 20]], (years, rate) => close(bonus({ field: "coefficient", level, years }), (minimum * rate) / 100, `${level} at ${years}`));
    }
  });
  it("2 to 15 % for the supervisors and the executives below C15", () => {
    for (const [level, minimum] of [["M9", 2104], ["M12", 2724], ["C13", 2666], ["C14", 2906]] as const) {
      everyYear(supervisors, (years, rate) => close(bonus({ field: "coefficient", level, years, executive: level.startsWith("C") }), (minimum * rate) / 100, `${level} at ${years}`));
    }
  });
  it("nothing from C15", () => {
    for (const level of ["C15", "C16", "C17", "C18", "C19", "C20"]) assert.equal(bonus({ field: "coefficient", level, years: 20, executive: true }), 0, level);
  });
  it("is prorated for a part time, without the overtime hours", () => {
    close(bonus({ field: "coefficient", level: "E6", years: 10, weeklyHours: 28 }), 193.5 * 0.8);
    close(bonus({ field: "coefficient", level: "E6", years: 10, overtime: 10 }), 193.5);
  });
});

describe("0086: articles 18 and 36", async () => {
  for (const [version, previous, employee, technician] of [["2025.6", "2025.5", 1842, 2252], ["2026.2", "2026.1", 1870, 2279]] as const) {
    const { bonus, replaces } = await load("0086-publicite", version, "publicité");
    replaces(previous, "KALIARTI000005857286");
    it(`${version}: 3 % after 3 years, 1 % more each year, 15 % at most`, () => {
      everyYear(yearly(15), (years, rate) => {
        close(bonus({ field: "niveau", level: "1", years, others: { catégorie: "'employés'" } }), (employee * rate) / 100, `${years}`);
        close(bonus({ field: "niveau", level: "4", years, others: { catégorie: "'techniciens'" } }), (technician * rate) / 100, `${years}`);
      });
    });
    it(`${version}: nothing for the executives, prorated for a part time`, () => {
      assert.equal(bonus({ field: "niveau", level: "2", years: 20, executive: true, others: { catégorie: "'cadres'" } }), 0);
      close(bonus({ field: "niveau", level: "1", years: 10, weeklyHours: 17.5, others: { catégorie: "'employés'" } }), employee * 0.05);
    });
  }
});

describe("0733: article 28", async () => {
  const { bonus, replaces } = await load("0733-detaillants-chaussures", "2026.3", "détaillants chaussures");
  replaces("2026.2", "KALIARTI000031755901");
  const at = (level: string, years: number, more = {}) =>
    bonus({ field: "ancienneté", level: `${years}`, years, others: { niveau: level }, ...more });
  it("3 to 15 % of the minimum, executives included", () => {
    for (const [level, minimum] of [["5", 2033], ["6", 2407], ["9", 4302]] as const) {
      everyYear(FIVE_STEPS, (years, rate) => close(at(level, years, { executive: level === "9" }), (minimum * rate) / 100, `${level} at ${years}`));
    }
  });
  it("of the minimum wage when the minimum is below it, on the day of the pay", () => {
    for (const level of ["1", "2", "3"]) close(at(level, 6), SMIC * 0.06, level);
    close(at("1", 6, { date: "01/10/2026" }), 12.31 * LEGAL_HOURS * 0.06);
  });
  it("is prorated for a part time, without the overtime hours, nothing out of the grid", () => {
    close(at("5", 9, { weeklyHours: 28 }), 2033 * 0.09 * 0.8);
    close(at("5", 9, { overtime: 10 }), 2033 * 0.09);
    assert.equal(at("12", 9), 0);
  });
});

describe("0993: article 33", async () => {
  const { bonus, replaces } = await load("0993-prothesistes-dentaires", "2026.4", "prothésistes dentaires");
  replaces("2026.3", "KALIARTI000049612068");
  it("1 % after 2 years, 1 % more each year, 20 % at most", () => {
    for (const [level, minimum] of [["personnel-service", 1892], ["PHQ2", 2522], ["chef-laboratoire", 3300]] as const) {
      for (let years = 0; years <= 40; years++) {
        close(bonus({ field: "niveau", level, years }), (minimum * (years < 2 ? 0 : Math.min(years - 1, 20))) / 100, `${level} at ${years}`);
      }
    }
  });
  it("follows the hours of the contract alone", () => {
    close(bonus({ field: "niveau", level: "TQ3", years: 11, weeklyHours: 28 }), 224.6 * 0.8);
    close(bonus({ field: "niveau", level: "TQ3", years: 11, overtime: 10 }), 224.6);
    close(bonus({ field: "niveau", level: "TQ3", years: 11, weeklyHours: 28, additional: 7 }), 224.6 * 0.8);
  });
});

describe("1621: article J.3", async () => {
  for (const [version, previous, scale] of [
    ["2025.3", "2025.2", undefined],
    ["2026.2", "2026.1", { 135: 1912.51, 220: 2362.17, 800: 7178.9 }],
  ] as const) {
    const { bonus, replaces } = await load("1621-repartition-pharmaceutique", version, "répartition pharmaceutique");
    replaces(previous, "KALIARTI000005788560");
    it(`${version}: 3 % after 3 years, 1 % more each year, 15 % at most, for every employee`, () => {
      for (const level of ["135", "220", "800"]) {
        const minimum = scale?.[level as "135"] ?? bonus({ field: "coefficient", level, years: 0 }, "salaire minimum conventionnel");
        assert.ok(minimum > 1800);
        everyYear(yearly(15), (years, rate) => close(bonus({ field: "coefficient", level, years, executive: level === "800" }), (minimum * rate) / 100, `${level} at ${years}`));
      }
    });
    it(`${version}: in proportion to the hours, with the overtime majoration`, () => {
      const full = bonus({ field: "coefficient", level: "220", years: 10 });
      close(bonus({ field: "coefficient", level: "220", years: 10, weeklyHours: 28 }), full * 0.8);
      close(bonus({ field: "coefficient", level: "220", years: 10, overtime: 10 }), (full * (LEGAL_HOURS + 12.5)) / LEGAL_HOURS);
    });
  }
});

describe("1686: article 24", async () => {
  const { bonus, replaces } = await load("1686-commerces-services-audiovisuel", "2026.4", "audiovisuel électronique équipement ménager");
  replaces("2026.3", "KALIARTI000005852048");
  const steps: Steps = [[3, 3], [5, 5], [7, 7], [9, 9], [11, 11], [13, 13], [15, 15]];
  it("3 to 15 % of the minimum, on the odd years, within the one of level IV.1", () => {
    for (const [level, base] of [["I.1", 1827.03], ["III.3", 2106.23], ["IV.1", 2171.24], ["IV.2", 2171.24], ["IV.3", 2171.24]] as const) {
      everyYear(steps, (years, rate) => close(bonus({ field: "niveau", level, years }), (base * rate) / 100, `${level} at ${years}`));
    }
  });
  it("nothing for the executives", () => {
    for (const level of ["C1", "C2", "C3", "C4"]) assert.equal(bonus({ field: "niveau", level, years: 20, executive: true }), 0, level);
  });
  it("is prorated for a part time, without the overtime hours", () => {
    close(bonus({ field: "niveau", level: "III.1", years: 7, weeklyHours: 28 }), 2015.67 * 0.07 * 0.8);
    close(bonus({ field: "niveau", level: "III.1", years: 7, overtime: 10 }), 2015.67 * 0.07);
  });
});

describe("1880: article 32", async () => {
  const { bonus, replaces } = await load("1880-commerce-ameublement", "2026.3", "commerce de l'ameublement");
  replaces("2026.2", "KALIARTI000021245175");
  it("3, 4, 5, 6, 9, 12 and 15 % of the minimum, but for the executives", () => {
    for (const [level, minimum] of [["1", 1830], ["4.2", 1986], ["7.1", 2725]] as const) {
      everyYear([[3, 3], [4, 4], [5, 5], [6, 6], [9, 9], [12, 12], [15, 15]], (years, rate) =>
        close(bonus({ field: "niveau", level, years }), (minimum * rate) / 100, `${level} at ${years}`));
      assert.equal(bonus({ field: "niveau", level, years: 20, executive: true }), 0);
    }
  });
  it("follows the hours worked of a part time, never beyond the legal working time", () => {
    close(bonus({ field: "niveau", level: "4.2", years: 6, weeklyHours: 17.5 }), 1986 * 0.03);
    close(bonus({ field: "niveau", level: "4.2", years: 6, weeklyHours: 17.5, additional: 7 }), (1986 * 0.06 * (LEGAL_HOURS / 2 + 7)) / LEGAL_HOURS);
    close(bonus({ field: "niveau", level: "4.2", years: 6, overtime: 10 }), 1986 * 0.06);
  });
});

describe("2272: article 5.3.2", async () => {
  const steps: Steps = [[2, 2], ...FIVE_STEPS];
  for (const [version, previous, scale] of [
    ["2026.6", "2026.4", undefined],
    ["2026.7", "2026.5", { 170: 1885.36, 260: 2269.43, 320: 2547.35 }],
  ] as const) {
    const { bonus, replaces } = await load("2272-assainissement-maintenance-industrielle", version, "assainissement et maintenance industrielle");
    replaces(previous, "KALIARTI000048226652");
    it(`${version}: 2 to 15 % of the minimum, levels I to IV`, () => {
      for (const level of ["170", "260", "320"]) {
        const minimum = scale?.[level as "170"] ?? bonus({ field: "coefficient", level, years: 0 }, "grille mensuelle");
        assert.ok(minimum > 1800);
        everyYear(steps, (years, rate) => close(bonus({ field: "coefficient", level, years }), (minimum * rate) / 100, `${level} at ${years}`));
      }
    });
    it(`${version}: nothing from level V, prorated for a part time`, () => {
      for (const level of ["430", "500", "580", "760"]) assert.equal(bonus({ field: "coefficient", level, years: 20 }), 0, level);
      const full = bonus({ field: "coefficient", level: "260", years: 12 });
      close(bonus({ field: "coefficient", level: "260", years: 12, weeklyHours: 28 }), full * 0.8);
      close(bonus({ field: "coefficient", level: "260", years: 12, overtime: 10 }), full);
    });
  }
});

describe("3168: article 24 and its annex", async () => {
  const { bonus, replaces } = await load("3168-professions-photographie", "2024.3", "photographie");
  replaces("2024.2", "KALIARTI000027751261");
  const steps: Steps = [[3, 2], [4, 2.5], [5, 3.5], [6, 4], [7, 4.5], [8, 5], [9, 5.5], [10, 6.5], [11, 7], [12, 7.5], [13, 8], [14, 9], [15, 10]];
  it("2 to 10 % of the minimum, at least the minimum wage", () => {
    for (const [level, base] of [["150", SMIC], ["185", SMIC], ["195", 1944], ["275", 2752]] as const) {
      everyYear(steps, (years, rate) => close(bonus({ field: "coefficient", level, years }), (base * rate) / 100, `${level} at ${years}`));
    }
  });
  it("nothing for the executives, prorated for a part time", () => {
    assert.equal(bonus({ field: "coefficient", level: "320", years: 20, executive: true }), 0);
    close(bonus({ field: "coefficient", level: "275", years: 15, weeklyHours: 28 }), 275.2 * 0.8);
    close(bonus({ field: "coefficient", level: "275", years: 15, overtime: 10 }), 275.2);
  });
});

describe("3236: article 32", async () => {
  for (const [version, previous, scale] of [
    ["2025.3", "2025.2", undefined],
    ["2026.2", "2026.1", { "I.1": 1867.02, "VI.2": 2507.61 }],
  ] as const) {
    const { bonus, replaces } = await load("3236-industrie-services-nautiques", version, "industrie services nautiques");
    replaces(previous, "KALIARTI000043146006");
    it(`${version}: 3 to 15 % of the minimum, but for level VII`, () => {
      for (const level of ["I.1", "VI.2"] as const) {
        const minimum = scale?.[level] ?? bonus({ field: "niveau et échelon", level, years: 0 }, "grille");
        assert.ok(minimum > 1800);
        everyYear(FIVE_STEPS, (years, rate) => close(bonus({ field: "niveau et échelon", level, years }), (minimum * rate) / 100, `${level} at ${years}`));
      }
      for (const level of ["VII.1", "VII.2", "VII.3", "VII.4"]) assert.equal(bonus({ field: "niveau et échelon", level, years: 20, executive: true }), 0, level);
    });
    it(`${version}: in proportion to the hours, with the overtime majoration`, () => {
      const full = bonus({ field: "niveau et échelon", level: "V.1", years: 9 });
      close(bonus({ field: "niveau et échelon", level: "V.1", years: 9, weeklyHours: 28 }), full * 0.8);
      close(bonus({ field: "niveau et échelon", level: "V.1", years: 9, overtime: 10 }), (full * (LEGAL_HOURS + 12.5)) / LEGAL_HOURS);
    });
  }
});

describe("3245: article 12.3.2", async () => {
  const { bonus, replaces } = await load("3245-operateurs-voyages-guides", "2025.2", "opérateurs voyages et guides");
  replaces("2025.1", "KALIARTI000046076495");
  it("3 % after 3 years, 1 % more each year, up to 20 years, groups A to G", () => {
    for (const [level, minimum] of [["A", 1819.82], ["D", 1998.21], ["G", 3075.5]] as const) {
      everyYear(yearly(20), (years, rate) => close(bonus({ field: "groupe", level, years, executive: level === "G" }), (minimum * rate) / 100, `${level} at ${years}`));
    }
  });
  it("is prorated for a part time, without the overtime hours", () => {
    close(bonus({ field: "groupe", level: "D", years: 10, weeklyHours: 28 }), 199.821 * 0.8);
    close(bonus({ field: "groupe", level: "D", years: 10, overtime: 10 }), 199.821);
  });
});
