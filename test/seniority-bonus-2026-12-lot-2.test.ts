// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

/**
 * The seniority bonuses, and the minimums that grow with the seniority, added on 24 December 2026
 * from the texts read on Légifrance that day. The rates and the amounts of the bases are copied from
 * the texts, not from the rules.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { close, LEGAL_HOURS, load, STEPS } from "./seniority-bonus.ts";

/** Every year from 0 to 40 with the rate of the last step reached. */
function everyYear(steps: readonly (readonly [years: number, rate: number])[], check: (years: number, rate: number) => void) {
  for (let years = 0; years <= 40; years++) {
    check(years, steps.filter(([from]) => years >= from).at(-1)?.[1] ?? 0);
  }
}
const FIVE_STEPS = STEPS.map((years) => [years, years] as const);

describe("3043: bonus of experience, article 4.7.6", async () => {
  const { bonus, replaces } = await load("3043-entreprises-proprete", "2026.7", "propreté");
  replaces("2026.6", "KALIARTI000054488535");
  const query = { field: "niveau", seniority: "expérience professionnelle reconnue", seniorityUnit: "an" };
  const steps = [[4, 2], [6, 3], [8, 4], [10, 5], [15, 5.5], [20, 6], [25, 7]] as const;
  it("2 to 7 % of the hierarchical minimum after 4 to 25 years, every classification", () => {
    everyYear(steps, (years, rate) => {
      close(bonus({ ...query, level: "ASP-A", years }, "prime d'expérience"), (12.52 * 151.67 * rate) / 100, `${years}`);
      close(bonus({ ...query, level: "CA1", years, executive: true }, "prime d'expérience"), (3279.71 * rate) / 100, `${years}`);
    });
  });
  it("takes the seniority, with the one taken over, for the experience by default", () => {
    everyYear(steps, (years, rate) => {
      close(bonus({ ...query, seniority: "ancienneté", level: "ASP-A", years }, "prime d'expérience"), (12.52 * 151.67 * rate) / 100, `${years}`);
    });
  });
  it("is prorated for a part time, and never beyond a full time", () => {
    close(bonus({ ...query, level: "ASP-A", years: 10, weeklyHours: 17.5 }, "prime d'expérience"), 12.52 * 151.67 * 0.025);
    close(bonus({ ...query, level: "ASP-A", years: 10, overtime: 10 }, "prime d'expérience"), 12.52 * 151.67 * 0.05);
  });
});

describe("1996: article 11, 3 of the general provisions", async () => {
  // The minimums of coefficients 100, 240 and 800: the guaranteed salary, then the point × 151.67 h.
  for (const [version, previous, scale] of [
    ["2025.2", "2025.1", { 100: 1802, 240: 1898.3, 800: 6327.67 }],
    ["2026.3", "2026.2", { 100: 1824, 240: 1921.24, 800: 6404.11 }],
  ] as const) {
    const { bonus, replaces } = await load("1996-pharmacie-officine", version, "pharmacie");
    replaces(previous, "KALIARTI000038014667");
    it(`${version}: 3 to 15 % of the minimum of the coefficient, executives included`, () => {
      for (const [level, minimum] of Object.entries(scale)) {
        everyYear(FIVE_STEPS, (years, rate) => close(bonus({ field: "coefficient", level, years, executive: level === "800" }), (minimum * rate) / 100, `${level} at ${years}`));
      }
    });
    it(`${version}: in proportion to the hours, without the overtime majoration`, () => {
      const full = scale[240] * 0.09;
      close(bonus({ field: "coefficient", level: "240", years: 9, weeklyHours: 28 }), full * 0.8);
      close(bonus({ field: "coefficient", level: "240", years: 9, overtime: 10 }), (full * (LEGAL_HOURS + 10)) / LEGAL_HOURS);
    });
  }
});

describe("1517: article 2 of chapter XIII", async () => {
  const { bonus, replaces } = await load("1517-commerce-detail-non-alimentaire", "2026.5", "commerce de détail non alimentaire");
  replaces("2026.4", "KALIARTI000047011097");
  it("3 to 15 % of the minimum of level 1, whatever the level from 1 to 6", () => {
    for (const level of ["1", "2", "3", "4", "5", "6"]) {
      everyYear(FIVE_STEPS, (years, rate) => close(bonus({ field: "niveau", level, years }), 18.29 * rate, `${level} at ${years}`));
    }
  });
  it("nothing from level 7", () => {
    for (const level of ["7", "8", "9", "10"]) assert.equal(bonus({ field: "niveau", level, years: 20, executive: true }), 0);
  });
  it("is prorated for a part time, without the overtime hours", () => {
    close(bonus({ field: "niveau", level: "4", years: 6, weeklyHours: 17.5 }), 1829 * 0.03);
    close(bonus({ field: "niveau", level: "4", years: 6, overtime: 10 }), 1829 * 0.06);
  });
});

