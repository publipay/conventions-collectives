// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

// The 2026 wage agreements of the second lot, read through the Légifrance API on
// 26 November 2026. The amounts are copied from the texts, not from the rules.

type Case = {
  agreement: string;
  version: string;
  value: string;
  validFrom: string;
  extension: string;
  text: string;
  kalitext: string;
  input: string;
  numeric: boolean;
  minimumRule: string;
  outOfGridRule: string;
  annual: boolean;
  situation?: Record<string, string>;
  grid: Record<string, number>;
  outOfGrid: string | number;
};

const CASES: Case[] = [
  {
    // Accord du 17 juillet 2026 (OETAM), article 4.
    agreement: "0998-exploitation-equipements-thermiques",
    version: "2026.1",
    value: "exploitation équipements thermiques",
    validFrom: "2026-07-01",
    extension: "2026-10-15",
    text: "Accord du 17 juillet 2026",
    kalitext: "KALITEXT000055076711",
    input: "niveau",
    numeric: false,
    minimumRule: "salaire minimum annuel conventionnel",
    outOfGridRule: "niveau hors grille",
    annual: true,
    grid: {
      "1": 23124, "2": 23347, "3": 24613, "4": 26112, "5": 27431,
      "6": 29232, "7": 31386, "8": 34343, "9": 38841,
    },
    outOfGrid: "10",
  },
  {
    // Accord du 17 juillet 2026 (cadres), article 4: coefficient 68 becomes 69.
    agreement: "1256-cadres-exploitation-equipements-thermiques",
    version: "2026.1",
    value: "cadres exploitation équipements thermiques",
    validFrom: "2026-07-01",
    extension: "2026-10-15",
    text: "Accord du 17 juillet 2026",
    kalitext: "KALITEXT000055076727",
    input: "coefficient",
    numeric: true,
    minimumRule: "salaire minimum annuel conventionnel",
    outOfGridRule: "coefficient hors grille",
    annual: true,
    grid: {
      "65": 37137, "69": 39422, "75": 42850, "80": 45707, "90": 51420, "95": 54277,
      "105": 59990, "115": 65704, "120": 68560, "140": 79987, "160": 91414, "180": 102840,
    },
    outOfGrid: 68,
  },
  {
    // Avenant n° 65 du 4 juin 2026, article 1er.
    agreement: "0953-charcuterie-detail",
    version: "2026.3",
    value: "charcuterie de détail",
    validFrom: "2026-06-01",
    extension: "2026-10-22",
    text: "Avenant n° 65 du 4 juin 2026",
    kalitext: "KALITEXT000055126663",
    input: "coefficient",
    numeric: true,
    minimumRule: "salaire minimum conventionnel",
    outOfGridRule: "coefficient hors grille",
    annual: false,
    grid: {
      "150": 1898.91, "160": 1923.18, "170": 1944.41, "180": 2002.04, "190": 2083.95,
      "200": 2156.75, "210": 2196.18, "220": 2264.43, "230": 2340.27, "240": 2417.62,
      "260": 2572.32, "300": 2930.26, "330": 3160.8,
    },
    outOfGrid: 250,
  },
  {
    // Avenant n° 2026/3 du 29 juin 2026, article 1er.
    agreement: "1536-distributeurs-conseils-hors-domicile",
    version: "2026.2",
    value: "distributeurs conseils hors domicile",
    validFrom: "2026-06-01",
    extension: "2026-10-22",
    text: "Avenant n° 2026/3 du 29 juin 2026",
    kalitext: "KALITEXT000055126678",
    input: "classification",
    numeric: false,
    minimumRule: "salaire minimum conventionnel",
    outOfGridRule: "classification hors grille",
    annual: false,
    grid: {
      "I.1": 1879, "I.2": 1891, "I.3": 1910, "I.4": 1926,
      "II.1": 1943, "II.2": 1964, "II.3": 1997, "II.4": 2017,
      "III.1": 2037, "III.2": 2059, "III.3": 2089, "III.4": 2114,
      "IV.1": 2141, "IV.2": 2196, "IV.3": 2302, "IV.4": 2411,
      "V.1": 2566, "V.2": 2855, "V.3": 3072, "V.4": 3292,
      "VI.1": 3607, "VI.2": 3860, "VI.3": 4339, "VI.4": 4667,
    },
    outOfGrid: "VII.1",
  },
  {
    // Avenant du 24 juin 2026 (annexe II), article 1er.
    agreement: "1589-mareyeurs-expediteurs",
    version: "2026.2",
    value: "mareyeurs expéditeurs",
    validFrom: "2026-07-01",
    extension: "2026-10-13",
    text: "Avenant du 24 juin 2026",
    kalitext: "KALITEXT000055076752",
    input: "niveau",
    numeric: false,
    minimumRule: "salaire minimum conventionnel",
    outOfGridRule: "niveau hors grille",
    annual: false,
    grid: {
      I: 1867.06, II: 1879.19, III: 1909.53, IV: 1921.66,
      V: 1967.16, VI: 2124.9, VII: 2675.46, VIII: 3499.03,
    },
    outOfGrid: "IX",
  },
  {
    // Accord du 17 juin 2026, article 2.
    agreement: "3222-menuiseries-charpentes-portes-planes",
    version: "2026.2",
    value: "menuiseries charpentes constructions industrialisées portes planes",
    validFrom: "2026-09-01",
    extension: "2026-09-30",
    text: "Accord du 17 juin 2026",
    kalitext: "KALITEXT000055101097",
    input: "classification",
    numeric: false,
    minimumRule: "salaire minimum conventionnel",
    outOfGridRule: "classification hors grille",
    annual: false,
    grid: {
      "N1 E unique": 1868, "N2 E1": 1870, "N2 E2": 1872, "N2 E3": 1879,
      "N3 E1": 1886, "N3 E2": 1892, "N3 E3": 1907,
      "N4 E1": 1917, "N4 E2": 1939, "N4 E3": 1964, "N5 E unique": 2134,
      "N5 E1": 1886, "N5 E2": 1939, "N5 E3": 2112,
      "N6 E1": 2285, "N6 E2": 2607, "N6 E3": 2949, "N7 E unique": 3043,
      "N7 E1": 2833, "N7 E2": 2996,
      "N8 E1": 3326, "N8 E2": 3564, "N8 E3": 4039, "N8 E4": 4644,
    },
    outOfGrid: "N9 E1",
  },
  {
    // Accord n° 1 du 26 juin 2026, article 1er (non-lawyer staff, thirteen monthly payments).
    agreement: "3253-cabinets-avocats-salaries",
    version: "2026.3",
    value: "cabinets d'avocats salariés",
    validFrom: "2026-07-01",
    extension: "2026-09-30",
    text: "Accord n° 1 du 26 juin 2026",
    kalitext: "KALITEXT000055101183",
    input: "coefficient",
    numeric: true,
    minimumRule: "salaire minimum conventionnel",
    outOfGridRule: "coefficient hors grille",
    annual: false,
    situation: {
      "paie . convention collective . cabinets d'avocats salariés . date de calcul": "01/07/2026",
    },
    grid: {
      "207": 1906.77, "215": 1921.88, "225": 1947.5, "240": 1978.25, "250": 2050.2,
      "265": 2172.6, "270": 2213.4, "285": 2335.8, "300": 2418.68, "350": 2781.33,
      "385": 3030.04, "410": 3226.79, "450": 3541.61, "480": 3777.72,
      "510": 4013.82, "560": 4407.33,
    },
    outOfGrid: 400,
  },
];

