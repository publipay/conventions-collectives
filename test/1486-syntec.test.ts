// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";
import { maintenanceOf, type Motive } from "./salary-maintenance.ts";

const model = "1486-syntec";
const value = "syntec";
const namespace = `paie . convention collective . ${value}`;

async function engineOf(revision: string) {
  const version = COMPILED_VERSIONS[model]?.find((entry) => entry.version === revision);
  assert.ok(version);
  const extension = await version.loadRules();
  const rules: Record<string, Rule> = { ...modeleSocial };
  for (const name of Object.keys(extension)) {
    assert.ok(name === namespace || name.startsWith(`${namespace} . `), name);
    assert.ok(!(name in rules), `Duplicate modele-social rule: ${name}`);
  }
  const choice = rules["paie . convention collective"] as Rule & { "une possibilité": string[] };
  rules["paie . convention collective"] = {
    ...choice,
    "une possibilité": [...new Set([...choice["une possibilité"], value])],
  } as Rule;
  Object.assign(rules, extension);
  const engine = new Engine(rules, { logger: { log() {}, warn() {}, error() {} } });
  const setSituation = (context: Record<string, string | number> = {}) => {
    engine.setSituation({
      "paie . convention collective": `'${value}'`,
      "paie . contrat . statut cadre": "non",
      [`${namespace} . coefficient`]: 355,
      "paie . contrat . salaire de base": "3000 €/mois",
      "paie . employeur . effectif": 20,
      ...context,
    });
  };
  return { version, engine, setSituation };
}

const formation = "paie . cotisations . autres employeur . formation professionnelle";

describe("IDCC 1486 — 2026.7, grid and sources", async () => {
  const { version, engine, setSituation } = await engineOf("2026.7");

  it("keeps the 2025 salary grid and exposes the legal sources", () => {
    assert.equal(version.validFrom, "2026-01-01");
    setSituation();
    assert.equal(engine.evaluate(`${namespace} . salaire minimum conventionnel`).nodeValue, 2045);
    assert.ok(version.sources.some((source) => source.includes("formation professionnelle")));
    assert.ok(version.sources.some((source) => source.includes("prévoyance lourde")));
  });

  it("does not alter the standard formation endpoint for another agreement", () => {
    setSituation({ "paie . convention collective": "'droit commun'", "paie . employeur . effectif": 50 });
    assert.equal(engine.evaluate(formation).nodeValue, 30);
  });
});

// The agreement's own rate, on its own rule, on top of the legal contribution: 0.05 % (0.10 % from
// 50 employees) on top of the legal 0.55 % (1 % from 11).
describe("IDCC 1486 — 2026.7, formation contribution", async () => {
  const { engine, setSituation } = await engineOf("2026.7");
  const conventional = `${namespace} . formation professionnelle conventionnelle`;

  it("adds the agreement contribution to the legal formation contribution", () => {
    // 3 000 € × (0.55 % + 0.05 %), 3 000 € × (1 % + 0.05 %), 3 000 € × (1 % + 0.10 %).
    for (const [effectif, expected] of [[5, 18], [20, 31.5], [50, 33]] as const) {
      setSituation({ "paie . employeur . effectif": effectif });
      const amount = (engine.evaluate(formation).nodeValue as number) + (engine.evaluate(conventional).nodeValue as number);
      assert.equal(Math.round(amount * 100) / 100, expected, `effectif ${effectif}`);
    }
  });

  it("does not alter the standard formation endpoint for another agreement", () => {
    setSituation({ "paie . convention collective": "'droit commun'", "paie . employeur . effectif": 50 });
    assert.equal(engine.evaluate(formation).nodeValue, 30);
  });
});

// Article 3.5 of the accord of 28 April 2021 (KALIARTI000044159308): 0.2 ‰ of the gross payroll,
// whatever the headcount, on top of modele-social's legal social dialogue contribution (0.016 %).
describe("IDCC 1486 — 2026.7, joint bodies contribution", async () => {
  const { version, engine, setSituation } = await engineOf("2026.7");
  const joint = `${namespace} . financement du paritarisme`;
  const employer = "paie . cotisations . total employeur";

  it("keeps the 2026 date and cites the accord", () => {
    assert.equal(version.validFrom, "2026-01-01");
    assert.ok(version.sources.some((source) => source.includes("KALITEXT000044159279")));
  });

  it("charges 0.02 % of the gross salary for every headcount", () => {
    for (const effectif of [5, 20, 300]) {
      setSituation({ "paie . employeur . effectif": effectif });
      // 3 000 € × 0.02 %.
      assert.equal(engine.evaluate(joint).nodeValue, 0.6, `effectif ${effectif}`);
    }
  });

  it("adds it to the employer contributions, beside the legal social dialogue contribution", () => {
    setSituation({ [joint]: 0 });
    const without = engine.evaluate(employer).nodeValue as number;
    setSituation();
    const added = (engine.evaluate(employer).nodeValue as number) - without;
    assert.equal(Math.round(added * 100) / 100, 0.6);
    assert.ok((engine.evaluate("paie . cotisations . autres employeur . contribution au dialogue social").nodeValue as number) > 0);
  });

  it("does not apply to another agreement", () => {
    setSituation({ "paie . convention collective": "'droit commun'" });
    assert.equal(engine.evaluate(joint).nodeValue, null);
  });
});

