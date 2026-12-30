// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

/**
 * The `maintien de salaire` rules of the HLM companies (2150, articles 29 to 31), the notaries
 * (2205, articles 20 and 23) and the industrial sanitation (2272, articles 7.6 and 9.2.1), with the
 * figures of the texts (read on Légifrance on 20 December 2026), a month counting for 30 days.
 */
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

type Query = { motive?: string; months: number; rank?: number; days?: number; extra?: Record<string, string> };

async function maintenance(agreement: string, version: string, value: string) {
  const found = COMPILED_VERSIONS[agreement]?.find((entry) => entry.version === version);
  assert.ok(found, `${agreement} ${version} is compiled`);
  const rules: Record<string, Rule> = { ...modeleSocial };
  const choice = rules["paie . convention collective"] as Rule & { "une possibilité": string[] };
  if (!choice["une possibilité"].includes(value)) {
    rules["paie . convention collective"] = { ...choice, "une possibilité": [...choice["une possibilité"], value] } as Rule;
  }
  Object.assign(rules, await found.loadRules());
  const engine = new Engine(rules, { logger: { log() {}, warn() {}, error() {} } });
  const root = `paie . convention collective . ${value}`;
  const name = (rule: string) => `${root} . maintien de salaire . ${rule}`;
  const set = (extra: Record<string, string>) =>
    engine.setSituation({ "paie . convention collective": `'${value}'`, "paie . date": "01/12/2026", ...extra });
  return {
    found,
    value: (rule: string, extra: Record<string, string> = {}) => {
      set(extra);
      return engine.evaluate(`${root} . ${rule}`).nodeValue;
    },
    terms: ({ motive = "maladie", months, rank = 1, days = 30, extra = {} }: Query) => {
      set({
        [name("motif")]: `'${motive}'`,
        [name("ancienneté")]: `${months} mois`,
        ...(name("rang de l'arrêt") in rules && { [name("rang de l'arrêt")]: String(rank) }),
        ...(name("durée de l'arrêt") in rules && { [name("durée de l'arrêt")]: `${days} jours` }),
        ...extra,
      });
      const read = (rule: string) => engine.evaluate(name(rule)).nodeValue;
      const period = (rule: string) => (name(`${rule} . durée`) in rules ? [read(`${rule} . durée`), read(`${rule} . taux`)] : undefined);
      return {
        eligible: read("éligible") === true,
        waiting: read("carence"),
        first: period("première période"),
        second: period("seconde période"),
        window: read("fenêtre"),
        base: read("base"),
        netCap: read("plafond net"),
      };
    },
  };
}

describe("2150: articles 29 to 31", async () => {
  const hlm = await maintenance("2150-personnels-hlm", "2026.2", "personnels hlm");
  const level = (value: string) => ({ "paie . convention collective . personnels hlm . coefficient": `'${value}'` });
  const executive = { "paie . contrat . statut cadre": "oui" };

  it("pays a sick leave one month in full then 45 days at half the supplement, three months each from two years", () => {
    const { first, second, waiting, netCap, window } = hlm.terms({ months: 23 });
    assert.deepEqual([first, second, waiting, netCap, window], [[30, 100], [45, 100], 3, true, "douze mois"]);
    const senior = hlm.terms({ months: 24 });
    assert.deepEqual([senior.first, senior.second], [[90, 100], [90, 100]]);
    assert.equal(hlm.value("maintien de salaire . seconde période . part de l'indemnité"), 50);
  });

  it("asks one month of service for G1, EE and OE, three for the others, six for the executives", () => {
    const eligible = (months: number, extra: Record<string, string>) => hlm.terms({ months, extra }).eligible;
    for (const coefficient of ["G1", "EE", "OE"]) {
      assert.deepEqual([eligible(0, level(coefficient)), eligible(1, level(coefficient))], [false, true]);
    }
    assert.deepEqual([eligible(2, level("G2")), eligible(3, level("G2"))], [false, true]);
    assert.deepEqual([eligible(5, { ...level("G5"), ...executive }), eligible(6, { ...level("G5"), ...executive })], [false, true]);
  });

  it("pays a work accident until the recovery and the parental leaves without seniority nor waiting", () => {
    for (const motive of ["accident du travail", "maternité", "adoption"]) {
      const { eligible, first, waiting, netCap, window } = hlm.terms({ motive, months: 0 });
      assert.deepEqual([eligible, first, waiting, netCap, window], [true, [1095, 100], 0, false, "arrêt"], motive);
    }
    assert.equal(hlm.terms({ motive: "paternité", months: 60 }).eligible, false);
    // A commuting accident is not among those of article 31: as a sick leave, paid from its first day.
    assert.deepEqual(hlm.terms({ motive: "accident de trajet", months: 12 }).first, [30, 100]);
  });

  it("derives the monthly minimum from the annual one, the year-end gratification and the vacation bonus in it", () => {
    // Avenant n° 15: 24 599.54 € a year with 900 € of vacation bonus; (24 599.54 − 900) / 13 = 1 823.04 €.
    assert.equal(hlm.value("salaire minimum mensuel conventionnel", level("G1")), 1823.04);
  });
});