function engineFor(test: Case, rules: Record<string, Rule>) {
  const all: Record<string, Rule> = { ...modeleSocial };
  const choice = all["paie . convention collective"] as Rule & { "une possibilité": string[] };
  if (!choice["une possibilité"].includes(test.value)) {
    all["paie . convention collective"] = {
      ...choice,
      "une possibilité": [...choice["une possibilité"], test.value],
    } as Rule;
  }
  Object.assign(all, rules);
  return new Engine(all, { logger: { log() {}, warn() {}, error() {} } });
}

for (const test of CASES) {
  const namespace = `paie . convention collective . ${test.value}`;
  const version = COMPILED_VERSIONS[test.agreement]?.find((entry) => entry.version === test.version);

  describe(`${test.agreement} ${test.version}`, async () => {
    assert.ok(version, `${test.agreement} ${test.version} is compiled`);
    const engine = engineFor(test, await version.loadRules());
    const situation = (classification: string | number, quota = "100%") =>
      engine.setSituation({
        "paie . convention collective": `'${test.value}'`,
        [`${namespace} . ${test.input}`]: test.numeric ? String(classification) : `'${classification}'`,
        "paie . contrat . temps de travail . quotité": quota,
        ...test.situation,
      });
    const minimum = () => engine.evaluate(`${namespace} . ${test.minimumRule}`).nodeValue;

    it(`is effective from ${test.validFrom}, extended on ${test.extension}, and cites the text`, () => {
      assert.equal(version.validFrom, test.validFrom);
      assert.equal(version.extension, test.extension);
      assert.ok(version.sources.some((source: string) => source.includes(test.text)));
      assert.ok(version.sources.some((source: string) => source.includes(test.kalitext)));
    });

    for (const [classification, expected] of Object.entries(test.grid)) {
      it(`${classification}: ${expected} € ${test.annual ? "a year" : "a month"} at full time`, () => {
        situation(test.numeric ? Number(classification) : classification);
        assert.equal(minimum(), expected);
        assert.equal(engine.evaluate(`${namespace} . ${test.outOfGridRule}`).nodeValue, false);
      });
    }

    it("prorates the minimum by the working time quota", () => {
      const [classification, expected] = Object.entries(test.grid)[0]!;
      situation(test.numeric ? Number(classification) : classification, "50%");
      assert.ok(Math.abs((minimum() as number) - expected / 2) < 0.006);
    });

    it(`flags ${test.outOfGrid} as out of the grid`, () => {
      situation(test.outOfGrid);
      assert.equal(engine.evaluate(`${namespace} . ${test.outOfGridRule}`).nodeValue, true);
    });
  });
}