describe("0044: point of the bonuses × coefficient, avenants n° 1 (article 10) and n° 2 (article 16)", async () => {
  for (const [version, previous, point, source] of [
    ["2026.7", "2026.3", 8.79, "KALIARTI000051294784"],
    ["2026.8", "2026.6", 8.9, "KALIARTI000053721362"],
  ] as const) {
    const { bonus, replaces } = await load("0044-industries-chimiques", version, "industries chimiques");
    replaces(previous, source);
    it(`${version}: ${point} € a point at 35 hours, for the coefficients below the executives'`, () => {
      for (const level of ["130", "190", "225", "325", "360"]) {
        everyYear(FIVE_STEPS, (years, rate) => close(bonus({ field: "coefficient", level, years }), (Number(level) * point * rate) / 100, `${level} at ${years}`));
      }
    });
    it(`${version}: nothing for the engineers and executives`, () => {
      for (const level of ["350", "400", "880"]) assert.equal(bonus({ field: "coefficient", level, years: 20, executive: true }), 0, level);
    });
    it(`${version}: in proportion to the hours, with the overtime majoration`, () => {
      const full = 190 * point * 0.12;
      close(bonus({ field: "coefficient", level: "190", years: 12, weeklyHours: 28 }), full * 0.8);
      close(bonus({ field: "coefficient", level: "190", years: 12, overtime: 10 }), (full * (LEGAL_HOURS + 12.5)) / LEGAL_HOURS);
    });
  }
});

describe("1619: article 3.15", async () => {
  const { bonus, replaces } = await load("1619-cabinets-dentaires", "2026.3", "cabinets dentaires");
  replaces("2026.2", "KALIARTI000049692992");
  it("2 % from 2 years, 1 % more each year, 20 % at most", () => {
    for (const [level, hourly] of [["aide-dentaire", 12.56], ["prothesiste-4", 22]] as const) {
      for (let years = 0; years <= 30; years++) {
        close(bonus({ field: "niveau", level, years }), (hourly * 151.67 * (years < 2 ? 0 : Math.min(years, 20))) / 100, `${level} at ${years}`);
      }
    }
  });
  it("is prorated for a part time, without the overtime hours", () => {
    close(bonus({ field: "niveau", level: "aide-dentaire", years: 10, weeklyHours: 28 }), 12.56 * 151.67 * 0.08);
    close(bonus({ field: "niveau", level: "aide-dentaire", years: 10, overtime: 10 }), 12.56 * 151.67 * 0.1);
  });
});

describe("1404: article 4.23", async () => {
  const { bonus, replaces } = await load("1404-maintenance-distribution-location", "2026.3", "maintenance distribution location");
  replaces("2026.2", "KALIARTI000026356056");
  it("5, 7, 10 and 13 % of the minimum after 5, 8, 11 and 15 years, for every employee", () => {
    for (const [level, minimum] of [["A10", 1851.43], ["B40", 2509.2], ["C60", 6044.71]] as const) {
      everyYear([[5, 5], [8, 7], [11, 10], [15, 13]], (years, rate) =>
        close(bonus({ field: "niveau", level, years, executive: level === "C60" }), (minimum * rate) / 100, `${level} at ${years}`));
    }
  });
  it("follows the working time and bears the overtime majorations", () => {
    close(bonus({ field: "niveau", level: "B40", years: 11, weeklyHours: 17.5 }), 125.46);
    close(bonus({ field: "niveau", level: "B40", years: 11, overtime: 10 }), (250.92 * (LEGAL_HOURS + 12.5)) / LEGAL_HOURS);
  });
});

