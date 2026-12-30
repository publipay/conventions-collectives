// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

/**
 * The seniority bonuses of nine agreements added on 24 December 2026 (third lot of the survey), from
 * the texts read on Légifrance that day. The rates and the amounts of the bases are copied from the
 * texts, not from the rules.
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
/** 1 % a year from `first` to `last` years. */
const yearly = (first: number, last: number): Steps => Array.from({ length: last - first + 1 }, (_, index) => [index + first, index + first] as const);
/** The hours of a full-time month with 10 hours of overtime at 125 %. */
const WITH_OVERTIME = (LEGAL_HOURS + 12.5) / LEGAL_HOURS;

describe("0275: articles 9 of annexe II and 10 of annexe III", async () => {
  const { bonus, replaces } = await load("0275-transport-aerien-personnel-sol", "2025.6", "transport aérien personnel au sol");
  replaces("2025.5", "KALIARTI000005872140");
  const at = (level: string, years: number, more = {}) => bonus({ field: "coefficient", level, years, ...more });
  it("1 % of the minimum of the coefficient a year, from the first one, 15 years at most", () => {
    for (const [level, minimum] of [["160", 1845], ["220", 1965], ["295", 2445]] as const) {
      everyYear(yearly(1, 15), (years, rate) => close(at(level, years), (minimum * rate) / 100, `${level} at ${years}`));
    }
  });
  it("nothing for the executives, from the coefficient 300", () => {
    for (const level of ["300", "360", "420", "510", "600", "750"]) assert.equal(at(level, 15, { executive: true }), 0, level);
  });
  it("is prorated for a part time, without the overtime hours", () => {
    close(at("220", 10, { weeklyHours: 28 }), 196.5 * 0.8);
    close(at("220", 10, { overtime: 10 }), 196.5);
  });
});

describe("0538: article 33", async () => {
  for (const [version, previous, first, last] of [["2026.6", "2026.4", 1840.62, 2058.19], ["2026.7", "2026.5", 1866.39, 2087.01]] as const) {
    const { bonus, replaces } = await load("0538-manutention-ferroviaire", version, "manutention ferroviaire");
    replaces(previous, "KALIARTI000045807484");
    const at = (level: string, years: number, more = {}, rule?: string) =>
      bonus({ field: "classification", level, years, seniorityUnit: "année", ...more }, rule);
    it(`${version}: 3 to 15 % of the guaranteed salary of the employees`, () => {
      for (const [level, minimum] of [["employé niveau 1", first], ["employé niveau 7", last]] as const) {
        everyYear(FIVE_STEPS, (years, rate) => close(at(level, years), (minimum * rate) / 100, `${level} at ${years}`));
      }
      close(at("employé niveau 1", 9, { weeklyHours: 28 }), first * 0.09 * 0.8);
      close(at("employé niveau 1", 9, { overtime: 10 }), first * 0.09);
    });
    it(`${version}: nothing apart for the others, whose seniority is in the grid`, () => {
      for (const level of ["ouvrier 156", "ouvrier 196", "contremaître", "chef de bordée", "chef de chantier", "chef de service"]) {
        assert.equal(at(level, 20), 0, level);
      }
      // The majorations of the supervisors, 3 % from one year to 18 % from fifteen, are in the grid.
      for (const level of ["chef de bordée", "chef de chantier", "chef de service"]) {
        const minimum = (years: number) => at(level, years, {}, "salaire minimum conventionnel");
        close(minimum(1), minimum(0) * 1.03, level, 0.02);
        close(minimum(15), minimum(0) * 1.18, level, 0.02);
      }
    });
  }
});

describe("0897: article 23", async () => {
  const { bonus, replaces } = await load("0897-services-prevention-sante-travail-interentreprises", "2026.4", "services prévention santé travail interentreprises");
  replaces("2026.3", "KALIARTI000050173203");
  const steps: Steps = [3, 6, 9, 12, 15, 18, 21, 24].map((years) => [years, years] as const);
  it("3 to 24 % of the annual minimum, a twelfth a month", () => {
    for (const [level, minimum] of [["A", 24378], ["F", 30275], ["K", 41626]] as const) {
      everyYear(steps, (years, rate) => close(bonus({ field: "classe", level, years }), (minimum * rate) / 100 / 12, `${level} at ${years}`));
    }
  });
  it("nothing for the executives, prorated for a part time", () => {
    assert.equal(bonus({ field: "classe", level: "M", years: 24, executive: true }), 0);
    close(bonus({ field: "classe", level: "F", years: 12, weeklyHours: 28 }), 302.75 * 0.8);
    close(bonus({ field: "classe", level: "F", years: 12, overtime: 10 }), 302.75);
  });
});