describe("contributions kept from the previous revisions", () => {
  it("0953 2026.3 keeps the 0.45 % joint bodies contribution", async () => {
    const test = CASES.find((entry) => entry.agreement === "0953-charcuterie-detail")!;
    const version = COMPILED_VERSIONS[test.agreement]!.find((entry) => entry.version === test.version)!;
    const engine = engineFor(test, await version.loadRules());
    engine.setSituation({
      "paie . convention collective": `'${test.value}'`,
      "paie . convention collective . charcuterie de détail . coefficient": "150",
      "paie . contrat . salaire de base": "2000 €/mois",
    });
    const amount = engine.evaluate("paie . convention collective . charcuterie de détail . financement du paritarisme").nodeValue;
    assert.ok(Math.abs((amount as number) - 9) < 1e-9);
  });

  it("3253 2026.3 keeps the joint bodies and conventional training contributions", async () => {
    const test = CASES.find((entry) => entry.agreement === "3253-cabinets-avocats-salaries")!;
    const version = COMPILED_VERSIONS[test.agreement]!.find((entry) => entry.version === test.version)!;
    const rules = await version.loadRules();
    assert.ok("paie . convention collective . cabinets d'avocats salariés . financement du paritarisme" in rules);
    assert.ok("paie . convention collective . cabinets d'avocats salariés . formation professionnelle conventionnelle" in rules);
  });
});
