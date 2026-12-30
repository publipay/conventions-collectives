// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

const value = "ports de plaisance";
const namespace = `paie . convention collective . ${value}`;

async function makeEngine() {
  const version = COMPILED_VERSIONS["1182-ports-plaisance"]?.find((v) => v.version === "2025.2");
  assert.ok(version);
  const extension = await version.loadRules();
  const rules: Record<string, Rule> = { ...modeleSocial };
  const choice = rules["paie . convention collective"] as Rule & { "une possibilité": string[] };
  rules["paie . convention collective"] = { ...choice, "une possibilité": [...choice["une possibilité"], value] } as Rule;
  Object.assign(rules, extension);
  return new Engine(rules, { logger: { log() {}, warn() {}, error() {} } });
}

describe("IDCC 1182 ports de plaisance", () => {
  it("calculates the sourced point minimum and prorates it", async () => {
    const engine = await makeEngine();
    engine.setSituation({
      "paie . convention collective": `'${value}'`,
      [`${namespace} . coefficient`]: 225,
      "paie . contrat . temps de travail . quotité": "50%",
    });
    assert.equal(engine.evaluate(`${namespace} . valeur du point`).nodeValue, 11.88);
    assert.equal(engine.evaluate(`${namespace} . grille mensuelle`).nodeValue, 2673);
    assert.equal(engine.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue, 1336.5);
  });

  it("computes the minimum of employee coefficients below 225 and rejects those under 155", async () => {
    const engine = await makeEngine();
    engine.setSituation({ "paie . convention collective": `'${value}'`, [`${namespace} . coefficient`]: 170 });
    assert.equal(engine.evaluate(`${namespace} . coefficient hors grille`).nodeValue, false);
    assert.equal(engine.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue, 2019.6);
    engine.setSituation({ "paie . convention collective": `'${value}'`, [`${namespace} . coefficient`]: 150 });
    assert.equal(engine.evaluate(`${namespace} . coefficient hors grille`).nodeValue, true);
  });

  it("exposes the official 60/40 health and protection split without inventing a total rate", async () => {
    const engine = await makeEngine();
    engine.setSituation({ "paie . convention collective": `'${value}'` });
    assert.equal(engine.evaluate(`${namespace} . cotisation prévoyance part patronale`).nodeValue, 60);
    assert.equal(engine.evaluate(`${namespace} . cotisation prévoyance part salariale`).nodeValue, 40);

    assert.equal(engine.evaluate(`${namespace} . audit paie`).nodeValue, false);
  });

  it("rejects unsupported coefficients and stays isolated from other agreements", async () => {
    const engine = await makeEngine();
    engine.setSituation({ "paie . convention collective": `'${value}'`, [`${namespace} . coefficient`]: 700 });
    assert.equal(engine.evaluate(`${namespace} . coefficient hors grille`).nodeValue, true);
    assert.equal(engine.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue, 8316);
    assert.equal(Object.keys(engine.getParsedRules()).some((name) => name.includes("ports de plaisance . cotisation")), true);
  });
});
