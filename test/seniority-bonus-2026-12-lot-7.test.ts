// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

/**
 * The seniority bonuses of fourteen agreements added on 24 December 2026 (sixth lot of the survey: a
 * rate of the actual salary, or of the wage of the coefficient for 1182), from the texts read on
 * Légifrance that day. The rates are copied from the texts, not from the rules.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { close, load } from "./seniority-bonus.ts";

type Rates = readonly (readonly [years: number, percent: number])[];

/** Every year from 0 to 45 with the rate of the last step reached. */
function everyYear(rates: Rates, check: (years: number, rate: number) => void) {
  for (let years = 0; years <= 45; years++) check(years, (rates.filter(([from]) => years >= from).at(-1)?.[1] ?? 0) / 100);
}
const rates = (years: readonly number[], percents: readonly number[]): Rates => {
  assert.equal(years.length, percents.length);
  return years.map((from, index) => [from, percents[index]!] as const);
};
/** The hourly rate of 35 hours a week over 52 weeks, and 25 % for the first eight hours of overtime. */
const overtimePay = (salary: number, hours: number) => (salary / ((35 * 52) / 12)) * hours * 1.25;

describe("0292: article 14 of the avenant « Collaborateurs » (accord of 28 June 2011)", async () => {
  const { bonus, replaces } = await load("0292-plasturgie", "2026.4", "plasturgie");
  replaces("2026.3", "KALIARTI000024774034");
  const at = (level: string, years: number, more = {}) => bonus({ field: "coefficient", level, years, ...more });
  it("0,80 % a year of the base salary, by steps of 3, 6, 9, 12 and 15 years, to the coefficient 830", () => {
    for (const level of ["700", "750", "800", "830"]) {
      everyYear(rates([3, 6, 9, 12, 15], [2.4, 4.8, 7.2, 9.6, 12]), (years, rate) => close(at(level, years, { salary: 2500 }), 2500 * rate, `${level} at ${years}`));
    }
  });
  it("counts no overtime, and gives none to the executives (900 to 940)", () => {
    close(at("710", 9, { salary: 2500, overtime: 10 }), 180);
    for (const level of ["900", "910", "920", "930", "940"]) assert.equal(at(level, 15), 0);
  });
});

describe("0998: article 26", async () => {
  for (const [version, previous] of [["2025.2", "2025.1"], ["2026.2", "2026.1"]] as const) {
    const { bonus, replaces } = await load("0998-exploitation-equipements-thermiques", version, "exploitation équipements thermiques");
    replaces(previous, "KALIARTI000028719452");
    const at = (level: string, years: number, more = {}, rule?: string) => bonus({ field: "niveau", level, years, ...more }, rule);
    it(`${version}: 1,5, 2,5, 3,5 and 5 % after 3, 5, 7 and 10 years, for every level`, () => {
      for (const level of ["1", "5", "9"]) {
        everyYear(rates([3, 5, 7, 10], [1.5, 2.5, 3.5, 5]), (years, rate) => close(at(level, years, { salary: 2800 }), 2800 * rate, `${level} at ${years}`));
      }
    });
    it(`${version}: the overtime of the contract counts, the application leaves the month's out`, () => {
      // 39 hours a week: 17.33 hours a month at 125 %.
      const hours = (4 * 52) / 12;
      close(at("4", 10, { salary: 2800, overtime: hours }), (2800 + overtimePay(2800, hours)) * 0.05);
      assert.equal(at("4", 10, {}, "heures du mois dans la prime d'ancienneté"), false);
    });
  }
});

describe("1147: article 14", async () => {
  const { bonus, replaces } = await load("1147-cabinets-medicaux", "2024.4", "cabinets médicaux");
  replaces("2024.3", "KALIARTI000005856074");
  const at = (level: string, years: number, more = {}) => bonus({ field: "niveau", level, years, ...more });
  it("4 to 20 % of the base salary, for every position", () => {
    for (const level of ["4", "10", "16"]) {
      everyYear(rates([3, 6, 9, 12, 15, 18, 20], [4, 7, 10, 13, 16, 18, 20]), (years, rate) => close(at(level, years, { salary: 2300 }), 2300 * rate, `${level} at ${years}`));
    }
    close(at("8", 6, { salary: 1200, weeklyHours: 17.5, additional: 8 }), 84);
  });
});

