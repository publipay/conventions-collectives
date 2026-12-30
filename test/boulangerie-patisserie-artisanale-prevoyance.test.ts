// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

const agreement = "0843-boulangerie-patisserie-artisanale";
const value = "boulangerie-pâtisserie artisanale";
const namespace = `paie . convention collective . ${value}`;
const version = COMPILED_VERSIONS[agreement]?.find((entry) => entry.version === "2026.6");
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

function setSituation(cadre: "oui" | "non") {
  engine.setSituation({
    "paie . convention collective": `'${value}'`,
    [`${namespace} . niveau`]: cadre === "oui" ? "'C1'" : "'170'",
    "paie . contrat . salaire de base": "2000 €/mois",
    "paie . contrat . statut cadre": cadre,
  });
}

describe("IDCC 843 — rente éducation conventionnelle", () => {
  it("applies 0.065 % in all, split 0.043 % / 0.022 % for non-cadres and all employer for cadres", () => {
    const expected = { non: 0.86, oui: 1.3 } as const;
    for (const cadre of ["non", "oui"] as const) {
      setSituation(cadre);
      assert.ok(Math.abs((engine.evaluate(`${namespace} . prévoyance . rente éducation . employeur`).nodeValue as number) - expected[cadre]) < 1e-9);
      assert.ok(Math.abs((engine.evaluate(`${namespace} . prévoyance . rente éducation`).nodeValue as number) - 1.3) < 1e-9);
    }
  });

  it("does not alter the standard social contribution endpoint", () => {
    setSituation("non");
    assert.equal(engine.evaluate("paie . cotisations . santé . prévoyance . conventionnelle").nodeValue, 0);
  });
});
