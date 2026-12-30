// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

const agreement = "1512-promotion-immobiliere";
const value = "promotion immobilière";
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

describe("IDCC 1512 — 2026.6 payroll audit", () => {
  it("keeps the salary version and effective date", () => {
    assert.equal(version.validFrom, "2026-01-01");
    assert.equal(version.sources.some((source) => source.includes("Accord du 23 octobre 2024") && source.includes("KALITEXT000050792995")), true);
  });
});

// Accord du 23 octobre 2024 (KALITEXT000050792995), article 2.3.1: reduced call rates only from
// 1 January to 31 December 2025; in 2026 the contractual rates of its tables apply, shared as in
// article 2.3.2. PASS 2026: 4 005 €.
describe("IDCC 1512 — 2026.6 contractual provident rates", async () => {
  const revision = COMPILED_VERSIONS[agreement]?.find((entry) => entry.version === "2026.6");
  assert.ok(revision);
  const revisionEngine = new Engine({ ...rules, ...(await revision.loadRules()) }, { logger: { log() {}, warn() {}, error() {} } });
  const provident = (salary: string, cadre: string, share: string) => {
    revisionEngine.setSituation({
      "paie . convention collective": `'${value}'`,
      "paie . contrat . salaire de base": salary,
      "paie . contrat . statut cadre": cadre,
    });
    return Math.round((revisionEngine.evaluate(`${namespace} . prévoyance . ${share}`).nodeValue as number) * 100000) / 100000;
  };

  it("replaces 2026.6 from 1 January 2026", () => {
    assert.equal(revision.validFrom, "2026-01-01");
  });

  it("applies 0.745 % on T1 and 1.125 % on T2, up to four ceilings, to each share of a non-cadre", () => {
    // 4 005 × 0.745 % + 995 × 1.125 % = 29.83725 + 11.19375.
    assert.equal(provident("5000 €/mois", "non", "employeur"), 41.031);
    assert.equal(provident("5000 €/mois", "non", "salarié"), 41.031);
    // T2 capped at 4 × 4 005 € : 29.83725 + 12 015 × 1.125 %.
    assert.equal(provident("20000 €/mois", "non", "employeur"), 165.006);
  });

  it("applies 1.50 % on T1 to the employer and 1.13 % on T2 to each share of a cadre", () => {
    // 4 005 × 1.50 % + 995 × 1.13 % = 60.075 + 11.2435.
    assert.equal(provident("5000 €/mois", "oui", "employeur"), 71.3185);
    assert.equal(provident("5000 €/mois", "oui", "salarié"), 11.2435);
  });
});


// Accord du 23 octobre 2024, article 2.3.1: the base is the gross salary subject to social security
// contributions, variable pay and bonuses included, limited to four ceilings for the non-cadres
// only; the cadres' T2 is taken up to eight ceilings. PASS 2026: 4 005 €.
describe("IDCC 1512 — 2026.6 provident base", async () => {
  const revision = COMPILED_VERSIONS[agreement]?.find((entry) => entry.version === "2026.6");
  assert.ok(revision);
  const revisionEngine = new Engine({ ...rules, ...(await revision.loadRules()) }, { logger: { log() {}, warn() {}, error() {} } });
  const provident = (salary: string, bonus: string, cadre: string, share: string) => {
    revisionEngine.setSituation({
      "paie . convention collective": `'${value}'`,
      "paie . contrat . salaire de base": salary,
      "paie . salaire . primes . activité . base": bonus,
      "paie . contrat . statut cadre": cadre,
    });
    return Math.round((revisionEngine.evaluate(`${namespace} . prévoyance . ${share}`).nodeValue as number) * 100000) / 100000;
  };

  it("replaces 2026.6 from 1 January 2026, extended from 9 June 2026", () => {
    assert.equal(revision.validFrom, "2026-01-01");
    assert.equal(revision.extension, "2026-06-09");
    assert.ok(revision.sources.some((source) => source.includes("JORFTEXT000054219138")));
  });

  it("includes the bonuses in the base", () => {
    // 4 000 € and a bonus of 1 000 €: 4 005 × 0.745 % + 995 × 1.125 % = 29.83725 + 11.19375.
    assert.equal(provident("4000 €/mois", "1000 €/mois", "non", "employeur"), 41.031);
    assert.equal(provident("4000 €/mois", "1000 €/mois", "non", "salarié"), 41.031);
  });

  it("limits the non-cadres' base to four ceilings", () => {
    // 29.83725 + 12 015 × 1.125 %.
    assert.equal(provident("20000 €/mois", "0 €/mois", "non", "employeur"), 165.006);
  });

  it("takes the cadres' T2 beyond four ceilings, up to eight", () => {
    // 4 005 × 1.50 % + 15 995 × 1.13 % = 60.075 + 180.7435.
    assert.equal(provident("20000 €/mois", "0 €/mois", "oui", "employeur"), 240.8185);
    assert.equal(provident("20000 €/mois", "0 €/mois", "oui", "salarié"), 180.7435);
    // 60.075 + 28 035 × 1.13 %: capped at 8 × 4 005 €.
    assert.equal(provident("40000 €/mois", "0 €/mois", "oui", "employeur"), 376.8705);
  });
});