describe("1182: article 40 (avenant of 11 March 2015)", async () => {
  // The value of the point of each accord: 11,88 €, 11,94 € then 12,14 €.
  for (const [version, previous, point] of [["2025.3", "2025.2", 11.88], ["2026.3", "2026.1", 11.94], ["2026.4", "2026.2", 12.14]] as const) {
    const { bonus, replaces } = await load("1182-ports-plaisance", version, "ports de plaisance");
    replaces(previous, "KALITEXT000030778527");
    const at = (level: string, years: number, more = {}) => bonus({ field: "coefficient", level, years, ...more });
    it(`${version}: 1,5 % every two years, 21 % at most, of the coefficient times the point`, () => {
      for (let years = 0; years <= 45; years++) {
        const rate = Math.min(Math.floor(years / 2) * 1.5, 21) / 100;
        close(at("225", years, { salary: 4000 }), 225 * point * rate, `at ${years}`);
      }
      close(at("605", 28, { salary: 9000 }), 605 * point * 0.21);
      close(at("225", 10, { salary: 2000, weeklyHours: 28, additional: 5 }), 225 * point * 0.8 * 0.075);
    });
  }
});

describe("1396: article 31 (accord n° 117), annexe A article 9 and annexe B article 8", async () => {
  const { bonus, replaces } = await load("1396-industries-produits-alimentaires-elabores", "2026.2", "industries de produits alimentaires élaborés");
  replaces("2026.1", "KALIARTI000049445266");
  const at = (level: string, years: number, more = {}) => bonus({ field: "coefficient", level, years, ...more });
  const RATES = rates([3, 6, 9, 12, 15], [3, 6, 9, 12, 15]);
  // The monthly ceiling of 2026: 4 005 €.
  const CEILING = 4005;
  it("3 to 15 % of the salary, for every category", () => {
    for (const level of ["120", "195", "205", "345", "350", "700"]) {
      everyYear(RATES, (years, rate) => close(at(level, years, { salary: 3000 }), 3000 * rate, `${level} at ${years}`));
    }
  });
  it("counts the overtime with its majoration, and the additional hours", () => {
    close(at("150", 6, { salary: 2000, overtime: 10 }), (2000 + overtimePay(2000, 10)) * 0.06);
    // 5 hours at 110 %, within a tenth of 28 hours a week.
    close(at("150", 6, { salary: 1600, weeklyHours: 28, additional: 5 }), (1600 + (1600 / ((28 * 52) / 12)) * 5 * 1.1) * 0.06);
  });
  it("half of the rate above the ceiling, for the supervisors and the executives only", () => {
    close(at("205", 9, { salary: 5000 }), CEILING * 0.09 + (5000 - CEILING) * 0.045);
    close(at("400", 15, { salary: 7000 }), CEILING * 0.15 + (7000 - CEILING) * 0.075);
    close(at("195", 15, { salary: 5000 }), 750);
    close(at("205", 15, { salary: CEILING }), CEILING * 0.15);
  });
});

/** A rate of the base salary alone, the same for every level. */
function rateOfBaseSalary(
  agreement: string,
  value: string,
  field: string,
  levels: readonly string[],
  versions: readonly (readonly [version: string, previous: string])[],
  text: string,
  steps: Rates,
) {
  return Promise.all(
    versions.map(async ([version, previous]) => {
      const { bonus, replaces } = await load(agreement, version, value);
      replaces(previous, text);
      it(`${version}: the rates of the text, for every level`, () => {
        for (const level of levels) {
          everyYear(steps, (years, rate) => close(bonus({ field, level, years, salary: 2600 }), 2600 * rate, `${level} at ${years}`));
        }
      });
      it(`${version}: neither overtime nor additional hours`, () => {
        const top = steps.at(-1)!;
        close(bonus({ field, level: levels[0]!, years: top[0], salary: 2600, overtime: 12 }), 26 * top[1]);
        close(bonus({ field, level: levels[0]!, years: top[0], salary: 1500, weeklyHours: 20, additional: 6 }), 15 * top[1]);
      });
      return bonus;
    }),
  );
}
const yearly = (first: number, last: number, start: number, step: number): Rates =>
  Array.from({ length: last - first + 1 }, (_, index) => [first + index, start + step * index] as const);

