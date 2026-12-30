// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

// The wage agreements found by the Légifrance watch of 6 December 2026, read through the Légifrance
// API that day. The amounts are copied from the texts, not from the rules.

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

describe("0086 2026.1: avenant du 7 septembre 2026, from 1 June 2026, extended on 8 November 2026", async () => {
  const agreement = await load("0086-publicite", "2026.1", "publicité");
  metadata(agreement.version, "2026-06-01", "2026-11-08", "Avenant du 7 septembre 2026", "KALITEXT000055143432");
  const GRID: [string, string, number][] = [
    ["employés", "1", 1870], ["employés", "2", 1886], ["employés", "3", 1904], ["employés", "4", 1986],
    ["techniciens", "1", 2023], ["techniciens", "2", 2083], ["techniciens", "3", 2149], ["techniciens", "4", 2279],
    ["cadres", "1", 2475], ["cadres", "2", 2714], ["cadres", "3", 3199], ["cadres", "4", 4188],
  ];
  for (const [category, level, expected] of GRID) {
    it(`${category} level ${level}: ${expected} € a month`, () => {
      agreement.set({ catégorie: `'${category}'`, niveau: `'${level}'` });
      close(agreement.value("salaire minimum conventionnel"), expected);
    });
  }
  it("prorates by working time", () => {
    agreement.set({ catégorie: "'cadres'", niveau: "'4'" }, "50%");
    close(agreement.value("salaire minimum conventionnel"), 2094);
  });
});

describe("1182 2026.1 and 2026.2: point value of 11.94 € on 1 April and 12.14 € on 1 September 2026", async () => {
  const april = await load("1182-ports-plaisance", "2026.1", "ports de plaisance");
  const september = await load("1182-ports-plaisance", "2026.2", "ports de plaisance");
  metadata(april.version, "2026-04-01", "2026-11-18", "Accord du 2 avril 2026", "KALITEXT000055165897");
  metadata(september.version, "2026-09-01", "2026-11-18", "Accord du 15 septembre 2026", "KALITEXT000055165915");
  it("coefficient 225: 225 × 11.94 € then 225 × 12.14 €", () => {
    april.set({ coefficient: "225" });
    close(april.value("salaire minimum conventionnel"), 2686.5);
    september.set({ coefficient: "225" });
    close(september.value("salaire minimum conventionnel"), 2731.5);
  });
});

describe("1286 2026.3: avenant n° 44, from 1 November 2026", async () => {
  const agreement = await load(
    "1286-confiserie-chocolaterie-biscuiterie-detaillants",
    "2026.3",
    "confiserie chocolaterie détaillants",
  );
  metadata(agreement.version, "2026-11-01", undefined, "Avenant n° 44 du 5 juin 2026", "KALITEXT000055142229");
  const GRID: Record<number, number> = { 120: 1870.09, 130: 1883.74, 140: 1938.34, 150: 1999.01, 160: 2070.3, 170: 2102.15 };
  for (const [coefficient, expected] of Object.entries(GRID)) {
    it(`coefficient ${coefficient}: ${expected} € a month`, () => {
      agreement.set({ coefficient });
      close(agreement.value("salaire minimum conventionnel . grille"), expected);
    });
  }
  it("gives the coefficients 190 to 500 as indicative amounts only", () => {
    agreement.set({ coefficient: "500" });
    close(agreement.value("salaire minimum conventionnel . grille"), 0);
    close(agreement.value("montant indicatif"), 4864.06);
  });
});

describe("2272 2026.3: avenant n° 46, from 1 October 2026, extended on 21 November 2026", async () => {
  const agreement = await load(
    "2272-assainissement-maintenance-industrielle",
    "2026.3",
    "assainissement et maintenance industrielle",
  );
  metadata(agreement.version, "2026-10-01", "2026-11-21", "Avenant n° 46 du 15 septembre 2026", "KALITEXT000055165968");
  const GRID: Record<number, number> = {
    170: 1885.36, 185: 1936.59, 200: 1991.51, 215: 2060.99, 230: 2130.47, 245: 2199.95, 260: 2269.43,
    280: 2362.07, 320: 2547.35, 430: 3056.87, 500: 3381.11, 580: 3751.67,
    760: 55025.21 / 12, 1120: 75035.45 / 12, 1470: 94489.85 / 12,
  };
  for (const [coefficient, expected] of Object.entries(GRID)) {
    it(`coefficient ${coefficient}: ${expected.toFixed(2)} € a month`, () => {
      agreement.set({ coefficient });
      close(agreement.value("grille mensuelle"), expected);
    });
  }
});

