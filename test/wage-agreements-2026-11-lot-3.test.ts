// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

// The 2026 wage agreements of the third lot (first part), read through the Légifrance API on
// 26 November 2026. The amounts are copied from the texts, not from the rules.

type Version = NonNullable<(typeof COMPILED_VERSIONS)[string]>[number];

async function load(agreement: string, version: string, value: string) {
  const found = COMPILED_VERSIONS[agreement]?.find((entry) => entry.version === version);
  assert.ok(found, `${agreement} ${version} is compiled`);
  const rules: Record<string, Rule> = { ...modeleSocial };
  const choice = rules["paie . convention collective"] as Rule & { "une possibilité": string[] };
  if (!choice["une possibilité"].includes(value)) {
    rules["paie . convention collective"] = {
      ...choice,
      "une possibilité": [...choice["une possibilité"], value],
    } as Rule;
  }
  Object.assign(rules, await found.loadRules());
  const engine = new Engine(rules, { logger: { log() {}, warn() {}, error() {} } });
  const namespace = `paie . convention collective . ${value}`;
  return {
    version: found as Version,
    namespace,
    set(situation: Record<string, string>, quota = "100%") {
      engine.setSituation({
        "paie . convention collective": `'${value}'`,
        "paie . contrat . temps de travail . quotité": quota,
        ...situation,
      });
    },
    value(rule: string) {
      return engine.evaluate(`${namespace} . ${rule}`).nodeValue;
    },
  };
}

function metadata(version: Version, validFrom: string, extension: string | undefined, text: string, kalitext: string) {
  it(`is effective from ${validFrom}${extension ? `, extended on ${extension}` : ""}, and cites the text`, () => {
    assert.equal(version.validFrom, validFrom);
    assert.equal(version.extension, extension);
    assert.ok(version.sources.some((source: string) => source.includes(text)));
    assert.ok(version.sources.some((source: string) => source.includes(kalitext)));
  });
}

type Grid = {
  agreement: string;
  version: string;
  value: string;
  validFrom: string;
  extension?: string;
  text: string;
  kalitext: string;
  input: string;
  numeric?: boolean;
  outOfGridRule: string;
  grid: Record<string, number>;
  outOfGrid: string;
};

const quote = (test: Grid, key: string) => (test.numeric ? key : `'${key}'`);

