// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

/**
 * The seniority bonuses of seven agreements added on 24 December 2026 (fifth lot of the survey:
 * amounts set by the texts, not a percentage of a wage), from the texts read on Légifrance that day.
 * The amounts are copied from the texts, not from the rules.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { close, LEGAL_HOURS, load, STEPS } from "./seniority-bonus.ts";

type Steps = readonly (readonly [years: number, amount: number])[];

/** Every year from 0 to 40 with the amount of the last step reached. */
function everyYear(steps: Steps, check: (years: number, amount: number) => void) {
  for (let years = 0; years <= 40; years++) {
    check(years, steps.filter(([from]) => years >= from).at(-1)?.[1] ?? 0);
  }
}
const steps = (years: readonly number[], amounts: readonly number[]): Steps => {
  assert.equal(years.length, amounts.length);
  return years.map((from, index) => [from, amounts[index]!] as const);
};

describe("0112: article 6.6 and annexe I quater (avenant n° 12 of 22 January 2026)", async () => {
  const { bonus, replaces } = await load("0112-industrie-laitiere", "2026.4", "industrie laitière");
  replaces("2026.3", "KALITEXT000054261919");
  const at = (level: string, years: number, more = {}) => bonus({ field: "niveau", level, years, ...more });
  const NON_EXECUTIVES = {
    1: [42.09, 84.19, 126.28, 168.38, 210.47],
    2: [43.33, 86.66, 128.76, 172.09, 214.19],
    3: [44.57, 87.9, 132.47, 175.81, 220.38],
    4: [45.81, 91.62, 137.43, 183.23, 229.04],
    5: [48.28, 96.57, 144.85, 193.14, 241.42],
    6: [52, 104, 156, 208, 259.99],
    7: [58.19, 116.38, 173.33, 232.76, 289.71],
    8: [66.86, 132.47, 198.09, 263.71, 329.33],
  };
  const EXECUTIVES = {
    "9.1": [73.05, 108.95, 146.09, 183.23, 220.38, 257.52, 294.66, 331.8, 368.94],
    "9.2": [73.05, 108.95, 146.09, 183.23, 220.38, 257.52, 294.66, 331.8, 368.94],
    "10": [102.76, 153.52, 205.52, 256.28, 308.28, 359.04, 411.04, 461.8, 513.8],
    "11": [122.57, 184.47, 246.38, 308.28, 370.18, 430.85, 492.75, 554.65, 616.56],
    "12": [143.62, 215.42, 287.23, 359.04, 430.85, 502.66, 574.46, 646.27, 719.32],
  };
  it("the amounts of the levels 1 to 8, the same for every step of a level", () => {
    for (const [level, amounts] of Object.entries(NON_EXECUTIVES)) {
      // The level 1 has two steps, the others three.
      for (const step of level === "1" ? [1, 2] : [1, 2, 3]) {
        everyYear(steps(STEPS, amounts), (years, amount) => close(at(`${level}.${step}`, years), amount, `${level}.${step} at ${years}`));
      }
    }
  });
  it("the amounts of the executives, every year from 2 to 10", () => {
    for (const [level, amounts] of Object.entries(EXECUTIVES)) {
      everyYear(steps([2, 3, 4, 5, 6, 7, 8, 9, 10], amounts), (years, amount) => close(at(level, years, { executive: true }), amount, `${level} at ${years}`));
    }
  });
  it("is prorated for a part time, without the overtime hours, and none outside the grid", () => {
    close(at("7.2", 9, { weeklyHours: 28 }), 173.33 * 0.8);
    close(at("7.2", 9, { overtime: 10 }), 173.33);
    assert.equal(at("13.1", 9), 0);
  });
});

