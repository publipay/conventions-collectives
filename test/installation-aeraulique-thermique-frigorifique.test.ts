// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

const id = "1412-installation-aeraulique-thermique-frigorifique";
const ns = "paie . convention collective . installation aeraulique thermique frigorifique";

async function makeEngine() {
  const version = COMPILED_VERSIONS[id]?.find((v) => v.version === "2026.3");
  assert.ok(version, "IDCC 1412 must be exported");
  const extension = await version.loadRules();
  const rules: Record<string, Rule> = { ...modeleSocial };
  const choice = rules["paie . convention collective"] as Rule & { "une possibilité": string[] };
  rules["paie . convention collective"] = { ...choice, "une possibilité": [...choice["une possibilité"], "installation aeraulique thermique frigorifique"] } as Rule;
  Object.assign(rules, extension);
  return new Engine(rules, { logger: { log() {}, warn() {}, error() {} } });
}

function set(engine: Engine, inputs: Record<string, string | number> = {}) {
  engine.setSituation({
    "paie": "oui",
   
    "paie . convention collective": "'installation aeraulique thermique frigorifique'",
    [`${ns} . coefficient`]: 300,
    ...Object.fromEntries(Object.entries(inputs).map(([key, value]) => [key.includes(" . ") ? key : `${ns} . ${key}`, value])),
  });
}

const get = (engine: Engine, rule: string) => engine.evaluate(`${ns} . ${rule}`);

describe("IDCC 1412 — 2026 minimum salaries", () => {
  it("evaluates the sourced monthly minimum and prorates it once", async () => {
    const engine = await makeEngine();
    set(engine, { coefficient: 300 });
    assert.equal(get(engine, "salaire minimum conventionnel").nodeValue, 2471.98);
    set(engine, { coefficient: 300, "paie . contrat . temps de travail . quotité": "50 %" });
    assert.equal(get(engine, "salaire minimum conventionnel").nodeValue, 1235.99);
  });

  it("rejects classifications absent from the published grid", async () => {
    const engine = await makeEngine();
    set(engine, { coefficient: 999 });
    assert.equal(get(engine, "salaire minimum conventionnel").nodeValue, 0);
    assert.equal(get(engine, "salaire minimum annuel conventionnel").nodeValue, 0);
    assert.equal(get(engine, "coefficient hors grille").nodeValue, true);
  });
});
