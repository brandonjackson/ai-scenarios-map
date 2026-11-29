#!/usr/bin/env node
// Checks standard-scenario overviews (overview.json) against schema/scenario.json
// and against the full texts they cite.
//
//   node scripts/check-overviews.mjs [overview.json | dir ...]
//
// With no arguments, checks every scenarios/*/overview.json.
// Full texts are looked up in $SCENARIO_DATA/sources/<slug>/, then
// ../ai-scenarios-map-data/sources/<slug>/, then ./sources/<slug>/.
// Without a full text, quote and hash checks are skipped with a warning.

import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, resolve } from "node:path";

const root = resolve(new URL("..", import.meta.url).pathname);
const schema = JSON.parse(readFileSync(join(root, "schema/scenario.json"), "utf8"));
const conv = schema.conventions;
const groups = Object.keys(conv.household_groups).filter((k) => !k.startsWith("_"));
const changeFields = conv.value_types.change.fields;
const catalogueIds = new Set(
  readFileSync(join(root, "data/scenarios.csv"), "utf8").split("\n").slice(1).map((l) => l.split(",")[0]).filter(Boolean),
);

const dataRoots = [process.env.SCENARIO_DATA, join(root, "../ai-scenarios-map-data"), root].filter(Boolean);
const findText = (slug, file) => {
  for (const r of dataRoots) {
    const p = join(r, "sources", slug, file);
    if (existsSync(p)) return p;
  }
  return null;
};

// Whitespace-insensitive; also joins words hyphenated across a line break.
const squash = (s) => s.replace(/-\s*\n\s*/g, "-\n").replace(/\s+/g, " ").trim();
const typo = (s) =>
  s.replace(/[‘’ʼ′]/g, "'").replace(/[“”″]/g, '"').replace(/[–—−]/g, "-").replace(/ﬁ/g, "fi").replace(/ﬂ/g, "fl").replace(/­/g, "");
const unhyphen = (s) => s.replace(/(\w)- (\w)/g, "$1$2");

const texts = new Map();
const loadText = (path) => {
  if (!texts.has(path)) {
    const raw = readFileSync(path, "utf8");
    const exact = squash(raw);
    texts.set(path, { raw, exact, loose: unhyphen(typo(exact)) });
  }
  return texts.get(path);
};

const args = process.argv.slice(2);
const files = [];
const collect = (p) => {
  if (statSync(p).isDirectory()) {
    const f = join(p, "overview.json");
    if (existsSync(f)) files.push(f);
    else for (const d of readdirSync(p)) if (statSync(join(p, d)).isDirectory()) collect(join(p, d));
  } else files.push(p);
};
if (args.length) args.forEach((a) => collect(resolve(a)));
else collect(join(root, "scenarios"));