describe("0500: article 22 and annexe B (avenant n° 37 B of 26 November 2024)", async () => {
  const YEARS = [3, 6, 9, 12, 15, 18, 21];
  const SCALE: [levels: string[], amounts: number[]][] = [
    [["E-IA", "E-IB"], [30.03, 53.98, 77.93, 101.9, 125.85, 149.81, 173.76]],
    [["E-IIA", "E-IIB"], [31.07, 56.04, 81.04, 106.03, 131.02, 156, 180.98]],
    [["E-IIIA", "E-IIIB"], [31.22, 56.37, 81.53, 106.67, 131.82, 156.97, 182.12]],
    [["E-IVA", "E-IVB"], [31.57, 57.07, 82.57, 108.06, 133.56, 159.06, 184.55]],
    [["E-VA", "E-VB"], [34.25, 62.41, 90.57, 118.75, 146.9, 175.07, 203.23]],
    [["AM-VIA", "AM-VIB", "AM-VIC"], [41.18, 76.27, 111.38, 146.49, 181.58, 216.68, 251.78]],
    [["AM-VII"], [46.51, 86.96, 127.41, 167.86, 208.3, 248.75, 289.2]],
  ];
  for (const [version, previous] of [["2024.3", "2024.2"], ["2026.3", "2026.2"]] as const) {
    const { bonus, replaces } = await load("0500-commerces-gros-habillement", version, "commerces de gros habillement");
    replaces(previous, "KALITEXT000051190929");
    const at = (level: string, years: number, more = {}) => bonus({ field: "classification", level, years, ...more });
    it(`${version}: the amounts of the levels I to VII, none for the executives`, () => {
      for (const [levels, amounts] of SCALE) {
        for (const level of levels) everyYear(steps(YEARS, amounts), (years, amount) => close(at(level, years), amount, `${level} at ${years}`));
      }
      for (const level of ["C-IA", "C-III"]) assert.equal(at(level, 21, { executive: true }), 0);
    });
    it(`${version}: is prorated for a part time, without the overtime hours`, () => {
      close(at("E-IIA", 10, { weeklyHours: 28 }), 81.04 * 0.8);
      close(at("E-IIA", 10, { overtime: 10 }), 81.04);
    });
  }
});

describe("1487: article 37 (avenant n° 35 of 2 March 2017)", async () => {
  const { bonus, replaces } = await load("1487-commerce-detail-horlogerie-bijouterie", "2026.4", "commerce de détail horlogerie bijouterie");
  replaces("2026.3", "KALIARTI000036529082");
  const at = (level: string, years: number, more = {}) => bonus({ field: "niveau", level, years, ...more });
  it("25 to 100 € after 3 to 18 years, the same for every level, none for the executives", () => {
    for (const level of ["A", "E", "J"]) {
      everyYear([[3, 25], [6, 40], [9, 55], [12, 65], [15, 85], [18, 100]], (years, amount) => close(at(level, years), amount, `${level} at ${years}`));
      assert.equal(at(level, 18, { executive: true }), 0);
    }
  });
  it("is prorated for a part time, without the overtime hours", () => {
    close(at("C", 10, { weeklyHours: 28 }), 55 * 0.8);
    close(at("C", 10, { overtime: 10 }), 55);
  });
});

describe("1539: article 6.3 and the accord of 21 March 2012, article 3", async () => {
  const { bonus, replaces } = await load("1539-bureau-numerique", "2025.4", "bureau et numérique");
  replaces("2025.3", "KALITEXT000026167488");
  const at = (level: string, years: number, more = {}) => bonus({ field: "niveau", level, years, ...more });
  it("24 to 80 € after 3 to 15 years for the levels A1 to B3, none for the executives C1 to C4", () => {
    for (const level of ["A1", "A2", "A3", "A4", "A5", "B1", "B2", "B3"]) {
      everyYear(steps(STEPS, [24, 42, 50, 65, 80]), (years, amount) => close(at(level, years), amount, `${level} at ${years}`));
    }
    for (const level of ["C1", "C2", "C3", "C4"]) assert.equal(at(level, 20, { executive: true }), 0);
  });
  it("is prorated for a part time, without the overtime hours", () => {
    close(at("B1", 10, { weeklyHours: 28 }), 50 * 0.8);
    close(at("B1", 10, { overtime: 10 }), 50);
  });
});

