// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

const id = "0275-transport-aerien-personnel-sol";
const ns = "paie . convention collective . transport aérien personnel au sol";

async function makeEngine(revision = "2025.4") {
  const version = COMPILED_VERSIONS[id]?.find((v) => v.version === revision);
  assert.ok(version, "IDCC 275 must be exported");
  const extension = await version.loadRules();
  const rules: Record<string, Rule> = { ...modeleSocial };
  const choice = rules["paie . convention collective"] as Rule & { "une possibilité": string[] };
  rules["paie . convention collective"] = {
    ...choice,
    "une possibilité": [...choice["une possibilité"], "transport aérien personnel au sol"],
  } as Rule;
  Object.assign(rules, extension);
  return new Engine(rules, { logger: { log() {}, warn() {}, error() {} } });
}

function set(engine: Engine, values: Record<string, string | number> = {}) {
  engine.setSituation({
    "paie . convention collective": "'transport aérien personnel au sol'",
    [`${ns} . coefficient`]: 245,
    "paie . contrat . statut cadre": "non",
    ...values,
  });
}

const get = (engine: Engine, rule: string) => engine.evaluate(`${ns} . ${rule}`);

describe("IDCC 275 — transport aérien personnel au sol", () => {
  it("uses the November 2025 salary grid and prorates once", async () => {
    const engine = await makeEngine();
    set(engine, { [`${ns} . coefficient`]: 245, "paie . contrat . temps de travail . quotité": "50%" });
    assert.equal(get(engine, "salaire minimum conventionnel").nodeValue, 1052.5);
  });

  it("reports an unknown coefficient instead of inventing a minimum", async () => {
    const engine = await makeEngine();
    set(engine, { [`${ns} . coefficient`]: 999 });
    assert.equal(get(engine, "salaire minimum conventionnel").nodeValue, null);
    assert.equal(get(engine, "coefficient hors grille").nodeValue, true);
  });

  it("keeps the panier amount available without folding it into the salary minimum", async () => {
    const engine = await makeEngine();
    set(engine);
    assert.equal(get(engine, "indemnité de panier").nodeValue, 7.4);
    assert.equal(get(engine, "salaire minimum conventionnel").nodeValue, 2105);
  });

  it("does not collide with unrelated convention namespaces", async () => {
    const engine = await makeEngine();
    set(engine);
    assert.equal(get(engine, "salaire minimum conventionnel").nodeValue, 2105);
    assert.equal(Object.keys(engine.getParsedRules()).some((name) => name.includes("services automobile")), false);
  });
});
