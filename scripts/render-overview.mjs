#!/usr/bin/env node
// Renders overview.json → overview.md beside it, for reading. Never edit overview.md by hand.
//
//   node scripts/render-overview.mjs <overview.json ...>
//
// Cited passages show their locator; inferred passages are in italics with their reasoning
// beneath; undetermined passages say so.

import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve, dirname } from "node:path";

const root = resolve(new URL("..", import.meta.url).pathname);
const schema = JSON.parse(readFileSync(join(root, "schema/scenario.json"), "utf8"));
const groupNames = schema.conventions.household_groups;
const catalogue = Object.fromEntries(
  readFileSync(join(root, "data/scenarios.csv"), "utf8")
    .split("\n")
    .slice(1)
    .filter(Boolean)
    .map((l) => [l.split(",")[0], l]),
);

const fmtValue = (v) => {
  if (v == null) return "–";
  if (v.basis === "undetermined") return `undetermined${v.reason ? ` (${v.reason})` : ""}`;
  let s;
  if (v.direction) {
    s = v.direction === "unchanged" ? "unchanged" : `${v.direction}, ${v.size}`;
    if (v.when) s += ` · ${v.when}`;
    if (v.figure) s += ` · ${v.figure.value}${v.figure.unit ? " " + v.figure.unit : ""}`;
  } else s = groupNames[v.value] && typeof v.value === "string" ? groupNames[v.value] : String(v.value);
  return v.basis === "inferred" ? `*${s}* (inferred)` : s;
};
const cell = (s) => String(s).replace(/\|/g, "\\|").replace(/\n/g, " ");

const passages = (a) =>
  (a?.passages || [])
    .map((p) => {
      if (p.basis === "cited") {
        const loc = [...new Set((p.evidence || []).map((e) => e.locator))].join("; ");
        return `${p.text} <sub>[${loc}]</sub>`;
      }
      if (p.basis === "inferred") return `*${p.text}* <sub>[inferred]</sub>\n> **Inference:** ${p.reasoning}`;
      return `**Undetermined:** ${p.text}${p.reason ? ` — ${p.reason}` : ""}`;
    })
    .join("\n\n");

const valueTable = (vals, specs) => {
  const rows = specs.filter((s) => s.type !== "groups" && !s.list && vals?.[s.id] !== undefined);
  if (!rows.length) return "";
  return "\n\n| Value | |\n| --- | --- |\n" + rows.map((s) => `| ${s.id} | ${cell(fmtValue(vals[s.id]))} |`).join("\n");
};

for (const arg of process.argv.slice(2)) {
  const file = resolve(arg);
  const o = JSON.parse(readFileSync(file, "utf8"));
  const title = catalogue[o.id]?.split(",")[1] ?? o.id;
  const out = [];
  out.push(`# ${title} — standard scenario`, "");
  out.push(
    `*Generated from \`overview.json\` (schema ${o.schema_version}, written ${o.written}, methods: ${(o.methods || []).join(", ")}). Do not edit.*`,
    "",
    `Plain text is cited from the source, with its locator. *Italic text is inferred*, with the reasoning beneath.`,
    "",
  );
  for (const sec of schema.sections) {
    const S = o.sections?.[sec.id];
    if (!S) continue;
    out.push(`## ${sec.title}`, "");
    if (sec.id === "social_contract") {
      for (const pr of sec.promises) {
        const P = S[pr.id];
        if (!P) continue;
        out.push(`### ${pr.name}`, "", `*${pr.vow}*`, "");
        for (const q of sec.per_promise_questions) {
          const body = passages(P[q.id]);
          if (body) out.push(`**${q.id[0].toUpperCase() + q.id.slice(1)}.** ${body}`, "");
        }
        const v = P.values || {};
        out.push("| | |", "| --- | --- |");
        out.push(`| Typical household | ${cell(fmtValue(v.typical))} |`);
        out.push(`| Worst off | ${cell(fmtValue(v.worst_off))}: ${cell(fmtValue(v.worst_off_change))} |`);
        out.push(`| Best off | ${cell(fmtValue(v.best_off))} |`);
        out.push(`| Gap between them | ${cell(fmtValue(v.gap))} |`, "");
        if (v.by_group) {
          out.push("| Household group | Change |", "| --- | --- |");
          for (const [g, name] of Object.entries(groupNames)) if (!g.startsWith("_")) out.push(`| ${name} | ${cell(fmtValue(v.by_group[g]))} |`);
          out.push("");
        }
      }
      continue;
    }
    for (const q of sec.questions) {
      const a = S[q.id];
      if (!a) continue;
      if (sec.questions.length > 1) out.push(`### ${q.ask.split(/[?:]/)[0]}?`.replace(/\?\?$/, "?"), "");
      if (sec.id === "figures" && Array.isArray(a.values?.figures)) {
        out.push(passages(a), "", "| Figure | Value | Unit | Year | Locator |", "| --- | --- | --- | --- | --- |");
        for (const f of a.values.figures) out.push(`| ${cell(f.label ?? f.name ?? "")} | ${cell(f.value)} | ${cell(f.unit ?? "")} | ${cell(f.year ?? "")} | ${cell(f.locator ?? "")} |`);
        out.push("");
        continue;
      }
      out.push(passages(a) + valueTable(a.values, q.values || []), "");
    }
  }
  const dest = join(dirname(file), "overview.md");
  writeFileSync(dest, out.join("\n").replace(/\n{3,}/g, "\n\n"));
  console.log(`wrote ${dest.replace(root + "/", "")}`);
}
