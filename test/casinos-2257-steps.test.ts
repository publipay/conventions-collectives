// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

// Jeux traditionnels grids read in Légifrance, independently of the YAML:
// avenant n° 24 (KALITEXT000051447213) second column, avenant n° 25 (KALITEXT000054040443).
const agreement = "2257-casinos";
const value = "casinos";
const namespace = `paie . convention collective . ${value}`;

const STEPS: Record<string, { validFrom: string; source: string; grid: Record<number, number> }> = {
  "2025.2": {
    validFrom: "2025-07-01",
    source: "KALITEXT000051447213",
    grid: { 100: 1827, 105: 1838, 110: 1848, 120: 1873, 130: 1888, 140: 2001, 150: 2144, 160: 2287, 170: 2430, 175: 2529, 180: 2591, 190: 2727, 200: 2892 },
  },
};

async function engineOf(revision: string) {
  const version = COMPILED_VERSIONS[agreement]?.find((entry) => entry.version === revision);
  assert.ok(version, revision);
  const extension = await version.loadRules();
  const rules: Record<string, Rule> = { ...modeleSocial };
  const choice = rules["paie . convention collective"] as Rule & { "une possibilité": string[] };
  rules["paie . convention collective"] = { ...choice, "une possibilité": [...choice["une possibilité"], value] } as Rule;
  Object.assign(rules, extension);
  return { version, engine: new Engine(rules, { logger: { log() {}, warn() {}, error() {} } }) };
}

function minimum(engine: Engine, indice: number | undefined, quota = "100%") {
  engine.setSituation({
    "paie . convention collective": `'${value}'`,
    ...(indice === undefined ? {} : { [`${namespace} . indice`]: indice }),
    "paie . contrat . temps de travail . quotité": quota,
  });
  const result = engine.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue;
  assert.equal(typeof result, "number");
  return Math.round((result as number) * 100) / 100;
}

describe("IDCC 2257 — jeux traditionnels steps after avenant n° 24 first column", () => {
  for (const [revision, step] of Object.entries(STEPS)) {
    describe(revision, async () => {
      const { version, engine } = await engineOf(revision);

      it("records the effective date and source", () => {
        assert.equal(version.validFrom, step.validFrom);
        assert.ok(version.sources.some((source) => source.includes(step.source)));
      });

      for (const [indice, expected] of Object.entries(step.grid)) {
        it(`gives ${expected} € a month for index ${indice}`, () => {
          assert.equal(minimum(engine, Number(indice)), expected);
          assert.equal(engine.evaluate(`${namespace} . indice hors grille`).nodeValue, false);
        });
      }

      it("prorates once for part-time work", () => {
        assert.equal(minimum(engine, 140, "50%"), step.grid[140]! / 2);
        assert.equal(minimum(engine, 200, "80%"), Math.round(step.grid[200]! * 0.8 * 100) / 100);
      });

      it("rejects missing and unknown indices", () => {
        for (const indice of [115, 201]) {
          assert.equal(minimum(engine, indice), 0);
          assert.equal(engine.evaluate(`${namespace} . indice hors grille`).nodeValue, true);
        }
        assert.equal(minimum(engine, undefined), 0);
        assert.equal(engine.evaluate(`${namespace} . indice hors grille`).nodeValue, true);
      });
    });
  }
});
