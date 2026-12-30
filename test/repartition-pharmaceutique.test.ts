// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

const namespace = "paie . convention collective . répartition pharmaceutique";

async function engine(versionNumber: string) {
  const version = COMPILED_VERSIONS["1621-repartition-pharmaceutique"]?.find((v) => v.version === versionNumber);
  assert.ok(version);
  const extension = await version.loadRules();
  const rules: Record<string, Rule> = { ...modeleSocial, ...extension };
  const choice = rules["paie . convention collective"] as Rule & { "une possibilité": string[] };
  rules["paie . convention collective"] = {
    ...choice,
    "une possibilité": [...new Set([...choice["une possibilité"], "répartition pharmaceutique"])],
  } as Rule;
  return new Engine(rules, { logger: { log() {}, warn() {}, error() {} } });
}

describe("répartition pharmaceutique (IDCC 1621)", () => {

  it("prorate la rémunération mensuelle selon la quotité", async () => {
    const e = await engine("2025.2");
    e.setSituation({
      "paie . convention collective": "'répartition pharmaceutique'",
      [`${namespace} . coefficient`]: 300,
      "paie . contrat . statut cadre": "non",
      "paie . contrat . temps de travail . quotité": "50%",
    });
    assert.equal(e.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue, 1436.41);
  });

  it("ne extrapole pas un coefficient absent", async () => {
    const e = await engine("2025.2");
    e.setSituation({
      "paie . convention collective": "'répartition pharmaceutique'",
      [`${namespace} . coefficient`]: 301,
      "paie . contrat . statut cadre": "non",
    });
    assert.equal(e.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue, 0);
    assert.equal(e.evaluate(`${namespace} . coefficient hors grille`).nodeValue, true);
  });
});
