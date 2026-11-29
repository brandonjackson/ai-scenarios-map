#!/usr/bin/env node
// Checks standard-scenario overviews (overview.json) against schema/scenario.json
// and against the full texts they cite.
//
//   node scripts/check-overviews.mjs [overview.json | dir ...]   check these (default: scenarios/*/overview.json)
//   node scripts/check-overviews.mjs --todo                       list scenarios whose overview is missing or stale
//
// Full texts are looked up in $SCENARIO_DATA/sources/<slug>/, then
// ../ai-scenarios-map-data/sources/<slug>/. Without a full text, quote and
// hash checks are skipped with a warning.

import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, resolve } from "node:path";

const root = resolve(new URL("..", import.meta.url).pathname);
const schema = JSON.parse(readFileSync(join(root, "schema/scenario.json"), "utf8"));
const conv = schema.conventions;
const stdGroups = Object.keys(conv.household_groups).filter((k) => !k.startsWith("_"));
const CH = conv.value_types.change;
const KINDS = Object.keys(conv.evidence_kinds);
const STRENGTHS = Object.keys(conv.inference.strength);
const catalogueIds = readFileSync(join(root, "data/scenarios.csv"), "utf8")
  .split("\n")
  .slice(1)
  .map((l) => l.split(",")[0])
  .filter(Boolean);
const catalogue = new Set(catalogueIds);

const dataRoots = [process.env.SCENARIO_DATA, join(root, "../ai-scenarios-map-data")].filter(Boolean);
const findSourceDir = (slug) => dataRoots.map((r) => join(r, "sources", slug)).find((p) => existsSync(p)) ?? null;
const sha = (p) => createHash("sha256").update(readFileSync(p)).digest("hex");

// --todo: which scenarios need (re)writing
if (process.argv.includes("--todo")) {
  const rows = [];
  for (const id of catalogueIds) {
    const f = join(root, "scenarios", id, "overview.json");
    if (!existsSync(f)) {
      rows.push([id, "missing"]);
      continue;
    }
    const o = JSON.parse(readFileSync(f, "utf8"));
    const why = [];
    if (o.schema_version !== schema.version) why.push(`schema ${o.schema_version} → ${schema.version}`);
    for (const s of o.sources || []) {
      const dir = findSourceDir(s.slug);
      if (!dir) why.push(`source ${s.slug} not found`);
      else {
        const m = JSON.parse(readFileSync(join(dir, "source.json"), "utf8"));
        const file = s.file || "fulltext.txt";
        const want = file === "fulltext.txt" ? m.sha256 : (m.related || []).find((r) => r.file === file)?.sha256;
        if (want && want !== s.sha256) why.push(`${s.slug}/${file} re-captured`);
      }
    }
    if (why.length) rows.push([id, `stale: ${why.join("; ")}`]);
  }
  console.log(rows.length ? rows.map(([id, w]) => `${id.padEnd(32)} ${w}`).join("\n") : "Every scenario has a current overview.");
  console.log(`\n${rows.length} of ${catalogueIds.length} scenario(s) to write.`);
  process.exit(0);
}

// Whitespace-insensitive; also joins words hyphenated across a line break.
const squash = (s) => s.replace(/-\s*\n\s*/g, "-\n").replace(/\s+/g, " ").trim();
const typo = (s) =>
  s.replace(/[‘’ʼ′]/g, "'").replace(/[“”″]/g, '"').replace(/[–—−]/g, "-").replace(/ﬁ/g, "fi").replace(/ﬂ/g, "fl").replace(/­/g, "");
const unhyphen = (s) => s.replace(/(\w)- (\w)/g, "$1$2");
const countOf = (hay, needle) => {
  let n = 0;
  for (let i = hay.indexOf(needle); i !== -1 && n < 3; i = hay.indexOf(needle, i + 1)) n++;
  return n;
};
const texts = new Map();
const loadText = (path) => {
  if (!texts.has(path)) {
    const exact = squash(readFileSync(path, "utf8"));
    texts.set(path, { exact, loose: unhyphen(typo(exact)) });
  }
  return texts.get(path);
};