describe("2149: article 3.15", async () => {
  for (const [version, previous, point] of [["2026.8", "2026.5", 18.67], ["2026.9", "2026.6", 18.9], ["2026.10", "2026.7", 19.13]] as const) {
    const { bonus, replaces } = await load("2149-activites-dechet", version, "activités du déchet");
    replaces(previous, "KALIARTI000043222872");
    it(`${version}: 2 to 16 % of the coefficient × ${point} €, levels I to IV`, () => {
      const steps = [[2, 2], [4, 4], [6, 6], [8, 8], [10, 9], [12, 10], [14, 13], [16, 15], [20, 16]] as const;
      for (const level of ["100", "118", "150", "167"]) {
        everyYear(steps, (years, rate) => close(bonus({ field: "coefficient", level, years }), (Number(level) * point * rate) / 100, `${level} at ${years}`));
      }
    });
    it(`${version}: nothing for level V`, () => {
      assert.equal(bonus({ field: "coefficient", level: "170", years: 20, executive: true }), 0);
    });
    it(`${version}: the overtime hours are paid on the salary with the bonus`, () => {
      const full = 110 * point * 0.08;
      close(bonus({ field: "coefficient", level: "110", years: 8, overtime: 10 }), (full * (LEGAL_HOURS + 12.5)) / LEGAL_HOURS);
      close(bonus({ field: "coefficient", level: "110", years: 8, weeklyHours: 28 }), full * 0.8);
    });
  }
});

describe("1534: article 42", async () => {
  const { bonus, replaces } = await load("1534-industrie-commerces-gros-viandes", "2026.4", "industrie et commerces en gros des viandes");
  replaces("2026.3", "KALIARTI000044226772");
  it("3 % after 3 years, 1 % more each year, 10 % at most", () => {
    for (const [level, minimum] of [["I.1", 1835], ["X.3", 6361]] as const) {
      for (let years = 0; years <= 30; years++) {
        close(bonus({ field: "niveau", level, years, executive: level === "X.3" }), (minimum * (years < 3 ? 0 : Math.min(years, 10))) / 100, `${level} at ${years}`);
      }
    }
  });
  it("is prorated for a part time, without the overtime hours", () => {
    close(bonus({ field: "niveau", level: "I.1", years: 10, weeklyHours: 17.5 }), 91.75);
    close(bonus({ field: "niveau", level: "I.1", years: 10, overtime: 10 }), 183.5);
  });
});

describe("0045: hierarchical minimum, 7.45 € × coefficient", async () => {
  const { bonus, replaces } = await load("0045-caoutchouc", "2025.2", "caoutchouc");
  replaces("2025.1", "KALIARTI000005836958");
  it("3 to 15 % of the hierarchical minimum, not of the guaranteed rate of the grid", () => {
    // 968.50 € for coefficient 130, whose guaranteed rate is 1,819.67 €; both are 2,011.50 € for 270.
    for (const [level, minimum] of [["130", 968.5], ["225", 1676.25], ["270", 2011.5]] as const) {
      everyYear(FIVE_STEPS, (years, rate) => close(bonus({ field: "coefficient", level, years }), (minimum * rate) / 100, `${level} at ${years}`));
    }
    assert.equal(bonus({ field: "coefficient", level: "305", years: 20, executive: true }), 0);
  });
  it("in proportion to the hours, without the overtime majoration", () => {
    close(bonus({ field: "coefficient", level: "270", years: 9, weeklyHours: 28 }), 2011.5 * 0.072);
    close(bonus({ field: "coefficient", level: "270", years: 9, overtime: 10 }), (2011.5 * 0.09 * (LEGAL_HOURS + 10)) / LEGAL_HOURS);
  });
});

describe("0176: article 24, paragraph 8", async () => {
  const { bonus, replaces } = await load("0176-industrie-pharmaceutique", "2026.3", "industrie pharmaceutique");
  replaces("2026.2", "KALIARTI000039117068");
  const months = (years: number) => ({ field: "groupe", seniority: "ancienneté en mois", seniorityUnit: "mois", years: years * 12 });
  it("3 to 18 % of the minimum of the job, groups 1 to 5", () => {
    const steps = [...FIVE_STEPS, [18, 18]] as const;
    // 1A at the grid of article 3, from 18 months.
    for (const [level, minimum] of [["1A", 1844.57], ["2C", 1977.76], ["5C", 2867.08]] as const) {
      everyYear(steps, (years, rate) => close(bonus({ ...months(years), level }), (minimum * rate) / 100, `${level} at ${years}`));
    }
  });
  it("starts on the anniversary, not a month before", () => {
    assert.equal(bonus({ ...months(3), years: 35, level: "2C" }), 0);
    close(bonus({ ...months(3), level: "2C" }), 59.33);
  });
  it("nothing from group 6", () => {
    for (const level of ["6A", "7A", "11"]) assert.equal(bonus({ ...months(20), level, executive: true }), 0, level);
  });
  it("in proportion to the hours, with the overtime majoration", () => {
    close(bonus({ ...months(12), level: "2C", weeklyHours: 28 }), 1977.76 * 0.096);
    close(bonus({ ...months(12), level: "2C", overtime: 10 }), (1977.76 * 0.12 * (LEGAL_HOURS + 12.5)) / LEGAL_HOURS);
  });
});

