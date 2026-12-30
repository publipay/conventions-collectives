// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

/**
 * Helpers of the seniority bonus tests: the bonus (or another rule) of a version of an agreement, for
 * an employee described by their classification, seniority and hours.
 */
import assert from "node:assert/strict";
import { it } from "node:test";
import Engine, { type Rule } from "publicodes";
import modeleSocial from "./base-rules.ts";
import { COMPILED_VERSIONS } from "../src/index.ts";

export type Query = {
  field: string;
  level: string;
  years: number;
  /** The rule of the seniority, when it is not `ancienneté`. */
  seniority?: string;
  /** Its unit, `années` by default. */
  seniorityUnit?: string;
  weeklyHours?: number;
  overtime?: number;
  /** Additional hours of a part time (heures complémentaires) in the month. */
  additional?: number;
  salary?: number;
  executive?: boolean;
  /** The kind of contract, permanent by default. */
  contract?: "apprentissage" | "professionnalisation";
  date?: string;
  /** Other rules of the agreement. */
  others?: Record<string, string>;
};

export async function load(agreement: string, version: string, value: string) {
  const versions = COMPILED_VERSIONS[agreement];
  const found = versions?.find((entry) => entry.version === version);
  assert.ok(versions && found, `${agreement} ${version} is compiled`);
  const rules: Record<string, Rule> = { ...modeleSocial };
  const choice = rules["paie . convention collective"] as Rule & { "une possibilité": string[] };
  rules["paie . convention collective"] = {
    ...choice,
    "une possibilité": [...new Set([...choice["une possibilité"], value])],
  } as Rule;
  Object.assign(rules, await found.loadRules());
  const engine = new Engine(rules, { logger: { log() {}, warn() {}, error() {} } });
  const namespace = `paie . convention collective . ${value}`;
  const bonus = (query: Query, rule = "prime d'ancienneté") => {
    engine.setSituation({
      "paie . convention collective": `'${value}'`,
      "paie . date": query.date ?? "01/12/2026",
      "paie . contrat . statut cadre": query.executive ? "oui" : "non",
      ...(query.contract ? { "paie . contrat": `'${query.contract}'` } : {}),
      "paie . contrat . salaire de base": `${query.salary ?? 3000} €/mois`,
      ...(query.weeklyHours
        ? {
            "paie . contrat . temps de travail . temps partiel": "oui",
            "paie . contrat . temps de travail . temps partiel . heures par semaine": `${query.weeklyHours} heures/semaine`,
          }
        : {}),
      ...(query.overtime ? { "paie . temps de travail . heures supplémentaires": `${query.overtime} heures/mois` } : {}),
      ...(query.additional ? { "paie . temps de travail . heures complémentaires": `${query.additional} heures/mois` } : {}),
      [`${namespace} . ${query.field}`]: /^\d{3}$/.test(query.level) ? query.level : `'${query.level}'`,
      [`${namespace} . ${query.seniority ?? "ancienneté"}`]: `${query.years} ${query.seniorityUnit ?? "années"}`,
      ...Object.fromEntries(Object.entries(query.others ?? {}).map(([name, input]) => [`${namespace} . ${name}`, input])),
    });
    return engine.evaluate(`${namespace} . ${rule}`).nodeValue as number;
  };
  /** The version adds its bonus to another one of the same dates, that it replaces. */
  const replaces = (previous: string, text: string) => {
    it(`${version} takes the dates of ${previous}, comes after it and cites the text`, () => {
      const before = versions.find((entry) => entry.version === previous);
      assert.ok(before);
      assert.equal(found.validFrom, before.validFrom);
      assert.equal(found.extension, before.extension);
      assert.ok(versions.indexOf(found) > versions.indexOf(before));
      assert.ok(found.sources.some((source: string) => source.includes(text)));
    });
  };
  return { bonus, replaces };
}

export const close = (actual: number, expected: number, message?: string, tolerance = 0.005) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${message ?? ""} ${actual} != ${expected}`);

/** 35 hours a week over 52 weeks: the texts write 151.67. */
export const LEGAL_HOURS = (35 * 52) / 12;
export const STEPS = [3, 6, 9, 12, 15];
