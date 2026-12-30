// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

const value = "entreprises d'architecture";
const namespace = `paie . convention collective . ${value}`;
const version = COMPILED_VERSIONS["2332-entreprises-architecture"]?.find((entry) => entry.version === "2026.3");
assert.ok(version);
const extension = await version.loadRules();
const rules: Record<string, Rule> = { ...modeleSocial };
const choice = rules["paie . convention collective"] as Rule & { "une possibilité": string[] };
rules["paie . convention collective"] = {
  ...choice,
  "une possibilité": [...choice["une possibilité"], value],
} as Rule;
Object.assign(rules, extension);
const engine = new Engine(rules, { logger: { log() {}, warn() {}, error() {} } });

function setSituation(coefficient: number, zone: string, quota = "100%") {
  engine.setSituation({
    "paie . convention collective": `'${value}'`,
    [`${namespace} . coefficient`]: coefficient,
    [`${namespace} . zone`]: `'${zone}'`,
    "paie . contrat . temps de travail . quotité": quota,
  });
}

function amount() {
  const result = engine.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue;
  assert.equal(typeof result, "number");
  return Math.round((result as number) * 100) / 100;
}

describe("IDCC 2332 — entreprises d'architecture 2026.3", () => {

  it("reports an unknown zone and leaves another agreement untouched", () => {
    setSituation(300, "national");
    assert.equal(engine.evaluate(`${namespace} . zone hors accord`).nodeValue, true);
    assert.equal(amount(), 0);
    engine.setSituation({ "paie . convention collective": "'droit commun'" });
    assert.equal(engine.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue, null);
  });
});
