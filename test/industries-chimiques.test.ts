// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

const agreement = "0044-industries-chimiques";
const value = "industries chimiques";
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

/** Monthly minimum salaries for 35 hours, accord of 3 December 2025. */
const GRID: Record<number, number> = {
  130: 1877.13,
  140: 1898.37,
  150: 1924.18,
  160: 1941.34,
  175: 1984.24,
  190: 2020.24,
  205: 2049.34,
  225: 2061.68,
  235: 2132.51,
  250: 2244.51,
  275: 2438.11,
  300: 2658.27,
  325: 2878.27,
  350: 3096.78,
  360: 3184.97,
  400: 3537.54,
  460: 4065.12,
  480: 4244.43,
  510: 4504.35,
  550: 4859.46,
  660: 5826.82,
  770: 6800.05,
  880: 7764.57,
};

/** Calculation coefficients of the accord: the minimum is (reference salary + (K - 100) points) × it. */
const CALCULATION: Record<number, number> = {
  130: 0.888, 140: 0.862, 150: 0.84, 160: 0.816, 175: 0.79, 190: 0.764, 205: 0.738, 225: 0.698,
  235: 0.701, 250: 0.707, 275: 0.718, 300: 0.735, 325: 0.75, 350: 0.763, 360: 0.768, 400: 0.786,
  460: 0.808, 480: 0.815, 510: 0.823, 550: 0.834, 660: 0.857, 770: 0.875, 880: 0.888,
};

function setSituation(coefficient: number | undefined, quota = "100%") {
  engine.setSituation({
    "paie . convention collective": `'${value}'`,
    ...(coefficient === undefined ? {} : { [`${namespace} . coefficient`]: coefficient }),
    "paie . contrat . temps de travail . quotité": quota,
  });
}

function minimum() {
  const result = engine.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue;
  assert.equal(typeof result, "number");
  return Math.round((result as number) * 100) / 100;
}

const outOfGrid = () => engine.evaluate(`${namespace} . coefficient hors grille`).nodeValue;