describe("1909: article 20, 3 % at 3 years then 1 % a year to 20 %", async () => {
  await rateOfBaseSalary("1909-organismes-tourisme", "organismes de tourisme", "niveau", ["1.1/1.2", "2.1", "3.3"], [["2026.7", "2026.6"]], "KALIARTI000005821771", yearly(3, 20, 3, 1));
});

describe("2021: article 10.2.4, 2 % every two years to 10 %", async () => {
  await rateOfBaseSalary("2021-golf", "golf", "groupe", ["1", "4", "7"], [["2026.5", "2026.4"]], "KALIARTI000054108488", rates([2, 4, 6, 8, 10], [2, 4, 6, 8, 10]));
});

describe("2150: article 27, 0,6 % a year at the same coefficient, by periods of three years", async () => {
  const [bonus] = await rateOfBaseSalary("2150-personnels-hlm", "personnels hlm", "coefficient", ["G1", "G6"], [["2026.3", "2026.2"]], "KALIARTI000035831598", rates([3, 6, 9, 12, 15, 18], [1.8, 3.6, 5.4, 7.2, 9, 10.8]));
  it("none for G7 to G9", () => {
    for (const level of ["G7", "G8", "G9"]) assert.equal(bonus!({ field: "coefficient", level, years: 18 }), 0);
  });
});

describe("2494: article 40, 3 % at 3 years then 1 % a year to 15 %", async () => {
  await rateOfBaseSalary("2494-cooperation-maritime", "coopération maritime", "niveau et échelon", ["1.1", "5", "7.B", "9"], [["2026.3", "2026.2"]], "KALIARTI000026277449", yearly(3, 15, 3, 1));
});

describe("3217: article 13 (avenant of 6 December 2023)", async () => {
  for (const [version, previous] of [["2025.2", "2025.1"], ["2026.2", "2026.1"]] as const) {
    const { bonus, replaces } = await load("3217-branche-ferroviaire", version, "branche ferroviaire");
    replaces(previous, "KALIARTI000049350583");
    const at = (level: number, years: number, more = {}) => bonus({ field: "classe", level: "", years, salary: 2600, ...more, others: { classe: `${level}` } });
    it(`${version}: 1,8 % every three years to 33 years for the classes 1 to 6, half of it for 7 and 8, none for 9`, () => {
      for (let years = 0; years <= 45; years++) {
        const periods = Math.min(Math.floor(years / 3), 11);
        for (const level of [1, 2, 3, 4, 5, 6]) close(at(level, years), 26 * 1.8 * periods, `${level} at ${years}`);
        for (const level of [7, 8]) close(at(level, years), 26 * 0.9 * periods, `${level} at ${years}`);
        assert.equal(at(9, years), 0);
      }
      close(at(1, 33), 2600 * 0.198);
      close(at(8, 33), 2600 * 0.099);
    });
    it(`${version}: without the overtime, and none for an apprenticeship or a professionalisation contract`, () => {
      close(at(2, 9, { overtime: 10 }), 2600 * 0.054);
      assert.equal(at(2, 9, { contract: "apprentissage" }), 0);
      assert.equal(at(2, 9, { contract: "professionnalisation" }), 0);
    });
  }
});

describe("3228: article 26", async () => {
  for (const [version, previous] of [["2025.2", "2025.1"], ["2026.2", "2026.1"]] as const) {
    const { bonus, replaces } = await load("3228-groupement-armateurs-passages-eau", version, "groupement armateurs passages eau");
    replaces(previous, "KALIARTI000037975948");
    it(`${version}: 0,3 % a year of the base salary, 37,5 years at most`, () => {
      for (let years = 0; years <= 45; years++) {
        close(bonus({ field: "fonction", level: "matelots matelots légers", years, salary: 2000 }), 2000 * 0.003 * Math.min(years, 37.5), `at ${years}`);
      }
      close(bonus({ field: "fonction", level: "maîtres pont et machine", years: 45, salary: 2400, overtime: 10 }), 270);
    });
  }
});