describe("0915: article 16", async () => {
  const { bonus, replaces } = await load("0915-societes-expertises-evaluations", "2026.4", "sociétés d'expertises et d'évaluations");
  replaces("2026.3", "KALIARTI000051361139");
  it("2.5 to 10 % of a twelfth of the annual minimum for the levels 1 to 5", () => {
    for (const [level, minimum] of [["N 1", 23831], ["N 3", 24463], ["N 5", 27039]] as const) {
      everyYear([[3, 2.5], [10, 5], [15, 7.5], [20, 10]], (years, rate) => close(bonus({ field: "niveau", level, years }), (minimum * rate) / 100 / 12, `${level} at ${years}`));
    }
  });
  it("nothing for the executives, prorated for a part time", () => {
    for (const level of ["N 6", "N 7", "N 8", "N 9", "N 10"]) assert.equal(bonus({ field: "niveau", level, years: 20, executive: true }), 0, level);
    close(bonus({ field: "niveau", level: "N 5", years: 20, weeklyHours: 28 }), 225.325 * 0.8);
    close(bonus({ field: "niveau", level: "N 5", years: 20, overtime: 10 }), 225.325);
  });
});

describe("1555: article 16.2", async () => {
  for (const [version, previous, scale] of [
    ["2026.3", "2026.1", { "I.1": 1835, "II.2": 2232.1, "II.7": 2942.22 }],
    ["2026.4", "2026.2", { "I.1": 1875, "II.2": 2280.76, "II.7": 3006.36 }],
  ] as const) {
    const { bonus, replaces } = await load("1555-produits-pharmaceutiques", version, "produits pharmaceutiques");
    replaces(previous, "KALIARTI000037768279");
    it(`${version}: 3 % after 3 years, 1 % more each year, 15 % at most`, () => {
      for (const [level, minimum] of Object.entries(scale)) {
        everyYear(yearly(3, 15), (years, rate) => close(bonus({ field: "niveau", level, years }), (minimum * rate) / 100, `${level} at ${years}`));
      }
    });
    it(`${version}: nothing for the executives, whose guarantee is annual`, () => {
      for (const level of ["III.1", "III.10"]) assert.equal(bonus({ field: "niveau", level, years: 15, executive: true }), 0, level);
    });
    it(`${version}: in proportion to the hours, with the overtime majoration`, () => {
      const full = scale["II.2"] * 0.1;
      close(bonus({ field: "niveau", level: "II.2", years: 10, weeklyHours: 28 }), full * 0.8);
      close(bonus({ field: "niveau", level: "II.2", years: 10, overtime: 10 }), full * WITH_OVERTIME);
    });
  }
});

describe("1589: annexe II, point 2", async () => {
  for (const [version, previous, first, last] of [["2024.2", "2024.1", 1806.39, 2059.68], ["2026.3", "2026.1", 1830.66, 2083.95], ["2026.4", "2026.2", 1867.06, 2124.9]] as const) {
    const { bonus, replaces } = await load("1589-mareyeurs-expediteurs", version, "mareyeurs expéditeurs");
    replaces(previous, "KALIARTI000035744677");
    it(`${version}: 1 to 10 % of the minimum of the levels I to VI`, () => {
      for (const [level, minimum] of [["I", first], ["VI", last]] as const) {
        everyYear([[1, 1], [3, 3], [6, 4], [9, 6], [12, 8], [15, 10]], (years, rate) => close(bonus({ field: "niveau", level, years }), (minimum * rate) / 100, `${level} at ${years}`));
      }
    });
    it(`${version}: nothing for the executives, prorated for a part time, without the overtime hours`, () => {
      for (const level of ["VII", "VIII"]) assert.equal(bonus({ field: "niveau", level, years: 15, executive: true }), 0, level);
      close(bonus({ field: "niveau", level: "VI", years: 15, weeklyHours: 28 }), last * 0.1 * 0.8);
      close(bonus({ field: "niveau", level: "VI", years: 15, overtime: 10 }), last * 0.1);
    });
  }
});

