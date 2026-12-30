// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

const agreement = "1631-hotellerie-plein-air";
const value = "hôtellerie de plein air";
const namespace = `paie . convention collective . ${value}`;
// The conventional contributions the agreement adds, on rules of its own.
const CONVENTIONAL_CONTRIBUTIONS = /financement du paritarisme|cotisations employeur avec|formation professionnelle conventionnelle/;
const version = COMPILED_VERSIONS[agreement]?.find((entry: { version: string }) => entry.version === "2025.3");
assert.ok(version);
const extension = await version.loadRules();
const rules: Record<string, Rule> = { ...modeleSocial };
const choice = rules["paie . convention collective"] as Rule & { "une possibilité": string[] };
rules["paie . convention collective"] = { ...choice, "une possibilité": [...choice["une possibilité"], value] } as Rule;
Object.assign(rules, extension);
const engine = new Engine(rules, { logger: { log() {}, warn() {}, error() {} } });

function setCoefficient(coefficient: number, quotité = "100%") {
  engine.setSituation({
    "paie . convention collective": `'${value}'`,
    [`${namespace} . coefficient`]: coefficient,
    "paie . contrat . temps de travail . quotité": quotité,
  });
}

function minimum() {
  return engine.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue;
}

describe("IDCC 1631 — 2025.3 salary minimums and payroll audit", () => {

  it("marks an unknown coefficient outside the grid", () => {
    setCoefficient(301);
    assert.equal(minimum(), null);
  });

  it("is isolated from another convention", () => {
    setCoefficient(300);
    engine.setSituation({ "paie . convention collective": "'droit commun'" });
    assert.equal(engine.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue, null);
  });

  it("does not redefine payroll-wide endpoints or collide with modele-social", () => {
    assert.equal(Object.keys(extension).filter((name) => !CONVENTIONAL_CONTRIBUTIONS.test(name)).some((name) => name.includes("cotisations") || name.includes("prévoyance") || name.includes("santé") || name.includes("formation professionnelle") || name.includes("exonération cotisation AT")), false);
    assert.equal(Object.keys(extension).some((name) => name in modeleSocial), false);
  });
});