describe("3097: minimum by experience in the company, article VI.3 of title IV", async () => {
  const { bonus, replaces } = await load("3097-production-cinematographique", "2026.3", "production cinématographique");
  replaces("2026.2", "KALIARTI000046956240");
  const others = (level: number) => ({ field: "niveau", level: "", others: { niveau: `${level}` } });
  // Minimum with the complements, and basic minimum that the seniority increases (annexe IV.A).
  const grid = [[2, 3029.73, 2779.57], [3, 2430.49, 2229.81], [4, 2113.53, 1939.02], [5, 1948.56, 1838.26], [6, 1855.85, 1801.8]] as const;
  it("4, 7, 11 and 15 % of the basic minimum after 3, 6, 9 and 12 years, over the minimum", () => {
    for (const [level, minimum, basic] of grid) {
      everyYear([[3, 4], [6, 7], [9, 11], [12, 15]], (years, rate) =>
        close(bonus({ ...others(level), years }, "salaire minimum conventionnel"), minimum + (basic * rate) / 100, `${level} at ${years}`));
    }
  });
  it("is prorated for a part time, and 0 outside the grid", () => {
    close(bonus({ ...others(4), years: 12, weeklyHours: 17.5 }, "salaire minimum conventionnel"), (2113.53 + 290.85) / 2);
    assert.equal(bonus({ ...others(7), years: 12 }, "salaire minimum conventionnel"), 0);
  });
});

describe("2264: homes for the elderly, article 73.1 bis of the annex of 10 December 2002", async () => {
  const { bonus, replaces } = await load("2264-hospitalisation-privee", "2023.6", "hospitalisation privée");
  replaces("2023.5", "KALIARTI000028455484");
  const elderly = { secteur: "'établissement pour personnes âgées'" };
  const minimum = (level: string, years: number, others?: Record<string, string>, weeklyHours?: number) =>
    bonus({ field: "coefficient", level, years, others, weeklyHours }, "salaire minimum conventionnel");
  it("changes nothing in the health establishments, whatever the seniority", () => {
    for (const [level, amount] of [["176", 1729.36], ["242", 1761.36], ["243", 1764.18], ["300", 2178]] as const) {
      for (const years of [0, 10, 35]) close(minimum(level, years), amount, `${level} at ${years}`);
    }
  });
  it("coefficient × 7.26 €, 1 % more each year, 35 % at most", () => {
    for (let years = 0; years <= 40; years++) close(minimum("300", years, elderly), 21.78 * (100 + Math.min(years, 35)), `${years}`);
    // The seniority as a plain number, as an application may give it.
    close(minimum("300", 0, { ...elderly, ancienneté: "10" }), 2395.8);
  });
  it("adds the increase of the coefficient's salary to the SMIC when that salary is below it", () => {
    // SMIC of 1 December 2026: 12.51 € an hour. Coefficient 236: 1,713.36 €, 171.34 € at 10 years.
    const smic = 12.51 * LEGAL_HOURS;
    close(minimum("236", 0, elderly), smic);
    close(minimum("236", 10, elderly), smic + 171.336);
    close(minimum("236", 10, elderly, 17.5), (smic + 171.336) / 2);
  });
  it("keeps the coefficients below 176 outside the grid, and the annual guarantee to the health establishments", () => {
    assert.equal(minimum("175", 10, elderly), 0);
    assert.equal(bonus({ field: "coefficient", level: "236", years: 0, others: elderly }, "salaire minimum annuel conventionnel"), 0);
    assert.ok(bonus({ field: "coefficient", level: "236", years: 0 }, "salaire minimum annuel conventionnel") > 20000);
  });
});