const GRIDS: Grid[] = [
  {
    // Accord du 9 juin 2026, article 2.
    agreement: "3251-bijouterie-joaillerie-horlogerie",
    version: "2026.1",
    value: "bijouterie joaillerie orfèvrerie horlogerie",
    validFrom: "2026-07-01",
    extension: "2026-09-04",
    text: "Accord du 9 juin 2026",
    kalitext: "KALITEXT000055028592",
    input: "classification",
    outOfGridRule: "classification hors grille",
    grid: {
      "1.1": 1900, "1.2": 1924, "1.3": 1981, "1.4": 2004,
      "2.1": 2030, "2.2": 2071, "2.3": 2111, "2.4": 2174,
      "3.1": 2205, "3.2": 2269, "3.3": 2402, "3.4": 2575,
      "4.1": 2632, "4.2": 2682, "4.3": 2881, "4.4": 3060,
      "5.1": 3272, "5.2": 3506, "5.3": 3853, "5.4": 3993,
      "6.1": 4023, "6.2": 4286, "6.3": 4707, "6.4": 5212,
      "7.1": 5261, "7.2": 5630, "7.3": 6261, "7.4": 6684,
    },
    outOfGrid: "8.1",
  },
  {
    // Accord du 16 juin 2026, annexe.
    agreement: "1621-repartition-pharmaceutique",
    version: "2026.1",
    value: "répartition pharmaceutique",
    validFrom: "2026-01-01",
    extension: "2026-09-30",
    text: "Accord du 16 juin 2026",
    kalitext: "KALITEXT000055051265",
    input: "coefficient",
    numeric: true,
    outOfGridRule: "coefficient hors grille",
    grid: {
      "135": 1912.51, "140": 1940.95, "145": 1963.74, "150": 1980.8, "155": 2003.58,
      "160": 2037.72, "165": 2060.5, "170": 2077.57, "175": 2100.35, "180": 2123.1,
      "185": 2151.56, "190": 2168.63, "195": 2197.11, "200": 2225.56, "205": 2259.72,
      "210": 2293.86, "215": 2328.01, "220": 2362.17, "225": 2396.33, "230": 2430.48,
      "235": 2464.62, "240": 2504.46, "250": 2589.85, "260": 2635.38, "270": 2720.76,
      "280": 2806.15, "290": 2891.51, "300": 2908.73, "330": 3153.46, "360": 3324.86,
      "400": 3694.26, "450": 4113.18, "500": 4551.11, "550": 4989.09, "600": 5427.05,
      "700": 6331.56, "800": 7178.9,
    },
    outOfGrid: "245",
  },
  {
    // Accord du 24 juillet 2026, article 1er.
    agreement: "1413-travail-temporaire",
    version: "2026.4",
    value: "travail temporaire",
    validFrom: "2026-09-01",
    extension: "2026-09-30",
    text: "Accord du 24 juillet 2026",
    kalitext: "KALITEXT000055056373",
    input: "niveau",
    outOfGridRule: "niveau hors grille",
    grid: {
      A: 1873, B: 1897, C: 1934, D: 2006, E: 2053, F: 2334, G: 2585,
      H: 2992, I: 3409, J: 3816, K: 4484, L: 5153, M: 5751,
    },
    outOfGrid: "N",
  },
  {
    // Accord du 9 juillet 2026: from the month after its extension order (JORF of 1 October 2026).
    agreement: "1978-fleuristes-animaux",
    version: "2026.4",
    value: "fleuristes animaux",
    validFrom: "2026-11-01",
    text: "Accord du 9 juillet 2026",
    kalitext: "KALITEXT000055100987",
    input: "niveau",
    outOfGridRule: "niveau hors grille",
    grid: {
      "I.1": 1917, "I.2": 1928, "I.3": 1938,
      "II.1": 1949, "II.2": 1959, "II.3": 1969,
      "III.1": 1980, "III.2": 1990, "III.3": 2001,
      "IV.1": 2011, "IV.2": 2053, "IV.3": 2095,
      "V.1": 2194, "V.2": 2309, "V.3": 2430,
      "VI.1": 2550, "VI.2": 2728, "VI.3": 2989,
      "VII.1": 3737, "VII.2": 3946, "VII.3": 4113,
    },
    outOfGrid: "VIII.1",
  },
  {
    // Avenant n° 5 du 6 juillet 2026, annexe 1 (journalists of press agencies); 2026.1 was deleted.
    agreement: "1480-journalistes",
    version: "2026.2",
    value: "journalistes",
    validFrom: "2026-09-01",
    extension: "2026-09-30",
    text: "Avenant n° 5 du 6 juillet 2026",
    kalitext: "KALITEXT000055051246",
    input: "groupe",
    outOfGridRule: "groupe hors grille",
    grid: {
      "1": 1962.27, "2": 2126.77, "3": 2322.9, "4": 2531.61,
      "5": 2779.9, "6": 3040.55, "7": 3285.03, "8": 3648.77,
    },
    outOfGrid: "9",
  },
  {
    // Accord du 8 juillet 2026, article 2 (monthly RMMG).
    agreement: "1555-produits-pharmaceutiques",
    version: "2026.2",
    value: "produits pharmaceutiques",
    validFrom: "2026-06-01",
    extension: "2026-10-13",
    text: "Accord du 8 juillet 2026",
    kalitext: "KALITEXT000055057334",
    input: "niveau",
    outOfGridRule: "niveau hors grille",
    grid: {
      "I.1": 1875, "I.2": 1889.06, "I.3": 1917.4, "I.4": 1955.75, "I.5": 2004.64, "I.6": 2064.78,
      "II.1": 2168.02, "II.2": 2280.76, "II.3": 2403.92, "II.4": 2538.54, "II.5": 2683.24,
      "II.6": 2838.87, "II.7": 3006.36,
    },
    outOfGrid: "IV.1",
  },
];

for (const test of GRIDS) {
  describe(`${test.agreement} ${test.version}`, async () => {
    const agreement = await load(test.agreement, test.version, test.value);
    const input = `${agreement.namespace} . ${test.input}`;
    metadata(agreement.version, test.validFrom, test.extension, test.text, test.kalitext);

    for (const [key, expected] of Object.entries(test.grid)) {
      it(`${key}: ${expected} € a month at full time`, () => {
        agreement.set({ [input]: quote(test, key) });
        assert.equal(agreement.value("salaire minimum conventionnel"), expected);
        assert.equal(agreement.value(test.outOfGridRule), false);
      });
    }

    it("prorates the minimum by the working time quota", () => {
      const [key, expected] = Object.entries(test.grid)[0]!;
      agreement.set({ [input]: quote(test, key) }, "50%");
      assert.ok(Math.abs((agreement.value("salaire minimum conventionnel") as number) - expected / 2) < 0.006);
    });

    it(`flags ${test.outOfGrid} as out of the grid`, () => {
      agreement.set({ [input]: quote(test, test.outOfGrid) });
      assert.equal(agreement.value(test.outOfGridRule), true);
    });
  });
}