describe("1672: article 35, « prime d'expérience »", async () => {
  const { bonus, replaces } = await load("1672-societes-assurances", "2026.7", "sociétés assurances");
  replaces("2026.6", "KALIARTI000005792023");
  it("1 % of the annual minimum a year from the third one, up to the limit of the class, a twelfth a month", () => {
    for (const [level, minimum, limit] of [["1", 22680, 20], ["2", 24120, 15], ["3", 25580, 10], ["4", 30140, 5]] as const) {
      everyYear(yearly(3, limit), (years, rate) => close(bonus({ field: "niveau", level, years }), (minimum * rate) / 100 / 12, `${level} at ${years}`));
    }
  });
  it("nothing for the executives, prorated for a part time", () => {
    for (const level of ["5", "6", "7"]) assert.equal(bonus({ field: "niveau", level, years: 20, executive: true }), 0, level);
    close(bonus({ field: "niveau", level: "1", years: 20, weeklyHours: 28 }), 378 * 0.8);
    close(bonus({ field: "niveau", level: "1", years: 20, overtime: 10 }), 378);
  });
});

describe("1821: articles 4 of annexe I and 6 of annexe II", async () => {
  const { bonus, replaces } = await load("1821-cristal-verre-vitrail", "2026.4", "cristal verre vitrail");
  replaces("2026.3", "KALIARTI000054438150");
  const at = (level: string, years: number, more = {}, rule?: string) => bonus({ field: "coefficient", level, years, ...more }, rule);
  it("the « salaire minimum professionnel » of article 3 is about 151.67 times the hourly one", () => {
    const hourly = { 115: 4.87, 125: 5.3, 135: 5.72, 145: 6.14, 155: 6.57, 160: 6.78, 175: 7.41, 190: 8.05, 205: 8.68, 220: 9.32, 230: 9.75, 245: 10.39, 260: 11.02, 275: 11.66, 290: 12.29, 295: 12.5, 315: 13.35, 330: 13.98, 345: 14.62, 385: 16.31, 440: 18.64, 490: 20.76, 550: 23.3, 660: 27.97, 770: 32.62, 880: 37.29 };
    for (const [level, amount] of Object.entries(hourly)) {
      // The published amounts come from hourly ones with more decimals.
      close(at(level, 0, {}, "salaire minimum professionnel"), amount * 151.67, level, 1);
    }
  });
  it("3 to 15 % of it, then the rates of 20 and 25 years, which rise until 2028", () => {
    for (const [date, twenty, twentyFive] of [["01/02/2026", 15.3, 16.3], ["01/12/2026", 15.3, 16.3], ["01/01/2027", 15.6, 16.6], ["01/12/2027", 15.6, 16.6], ["01/01/2028", 16, 17], ["01/06/2029", 16, 17]] as const) {
      for (const [level, base] of [["115", 738.59], ["245", 1575.14], ["290", 1864.35]] as const) {
        everyYear([...FIVE_STEPS, [20, twenty], [25, twentyFive]], (years, rate) => close(at(level, years, { date }), (base * rate) / 100, `${level} at ${years} in ${date}`));
      }
    }
  });
  it("nothing for the executives, nor for the stained glass companies of annexe B", () => {
    assert.equal(at("440", 20, { executive: true }), 0);
    assert.equal(at("245", 20, { others: { "annexe B vitrail exclue": "oui" } }), 0);
  });
  it("in proportion to the hours, with the overtime majoration", () => {
    const full = 1575.14 * 0.09;
    close(at("245", 9, { weeklyHours: 28 }), full * 0.8);
    close(at("245", 9, { overtime: 10 }), full * WITH_OVERTIME);
  });
});

describe("3250: article 42", async () => {
  // 214 points at the reference value, the others at 8.19 €.
  for (const [version, previous, reference] of [["2025.3", "2025.2", 8.65], ["2026.3", "2026.2", 8.87]] as const) {
    const { bonus, replaces } = await load("3250-commissaires-justice", version, "commissaires de justice et sociétés de ventes volontaires");
    replaces(previous, "KALIARTI000047212514");
    const minimum = (points: number) => 214 * reference + (points - 214) * 8.19;
    it(`${version}: 3 % for each three years in the profession, 15 % at most, for every employee`, () => {
      for (const [level, points] of [["I-214", 214], ["II-296", 296], ["III-470", 470]] as const) {
        everyYear(FIVE_STEPS, (years, rate) => close(bonus({ field: "classification", level, years, executive: points === 470 }), (minimum(points) * rate) / 100, `${level} at ${years}`));
      }
    });
    it(`${version}: follows the hours of the contract alone`, () => {
      close(bonus({ field: "classification", level: "II-296", years: 9, weeklyHours: 28 }), minimum(296) * 0.09 * 0.8);
      close(bonus({ field: "classification", level: "II-296", years: 9, overtime: 10 }), minimum(296) * 0.09);
    });
  }
});
