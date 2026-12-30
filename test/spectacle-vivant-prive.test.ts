// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

const id = "3090-spectacle-vivant-prive";
const ns = "paie . convention collective . spectacle vivant privé";

async function makeEngine() {
  const version = COMPILED_VERSIONS[id]?.find((candidate) => candidate.version === "2025.4");
  assert.ok(version, "IDCC 3090 must be exported");
  assert.equal(version.validFrom, "2025-09-01");
  const extension = await version.loadRules();
  const rules: Record<string, Rule> = { ...modeleSocial };
  const choice = rules["paie . convention collective"] as Rule & { "une possibilité": string[] };
  rules["paie . convention collective"] = {
    ...choice,
    "une possibilité": [...choice["une possibilité"], "spectacle vivant privé"],
  } as Rule;
  Object.assign(rules, extension);
  const engine = new Engine(rules, { logger: { log() {}, warn() {}, error() {} } });
  engine.setSituation({
    "paie": "oui",
   
    "paie . convention collective": "'spectacle vivant privé'",
    "paie . contrat . temps de travail . quotité": "100%",
  });
  return engine;
}

const get = (engine: Engine, rule: string) => engine.evaluate(`${ns} . ${rule}`);

describe("IDCC 3090 — spectacle vivant privé", () => {

  it("is inactive outside the selected convention", async () => {
    const engine = await makeEngine();
    engine.setSituation({ "paie . convention collective": "'télécommunications'" });
    assert.equal(get(engine, "salaire minimum conventionnel").nodeValue, null);
  });
});
