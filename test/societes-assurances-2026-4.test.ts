// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

const agreement = "1672-societes-assurances";
const value = "sociétés assurances";
const ns = `paie . convention collective . ${value}`;

async function makeEngine(revision = "2026.6") {
  const version = COMPILED_VERSIONS[agreement]?.find((v) => v.version === revision);
  assert.ok(version, revision);
  const rules: Record<string, Rule> = { ...modeleSocial };
  const choice = rules["paie . convention collective"] as Rule & { "une possibilité": string[] };
  rules["paie . convention collective"] = { ...choice, "une possibilité": [...choice["une possibilité"], value] } as Rule;
  Object.assign(rules, await version.loadRules());
  return new Engine(rules, { logger: { log() {}, warn() {}, error() {} } });
}

function set(engine: Engine, level: string | undefined, quota = "100%") {
  engine.setSituation({
    "paie . convention collective": `'${value}'`,
    ...(level === undefined ? {} : { [`${ns} . niveau`]: `'${level}'` }),
    "paie . contrat . temps de travail . quotité": quota,
  });
}
const get = (engine: Engine, rule: string) => engine.evaluate(`${ns} . ${rule}`).nodeValue;

// Annexe of the protocole d'accord du 10 juin 2026 (KALITEXT000054887698), euros a year.
const RMA_2026: Record<string, number> = { "1": 22680, "2": 24120, "3": 25580, "4": 30140, "5": 35430, "6": 45030, "7": 60940 };

describe("IDCC 1672 — 2026.6 (protocole du 10 juin 2026, non étendu)", () => {

  for (const [level, annual] of Object.entries(RMA_2026)) {
    it(`class ${level}: ${annual} euros a year`, async () => {
      const engine = await makeEngine();
      set(engine, level);
      assert.equal(get(engine, "salaire minimum annuel conventionnel"), annual);
      assert.equal(get(engine, "niveau hors grille"), false);
    });
  }

});
