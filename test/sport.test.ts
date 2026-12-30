// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

const namespace = "paie . convention collective . sport";
const quiet = { logger: { log() {}, warn() {}, error() {} } };

// 2026.6 without redefining any modele-social rule.
for (const versionNumber of ["2026.6"] as const) {
  const version = COMPILED_VERSIONS["2511-sport"]?.find((v) => v.version === versionNumber);
  assert.ok(version);
  const extension = await version.loadRules();
  for (const name of Object.keys(extension)) assert.ok(!(name in modeleSocial), `Duplicate modele-social rule: ${name}`);
  const engine = new Engine({ ...modeleSocial, ...extension } as Record<string, Rule>, quiet);
  function value(rule: string) { return engine.evaluate(rule.startsWith("paie .") ? rule : `${namespace} . ${rule}`).nodeValue; }

  describe(`IDCC 2511 Sport ${versionNumber}`, () => {
    it("leaves other conventions' core endpoints unchanged", () => {
      const baseline = new Engine(modeleSocial, quiet);
      const input = { "paie . convention collective": "'autre'", "paie . assiettes . cotisations": "3000 €/mois", "paie . employeur . effectif": 5, "paie . employeur . établissement . taux AT": "2%", "paie . contrat . statut cadre": "non", "paie . paramètres . plafond sécurité sociale": "4000 €/mois" };
      engine.setSituation(input);
      baseline.setSituation(input);
      for (const rule of ["paie . cotisations . accidents du travail", "paie . cotisations . autres employeur . formation professionnelle", "paie . cotisations . santé . complémentaire santé . montant", "paie . cotisations . santé . complémentaire santé . part salarié", "paie . cotisations . santé . prévoyance . conventionnelle . part employeur"]) assert.equal(value(rule), baseline.evaluate(rule).nodeValue, rule);
    });
  });
}