describe("IDCC 44 — 2026.6 payroll audit and minimum salaries", () => {

  it("has 23 coefficients", () => {
    assert.equal(Object.keys(GRID).length, 23);
  });

  it("is consistent with the reference salary and value of the accord", () => {
    for (const [coefficient, expected] of Object.entries(GRID)) {
      const formula = (1848.69 + (Number(coefficient) - 100) * 8.84) * CALCULATION[Number(coefficient)]!;
      assert.equal(Math.round(formula * 100) / 100, expected, coefficient);
    }
  });

  for (const [coefficient, expected] of Object.entries(GRID)) {
    it(`gives ${expected} € a month for coefficient ${coefficient}`, () => {
      setSituation(Number(coefficient));
      assert.equal(minimum(), expected);
      assert.equal(outOfGrid(), false);
    });
  }

  it("prorates the minimum once for part-time work", () => {
    setSituation(250, "50%");
    assert.equal(minimum(), 1122.26);
    setSituation(400, "80%");
    assert.equal(minimum(), 2830.03);
  });

  it("rejects coefficients outside the grid", () => {
    for (const coefficient of [0, 100, 120, 135, 170, 230, 500, 881, 1000]) {
      setSituation(coefficient);
      assert.equal(outOfGrid(), true, `${coefficient}`);
      assert.equal(minimum(), 0, `${coefficient}`);
    }
  });

  it("reports a missing coefficient as outside the grid", () => {
    setSituation(undefined);
    assert.equal(outOfGrid(), true);
    assert.equal(minimum(), 0);
  });

  it("applies the extended branch health minimum through standard health endpoints", () => {
    setSituation(250);
    engine.setSituation({
      "paie . convention collective": `'${value}'`,
      [`${namespace} . coefficient`]: 250,
      "paie . contrat . temps de travail . quotité": "100%",
      "paie . assiettes . cotisations": "3000 €/mois",
      "paie . paramètres . plafond sécurité sociale": "4000 €/mois",
      "paie . contrat . statut cadre": "non",
    });
    assert.equal(minimum(), 2244.51);
    assert.equal(engine.evaluate(`${namespace} . santé 2025 . montant contractuel`).nodeValue, 60);
    assert.equal(engine.evaluate("paie . cotisations . santé . complémentaire santé . montant").nodeValue, 60);
    assert.equal(engine.evaluate("paie . cotisations . santé . complémentaire santé . part employeur").nodeValue, 30);
    assert.equal(engine.evaluate("paie . cotisations . santé . complémentaire santé . part salarié").nodeValue, 30);

    engine.setSituation({
      "paie . convention collective": `'${value}'`,
      [`${namespace} . coefficient`]: 250,
      "paie . assiettes . cotisations": "3000 €/mois",
      "paie . paramètres . plafond sécurité sociale": "4000 €/mois",
      "paie . régimes spécifiques . Alsace-Moselle": "oui",
    });
    assert.equal(engine.evaluate(`${namespace} . santé 2025 . montant contractuel`).nodeValue, 32.8);
    assert.equal(engine.evaluate("paie . cotisations . santé . complémentaire santé . part employeur").nodeValue, 16.4);
    assert.equal(engine.evaluate("paie . cotisations . santé . complémentaire santé . part salarié").nodeValue, 16.4);
  });

  it("accepts a more favorable health contract and zero only for a validated dispensation", () => {
    setSituation(250);
    const common = {
      "paie . convention collective": `'${value}'`,
      [`${namespace} . coefficient`]: 250,
      "paie . assiettes . cotisations": "3000 €/mois",
      "paie . paramètres . plafond sécurité sociale": "4000 €/mois",
    };
    engine.setSituation({ ...common, [`${namespace} . santé 2025 . montant contractuel`]: "80 €/mois" });
    assert.equal(engine.evaluate("paie . cotisations . santé . complémentaire santé . montant").nodeValue, 80);
    assert.equal(engine.evaluate("paie . cotisations . santé . complémentaire santé . part employeur").nodeValue, 40);
    engine.setSituation({ ...common, [`${namespace} . santé 2025 . montant contractuel`]: "0 €/mois" });
    assert.equal(engine.evaluate("paie . cotisations . santé . complémentaire santé . montant").nodeValue, 0);
  });

  it("does not add IDCC-specific forfaits, AT/MP, formation, or generic conventional protection", () => {
    const situation = {
      "paie . convention collective": `'${value}'`,
      [`${namespace} . coefficient`]: 250,
      "paie . assiettes . cotisations": "3000 €/mois",
      "paie . employeur . effectif": 5,
      "paie . employeur . établissement . taux AT": "2%",
    };
    engine.setSituation(situation);
    const baseline = new Engine(modeleSocial, { logger: { log() {}, warn() {}, error() {} } });
    const { [`${namespace} . coefficient`]: _coefficient, ...baselineSituation } = situation;
    baseline.setSituation({ ...baselineSituation, "paie . convention collective": "'droit commun'" });
    for (const endpoint of [
      "paie . cotisations . accidents du travail",
      "paie . cotisations . autres employeur . formation professionnelle",
      "paie . cotisations . santé . prévoyance . conventionnelle . part employeur",
      "paie . cotisations . santé . prévoyance . conventionnelle . part salarié",
      "paie . assiettes . forfaitaire",
    ]) {
      assert.deepEqual(engine.evaluate(endpoint).nodeValue, baseline.evaluate(endpoint).nodeValue, endpoint);
    }
  });

  it("leaves the extension inapplicable for another agreement", () => {
    setSituation(250);
    engine.setSituation({ "paie . convention collective": "'droit commun'" });
    assert.equal(engine.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue, null);
    assert.equal(engine.evaluate(`${namespace} . coefficient hors grille`).nodeValue, null);
  });
});
