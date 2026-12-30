// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

// The 2026 wage agreements of the third lot (second part), read through the Légifrance API on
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
        ...Object.fromEntries(Object.entries(situation).map(([rule, v]) => [`${namespace} . ${rule}`, v])),
      });
    },
    value(rule: string) {
      return engine.evaluate(`${namespace} . ${rule}`).nodeValue as number | boolean | null;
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

const close = (actual: unknown, expected: number) =>
  assert.ok(Math.abs((actual as number) - expected) < 1e-6, `${String(actual)} != ${expected}`);

describe("1412 2026.4: avenant n° 79, forfait jours of levels VI and VII corrected from 1 January 2026", async () => {
  const agreement = await load(
    "1412-installation-aeraulique-thermique-frigorifique",
    "2026.4",
    "installation aeraulique thermique frigorifique",
  );
  metadata(agreement.version, "2026-01-01", "2026-09-30", "Avenant n° 79 du 30 juin 2026", "KALITEXT000055051133");

  // Annex, grid at 1 January 2026: the 218 days column; the other columns are unchanged.
  const FORFAIT: Record<number, number> = {
    370: 36072.96, 375: 38641.96, 380: 41410.95, 390: 44119.34, 430: 49190.22,
    460: 54491.98, 500: 60668.32, 600: 68921.2, 700: 81710.76,
  };
  for (const [coefficient, expected] of Object.entries(FORFAIT)) {
    it(`coefficient ${coefficient}: ${expected} € a year on a forfait of 218 days`, () => {
      agreement.set({ coefficient });
      close(agreement.value("salaire minimum annuel forfait jours conventionnel"), expected);
    });
  }
  it("keeps the monthly and 1 607 hours amounts of avenant n° 77", () => {
    agreement.set({ coefficient: "176" });
    close(agreement.value("salaire minimum conventionnel"), 1872);
    agreement.set({ coefficient: "700" });
    close(agreement.value("salaire minimum annuel conventionnel"), 71061.99);
  });
});

describe("1412 2026.5: avenant n° 80, grid at 1 July 2026", async () => {
  const agreement = await load(
    "1412-installation-aeraulique-thermique-frigorifique",
    "2026.5",
    "installation aeraulique thermique frigorifique",
  );
  metadata(agreement.version, "2026-07-01", "2026-09-30", "Avenant n° 80 du 30 juin 2026", "KALITEXT000055051143");

  const MONTHLY: Record<number, number> = {
    176: 1897, 181: 1906.29, 186: 1915.09, 195: 1923.88, 205: 1932.68, 210: 1941.47,
    225: 1950.28, 235: 1987.22, 245: 2072.54, 260: 2171.91, 280: 2337.84, 300: 2505.1,
    320: 2656.07, 340: 2820.65, 365: 3028.72, 370: 2649.01, 375: 2837.66, 380: 3041,
    390: 3239.89, 430: 3612.27, 460: 4001.61, 500: 4455.17, 600: 5061.21, 700: 6000.41,
  };
  // Columns 1 607 hours and 218 days.
  const ANNUAL: Record<number, [number, number]> = {
    370: [31788.12, 36556.34], 375: [34051.97, 39159.76], 380: [36492.05, 41965.85],
    390: [38878.73, 44710.54], 430: [43347.28, 49849.37], 460: [48019.28, 55222.17],
    500: [53461.98, 61481.28], 600: [60734.56, 69844.74], 700: [72004.94, 82805.68],
  };
  for (const [coefficient, expected] of Object.entries(MONTHLY)) {
    it(`coefficient ${coefficient}: ${expected} € a month`, () => {
      agreement.set({ coefficient });
      close(agreement.value("salaire minimum conventionnel"), expected);
      assert.equal(agreement.value("coefficient hors grille"), false);
    });
  }
  for (const [coefficient, [hours, days]] of Object.entries(ANNUAL)) {
    it(`coefficient ${coefficient}: ${hours} € on 1 607 hours, ${days} € on 218 days`, () => {
      agreement.set({ coefficient });
      close(agreement.value("salaire minimum annuel conventionnel"), hours);
      close(agreement.value("salaire minimum annuel forfait jours conventionnel"), days);
    });
  }
  it("flags coefficient 350 as out of the grid", () => {
    agreement.set({ coefficient: "350" });
    assert.equal(agreement.value("coefficient hors grille"), true);
  });
});

describe("0538 2026.3: accord du 29 juillet 2026, from 1 November 2026", async () => {
  const agreement = await load("0538-manutention-ferroviaire", "2026.3", "manutention ferroviaire");
  metadata(agreement.version, "2026-11-01", undefined, "Accord du 29 juillet 2026", "KALITEXT000055057226");

  // Annex 1: hourly rates of the workers, monthly for 151.67 hours, rounded to the cent.
  const WORKERS: Record<string, number> = { "156": 12.31, "161": 12.42, "176": 12.86, "191": 13.35, "196": 13.53 };
  for (const [coefficient, rate] of Object.entries(WORKERS)) {
    const expected = Math.round(rate * 151.67 * 100) / 100;
    it(`ouvrier ${coefficient}: ${rate} € an hour, ${expected} € a month`, () => {
      agreement.set({ classification: `'ouvrier ${coefficient}'` });
      close(agreement.value("salaire minimum conventionnel"), expected);
    });
  }
  const EMPLOYEES = [1866.39, 1899.41, 1929.43, 1959.44, 1992.46, 2040.49, 2087.01];
  EMPLOYEES.forEach((expected, index) => {
    it(`employé niveau ${index + 1}: ${expected} € a month`, () => {
      agreement.set({ classification: `'employé niveau ${index + 1}'` });
      close(agreement.value("salaire minimum conventionnel"), expected);
    });
  });
  // Supervisors and executives: under a year, the first published bracket; then by bracket.
  const SUPERVISORS: Record<string, [number, number][]> = {
    contremaître: [[0, 2186.69], [1, 2352.16], [3, 2420.67], [6, 2489.17], [9, 2557.7], [12, 2626.2], [15, 2694.71]],
    "chef de bordée": [[0, 2463.7], [1, 2537.61], [15, 2907.16]],
    "chef de chantier": [[0, 2703.74], [6, 2947.07], [15, 3190.41]],
    "chef de service": [[0, 3031.5], [3, 3213.4], [15, 3577.17]],
  };
  for (const [job, brackets] of Object.entries(SUPERVISORS)) {
    for (const [years, expected] of brackets) {
      it(`${job}, ${years} years: ${expected} € a month`, () => {
        agreement.set({ classification: `'${job}'`, ancienneté: String(years) });
        close(agreement.value("salaire minimum conventionnel"), expected);
      });
    }
  }
  it("flags ouvrier 197 as out of the grid", () => {
    agreement.set({ classification: "'ouvrier 197'" });
    assert.equal(agreement.value("classification hors grille"), true);
  });
});

describe("2336 2026.5: accord n° 33, branch minimum of 1 875 € from 1 August 2026", async () => {
  const agreement = await load("2336-habitat-logement-accompagnes", "2026.5", "habitat logement accompagnés");
  metadata(agreement.version, "2026-08-01", "2026-09-30", "Accord n° 33 du 17 juin 2026", "KALITEXT000055051370");

  it("raises the HLA minimum of the lowest weighting (314 points: 1 871.44 €) to 1 875 €", () => {
    agreement.set({ "système de rémunération": "'HLA'", coefficient: "314 coefficient" });
    close(agreement.value("salaire minimum conventionnel"), 1875);
  });
  it("keeps the HLA formula above it (400 points: 1 227.74 € + 400 × 2.05 €)", () => {
    agreement.set({ "système de rémunération": "'HLA'", coefficient: "400 coefficient" });
    close(agreement.value("salaire minimum conventionnel"), 2047.74);
  });
  it("applies it to the former PACT ARIM and FSJT systems", () => {
    agreement.set({ "système de rémunération": "'PACT ARIM 35 heures payées 35'", coefficient: "200 coefficient" });
    close(agreement.value("salaire minimum conventionnel"), 1875);
    agreement.set({ "système de rémunération": "'FSJT'" });
    close(agreement.value("salaire minimum conventionnel"), 1875);
  });
  it("prorates it by the working time quota", () => {
    agreement.set({ "système de rémunération": "'HLA'", coefficient: "314 coefficient" }, "50%");
    close(agreement.value("salaire minimum conventionnel"), 937.5);
  });
});

describe("0303 2026.1: avenant n° 19, annex 17 from 1 January 2026", async () => {
  const agreement = await load("0303-couture-parisienne", "2026.1", "couture parisienne");
  metadata(agreement.version, "2026-01-01", "2026-09-19", "Avenant n° 19 du 1er juillet 2026", "KALITEXT000055046007");

  const GRID: Record<string, number> = {
    "1.A": 23109, "1.B": 23237, "1.C": 23631, "2.A": 23631, "2.B": 24207, "2.C": 27173,
    "3.A": 27572, "3.B": 28865, "3.C": 32716, "4.A": 32878, "4.B": 34621, "4.C": 39044,
    "5.A": 39045, "5.B": 39658, "5.C": 45604, "6.A": 39045, "6.B": 44945, "6.C": 50776,
    "7.B": 51281, "7.C": 58392, "8.B": 58973, "8.C": 66492, "9.B": 66492, "9.C": 76085,
  };
  for (const [level, expected] of Object.entries(GRID)) {
    it(`${level}: ${expected} € a year`, () => {
      agreement.set({ niveau: `'${level}'` });
      close(agreement.value("salaire minimum annuel conventionnel"), expected);
      assert.equal(agreement.value("niveau hors grille"), false);
    });
  }
  it("has no level A in groups 7 to 9", () => {
    agreement.set({ niveau: "'7.A'" });
    assert.equal(agreement.value("niveau hors grille"), true);
  });
});
