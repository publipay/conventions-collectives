// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

const agreement = "3013-librairie";
const value = "librairie";
const namespace = `paie . convention collective . ${value}`;
// The conventional contributions the agreement adds, on rules of its own.
const CONVENTIONAL_CONTRIBUTIONS = /financement du paritarisme|cotisations employeur avec|formation professionnelle conventionnelle/;
const version = COMPILED_VERSIONS[agreement]?.find((entry: { version: string }) => entry.version === "2026.5");
assert.ok(version);
const extension = await version.loadRules();
const rules: Record<string, Rule> = { ...modeleSocial };
const choice = rules["paie . convention collective"] as Rule & { "une possibilité": string[] };
rules["paie . convention collective"] = { ...choice, "une possibilité": [...choice["une possibilité"], value] } as Rule;
Object.assign(rules, extension);
const engine = new Engine(rules, { logger: { log() {}, warn() {}, error() {} } });

function setLevel(level: string) {
  engine.setSituation({
    "paie . convention collective": `'${value}'`,
    [`${namespace} . niveau`]: `'${level}'`,
    "paie . contrat . temps de travail . quotité": "100%",
  });
}

function minimum() {
  return engine.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue;
}

describe("IDCC 3013 — 2026.5 salary minimums and payroll audit", () => {
  it("uses the official 1 April 2026 effective date", () => {
    assert.equal(version.validFrom, "2026-04-01");
    assert.ok(version.sources.some((source: string) => source.includes("KALITEXT000053926509")));
  });

  it("prorates the minimum once for part-time work", () => {
    setLevel("8");
    engine.setSituation({ "paie . convention collective": `'${value}'`, [`${namespace} . niveau`]: "'8'", "paie . contrat . temps de travail . quotité": "50%" });
    assert.equal(minimum(), 1213);
  });

  it("marks an unknown level outside the grid", () => {
    setLevel("13");
    assert.equal(minimum(), 0);
  });

  it("is isolated from another convention", () => {
    setLevel("8");
    engine.setSituation({ "paie . convention collective": "'droit commun'" });
    assert.equal(engine.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue, null);
  });

  it("does not redefine payroll-wide endpoints or collide with modele-social", () => {
    assert.equal(Object.keys(extension).filter((name) => !CONVENTIONAL_CONTRIBUTIONS.test(name)).some((name) => name.includes("cotisations") || name.includes("prévoyance") || name.includes("santé") || name.includes("formation professionnelle") || name.includes("exonération cotisation AT")), false);
    assert.equal(Object.keys(extension).some((name) => name in modeleSocial), false);
  });
});
