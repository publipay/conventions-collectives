// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { describe, it } from "node:test";
import { COMPILED_VERSIONS } from "../src/index.ts";

const model = "1077-negoce-produits-du-sol-engrais";
const value = "négoce et industrie des produits du sol, engrais et produits connexes";
const namespace = `paie . convention collective . ${value}`;
const version = COMPILED_VERSIONS[model]?.find((entry) => entry.version === "2025.1");
assert.ok(version, "IDCC 1077 version 2025.1 must be compiled");
const extension = await version.loadRules();
const rules: Record<string, Rule> = { ...modeleSocial };
const choice = rules["paie . convention collective"] as Rule & { "une possibilité": string[] };
rules["paie . convention collective"] = {
  ...choice,
  "une possibilité": [...new Set([...choice["une possibilité"], value])],
} as Rule;
Object.assign(rules, extension);
const engine = new Engine(rules, { logger: { log() {}, warn() {}, error() {} } });

// Annexe de l'avenant n° 74 du 26 mars 2025 (base 35 heures), amounts copied from Légifrance.
const MONTHLY: Record<number, number> = {
  115: 1834.95,
  120: 1876.25,
  140: 1882.54,
  155: 1889.65,
  165: 1897.6,
  180: 1906.62,
  200: 1916.71,
  220: 1926.84,
  235: 1968.78,
  240: 1990.25,
  245: 2011.72,
  250: 2033.2,
  255: 2054.65,
  260: 2076.11,
  270: 2119.06,
  275: 2140.53,
  285: 2183.47,
  290: 2204.93,
  295: 2226.39,
  305: 2269.34,
  310: 2290.8,
  315: 2312.26,
  325: 2355.22,
  335: 2398.17,
  340: 2419.6,
  350: 2439.28,
  400: 2651.93,
  425: 2758.26,
  430: 2779.53,
  450: 2864.59,
  460: 2907.12,
  470: 2949.65,
  495: 3055.97,
  520: 3162.3,
  540: 3247.38,
  560: 3332.42,
  580: 3417.49,
  600: 3502.54,
  620: 3587.6,
  680: 3842.8,
};

function setSituation(coefficient: number | undefined, quota?: string) {
  engine.setSituation({
    "paie . convention collective": `'${value}'`,
    ...(coefficient === undefined ? {} : { [`${namespace} . coefficient`]: coefficient }),
    ...(quota === undefined ? {} : { "paie . contrat . temps de travail . quotité": quota }),
  });
}

function amount() {
  const result = engine.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue;
  assert.equal(typeof result, "number");
  return Math.round((result as number) * 100) / 100;
}

describe("IDCC 1077 — 2025.1 négoce des produits du sol, engrais et produits connexes", () => {
  it("is effective from 1 March 2025 and cites the extended avenant n° 74", () => {
    assert.equal(version.validFrom, "2025-03-01");
    assert.ok(version.sources.some((source) => source.includes("Avenant n° 74 du 26 mars 2025")));
    assert.ok(version.sources.some((source) => source.includes("KALITEXT000051910263")));
    assert.ok(version.sources.some((source) => source.includes("arrêté du 2 juin 2025")));
  });

  for (const [coefficient, monthly] of Object.entries(MONTHLY)) {
    it(`coefficient ${coefficient}: ${monthly} € per month`, () => {
      setSituation(Number(coefficient));
      assert.equal(amount(), monthly);
      assert.equal(engine.evaluate(`${namespace} . coefficient hors grille`).nodeValue, false);
    });
  }

  it("covers the 40 coefficients of the grid, 115 to 680", () => {
    assert.equal(Object.keys(MONTHLY).length, 40);
  });

  it("prorates the monthly minimum once for part-time work", () => {
    setSituation(350, "60%");
    assert.equal(amount(), 1463.57);
  });

  it("flags a coefficient absent from the grid and returns no minimum", () => {
    for (const coefficient of [0, 100, 130, 681, 999]) {
      setSituation(coefficient);
      assert.equal(engine.evaluate(`${namespace} . coefficient hors grille`).nodeValue, true, String(coefficient));
      assert.equal(amount(), 0);
    }
    setSituation(undefined);
    assert.equal(engine.evaluate(`${namespace} . coefficient hors grille`).nodeValue, true);
  });
});