describe("1413-travail-temporaire 2026.4, forfait jours", async () => {
  const agreement = await load("1413-travail-temporaire", "2026.4", "travail temporaire");
  it("keeps 2 517 € for level F on a forfait jours (accord du 24 juillet 2026, article 2)", () => {
    agreement.set({
      [`${agreement.namespace} . niveau`]: "'F'",
      [`${agreement.namespace} . forfait jours`]: "oui",
    });
    assert.equal(agreement.value("salaire minimum conventionnel"), 2517);
  });
});

describe("1555-produits-pharmaceutiques 2026.2, annual guarantees", async () => {
  const agreement = await load("1555-produits-pharmaceutiques", "2026.2", "produits pharmaceutiques");
  // RAG of article 2, unchanged from the accord of 28 January 2026.
  const RAG: Record<string, number> = {
    "III.1": 37381, "III.2": 42579, "III.3": 46611, "III.4": 50346, "III.5": 54616,
    "III.6": 58887, "III.7": 63691, "III.8": 68497, "III.9": 73834, "III.10": 79171,
  };
  for (const [level, expected] of Object.entries(RAG)) {
    it(`${level}: ${expected} € a year`, () => {
      agreement.set({ [`${agreement.namespace} . niveau`]: `'${level}'` });
      assert.equal(agreement.value("salaire minimum annuel conventionnel"), expected);
      assert.equal(agreement.value("niveau hors grille"), false);
    });
  }
});

describe("1285-entreprises-artistiques-culturelles 2026.3", async () => {
  const agreement = await load("1285-entreprises-artistiques-culturelles", "2026.3", "entreprises artistiques et culturelles");
  const input = `${agreement.namespace} . groupe et échelon`;
  metadata(agreement.version, "2026-08-01", "2026-09-30", "Avenant du 16 juillet 2026", "KALITEXT000055100774");

  // Avenant du 16 juillet 2026, article 1er: group 8 raised, the other groups unchanged.
  const GROUP_8 = [
    1884.35, 1940.88, 1997.41, 2053.94, 2110.47, 2167, 2223.53, 2280.06, 2336.59, 2393.12, 2449.65, 2506.18,
  ];
  GROUP_8.forEach((expected, index) => {
    it(`8.${index + 1}: ${expected} € a month`, () => {
      agreement.set({ [input]: `'8.${index + 1}'` });
      assert.equal(agreement.value("salaire minimum conventionnel"), expected);
    });
  });
  for (const [key, expected] of Object.entries({ "1.1": 3513.35, "1.12": 4672.75, "6.1": 1921.51, "6.12": 2555.6 })) {
    it(`${key}: ${expected} € a month`, () => {
      agreement.set({ [input]: `'${key}'` });
      assert.equal(agreement.value("salaire minimum conventionnel"), expected);
    });
  }
  it("flags 10.1 as out of the grid", () => {
    agreement.set({ [input]: "'10.1'" });
    assert.equal(agreement.value("groupe et échelon hors grille"), true);
  });
});