describe("3233: article II.2.5", async () => {
  for (const [version, previous] of [["2026.5", "2026.3"], ["2026.6", "2026.4"]] as const) {
    const { bonus, replaces } = await load("3233-industrie-fabrication-ciments", version, "industrie de la fabrication des ciments");
    replaces(previous, "KALIARTI000041685893");
    const at = (level: string, category: string, years: number, more = {}) => bonus({ field: "coefficient", level, years, ...more, others: { catégorie: `'${category}'` } });
    it(`${version}: 3 to 18 % of the actual base salary, for the workers and ETDAM`, () => {
      everyYear(rates([3, 6, 9, 12, 15, 18], [3, 6, 9, 12, 15, 18]), (years, rate) => close(at("190", "ouvriers et ETAM", years, { salary: 2700, overtime: 5 }), 2700 * rate, `at ${years}`));
    });
    it(`${version}: none for the engineers and executives`, () => assert.equal(at("310", "ingénieurs et cadres", 18), 0));
  }
});

describe("3253: article 60", async () => {
  const OTHERS = "autres éléments de la rémunération brute";
  for (const [version, previous] of [["2025.4", "2025.3"], ["2026.6", "2026.4"], ["2026.7", "2026.5"]] as const) {
    const { bonus, replaces } = await load("3253-cabinets-avocats-salaries", version, "cabinets d'avocats salariés");
    replaces(previous, "KALIARTI000050220218");
    const at = (level: string, years: number, more: Record<string, unknown> = {}, rule?: string) =>
      bonus({ field: "coefficient", level, years, ...more, others: { "date de calcul": "01/12/2026", ...(more["others"] as Record<string, string>) } }, rule);
    it(`${version}: 3 % from 3 years, 6 % at 6, then 1 % a year to 15 %`, () => {
      everyYear([[3, 3], [6, 6], [7, 7], [8, 8], [9, 9], [10, 10], [11, 11], [12, 12], [13, 13], [14, 14], [15, 15]], (years, rate) =>
        close(at("240", years, { salary: 2200 }), 2200 * rate, `at ${years}`));
    });
    it(`${version}: of the gross pay of the month, 1,5 time the minimum at most`, () => {
      close(at("240", 10, { salary: 2200, overtime: 10 }), (2200 + overtimePay(2200, 10)) * 0.1);
      close(at("240", 10, { salary: 2200, others: { [OTHERS]: "300 €/mois" } }), 250);
      const minimum = at("240", 10, {}, "salaire minimum conventionnel");
      assert.ok(minimum > 1900 && minimum < 2000);
      close(at("240", 10, { salary: 5000 }), minimum * 0.15);
      close(at("240", 10, { salary: 2800, others: { [OTHERS]: "900 €/mois" } }), minimum * 0.15);
      close(at("240", 10, { salary: 2500, weeklyHours: 17.5 }), minimum * 0.5 * 0.15);
    });
  }
  it("the minimum of the accord n° 1 of 26 June 2026 for the coefficient 240: 1 978,25 €", async () => {
    const { bonus } = await load("3253-cabinets-avocats-salaries", "2026.7", "cabinets d'avocats salariés");
    close(bonus({ field: "coefficient", level: "240", years: 15, salary: 4000, others: { "date de calcul": "01/12/2026" } }), 1978.25 * 1.5 * 0.15);
  });
});

describe("7024: article 7 of the territorial accord of Brittany (30 August 2023)", async () => {
  for (const [version, previous] of [["2025.4", "2025.3"], ["2026.2", "2026.1"]] as const) {
    const { bonus, replaces } = await load("7024-production-agricole-cuma", version, "production agricole et cuma");
    replaces(previous, "KALIARTI000049337629");
    const at = (department: string | undefined, years: number, more = {}) =>
      bonus({ field: "coefficient", level: "105", years, salary: 2400, ...more, ...(department && { others: { département: `'${department}'` } }) });
    it(`${version}: 1 % at 2 years, 2 % at 3, then 0,5 % a year to 8 %, in the four départements`, () => {
      const steps: Rates = [[2, 1], [3, 2], [4, 2.5], [5, 3], [6, 3.5], [7, 4], [8, 4.5], [9, 5], [10, 5.5], [11, 6], [12, 6.5], [13, 7], [14, 7.5], [15, 8]];
      for (const department of ["22", "29", "35", "56"]) {
        everyYear(steps, (years, rate) => close(at(department, years, { overtime: 8 }), 2400 * rate, `${department} at ${years}`));
      }
    });
    it(`${version}: none elsewhere, nor without a département`, () => {
      for (const department of ["50", "44", "32", undefined]) assert.equal(at(department, 15), 0);
    });
  }
});