// Avenant n° 75 du 29 septembre 2026 (KALITEXT000055249061), amounts copied from Légifrance: the
// coefficients of the former classification (article 1.1).
const COEFFICIENTS_2026: Record<number, number> = {
  115: 1871.65,
  120: 1895.01,
  140: 1901.37,
  155: 1908.55,
  165: 1916.58,
  180: 1925.69,
  200: 1935.88,
  220: 1946.11,
  235: 1988.47,
  240: 2010.15,
  245: 2031.84,
  250: 2053.53,
  255: 2075.2,
  260: 2096.87,
  270: 2140.25,
  275: 2161.94,
  285: 2205.3,
  290: 2226.98,
  295: 2248.65,
  305: 2292.03,
  310: 2313.71,
  315: 2335.38,
  325: 2378.77,
  335: 2422.15,
  340: 2443.8,
  350: 2463.67,
  400: 2678.45,
  425: 2785.84,
  430: 2807.33,
  450: 2893.24,
  460: 2936.19,
  470: 2979.15,
  495: 3086.53,
  520: 3193.92,
  540: 3279.85,
  560: 3365.74,
  580: 3451.66,
  600: 3537.57,
  620: 3623.48,
  680: 3881.23,
};

// The levels of the classification of 3 July 2025 (article 1.2).
const LEVELS_2026: Record<number, number> = {
  1: 1874.96,
  2: 1895.42,
  3: 1903.19,
  4: 1910.96,
  5: 1926.49,
  6: 1942.03,
  7: 1957.56,
  8: 1973.1,
  9: 1988.64,
  10: 2050.78,
  11: 2105.16,
  12: 2167.3,
  13: 2221.68,
  14: 2283.82,
  15: 2338.2,
  16: 2400.35,
  17: 2462.49,
  18: 2749.91,
  19: 3029.56,
  20: 3316.98,
  21: 3596.64,
  22: 3884.06,
};

describe("IDCC 1077 — 2026.1, avenant n° 75", async () => {
  const added = COMPILED_VERSIONS[model]?.find((entry) => entry.version === "2026.1");
  assert.ok(added, "IDCC 1077 version 2026.1 must be compiled");
  const engine2026 = new Engine({ ...rules, ...(await added.loadRules()) }, { logger: { log() {}, warn() {}, error() {} } });
  const minimum = (classification: number, quota?: string) => {
    engine2026.setSituation({
      "paie . convention collective": `'${value}'`,
      [`${namespace} . coefficient`]: classification,
      ...(quota !== undefined && { "paie . contrat . temps de travail . quotité": quota }),
    });
    return Math.round((engine2026.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue as number) * 100) / 100;
  };
  const outOfGrid = () => engine2026.evaluate(`${namespace} . coefficient hors grille`).nodeValue;

  it("applies from 1 October 2026, extended on 19 December 2026", () => {
    assert.equal(added.validFrom, "2026-10-01");
    assert.equal(added.extension, "2026-12-19");
    assert.ok(added.sources.some((source) => source.includes("KALITEXT000055249061")));
  });

  it("has the 40 coefficients of the former classification and the 22 levels of the new one", () => {
    assert.deepEqual(Object.keys(COEFFICIENTS_2026), Object.keys(MONTHLY));
    assert.equal(Object.keys(LEVELS_2026).length, 22);
    for (const [classification, monthly] of Object.entries({ ...COEFFICIENTS_2026, ...LEVELS_2026 })) {
      assert.equal(minimum(Number(classification)), monthly, classification);
      assert.equal(outOfGrid(), false, classification);
    }
  });

  it("raises every coefficient", () => {
    for (const [coefficient, monthly] of Object.entries(MONTHLY)) assert.ok(COEFFICIENTS_2026[Number(coefficient)]! > monthly, coefficient);
  });

  it("prorates the minimum once for part-time work, and flags what is in neither grid", () => {
    assert.equal(minimum(17, "60%"), 1477.49);
    for (const classification of [0, 23, 100, 130, 681]) {
      assert.equal(minimum(classification), 0, String(classification));
      assert.equal(outOfGrid(), true, String(classification));
    }
  });

  it("keeps the seniority bonus of 2025.2", () => {
    engine2026.setSituation({
      "paie . convention collective": `'${value}'`,
      [`${namespace} . coefficient`]: 10,
      [`${namespace} . ancienneté`]: 9,
      "paie . contrat . salaire de base": "3000 €/mois",
    });
    assert.equal(engine2026.evaluate(`${namespace} . prime d'ancienneté`).nodeValue, 150);
  });
});