const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const files = [];
const collect = (p) => {
  if (statSync(p).isDirectory()) {
    const f = join(p, "overview.json");
    if (existsSync(f)) files.push(f);
    else for (const d of readdirSync(p).sort()) if (statSync(join(p, d)).isDirectory()) collect(join(p, d));
  } else files.push(p);
};
if (args.length) args.forEach((a) => collect(resolve(a)));
else collect(join(root, "scenarios"));

const words = (s) => (s.match(/\S+/g) || []).length;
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

  for (const k of ["id", "schema_version", "written", "methods", "sources", "baseline", "measure", "sections", "brief"]) if (!(k in o)) err(`missing field: ${k}`);
  if (o.id && !catalogue.has(o.id)) warn(`id ${o.id} is not in data/scenarios.csv`);
  if (o.schema_version && o.schema_version !== schema.version) warn(`written against schema ${o.schema_version}; current is ${schema.version}`);
  const subgroups = o.subgroups || [];
  for (const g of subgroups) if (!stdGroups.includes(g.splits)) err(`subgroup ${g.id}: splits must be a standard group`);
  const groups = [...stdGroups, ...subgroups.map((g) => g.id)];

  // Sources and hashes
  const textPaths = new Map(); // `${slug}/${file}` → path
  for (const s of o.sources || []) {
    const dir = findSourceDir(s.slug);
    const fname = s.file || "fulltext.txt";
    if (!dir || !existsSync(join(dir, fname))) {
      warn(`no text found for ${s.slug}/${fname}; quote and hash checks skipped`);
      continue;
    }
    if (s.sha256 !== sha(join(dir, fname))) err(`${s.slug}/${fname}: sha256 does not match the data repo's copy`);
    textPaths.set(`${s.slug}/${fname}`, join(dir, fname));
  }
  const textFor = (e) => {
    const key = `${e.source}/${e.file || "fulltext.txt"}`;
    if (textPaths.has(key)) return textPaths.get(key);
    const dir = e.source && findSourceDir(e.source);
    const p = dir && join(dir, e.file || "fulltext.txt");
    return p && existsSync(p) ? p : null;
  };

  // Gather answers: [path, answer, valueSpecs]
  const S = o.sections || {};
  const kind = S.timeline?.horizon?.values?.kind?.value;
  const answers = [];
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
          if (q.id === "when" && kind !== "path") {
            if (pr.when) warn(`social_contract.${p.id}.when: given, but the timeline kind is ${kind}`);
            continue;
          }
          if (!pr[q.id]) err(`social_contract.${p.id}: missing question ${q.id}`);
          else answers.push([`social_contract.${p.id}.${q.id}`, pr[q.id], []]);
        }
        if (!pr.values) err(`social_contract.${p.id}: missing values`);
        answers.push([`social_contract.${p.id}`, { values: pr.values || {} }, sec.per_promise_values, true]);
        // every group covered in "who"
        const who = (pr.who?.passages || []).map((x) => x.text || "");
        for (const g of groups) if (!who.some((t) => t.startsWith(`[${g}]`))) err(`social_contract.${p.id}.who: no passage starting [${g}]`);
      }
    } else {
      for (const q of sec.questions) {
        if (!got[q.id]) err(`${sec.id}: missing question ${q.id}`);
        else answers.push([`${sec.id}.${q.id}`, got[q.id], q.values || []]);
      }
    }
  }

  // Index every id
  const ids = new Map(); // id → basis
  const passageWords = { total: 0 };
  for (const [path, a, specs, valuesOnly] of answers) {
    if (!valuesOnly) for (const p of a.passages || []) if (p.id) {
      if (ids.has(p.id)) err(`duplicate id ${p.id}`);
      ids.set(p.id, p.basis);
    }
    for (const spec of specs) {
      const v = a.values?.[spec.id];
      if (v && !Array.isArray(v)) ids.set(`${path}.${spec.id}`, spec.type === "group_changes" ? "inferred" : v.basis);
      if (spec.type === "group_changes" && v) for (const g of Object.keys(v)) ids.set(`${path}.${spec.id}.${g}`, v[g]?.basis);
    }
  }
  const refOk = (r) => ids.has(r) || catalogue.has(r);

  // Passages
  const counts = { cited: 0, inferred: 0, undetermined: 0, record: 0 };
  const inf = { derived: 0, assumed: 0 };
  const q = { exact: 0, typography: 0, missing: 0, unchecked: 0, repeated: 0 };
  for (const [path, a, , valuesOnly] of answers) {
    if (valuesOnly) continue;
    if (!Array.isArray(a.passages) || !a.passages.length) err(`${path}: no passages`);
    for (const p of a.passages || []) {
      if (!p.id) err(`${path}: passage without id`);
      if (!p.text) err(`${p.id}: no text`);
      else passageWords.total += words(p.text);
      if (!(p.basis in counts)) {
        err(`${p.id}: basis must be cited, inferred, undetermined or record (got ${p.basis})`);
        continue;
      }
      counts[p.basis]++;
      if (p.basis === "record" && path !== "source.reading") err(`${p.id}: record basis is only for source.reading`);
      if (p.basis === "cited") {
        if (!p.evidence?.length) err(`${p.id}: cited without evidence`);
        for (const e of p.evidence || []) {
          if (!e.quote) err(`${p.id}: evidence without quote`);
          if (!e.locator) err(`${p.id}: evidence without locator`);
          if (!KINDS.includes(e.kind)) err(`${p.id}: evidence kind must be one of ${KINDS.join(", ")}`);
          const tpath = e.quote && textFor(e);
          if (!tpath) {
            q.unchecked++;
            continue;
          }
          const t = loadText(tpath);
          const qq = squash(e.quote);
          let n = countOf(t.exact, qq);
          if (n) q.exact++;
          else if ((n = countOf(t.loose, unhyphen(typo(qq))))) q.typography++;
          else {
            q.missing++;
            err(`${p.id}: quote not found in ${e.source}/${e.file || "fulltext.txt"}: "${qq.slice(0, 80)}${qq.length > 80 ? "…" : ""}"`);
          }
          if (n > 1 && !/[;,]/.test(e.locator)) {
            q.repeated++;
            warn(`${p.id}: quote occurs more than once in the text; lengthen it or list every page in the locator: "${qq.slice(0, 60)}"`);
          }
        }
      }
      if (p.basis === "inferred") {
        if (!p.reasoning) err(`${p.id}: inferred without reasoning`);
        if (!p.rests_on?.length) err(`${p.id}: inferred without rests_on`);
        if (!(p.method in conv.methods)) err(`${p.id}: unknown method ${p.method}`);
        if (!STRENGTHS.includes(p.strength)) err(`${p.id}: strength must be derived or assumed`);
        else inf[p.strength]++;
        if (!conv.inference.confidence.includes(p.confidence)) err(`${p.id}: confidence must be low, medium or high`);
        if (p.evidence?.length) err(`${p.id}: inferred passages must not carry quotes`);
      }
      if (p.basis === "undetermined" && !p.reason) err(`${p.id}: undetermined without reason`);
      for (const r of p.rests_on || []) if (!refOk(r)) err(`${p.id}: rests_on "${r}" matches nothing`);
    }
  }

  // Values
  const vcounts = { cited: 0, inferred: 0, undetermined: 0 };
  const checkBasis = (where, v) => {
    if (!v || typeof v !== "object") return err(`${where}: value must be an object`);
    if (!(v.basis in vcounts)) return err(`${where}: value basis missing or invalid`);
    vcounts[v.basis]++;
    if (v.basis === "undetermined" && !v.reason) err(`${where}: undetermined value without reason`);
    if (v.basis !== "undetermined" && !(v.rests_on || []).length) err(`${where}: value has no rests_on`);
    for (const r of v.rests_on || []) if (!refOk(r)) err(`${where}: rests_on "${r}" matches nothing`);
  };
  const checkChange = (where, v) => {
    checkBasis(where, v);
    if (!v || v.basis === "undetermined") return;
    if (!CH.direction.includes(v.direction)) err(`${where}: direction must be one of ${CH.direction.join(", ")}`);
    if (v.direction === "unchanged") {
      if (v.size) warn(`${where}: size given for an unchanged value`);
    } else if (!(v.size in CH.size)) err(`${where}: size must be one of ${Object.keys(CH.size).join(", ")}`);
  };
  for (const [path, a, specs] of answers) {
    for (const spec of specs) {
      const v = a.values?.[spec.id];
      const where = `${path}.${spec.id}`;
      if (v === undefined) {
        err(`${where}: missing value`);
        continue;
      }
      if (spec.list) {
        if (!Array.isArray(v)) err(`${where}: expected a list`);
        else v.forEach((f, i) => (f.basis !== "cited" || !f.locator) && err(`${where}[${i}]: figures need basis cited and a locator`));
        continue;
      }
      if (spec.type === "group_changes") {
        for (const g of groups) if (!v[g]) err(`${where}: missing group ${g}`);
        for (const g of Object.keys(v)) {
          if (!groups.includes(g)) err(`${where}: unknown group ${g}`);
          else checkChange(`${where}.${g}`, v[g]);
        }
        continue;
      }
      if (spec.type === "change") {
        checkChange(where, v);
        continue;
      }
      checkBasis(where, v);
      if (v.basis === "undetermined") continue;
      if (spec.type === "enum" && !spec.allowed.includes(v.value)) err(`${where}: "${v.value}" not in ${spec.allowed.join(", ")}`);
      if (spec.type === "group") {
        if (!groups.includes(v.value)) err(`${where}: "${v.value}" is not a household group`);
        else if (v.value === "owners") err(`${where}: worst_off and best_off exclude owners`);
      }
    }
  }

  // Brief
  const b = o.brief || {};
  let briefWords = 0;
  let briefInferred = 0;
  let briefSentences = 0;
  const checkSentences = (where, list) => {
    if (!Array.isArray(list) || !list.length) return err(`brief.${where}: empty`);
    for (const s of list) {
      briefSentences++;
      if (!s.text) err(`brief.${where}: sentence without text`);
      else briefWords += words(s.text);
      if (!s.refs?.length) err(`brief.${where}: sentence without refs: "${(s.text || "").slice(0, 60)}"`);
      for (const r of s.refs || []) if (!ids.has(r)) err(`brief.${where}: ref "${r}" matches nothing`);
      if ((s.refs || []).some((r) => ids.get(r) === "inferred")) briefInferred++;
    }
  };
  checkSentences("summary", b.summary);
  for (const k of ["growth", "labour", "wages", "gains", "power", "prices", "public_finances", "international"]) checkSentences(`economy.${k}`, b.economy?.[k]);
  checkSentences("households.channels", b.households?.channels);
  for (const p of schema.sections.find((s) => s.id === "social_contract").promises) checkSentences(`households.${p.id}`, b.households?.[p.id]);
  checkSentences("across", b.across);
  checkSentences("inference_notes", b.inference_notes);
  if (briefWords > 1600) warn(`brief is ${briefWords} words; aim for about 1,200`);

  totalErrors += errors.length;
  console.log(`${errors.length ? "✗" : "✓"} ${file.replace(root + "/", "")}`);
  console.log(
    `    workings: ${passageWords.total} words · passages ${counts.cited} cited, ${counts.inferred} inferred (${inf.derived} derived, ${inf.assumed} assumed), ${counts.undetermined} undetermined · ` +
      `values ${vcounts.cited} cited, ${vcounts.inferred} inferred, ${vcounts.undetermined} undetermined`,
  );
  console.log(
    `    quotes: ${q.exact} exact, ${q.typography} after typography fixes, ${q.missing} not found, ${q.repeated} ambiguous` +
      (q.unchecked ? `, ${q.unchecked} unchecked` : "") +
      ` · brief: ${briefWords} words, ${briefInferred}/${briefSentences} sentences inferred`,
  );
  for (const e of errors.slice(0, 40)) console.log(`    error: ${e}`);
  if (errors.length > 40) console.log(`    … and ${errors.length - 40} more errors`);
  for (const w of warnings.slice(0, 20)) console.log(`    warning: ${w}`);
  if (warnings.length > 20) console.log(`    … and ${warnings.length - 20} more warnings`);
}
process.exit(totalErrors ? 1 : 0);