let totalErrors = 0;
for (const file of files) {
  const errors = [];
  const warnings = [];
  const err = (m) => errors.push(m);
  const warn = (m) => warnings.push(m);
  let o;
  try {
    o = JSON.parse(readFileSync(file, "utf8"));
  } catch (e) {
    console.log(`✗ ${file}\n    invalid JSON: ${e.message}`);
    totalErrors++;
    continue;
  }

  for (const k of ["id", "schema_version", "written", "methods", "sources", "sections"]) if (!(k in o)) err(`missing header field: ${k}`);
  if (o.schema_version && o.schema_version !== schema.version) warn(`written against schema ${o.schema_version}; current is ${schema.version}`);

  // Sources and hashes
  const sources = new Map();
  for (const s of o.sources || []) {
    const path = findText(s.slug, s.file || "fulltext.txt");
    if (!path) {
      warn(`no full text found for ${s.slug}; quote and hash checks skipped`);
      continue;
    }
    const hash = createHash("sha256").update(readFileSync(path)).digest("hex");
    if (s.sha256 !== hash) err(`${s.slug}: sha256 does not match ${path}`);
    sources.set(s.slug, path);
  }

  // Gather all answers: [path, answer]
  const answers = [];
  const S = o.sections || {};
  for (const sec of schema.sections) {
    const got = S[sec.id];
    if (!got) {
      err(`missing section: ${sec.id}`);
      continue;
    }
    if (sec.id === "social_contract") {
      for (const p of sec.promises) {
        const pr = got[p.id];
        if (!pr) {
          err(`social_contract: missing promise ${p.id}`);
          continue;
        }
        for (const q of sec.per_promise_questions) {
          if (!pr[q.id]) err(`social_contract.${p.id}: missing question ${q.id}`);
          else answers.push([`social_contract.${p.id}.${q.id}`, pr[q.id], []]);
        }
        answers.push([`social_contract.${p.id}.values`, { passages: [], values: pr.values || {} }, sec.per_promise_values]);
        if (!pr.values) err(`social_contract.${p.id}: missing values`);
      }
    } else {
      for (const q of sec.questions) {
        if (!got[q.id]) err(`${sec.id}: missing question ${q.id}`);
        else answers.push([`${sec.id}.${q.id}`, got[q.id], q.values || []]);
      }
    }
  }

  // Passages
  const ids = new Set();
  const counts = { cited: 0, inferred: 0, undetermined: 0 };
  const quoteStats = { exact: 0, typography: 0, missing: 0, unchecked: 0 };
  const allPassages = [];
  for (const [path, a] of answers) {
    if (path.endsWith(".values")) continue;
    if (!Array.isArray(a.passages) || !a.passages.length) err(`${path}: no passages`);
    for (const p of a.passages || []) {
      allPassages.push([path, p]);
      if (!p.id) err(`${path}: passage without id`);
      else if (ids.has(p.id)) err(`${path}: duplicate passage id ${p.id}`);
      else ids.add(p.id);
      if (!p.text) err(`${p.id}: no text`);
      if (!(p.basis in counts)) {
        err(`${p.id}: basis must be cited, inferred or undetermined (got ${p.basis})`);
        continue;
      }
      counts[p.basis]++;
      if (p.basis === "cited") {
        if (!p.evidence?.length) err(`${p.id}: cited without evidence`);
        for (const e of p.evidence || []) {
          if (!e.quote) err(`${p.id}: evidence without quote`);
          if (!e.locator) err(`${p.id}: evidence without locator`);
          const tpath = sources.get(e.source) ?? (e.source ? findText(e.source, e.file || "fulltext.txt") : null);
          if (!tpath || !e.quote) {
            quoteStats.unchecked++;
            continue;
          }
          const t = loadText(tpath);
          const q = squash(e.quote);
          if (t.exact.includes(q)) quoteStats.exact++;
          else if (t.loose.includes(unhyphen(typo(q)))) quoteStats.typography++;
          else {
            quoteStats.missing++;
            err(`${p.id}: quote not found in ${e.source}/${e.file || "fulltext.txt"}: "${q.slice(0, 80)}${q.length > 80 ? "…" : ""}"`);
          }
        }
      }
      if (p.basis === "inferred") {
        if (!p.reasoning) err(`${p.id}: inferred without reasoning`);
        if (!p.rests_on?.length) err(`${p.id}: inferred without rests_on`);
        if (!p.method) err(`${p.id}: inferred without method`);
        else if (!(p.method in conv.methods)) err(`${p.id}: unknown method ${p.method}`);
        if (p.evidence?.length) err(`${p.id}: inferred passages must not carry quotes`);
      }
      if (p.basis === "undetermined" && !p.reason) err(`${p.id}: undetermined without reason`);
    }
  }

  // rests_on references: a passage id, an answer path, an answer path + value id, or a scenario id
  const answerPaths = new Set(answers.map(([p]) => p.replace(/\.values$/, "")));
  const refOk = (r) =>
    ids.has(r) || answerPaths.has(r) || catalogueIds.has(r) || [...answerPaths].some((a) => r.startsWith(a + "."));
  for (const [, p] of allPassages)
    for (const r of p.rests_on || []) if (!refOk(r)) warn(`${p.id}: rests_on "${r}" matches nothing`);

  // Values
  const checkBasis = (where, v) => {
    if (!v || typeof v !== "object") return err(`${where}: value must be an object`);
    if (!["cited", "inferred", "undetermined"].includes(v.basis)) err(`${where}: value basis missing or invalid`);
    if (v.basis === "undetermined" && !v.reason) warn(`${where}: undetermined value without reason`);
    for (const r of v.rests_on || []) if (!refOk(r)) warn(`${where}: rests_on "${r}" matches nothing`);
    if (v.basis !== "undetermined" && !(v.rests_on || []).length) warn(`${where}: value has no rests_on`);
  };
  const checkChange = (where, v) => {
    checkBasis(where, v);
    if (v?.basis === "undetermined") return;
    if (!changeFields.direction.includes(v?.direction)) err(`${where}: direction must be one of ${changeFields.direction.join(", ")}`);
    if (v?.direction !== "unchanged" && !(v?.size in changeFields.size)) err(`${where}: size must be one of ${Object.keys(changeFields.size).join(", ")}`);
  };
  const vcounts = { cited: 0, inferred: 0, undetermined: 0 };
  for (const [path, a, specs] of answers) {
    const vals = a.values || {};
    for (const spec of specs) {
      const v = vals[spec.id];
      const where = `${path}.${spec.id}`;
      if (v === undefined) {
        err(`${where}: missing value`);
        continue;
      }
      if (spec.type === "groups") {
        for (const g of groups) {
          if (!v[g]) err(`${where}: missing group ${g}`);
          else {
            checkChange(`${where}.${g}`, v[g]);
            vcounts[v[g].basis] = (vcounts[v[g].basis] || 0) + 1;
          }
        }
        for (const g of Object.keys(v)) if (!groups.includes(g)) err(`${where}: unknown group ${g}`);
        continue;
      }
      if (spec.list) {
        if (!Array.isArray(v)) err(`${where}: expected a list`);
        continue;
      }
      vcounts[v.basis] = (vcounts[v.basis] || 0) + 1;
      if (spec.type === "change") checkChange(where, v);
      else {
        checkBasis(where, v);
        if (v.basis === "undetermined") continue;
        if (spec.type === "enum" && !spec.allowed.includes(v.value)) err(`${where}: "${v.value}" not in ${spec.allowed.join(", ")}`);
        if (spec.type === "group" && !groups.includes(v.value)) err(`${where}: "${v.value}" is not a household group`);
      }
    }
  }

  totalErrors += errors.length;
  const rel = file.replace(root + "/", "");
  console.log(`${errors.length ? "✗" : "✓"} ${rel}`);
  console.log(
    `    passages: ${counts.cited} cited, ${counts.inferred} inferred, ${counts.undetermined} undetermined · ` +
      `values: ${vcounts.cited} cited, ${vcounts.inferred} inferred, ${vcounts.undetermined} undetermined · ` +
      `quotes: ${quoteStats.exact} exact, ${quoteStats.typography} after typography fixes, ${quoteStats.missing} not found` +
      (quoteStats.unchecked ? `, ${quoteStats.unchecked} unchecked` : ""),
  );
  for (const e of errors) console.log(`    error: ${e}`);
  for (const w of warnings) console.log(`    warning: ${w}`);
}
process.exit(totalErrors ? 1 : 0);
