// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

// The wage agreements found by the Légifrance watch of 17 December 2026, read through the Légifrance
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

/** Checks a grid: the situation of each line, then its monthly amount. */
function grid(agreement: Awaited<ReturnType<typeof load>>, lines: [Record<string, string>, number][], rule = "salaire minimum conventionnel") {
  for (const [situation, expected] of lines) {
    it(`${Object.values(situation).join(" ")}: ${expected} € a month`, () => {
      agreement.set(situation);
      close(agreement.value(rule), expected);
    });
  }
}

describe("2149 2026.3 and 2026.4: point value of 18.90 € on 1 January and 19.13 € on 1 July 2026", async () => {
  const january = await load("2149-activites-dechet", "2026.3", "activités du déchet");
  const july = await load("2149-activites-dechet", "2026.4", "activités du déchet");
  metadata(january.version, "2026-01-01", "2026-11-24", "Avenant n° 82 du 15 décembre 2025", "KALITEXT000055221665");
  metadata(july.version, "2026-07-01", "2026-11-24", "Avenant n° 85 du 11 juin 2026", "KALITEXT000055221720");
  it("coefficient 100: 1 890 € then 1 913 € a month, half for a half time", () => {
    january.set({ coefficient: "100" });
    close(january.value("salaire minimum conventionnel"), 1890);
    july.set({ coefficient: "100" });
    close(july.value("salaire minimum conventionnel"), 1913);
    july.set({ coefficient: "100" }, "50%");
    close(july.value("salaire minimum conventionnel"), 956.5);
  });
  it("coefficient 150: a yearly minimum of 12 × 150 × the point", () => {
    january.set({ coefficient: "150" });
    close(january.value("salaire minimum annuel conventionnel"), 34020);
    july.set({ coefficient: "150" });
    close(july.value("salaire minimum annuel conventionnel"), 34434);
  });
});

describe("0200 2026.2: avenant n° 104, from 1 September 2026, extended on 28 November 2026", async () => {
  const agreement = await load("0200-exploitations-frigorifiques", "2026.2", "exploitations frigorifiques");
  metadata(agreement.version, "2026-09-01", "2026-11-28", "Avenant n° 104 du 17 septembre 2026", "KALITEXT000055257660");
  const GRID: Record<number, number> = {
    125: 1872.4, 135: 1881.69, 145: 1892.53, 155: 1908.02, 175: 1923.5, 195: 1984.2, 205: 2041.33, 225: 2100.01,
    235: 2116.99, 245: 2197.29, 265: 2419.64, 275: 2472.14, 295: 2645.08, 305: 2714.57, 315: 2811.85, 335: 2923.03,
    345: 2986.33, 355: 3001.78, 405: 3407.88, 505: 4263.32, 555: 4689.5, 605: 5114.14, 655: 5543.4, 705: 5968.04,
  };
  grid(agreement, Object.entries(GRID).map(([coefficient, amount]) => [{ coefficient }, amount]));
});

describe("1513 2026.2: avenant n° 47, from 1 September 2026, a clear day after the JORF of 25 November 2026", async () => {
  const agreement = await load(
    "1513-eaux-embouteillees-boissons-bieres",
    "2026.2",
    "eaux embouteillées boissons sans alcool et bière",
  );
  metadata(agreement.version, "2026-09-01", "2026-11-27", "Avenant n° 47 du 17 septembre 2026", "KALITEXT000055221577");
  const GRID: Record<string, number> = {
    "1-1": 1872.92, "1-2": 1881.66, "1-3": 1935.54, "2-1": 1977.77, "2-2": 2029.96, "2-3": 2082.07,
    "3-1": 2151.83, "3-2": 2203.09, "3-3": 2256.8, "4-1": 2396.86, "4-2": 2466.84,
    "4-10": 2396.86, "4-20": 2466.84, "5-10": 2641.69, "5-20": 2711.72, "5-30": 2781.74,
    "6-10": 2956.49, "6-20": 3096.47, "6-30": 3307.19,
    "6-2": 3096.47, "6-3": 3307.19, "7-1": 3551.12, "7-2": 3795.97, "7-3": 4040.8,
    "8-1": 4355.6, "8-2": 4670.43, "8-3": 5247.65,
  };
  grid(agreement, Object.entries(GRID).map(([step, amount]) => [{ classification: `'${step}'` }, amount]));
});