// Articles 9.2 and 9.3 (KALIARTI000047513889 and KALIARTI000053769476).
describe("IDCC 1486 — 2026.7, salary maintenance", async () => {
  const { version, engine, setSituation } = await engineOf("2026.7");
  const maintenance = (motive: Motive, months: number, context: Record<string, string | number> = {}) =>
    maintenanceOf(engine, setSituation, namespace, motive, months, {}, context);
  const cadre = { "paie . contrat . statut cadre": "oui" };

  it("keeps the 2026.7 date and cites the articles", () => {
    assert.equal(version.validFrom, "2026-01-01");
    assert.ok(version.sources.some((source) => source.includes("KALIARTI000047513889")));
  });

  it("pays sickness after a year, from the first day, 90 days over 12 months", () => {
    assert.equal(maintenance("maladie", 11).eligible, false);
    assert.deepEqual(maintenance("maladie", 12), {
      eligible: true,
      waitingDays: 0,
      periods: [[30, 100], [60, 80]],
      window: "douze mois",
      base: "salaire de base",
      netCap: true,
      seniorityDuringAbsence: true,
      separateWorkAccidents: false,
    });
    // ETAM beyond 5 years: 60 days at 100 % then 30 at 80 %.
    assert.deepEqual(maintenance("maladie", 61).periods, [[60, 100], [30, 80]]);
    assert.deepEqual(maintenance("accident de trajet", 30, cadre).periods, [[90, 100]]);
  });

  it("pays a work accident from the hiring", () => {
    assert.equal(maintenance("accident du travail", 0).eligible, true);
  });

  it("maintains the salary for the whole maternity, adoption and paternity leaves", () => {
    for (const motive of ["maternité", "adoption"] as const) {
      const leave = maintenance(motive, 12);
      assert.equal(leave.eligible, true, motive);
      assert.deepEqual(leave.periods, [[365, 100]], motive);
      assert.equal(leave.base, "brut", motive);
      assert.equal(leave.netCap, false, motive);
      assert.equal(leave.window, "arrêt", motive);
    }
    assert.equal(maintenance("maternité", 11).eligible, false);
    const paternity = maintenance("paternité", 12);
    assert.equal(paternity.base, "salaire de base");
    assert.equal(paternity.netCap, true);
  });
});

// Article 7.1: « Le salaire est basé sur la durée légale ou conventionnelle du travail » (avenant
// n° 2 du 13 décembre 2022, KALIARTI000049764147); annexe III: ETAM 355 at 2 045 €, cadres 130 at
// 2 850 €. A part-time employee has the proportional minimum (C. trav. L3123-5).
describe("IDCC 1486 — 2026.8, minimum prorated for part time", async () => {
  const { version, engine, setSituation } = await engineOf("2026.8");
  const minimum = `${namespace} . salaire minimum conventionnel`;

  it("keeps the dates of 2026.7 and cites article 7.1", () => {
    assert.equal(version.validFrom, "2026-01-01");
    assert.ok(version.sources.some((source) => source.includes("KALIARTI000049764147")));
  });

  it("gives the full-time amounts of annexe III for 35 hours", () => {
    setSituation();
    assert.equal(engine.evaluate(minimum).nodeValue, 2045);
    setSituation({ "paie . contrat . statut cadre": "oui", [`${namespace} . coefficient`]: 130 });
    assert.equal(engine.evaluate(minimum).nodeValue, 2850);
  });

  it("prorates the minimum by the working time", () => {
    const partTime = { "paie . contrat . temps de travail . quotité": "80%" };
    // 28 hours of 35: 80 % of 2 045 €.
    setSituation(partTime);
    assert.equal(engine.evaluate(minimum).nodeValue, 1636);
    // Out of the grid whatever the working time.
    setSituation({ ...partTime, [`${namespace} . coefficient`]: 95 });
    assert.equal(engine.evaluate(`${namespace} . coefficient hors grille`).nodeValue, true);
    setSituation(partTime);
    assert.equal(engine.evaluate(`${namespace} . coefficient hors grille`).nodeValue, false);
  });
});
