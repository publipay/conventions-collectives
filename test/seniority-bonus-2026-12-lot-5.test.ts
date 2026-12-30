// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

/**
 * The seniority bonuses of seven agreements added on 24 December 2026 (fourth lot of the survey: a
 * base of the branch other than the employee's minimum), from the texts read on Légifrance that day,
 * and the salaries of 3224 on 1 June 2026. The rates and the amounts of the bases are copied from
 * the texts, not from the rules.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { close, LEGAL_HOURS, load, STEPS } from "./seniority-bonus.ts";

type Steps = readonly (readonly [years: number, rate: number])[];

/** Every year from 0 to 40 with the value of the last step reached. */
function everyYear(steps: Steps, check: (years: number, value: number) => void) {
  for (let years = 0; years <= 40; years++) {
    check(years, steps.filter(([from]) => years >= from).at(-1)?.[1] ?? 0);
  }
}
const FIVE_STEPS: Steps = STEPS.map((years) => [years, years] as const);
const yearly = (last: number): Steps => Array.from({ length: last }, (_, index) => [index + 1, index + 1] as const);

describe("0158: article 5 of the accord of 10 September 2019", async () => {
  for (const [version, previous, point, article] of [
    ["2025.2", "2025.1", 6.6, "KALIARTI000051447607"],
    ["2026.3", "2026.2", 6.7, "KALIARTI000054825950"],
  ] as const) {
    const { bonus, replaces } = await load("0158-industries-bois", version, "industries du bois");
    replaces(previous, article);
    const at = (level: string, years: number, more = {}) => bonus({ field: "classification", level, years, ...more });
    it(`${version}: a point of ${point} € a civil year, 15 at most, the same for every classification`, () => {
      for (const [level, executive] of [["ouvrier 1 AB", false], ["ACT 6.1", false], ["AM 2.2", false], ["C 4", true]] as const) {
        everyYear(yearly(15), (years, points) => close(at(level, years, { executive }), points * point, `${level} at ${years}`));
      }
    });
    it(`${version}: is prorated for a part time, without the overtime hours`, () => {
      close(at("ACT 6.1", 10, { weeklyHours: 28 }), 10 * point * 0.8);
      close(at("ACT 6.1", 10, { overtime: 10 }), 10 * point);
    });
  }
});

describe("1480: articles 23 and 24", async () => {
  // Groups 1, 4 and 8 of the press agencies: avenants n° 4 and n° 5.
  for (const [version, previous, grid] of [
    ["2025.4", "2025.3", { 1: 1905.12, 4: 2506.54, 8: 3612.64 }],
    ["2026.4", "2026.3", { 1: 1962.27, 8: 3648.77 }],
  ] as const) {
    const { bonus, replaces } = await load("1480-journalistes", version, "journalistes");
    replaces(previous, "KALIARTI000005786618");
    const at = (level: string, company: number, profession: number, more: { others?: Record<string, string>; weeklyHours?: number; overtime?: number } = {}) =>
      bonus({ field: "groupe", level, years: company, ...more, others: { "ancienneté dans la profession": `${profession} années`, ...more.others } });
    const PROFESSION: Steps = [[5, 3], [10, 6], [15, 9], [20, 11]];
    const COMPANY: Steps = [[5, 2], [10, 4], [15, 6], [20, 9]];
    it(`${version}: adds the rate of the profession and the rate of the company`, () => {
      for (const [level, minimum] of Object.entries(grid)) {
        everyYear(PROFESSION, (years, rate) => close(at(level, 0, years), (minimum * rate) / 100, `${level}, profession ${years}`));
        everyYear(COMPANY, (years, rate) => close(at(level, years, 0), (minimum * rate) / 100, `${level}, company ${years}`));
        // As the accord of 7 November 2008 sums them: 5, 10, 15 and 20 %.
        everyYear([[5, 5], [10, 10], [15, 15], [20, 20]], (years, rate) => close(at(level, years, years), (minimum * rate) / 100));
      }
      close(at("8", 5, 20), grid[8] * 0.13);
    });
    it(`${version}: is prorated for a part time, without the overtime hours`, () => {
      close(at("1", 10, 10, { weeklyHours: 28 }), grid[1] * 0.1 * 0.8);
      close(at("1", 10, 10, { overtime: 10 }), grid[1] * 0.1);
    });
    it(`${version}: none for the other forms of press, whose scales are not described`, () => {
      assert.equal(at("1", 20, 20, { others: { "forme de presse": "'autres formes de presse'" } }), 0);
    });
  }
});