describe("1558: articles O 18 and E 18, annexe III of the avenant of 29 September 2015", async () => {
  const YEARS = [3, 6, 9, 10, 11, 12, 13, 14, 15];
  // The first and the last column of every line, and three whole lines.
  const EDGES: Record<string, [number, number]> = {
    "NA-E1": [21.42, 107.1], "NA-E2": [22.47, 112.35], "NB-E1": [23.52, 117.6], "NB-E2": [24.47, 122.35], "NB-E3": [25.42, 127.1],
    "NC-E1": [26.37, 131.85], "NC-E2": [27.32, 136.6], "NC-E3": [28.27, 141.35], "NC-E4": [29.22, 146.1], "ND-E1": [32.99, 164.95],
    "ND-E2": [36.75, 183.75], "ND-E3": [40.52, 202.6], "ND-E4": [44.28, 221.4], "NE-E1": [45.19, 225.95], "NE-E2": [46.13, 230.65],
    "NE-E3": [47.07, 235.35], "NE-E4": [48.02, 240.1], "NF-E1": [48.96, 244.8], "NF-E2": [49.9, 249.5], "NF-E3": [50.84, 254.2],
  };
  const LINES: Record<string, number[]> = {
    "NA-E1": [21.42, 42.84, 64.26, 71.4, 78.54, 85.68, 92.82, 99.96, 107.1],
    "NB-E2": [24.47, 48.94, 73.41, 81.57, 89.72, 97.88, 106.04, 114.19, 122.35],
    "NF-E3": [50.84, 101.68, 152.52, 169.47, 186.41, 203.36, 220.31, 237.25, 254.2],
  };
  for (const [version, previous] of [["2025.3", "2025.2"], ["2026.3", "2026.1"], ["2026.4", "2026.2"]] as const) {
    const { bonus, replaces } = await load("1558-industries-ceramiques", version, "industries céramiques");
    replaces(previous, "KALITEXT000031915546");
    const at = (level: string, years: number, more = {}) => bonus({ field: "classification", level, years, ...more });
    it(`${version}: the amounts of the scale, none for the executives`, () => {
      for (const [level, [first, last]] of Object.entries(EDGES)) {
        assert.equal(at(level, 2), 0);
        close(at(level, 3), first, level);
        close(at(level, 15), last, level);
        close(at(level, 30), last, level);
      }
      for (const [level, amounts] of Object.entries(LINES)) {
        everyYear(steps(YEARS, amounts), (years, amount) => close(at(level, years), amount, `${level} at ${years}`));
      }
      for (const level of ["NG-E1", "J"]) assert.equal(at(level, 15, { executive: true }), 0);
    });
    it(`${version}: follows the hours of the month, the overtime hours without their majoration`, () => {
      close(at("NB-E2", 9, { weeklyHours: 28 }), 73.41 * 0.8);
      close(at("NB-E2", 9, { overtime: 10 }), 73.41 * (1 + 10 / LEGAL_HOURS));
      close(at("NB-E2", 9, { weeklyHours: 28, additional: 5 }), 73.41 * (0.8 + 5 / LEGAL_HOURS));
    });
  }
});

describe("2728: article 9.208 and annexe IV (avenant n° 16 of 11 June 2025)", async () => {
  const { bonus, replaces } = await load("2728-sucreries", "2026.3", "sucreries");
  replaces("2026.2", "KALITEXT000052283663");
  const at = (level: string, years: number, more = {}) => bonus({ field: "classe", level, years, ...more });
  // The amounts are a year's.
  const SCALE: Record<string, number[]> = {
    "1A": [453, 905, 1361, 1815, 2270],
    "1B": [472, 951, 1426, 1902, 2380],
    "2A": [494, 993, 1493, 1990, 2488],
    "2B": [517, 1036, 1557, 2077, 2596],
    "3A": [541, 1081, 1623, 2164, 2706],
    "3B": [561, 1122, 1688, 2250, 2816],
    "4A": [581, 1166, 1752, 2339, 2924],
    "4B": [604, 1210, 1818, 2425, 3033],
    "5A": [619, 1239, 1865, 2484, 3106],
    "5B": [654, 1305, 1965, 2621, 3275],
    "6A": [687, 1373, 2067, 2756, 3445],
    "6B": [720, 1441, 2167, 2889, 3613],
    "7A": [753, 1507, 2270, 3027, 3785],
    "7B": [788, 1576, 2370, 3163, 3953],
  };
  it("a twelfth of the yearly amount of the class, none for the classes 8 to 10", () => {
    for (const [level, amounts] of Object.entries(SCALE)) {
      everyYear(steps(STEPS, amounts), (years, amount) => close(at(level, years), amount / 12, `${level} at ${years}`));
    }
    for (const level of ["8", "9", "10"]) assert.equal(at(level, 15), 0);
  });
  it("is prorated for a part time, without the overtime hours", () => {
    close(at("4A", 6, { weeklyHours: 28 }), (1166 / 12) * 0.8);
    close(at("4A", 6, { overtime: 10 }), 1166 / 12);
  });
});

describe("3251: article 38 of the agreement of 3 October 2023", async () => {
  for (const [version, previous] of [["2025.2", "2025.1"], ["2026.2", "2026.1"]] as const) {
    const { bonus, replaces } = await load("3251-bijouterie-joaillerie-horlogerie", version, "bijouterie joaillerie orfèvrerie horlogerie");
    replaces(previous, "KALIARTI000048974531");
    const at = (level: string, years: number, more = {}) => bonus({ field: "classification", level, years, ...more });
    it(`${version}: 39 € at 3 years to 195 € at 15 years, none for the executives`, () => {
      const amounts = [39, 52, 65, 78, 91, 104, 117, 130, 143, 156, 169, 182, 195];
      for (const level of ["1.1", "4.3"]) {
        everyYear(steps(amounts.map((_, index) => index + 3), amounts), (years, amount) => close(at(level, years), amount, `${level} at ${years}`));
      }
      assert.equal(at("6.1", 15, { executive: true }), 0);
    });
    it(`${version}: is prorated for a part time, without the overtime hours`, () => {
      close(at("2.1", 10, { weeklyHours: 28 }), 130 * 0.8);
      close(at("2.1", 10, { overtime: 10 }), 130);
    });
  }
});
