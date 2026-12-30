// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

const agreement = "1659-rouissage-teillage-lin";
const value = "rouissage teillage lin";
const namespace = `paie . convention collective . ${value}`;
const version = COMPILED_VERSIONS[agreement]?.find((entry) => entry.version === "2025.1");
assert.ok(version);
const extension = await version.loadRules();
const rules: Record<string, Rule> = { ...modeleSocial };
const choice = rules["paie . convention collective"] as Rule & { "une possibilité": string[] };
rules["paie . convention collective"] = { ...choice, "une possibilité": [...choice["une possibilité"], value] } as Rule;
Object.assign(rules, extension);
const engine = new Engine(rules, { logger: { log() {}, warn() {}, error() {} } });

function setSituation(coefficient: number, quotité = "100%") {
  engine.setSituation({
    "paie . convention collective": `'${value}'`,
    [`${namespace} . coefficient`]: coefficient,
    "paie . contrat . temps de travail . quotité": quotité,
  });
}

function minimum() {
  return engine.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue;
}

describe("IDCC 1659 — 2025.1 salaires et audit paie", () => {

  it("rejects classifications outside the sourced grid", () => {
    setSituation(180);
    assert.equal(engine.evaluate(`${namespace} . coefficient hors grille`).nodeValue, true);
    assert.equal(minimum(), null);
  });

  it("exposes the payroll audit and keeps standard contributions isolated", () => {
    assert.equal(engine.evaluate(`${namespace} . audit paie`).nodeValue, true);
    assert.equal(Object.keys(extension).some((name) => name in modeleSocial), false);
    assert.equal(Object.keys(extension).some((name) => /cotisations|prévoyance|santé|formation professionnelle|retraite|AT/.test(name)), false);
  });

  it("is inapplicable for another collective agreement", () => {
    setSituation(120);
    engine.setSituation({ "paie . convention collective": "'droit commun'" });
    assert.equal(engine.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue, null);
  });
});