describe("1671: article 9.6, with the point of the agreement (avenant n° 54)", async () => {
  const POINTS: Steps = [[3, 2], [6, 4], [9, 6], [12, 8], [15, 10], [18, 12], [21, 14], [24, 16], [27, 20]];
  for (const [version, previous, point] of [["2025.2", "2025.1", 67.78], ["2026.5", "2026.2", 67.78], ["2026.6", "2026.4", 68.8]] as const) {
    const { bonus, replaces } = await load("1671-maisons-etudiants", version, "maisons d'étudiants");
    replaces(previous, "KALIARTI000036571582");
    // The class is a number.
    const at = (level: string, years: number, more = {}) => bonus({ field: "classe", level: "", years, others: { classe: level }, ...more });
    it(`${version}: the points of the table, a twelfth of ${point} € each, for every class`, () => {
      for (const level of ["1", "10", "20"]) everyYear(POINTS, (years, points) => close(at(level, years), (points * point) / 12, `${level} at ${years}`));
      // The examples of the article: 2 points at 4 years, 6 points at 10 years.
      close(at("5", 4), (2 * point) / 12);
      close(at("5", 10), (6 * point) / 12);
    });
    it(`${version}: is prorated for a part time, without the overtime hours`, () => {
      close(at("5", 10, { weeklyHours: 28 }), ((6 * point) / 12) * 0.8);
      close(at("5", 10, { overtime: 10 }), (6 * point) / 12);
    });
  }
});

describe("1794: article 8.1 of annexe IV", async () => {
  const { bonus, replaces } = await load("1794-institutions-retraite-complementaire", "2025.2", "institutions de retraite complémentaire");
  replaces("2025.1", "KALIARTI000019324816");
  const at = (level: string, years: number, more = {}) => bonus({ field: "classe", level, years, ...more });
  it("1 % of the minimum of the class 1A a year, within the limit of the class", () => {
    for (const [last, classes] of [
      [20, ["1A", "1B", "1C", "2A", "2B", "2C", "2D", "3A", "3B", "3C", "3D"]],
      [15, ["4A", "4B", "4C", "4D", "5A", "5B", "5C", "5D"]],
      [10, ["6A", "6B", "6C", "6D", "7B", "7C", "7D"]],
    ] as const) {
      for (const level of classes) everyYear(yearly(last), (years, rate) => close(at(level, years), 18.03 * rate, `${level} at ${years}`));
    }
  });
  it("nothing for the class 8", () => {
    for (const level of ["8C", "8D"]) assert.equal(at(level, 20, { executive: true }), 0, level);
  });
  it("is prorated for a part time, without the overtime hours", () => {
    close(at("3B", 10, { weeklyHours: 28 }), 180.3 * 0.8);
    close(at("3B", 10, { overtime: 10 }), 180.3);
  });
});

describe("3109: article 6.2.2, on the scale of the bonuses of avenant n° 31", async () => {
  const { bonus, replaces } = await load("3109-industries-alimentaires-diverses", "2026.2", "industries alimentaires diverses");
  replaces("2026.1", "KALIARTI000046529997");
  const SCALE: Record<string, number> = {
    "N1-E1": 970.63, "N1-E2": 1028.97, "N1-E3": 1082.02,
    "N2-E1": 1140.36, "N2-E2": 1150.97, "N2-E3": 1156.27,
    "N3-E1": 1177.49, "N3-E2": 1182.79, "N3-E3": 1198.7,
    "N4-E1": 1214.62, "N4-E2": 1326, "N5-E1": 1432.08, "N5-E2": 1543.46,
    "N6-E1": 1649.54, "N6-E2": 1766.23,
  };
  const at = (level: string, years: number, more = {}) => bonus({ field: "position", level, years, ...more });
  it("3 to 15 % of the scale of the position", () => {
    assert.equal(Object.keys(SCALE).length, 15);
    for (const [level, base] of Object.entries(SCALE)) {
      everyYear(FIVE_STEPS, (years, rate) => close(at(level, years), (base * rate) / 100, `${level} at ${years}`));
    }
  });
  it("nothing for the executives, levels 7 to 9", () => {
    for (const level of ["N7-E1", "N7-E2", "N8-E1", "N8-E2", "N9-E1"]) assert.equal(at(level, 15, { executive: true }), 0, level);
  });
  it("follows the hours, the overtime ones with their majoration", () => {
    close(at("N2-E1", 9, { weeklyHours: 28 }), 1140.36 * 0.09 * 0.8);
    close(at("N2-E1", 9, { overtime: 10 }), (1140.36 * 0.09 * (LEGAL_HOURS + 12.5)) / LEGAL_HOURS);
  });
});