describe("3249 2026.5 to 2026.7: regional accords of Bourgogne-Franche-Comté, Pays de la Loire and Centre-Val de Loire", async () => {
  const value = "carrières et matériaux de construction";
  const june = await load("3249-carrieres-materiaux", "2026.5", value);
  const july = await load("3249-carrieres-materiaux", "2026.6", value);
  const september = await load("3249-carrieres-materiaux", "2026.7", value);
  metadata(june.version, "2026-06-01", "2026-11-21", "Bourgogne-Franche-Comté, accord du 1er septembre 2026", "KALITEXT000055166059");
  metadata(july.version, "2026-07-01", "2026-11-21", "Bourgogne-Franche-Comté, accord du 1er septembre 2026", "KALITEXT000055166059");
  metadata(september.version, "2026-09-01", "2026-11-21", "Pays de la Loire, accord du 25 août 2026", "KALITEXT000055166020");
  metadata(september.version, "2026-09-01", "2026-11-21", "Centre-Val de Loire, accord du 27 août 2026", "KALITEXT000055166040");
  const minimum = (agreement: typeof june, region: string, step: string) => {
    agreement.set({ région: `'${region}'`, "niveau et échelon": `'${step}'` });
    return agreement.value("salaire minimum conventionnel");
  };
  it("Bourgogne-Franche-Comté from 1 June 2026: 1.1 = 1 880 €, 2.2 = 1 945 €, 7.3 unchanged at 3 169 €", () => {
    for (const agreement of [june, july, september]) {
      close(minimum(agreement, "Bourgogne-Franche-Comté", "1.1"), 1880);
      close(minimum(agreement, "Bourgogne-Franche-Comté", "2.2"), 1945);
      close(minimum(agreement, "Bourgogne-Franche-Comté", "7.3"), 3169);
    }
  });
  it("Pays de la Loire from 1 September 2026: 1.1 = 1 896 €, 2.2 = 1 927 €, earlier versions keep 1 855 €", () => {
    close(minimum(september, "Pays de la Loire", "1.1"), 1896);
    close(minimum(september, "Pays de la Loire", "1.2"), 1900);
    close(minimum(september, "Pays de la Loire", "2.1"), 1906);
    close(minimum(september, "Pays de la Loire", "2.2"), 1927);
    close(minimum(july, "Pays de la Loire", "1.1"), 1855);
  });
  it("Centre-Val de Loire from 1 September 2026: 1.1 = 1 869 €, 2.2 = 1 900 €, earlier versions keep 1 825 €", () => {
    close(minimum(september, "Centre-Val de Loire", "1.1"), 1869);
    close(minimum(september, "Centre-Val de Loire", "1.2"), 1873);
    close(minimum(september, "Centre-Val de Loire", "2.1"), 1884);
    close(minimum(september, "Centre-Val de Loire", "2.2"), 1900);
    close(minimum(july, "Centre-Val de Loire", "1.1"), 1825);
  });
  it("2026.5 keeps no préfabrication béton grid, 2026.6 and 2026.7 keep that of avenant n° 2", () => {
    june.set({ région: "'Bretagne'", "niveau et échelon": "'1.1'" });
    close(june.value("salaire minimum conventionnel"), 1852);
    july.set({ région: "'Bretagne'", "niveau et échelon": "'1.1'", "préfabrication béton": "oui" });
    september.set({ région: "'Bretagne'", "niveau et échelon": "'1.1'", "préfabrication béton": "oui" });
    close(september.value("salaire minimum conventionnel"), july.value("salaire minimum conventionnel") as number);
  });
});