describe("3032 2026.3: avenant n° 44, from 1 December 2026, the month after its extension", async () => {
  const agreement = await load("3032-esthetique-cosmetique", "2026.3", "esthétique cosmétique");
  metadata(agreement.version, "2026-12-01", undefined, "Avenant n° 44 du 3 septembre 2026", "KALITEXT000055221750");
  const INSTITUTES: Record<string, number> = {
    "135": 1885, "150": 1898, "160": 1915, "175": 1933, "180": 1955, "200": 2035, "230": 2113, "250": 2346, "270": 2891, "300": 3953,
  };
  const TEACHING: Record<string, number> = {
    "135-A": 1885, "135-B": 1923, "150-A": 1898, "150-B": 1937, "200-A": 2035, "200-B": 2076, "230-A": 2113, "230-B": 2156,
    "240-A": 2164, "240-B": 2208, "245-A": 2202, "245-B": 2247, "250-A": 2346, "250-B": 2393, "270-A": 2891, "270-B": 2949,
    "300-A": 3953, "300-B": 4032,
  };
  grid(agreement, Object.entries(INSTITUTES).map(([c, amount]) => [{ secteur: "'instituts de beauté et services généraux'", classification: `'${c}'` }, amount]));
  grid(agreement, Object.entries(TEACHING).map(([c, amount]) => [{ secteur: "'enseignement technique et professionnel'", classification: `'${c}'` }, amount]));
});

describe("1922 2026.1: points of 15.41 € and 10.22 €, from 1 December 2026, the month after the extension", async () => {
  const agreement = await load("1922-radiodiffusion", "2026.1", "radiodiffusion");
  metadata(agreement.version, "2026-12-01", undefined, "Accord du 17 juillet 2026", "KALITEXT000055221611");
  // Annex 1 of the accord.
  grid(agreement, [
    [{ indice: "122" }, 1869.64], [{ indice: "124" }, 1890.08], [{ indice: "131" }, 1961.62],
    [{ indice: "135" }, 2002.5], [{ indice: "145" }, 2104.7], [{ indice: "169" }, 2349.98],
  ]);
});

describe("3090 2026.1: avenant du 23 juillet 2026, from 1 September 2026, extended on 24 November 2026", async () => {
  const agreement = await load("3090-spectacle-vivant-prive", "2026.1", "spectacle vivant privé");
  metadata(agreement.version, "2026-09-01", "2026-11-24", "Avenant du 23 juillet 2026", "KALITEXT000055221771");
  const OFFICE: Record<string, number[]> = {
    "cadres groupe 2": [2875.78, 2994.39, 3113.05, 3231.68, 3350.32],
    "cadres groupe 3": [2522.52, 2641.18, 2759.81, 2878.44, 2997.06],
    "agents de maîtrise": [2130.59, 2207.7, 2290.74, 2358.38, 2427.19],
    "employés qualifiés groupe 1": [1935.42, 1983.39, 2040.61, 2090.01, 2151.7],
    "employés qualifiés groupe 2": [1872.02, 1887.02, 1924.35, 1926.63, 1960.45],
    "employés": [1867.02, 1872.02, 1877.02, 1882.02, 1887.02],
  };
  const office = "'administrative et commerciale'";
  grid(agreement, [[{ filière: office, catégorie: "'cadres groupe 1'" }, 3631.85]]);
  for (const [category, amounts] of Object.entries(OFFICE)) {
    grid(agreement, amounts.map((amount, index) => [{ filière: office, catégorie: `'${category}'`, échelon: String(index + 1) }, amount]));
  }
  const TECHNICAL: Record<string, number> = {
    "cadres groupe 2": 2698.21, "cadres groupe 3": 2396.39, "agents de maîtrise": 2147.65,
    "employés qualifiés groupe 1": 1944.41, "employés qualifiés groupe 2": 1872.02, "employés": 1867.02,
  };
  grid(agreement, Object.entries(TECHNICAL).map(([category, amount]) => [{ filière: "'technique'", catégorie: `'${category}'` }, amount]));
});