describe("2205: articles 20 and 23", async () => {
  for (const version of ["2026.2", "2026.3"]) {
    const notaries = await maintenance("2205-notariat", version, "notariat");

    it(`${version}: pays six months in full over twelve from six months of presence, without a net cap`, () => {
      const { first, netCap, window, base } = notaries.terms({ months: 6 });
      assert.deepEqual([first, netCap, window, base], [[180, 100], false, "douze mois", "brut"]);
      assert.deepEqual([notaries.terms({ months: 5 }).eligible, notaries.terms({ months: 6 }).eligible], [false, true]);
    });

    it(`${version}: waits 4 days for a sick leave under 21 days, but the first of the year`, () => {
      const waiting = (rank: number, days: number, motive = "maladie") => notaries.terms({ months: 24, rank, days, motive }).waiting;
      assert.deepEqual([waiting(1, 5), waiting(2, 20), waiting(2, 21), waiting(3, 1)], [0, 4, 0, 4]);
      assert.equal(waiting(2, 5, "accident du travail"), 0);
    });

    it(`${version}: pays a maternity and an adoption leave in full without seniority, not a paternity one`, () => {
      for (const motive of ["maternité", "adoption"]) assert.deepEqual(notaries.terms({ motive, months: 0 }).first, [1095, 100]);
      assert.deepEqual(["maternité", "adoption", "paternité"].map((motive) => notaries.terms({ motive, months: 0 }).eligible), [true, true, false]);
    });
  }

  it("binds every office with the version 2026.2, without the grid of the avenant n° 65, the members' 2026.3", async () => {
    const all = await maintenance("2205-notariat", "2026.2", "notariat");
    const members = await maintenance("2205-notariat", "2026.3", "notariat");
    assert.deepEqual([all.found.extension, members.found.extension], ["2026-03-01", undefined]);
    assert.equal(all.value("salaire minimum conventionnel"), 0);
    // Avenant n° 65: C4, 6 103 € a month.
    assert.equal(members.value("salaire minimum conventionnel", { "paie . convention collective . notariat . niveau": "'C4'" }), 6103);
  });
});

describe("2272: articles 7.6 and 9.2.1", async () => {
  for (const version of ["2026.4", "2026.5"]) {
    it(`${version}: 90 % of the gross for 90 days over twelve months, from the 4th day, after a year`, async () => {
      const sanitation = await maintenance(
        "2272-assainissement-maintenance-industrielle",
        version,
        "assainissement et maintenance industrielle",
      );
      const sick = sanitation.terms({ months: 12 });
      assert.deepEqual([sick.eligible, sick.first, sick.waiting, sick.netCap, sick.window], [true, [90, 90], 3, true, "douze mois"]);
      assert.equal(sanitation.terms({ months: 11 }).eligible, false);
      assert.equal(sanitation.terms({ months: 12, motive: "accident du travail" }).waiting, 0);
      assert.equal(sanitation.terms({ months: 12, motive: "accident de trajet" }).waiting, 3);
      assert.equal(sanitation.terms({ months: 60, motive: "maternité" }).eligible, false);
    });
  }
});
