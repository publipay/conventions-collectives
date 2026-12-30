// Copyright (c) 2026 Publipay
// SPDX-License-Identifier: MIT

/**
 * Builds the agreements browser published on GitHub Pages: `site/index.html`, a single page with
 * the agreements by theme and, under each, the tree of its rules (last version) with their
 * documentation, definition, the rules they use and those that use them, and the versions of the
 * agreement that changed them. Rules of paie-francaise link to its own browser. The data is
 * inlined in the page, so it also opens from the file system.
 *
 * Reads the sources (rules/, themes/), not the compiled JSON: run it on its own
 * (`npm run build-site`).
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { COMPILED_LAYERS, RULE_LAYERS } from "paie-francaise";
import { compareVersions, contentHash, readVersionSource, sourceFiles } from "paie-francaise/compiler";
import Engine, { type Rule } from "publicodes";
import { stringify } from "yaml";

const SOURCE_DIR = "rules";
const SHARED_DIR = join(SOURCE_DIR, "commun");
const THEMES_DIR = "themes";
const TEMPLATE = join("scripts", "site", "index.html");
const OUTPUT_DIR = "site";
const FILE_NAME = /^([a-z0-9][a-z0-9-]*)\.(\d{4}\.\d+)\.publicodes$/;
const NAMESPACE = "paie . convention collective . ";
/** The fields shown apart from the definition. */
const DOCUMENTATION_FIELDS = new Set(["titre", "description", "références", "note"]);

type Version = {
  version: string;
  validFrom: string;
  extension?: string;
  /** The shared file of rules/commun/ that publishes the version, if any. */
  shared?: string;
  sources: string[];
  rules: Record<string, unknown>;
};

// The versions of each agreement, a shared file published under each agreement it lists.
const versionsByAgreement = new Map<string, Version[]>();
for (const file of sourceFiles(SOURCE_DIR)) {
  const match = FILE_NAME.exec(basename(file));
  if (!match) throw new Error(`${file}: unexpected file name`);
  const [, fileName, version] = match as unknown as [string, string, string];
  const source = readVersionSource(file);
  const shared = file.startsWith(`${SHARED_DIR}/`);
  const agreements = shared ? (source.metadata.agreements as string[]) : [fileName];
  for (const agreement of agreements) {
    if (!versionsByAgreement.has(agreement)) versionsByAgreement.set(agreement, []);
    versionsByAgreement.get(agreement)!.push({
      version,
      validFrom: source.validFrom,
      ...(typeof source.metadata.extension === "string" && { extension: source.metadata.extension }),
      ...(shared && { shared: fileName }),
      sources: source.sources,
      rules: source.rules,
    });
  }
}
for (const versions of versionsByAgreement.values()) {
  versions.sort((a, b) => a.validFrom.localeCompare(b.validFrom) || compareVersions(a.version, b.version));
}

// The rules of paie-francaise, last version of each layer, as the tests merge them.
const layers = await Promise.all(RULE_LAYERS.map((name) => COMPILED_LAYERS[name].at(-1)!.loadRules()));
const base: Record<string, unknown> = Object.assign({}, ...layers);
const paieFrancaiseVersion: string = JSON.parse(
  readFileSync(join("node_modules", "paie-francaise", "package.json"), "utf8"),
).version;

// The references between rules. The last versions of the agreements are merged into as few
// engines as possible: two agreements that define one rule differently (the building and the public
// works agreements share a namespace) go to different engines.
const bins: { rules: Record<string, unknown>; agreements: string[] }[] = [];
const binOf = new Map<string, number>();
const serialized = (value: unknown) => JSON.stringify(value ?? null);
for (const [agreement, versions] of versionsByAgreement) {
  const rules = versions.at(-1)!.rules;
  let index = bins.findIndex((bin) =>
    Object.entries(rules).every(([name, value]) => !(name in bin.rules) || serialized(bin.rules[name]) === serialized(value)));
  if (index < 0) index = bins.push({ rules: {}, agreements: [] }) - 1;
  Object.assign(bins[index]!.rules, rules);
  bins[index]!.agreements.push(agreement);
  binOf.set(agreement, index);
}
const quiet = { logger: { log() {}, warn() {}, error() {} } };
const referencesByBin = bins.map((bin) => {
  const engine = new Engine({ ...base, ...bin.rules } as Record<string, Rule>, quiet);
  return engine.context.referencesMaps.referencesIn as Map<string, Set<string>>;
});