describe("3249 2026.8 to 2026.10: five regional accords of September 2026, extended on 28 November 2026", async () => {
  const value = "carrières et matériaux de construction";
  const june = await load("3249-carrieres-materiaux", "2026.8", value);
  const july = await load("3249-carrieres-materiaux", "2026.9", value);
  const september = await load("3249-carrieres-materiaux", "2026.10", value);
  const before = await load("3249-carrieres-materiaux", "2026.7", value);
  for (const [agreement, from] of [[june, "2026-06-01"], [july, "2026-07-01"], [september, "2026-09-01"]] as const) {
    metadata(agreement.version, from, "2026-11-28", "Île-de-France, accord du 3 septembre 2026", "KALITEXT000055221793");
    metadata(agreement.version, from, "2026-11-28", "Hauts-de-France, accord du 8 septembre 2026", "KALITEXT000055221812");
    metadata(agreement.version, from, "2026-11-28", "Normandie, accord du 11 septembre 2026", "KALITEXT000055221831");
    metadata(agreement.version, from, "2026-11-28", "Nouvelle-Aquitaine, accord du 15 septembre 2026", "KALITEXT000055257783");
  }
  metadata(september.version, "2026-09-01", "2026-11-28", "Grand Est, accord du 17 septembre 2026", "KALITEXT000055257801");
  const STEPS = ["1.1", "1.2", "2.1", "2.2", "2.3", "3.1", "3.2", "3.3", "4.1", "4.2", "4.3", "5.1", "5.2", "5.3", "6.1", "6.2", "6.3", "7.1", "7.2", "7.3"];
  const GRIDS: Record<string, number[]> = {
    "Île-de-France": [1885, 1889, 1897, 1923, 1957, 1969, 2000, 2060, 2069, 2104, 2178, 2187, 2252, 2409, 2451, 2546, 2748, 2814, 2975, 3240],
    "Hauts-de-France": [1886, 1891, 1899, 1929, 1951, 1960, 1991, 2046, 2056, 2092, 2159, 2165, 2236, 2380, 2422, 2517, 2708, 2761, 2929, 3179],
    Normandie: [1874, 1880, 1890, 1898, 1924, 1928, 1949, 1995, 2020, 2059, 2118, 2133, 2207, 2342, 2355, 2485, 2666, 2695, 2903, 3142],
    "Nouvelle-Aquitaine": [1868, 1878, 1892, 1905, 1936, 1950, 1980, 2030, 2044, 2077, 2143, 2158, 2223, 2370, 2418, 2512, 2699, 2767, 2932, 3191],
  };
  const GRAND_EST = [1876, 1896, 1903, 1932, 1955, 1963, 2006, 2047, 2058, 2108, 2164, 2171, 2254, 2387, 2431, 2539, 2718, 2770, 2955, 3191];
  const minimums = (agreement: typeof june, region: string, extra: Record<string, string> = {}) =>
    STEPS.map((step) => {
      agreement.set({ région: `'${region}'`, "niveau et échelon": `'${step}'`, ...extra });
      return agreement.value("salaire minimum conventionnel");
    });
  for (const [region, amounts] of Object.entries(GRIDS)) {
    it(`${region}: the 20 amounts of the accord from 1 June 2026`, () => {
      for (const agreement of [june, july, september]) assert.deepEqual(minimums(agreement, region), amounts);
    });
  }
  it("Grand Est: the 20 amounts of the accord from 1 September 2026, 1.1 at 1 839 € before", () => {
    assert.deepEqual(minimums(september, "Grand Est"), GRAND_EST);
    assert.equal(minimums(july, "Grand Est")[0], 1839);
  });
  it("leaves the other regions and the préfabrication béton grid as in 2026.7", () => {
    for (const region of ["Auvergne-Rhône-Alpes", "Bourgogne-Franche-Comté", "Bretagne", "Centre-Val de Loire", "Occitanie", "Pays de la Loire", "Sud PACA et Corse"]) {
      assert.deepEqual(minimums(september, region), minimums(before, region), region);
    }
    for (const region of ["Île-de-France", "Grand Est"]) {
      const concrete = { "préfabrication béton": "oui" };
      assert.deepEqual(minimums(september, region, concrete), minimums(before, region, concrete), region);
    }
  });
});