describe("3224: article 10.5, and avenant n° 13", async () => {
  const slug = "3224-distribution-commerce-gros-papiers-cartons";
  const value = "distribution commerce gros papiers cartons";
  const before = await load(slug, "2025.2", value);
  before.replaces("2025.1", "KALIARTI000036232083");
  const after = await load(slug, "2026.1", value);
  for (const [version, { bonus }, base] of [["2025.2", before, 1811.8], ["2026.1", after, 1879.02]] as const) {
    const at = (level: string, years: number, more = {}) => bonus({ field: "niveau et échelon", level, years, ...more });
    it(`${version}: 3 to 15 % of the minimum of the level I.1, whatever the level`, () => {
      for (const level of ["I.1", "I.2", "II.1", "II.2", "III.1", "III.2", "III.3", "IV.1", "IV.2", "IV.3"]) {
        everyYear(FIVE_STEPS, (years, rate) => close(at(level, years), (base * rate) / 100, `${level} at ${years}`));
      }
      for (const level of ["V.1", "V.2", "V.3"]) assert.equal(at(level, 15, { executive: true }), 0, level);
    });
    it(`${version}: every hour at the normal rate`, () => {
      close(at("II.1", 6, { weeklyHours: 28 }), base * 0.06 * 0.8);
      close(at("II.1", 6, { weeklyHours: 28, additional: 5 }), (base * 0.06 * (LEGAL_HOURS * 0.8 + 5)) / LEGAL_HOURS);
      close(at("II.1", 6, { overtime: 10 }), (base * 0.06 * (LEGAL_HOURS + 10)) / LEGAL_HOURS);
    });
  }
  it("2026.1: the salaries and yearly guarantees of avenant n° 13, on 1 June 2026", () => {
    const GRID: Record<string, readonly [number, number]> = {
      "I.1": [1879.02, 23570.17], "I.2": [1889.02, 23694.97],
      "II.1": [1917.02, 24044.41], "II.2": [1939.02, 24318.97],
      "III.1": [1969.02, 24693.37], "III.2": [2029.02, 25442.17], "III.3": [2071.02, 25966.33],
      "IV.1": [2118.02, 26432.89], "IV.2": [2203.02, 27493.69], "IV.3": [2277.02, 28417.21],
      "V.1": [2789.02, 35476.33], "V.2": [3840.02, 48845.05], "V.3": [4584.02, 58308.73],
    };
    for (const [level, [month, year]] of Object.entries(GRID)) {
      const read = (rule: string, more = {}) => after.bonus({ field: "niveau et échelon", level, years: 0, ...more }, rule);
      close(read("salaire minimum conventionnel"), month, level);
      close(read("salaire minimum annuel conventionnel"), year, level);
      close(read("salaire minimum conventionnel", { weeklyHours: 17.5 }), month / 2, level);
    }
  });
});

describe("3238: article 41, on the base of avenant n° 23", async () => {
  const { bonus, replaces } = await load("3238-production-transformation-papiers-cartons", "2026.3", "production transformation papiers cartons");
  replaces("2026.2", "KALIARTI000054254144");
  const at = (level: string, years: number, more = {}) => bonus({ field: "coefficient", level, years, ...more });
  it("3 to 15 % of 616.10 € for the coefficient 100", () => {
    for (const level of [125, 130, 135, 140, 150, 160, 170, 185, 195, 215, 235, 260, 285, 315, 350]) {
      everyYear(FIVE_STEPS, (years, rate) => close(at(String(level), years), (6.161 * level * rate) / 100, `${level} at ${years}`));
    }
    // The example of the text: 23.10 € for the coefficient 125 at 3 years.
    close(at("125", 3), 23.1);
  });
  it("nothing for the executives", () => assert.equal(at("350", 15, { executive: true }), 0));
  it("is prorated for a part time, without the overtime hours", () => {
    close(at("185", 9, { weeklyHours: 28 }), 6.161 * 185 * 0.09 * 0.8);
    close(at("185", 9, { overtime: 10 }), 6.161 * 185 * 0.09);
  });
});