const themes = readThemes();
const agreements = [...versionsByAgreement].sort(([a], [b]) => a.localeCompare(b)).map(([dir, versions]) => {
  const last = versions.at(-1)!;
  const own = new Set(Object.keys(last.rules));
  const referencesIn = referencesByBin[binOf.get(dir)!]!;
  const uses = new Map<string, string[]>();
  const usedBy = new Map<string, Set<string>>();
  for (const name of own) {
    // Every rule depends on its parents (their applicability): those implicit references are left out.
    const references = [...(referencesIn.get(name) ?? [])]
      .filter((other) => other !== name && (own.has(other) || other in base) && !name.startsWith(`${other} . `))
      .sort();
    uses.set(name, references);
    for (const other of references) {
      if (!own.has(other)) continue;
      if (!usedBy.has(other)) usedBy.set(other, new Set());
      usedBy.get(other)!.add(name);
    }
  }
  const namespaces = [...new Set([...own].filter((n) => n.startsWith(NAMESPACE)).map((n) => n.slice(NAMESPACE.length).split(" . ")[0]!))];
  const readme = join(SOURCE_DIR, dir, "README.md");
  return {
    dir,
    idcc: dir.slice(0, 4),
    title: existsSync(readme) ? readFileSync(readme, "utf8").match(/^# (.+)$/m)?.[1]?.trim() : undefined,
    namespace: namespaces.length === 1 ? `${NAMESPACE}${namespaces[0]}` : undefined,
    versions: versions.map(({ version, validFrom, extension, shared, sources }) => ({ version, validFrom, extension, shared, sources })),
    rules: Object.entries(last.rules).map(([name, value]) => {
      const rule = (typeof value === "object" && value !== null ? value : value === null ? {} : { valeur: value }) as Record<string, unknown>;
      const definition = Object.fromEntries(Object.entries(rule).filter(([key]) => !DOCUMENTATION_FIELDS.has(key)));
      return {
        name,
        title: typeof rule.titre === "string" ? rule.titre : undefined,
        description: typeof rule.description === "string" ? rule.description.trim() : undefined,
        note: typeof rule.note === "string" ? rule.note.trim() : undefined,
        references: rule["références"] ?? undefined,
        definition: Object.keys(definition).length > 0 ? stringify(definition, { lineWidth: 0 }).trimEnd() : undefined,
        uses: uses.get(name)!.map((other) => (own.has(other) ? other : `@${other}`)),
        usedBy: [...(usedBy.get(name) ?? [])].sort(),
        changes: changes(versions, name),
      };
    }),
  };
});

const commit = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
const data = { generatedAt: new Date().toISOString().slice(0, 10), commit, paieFrancaiseVersion, themes, agreements };
const json = JSON.stringify(data).replace(/</g, "\\u003c");
const template = readFileSync(TEMPLATE, "utf8");
if (!template.includes("__DATA__")) throw new Error(`${TEMPLATE}: expected the __DATA__ placeholder`);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "index.html"), template.replace("__DATA__", () => json));
const ruleCount = agreements.reduce((sum, a) => sum + a.rules.length, 0);
console.log(`Wrote ${join(OUTPUT_DIR, "index.html")} (${agreements.length} agreements, ${ruleCount} rules, ` +
  `${bins.length} engines, ${Math.round(json.length / 1024)} KiB of data)`);

/** The versions of an agreement in which a rule appeared, changed or was removed. */
function changes(versions: readonly Version[], name: string): { version: string; validFrom: string; change: string }[] {
  const out: { version: string; validFrom: string; change: string }[] = [];
  let previous: string | undefined;
  for (const { version, validFrom, rules } of versions) {
    const hash = name in rules ? contentHash(rules[name] ?? null) : undefined;
    if (hash !== previous) {
      out.push({ version, validFrom, change: previous === undefined ? "ajoutée" : hash === undefined ? "retirée" : "modifiée" });
    }
    previous = hash;
  }
  return out;
}

/**
 * The themes, in the order of the main README, each with its title and its agreements (their short
 * name as the theme's table gives it); an agreement in no theme goes to « Autres conventions ».
 */
function readThemes(): { title: string; agreements: { dir: string; name: string }[] }[] {
  const order = [...readFileSync("README.md", "utf8").matchAll(/\(themes\/([a-z0-9-]+)\/README\.md\)/g)].map((m) => m[1]!);
  const names = readdirSync(THEMES_DIR).filter((name) => existsSync(join(THEMES_DIR, name, "README.md")));
  names.sort((a, b) => (order.indexOf(a) + 1 || 999) - (order.indexOf(b) + 1 || 999) || a.localeCompare(b));
  const listed = new Set<string>();
  const out = names.map((name) => {
    const text = readFileSync(join(THEMES_DIR, name, "README.md"), "utf8");
    const agreements = [...text.matchAll(/\[([^\]]+)\]\(\.\.\/\.\.\/rules\/(\d{4}-[a-z0-9-]+)\/README\.md\)/g)]
      .map((m) => ({ dir: m[2]!, name: m[1]! }))
      .filter((a) => versionsByAgreement.has(a.dir))
      .sort((a, b) => a.dir.localeCompare(b.dir));
    for (const a of agreements) listed.add(a.dir);
    return { title: text.match(/^# (.+)$/m)?.[1]?.trim() ?? name, agreements };
  });
  const others = [...versionsByAgreement.keys()].filter((dir) => !listed.has(dir)).sort();
  if (others.length > 0) out.push({ title: "Autres conventions", agreements: others.map((dir) => ({ dir, name: dir.slice(5) })) });
  return out;
}