describe("1558-industries-ceramiques 2026.2", async () => {
  const agreement = await load("1558-industries-ceramiques", "2026.2", "industries céramiques");
  const classification = `${agreement.namespace} . classification`;
  metadata(agreement.version, "2026-06-01", "2026-09-19", "Accord du 29 juin 2026", "KALITEXT000055046143");

  // Annexe I: base value 1 871 plus the points at 1.26.
  const MONTHLY: Record<string, number> = {
    "NA-E1": 1872.26, "NA-E2": 1879.82, "NB-E1": 1889.9, "NB-E2": 1902.5, "NB-E3": 1915.1,
    "NC-E1": 1927.7, "NC-E2": 1952.9, "NC-E3": 1990.7, "NC-E4": 2041.1,
    "ND-E1": 2091.5, "ND-E2": 2154.5, "ND-E3": 2217.5, "ND-E4": 2280.5,
    "NE-E1": 2356.1, "NE-E2": 2431.7, "NE-E3": 2507.3, "NE-E4": 2582.9,
    "NF-E1": 2671.1, "NF-E2": 2759.3, "NF-E3": 2847.5,
  };
  for (const [key, expected] of Object.entries(MONTHLY)) {
    it(`${key}: ${expected} € a month`, () => {
      agreement.set({ [classification]: `'${key}'` });
      assert.ok(Math.abs((agreement.value("salaire minimum conventionnel") as number) - expected) < 1e-9);
      assert.equal(agreement.value("niveau hors grille"), false);
    });
  }

  // Annexe II: annual minimums, then at the forfait.
  const ANNUAL: Record<string, [number, number]> = {
    "NG-E1": [33111.6, 35429.41], "NG-E2": [35228.4, 37694.39], H: [39915.6, 43907.16],
    I: [48397.92, 53237.71], J: [59874, 65861.4],
  };
  for (const [key, [expected, forfait]] of Object.entries(ANNUAL)) {
    it(`${key}: ${expected} € a year, ${forfait} € at the forfait`, () => {
      agreement.set({ [classification]: `'${key}'` });
      assert.ok(Math.abs((agreement.value("salaire minimum annuel conventionnel") as number) - expected) < 1e-6);
      agreement.set({ [classification]: `'${key}'`, [`${agreement.namespace} . forfait annuel en jours`]: "oui" });
      assert.ok(Math.abs((agreement.value("salaire minimum annuel conventionnel") as number) - forfait) < 1e-6);
    });
  }

  it("keeps the 16 € meal allowance", () => {
    agreement.set({
      [classification]: "'NA-E1'",
      [`${agreement.namespace} . salarié éligible à l'indemnité de panier`]: "oui",
    });
    assert.equal(agreement.value("indemnité de panier"), 16);
  });
});

describe("0247-industries-habillement 2026.3", async () => {
  const agreement = await load("0247-industries-habillement", "2026.3", "industries habillement");
  const ns = agreement.namespace;
  metadata(agreement.version, "2026-07-01", "2026-09-19", "Avenant n° S 70 du 23 juin 2026", "KALITEXT000055045900");
  const at = (annexe: string, niveau: string, seniority = 0) =>
    agreement.set({
      [`${ns} . annexe`]: `'${annexe}'`,
      [`${ns} . niveau`]: `'${niveau}'`,
      [`${ns} . ancienneté en années`]: `${seniority} an`,
    });

  // Article 1er (ouvriers).
  const WORKERS: Record<string, number> = {
    "I.1": 1878, "I.2": 1887, "I.3": 1891, "I.4": 1897, "II.1": 1901,
    "II.2": 1906, "II.3": 1912, "II.4": 1916, "III.1": 1922, "III.2": 1962,
  };
  for (const [level, expected] of Object.entries(WORKERS)) {
    it(`ouvriers ${level}: ${expected} € a month`, () => {
      at("ouvriers", level);
      assert.equal(agreement.value("salaire minimum conventionnel"), expected);
    });
  }

  // Articles 2 and 3, by seniority: under 3 years, 3, 6, 9, 12 and 15 years.
  const SENIORITY = [0, 3, 6, 9, 12, 15];
  const EMPLOYEES: Record<string, number[]> = {
    "I.1": [1878, 1896, 1903, 1910, 1917, 1924],
    "II.4": [1900, 1924, 1934, 1944, 1954, 1964],
    "III.4": [1964, 1996, 2009, 2021, 2034, 2046],
  };
  const TAM: Record<string, number[]> = {
    "III.2": [1906, 1938, 1950, 1963, 1976, 1988],
    "IV.1": [2096, 2134, 2149, 2165, 2180, 2195],
    "V.2": [3161, 3220, 3243, 3267, 3291, 3314],
  };
  for (const [annexe, grid] of [["employés", EMPLOYEES], ["etam", TAM]] as const) {
    for (const [level, amounts] of Object.entries(grid)) {
      amounts.forEach((expected, index) => {
        it(`${annexe} ${level}, ${SENIORITY[index]} years: ${expected} € a month`, () => {
          at(annexe, level, SENIORITY[index]);
          assert.equal(agreement.value("salaire minimum conventionnel"), expected);
        });
      });
    }
  }

  // Article 4 (ingénieurs et cadres), for 2026.
  const EXECUTIVES: Record<string, number> = {
    "IV.3": 29625, "V.1": 33081, "V.2": 36268, "V.3": 40792, "V.4": 43472,
    "VI.1": 46470, "VI.2": 50355, "VI.3": 57678, "VI.4": 66967,
  };
  for (const [level, expected] of Object.entries(EXECUTIVES)) {
    it(`cadres ${level}: ${expected} € a year`, () => {
      at("cadres", level);
      assert.equal(agreement.value("salaire minimum annuel conventionnel"), expected);
    });
  }
});
