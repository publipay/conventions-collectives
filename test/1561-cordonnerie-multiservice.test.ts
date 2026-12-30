// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

describe("IDCC 1561 — cordonnerie multiservice", () => {
  it("evaluates the sourced 2026 grid and isolates the namespace", async () => {
    const version = COMPILED_VERSIONS["1561-cordonnerie-multiservice"]?.find((v) => v.version === "2026.2");
    assert.ok(version);
    const extension = await version.loadRules();
    const rules: Record<string, Rule> = { ...modeleSocial };
    const namespace = "paie . convention collective . cordonnerie multiservice";
    for (const name of Object.keys(extension)) {
      assert.ok(name === namespace || name.startsWith(`${namespace} . `), name);
      assert.ok(!(name in rules), `Duplicate modele-social rule: ${name}`);
    }
    const choice = rules["paie . convention collective"] as Rule & { "une possibilité": string[] };
    rules["paie . convention collective"] = { ...choice, "une possibilité": [...new Set([...choice["une possibilité"], "cordonnerie multiservice"])] } as Rule;
    Object.assign(rules, extension);
    const engine = new Engine(rules, { logger: { log() {}, warn() {}, error() {} } });
    engine.setSituation({
      "paie . convention collective": "'cordonnerie multiservice'",
      [`${namespace} . classification`]: "'IV-2'",
      "paie . contrat . temps de travail . quotité": "50 %",
    });
    assert.equal(engine.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue, 1145.78);
    engine.setSituation({ "paie . convention collective": "'cordonnerie multiservice'", [`${namespace} . classification`]: "'X'" });
    assert.equal(engine.evaluate(`${namespace} . classification hors grille`).nodeValue, true);
    assert.equal(engine.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue, 0);
    assert.equal(engine.evaluate(`${namespace} . audit paie`).nodeValue, false);
  });
});
