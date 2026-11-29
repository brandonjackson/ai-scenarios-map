#!/usr/bin/env node
// Renders overview.json → overview.md (the workings) and brief.md beside it. Never edit either by hand.
//
//   node scripts/render-overview.mjs [overview.json ...]   (default: every scenarios/*/overview.json)
//
// Plain text is cited; italic text is inferred (in the brief: any sentence resting on an inference).

import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, resolve, dirname } from "node:path";

const root = resolve(new URL("..", import.meta.url).pathname);
const schema = JSON.parse(readFileSync(join(root, "schema/scenario.json"), "utf8"));
const SC = schema.sections.find((s) => s.id === "social_contract");
const catalogue = Object.fromEntries(
  readFileSync(join(root, "data/scenarios.csv"), "utf8")
    .split("\n")
    .slice(1)
    .filter(Boolean)
    .map((l) => [l.split(",")[0], l]),
);
const cell = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");

const argv = process.argv.slice(2);
const inputs = argv.length
  ? argv
  : readdirSync(join(root, "scenarios"))
      .map((d) => join(root, "scenarios", d, "overview.json"))
      .filter((f) => existsSync(f));
if (!inputs.length) console.log("No overviews to render.");
for (const arg of inputs) {
  const file = resolve(arg);
  const o = JSON.parse(readFileSync(file, "utf8"));
  const groupNames = Object.fromEntries(
    Object.entries(schema.conventions.household_groups).filter(([k]) => !k.startsWith("_")),
  );
  for (const g of o.subgroups || []) groupNames[g.id] = g.name;
  const title = catalogue[o.id]?.match(/^[^,]+,("([^"]|"")*"|[^,]*)/)?.[1]?.replace(/^"|"$/g, "") ?? o.id;

  // id → basis, for the brief
  const basisOf = new Map();
  const S = o.sections || {};
  for (const sec of schema.sections) {
    const got = S[sec.id] || {};
    const visit = (path, a) => {
      for (const p of a?.passages || []) basisOf.set(p.id, p.basis);
      for (const [k, v] of Object.entries(a?.values || {})) if (v && !Array.isArray(v)) basisOf.set(`${path}.${k}`, v.basis ?? "inferred");
    };
    if (sec.id === "social_contract") for (const p of SC.promises) for (const q of ["what", "why", "who", "when"]) visit(`social_contract.${p.id}`, got[p.id]?.[q]), visit(`social_contract.${p.id}`, { values: got[p.id]?.values });
    else for (const q of sec.questions) visit(`${sec.id}.${q.id}`, got[q.id]);
  }

  const fmtValue = (v) => {
    if (v == null) return "–";
    if (v.basis === "undetermined") return `undetermined${v.reason ? ` (${v.reason})` : ""}`;
    let s;
    if (v.direction) {
      s = v.direction === "unchanged" ? "unchanged" : `${v.direction}, ${v.size}`;
      if (v.when) s += ` · ${v.when}`;
      if (v.figure) s += ` · ${v.figure.value}${v.figure.unit ? " " + v.figure.unit : ""}`;
    } else s = groupNames[v.value] ?? String(v.value);
    return v.basis === "inferred" ? `*${s}*` : s;
  };
  const passages = (a) =>
    (a?.passages || [])
      .map((p) => {
        let text = p.text;
        const m = text.match(/^\[([\w-]+)\]\s*/);
        if (m && groupNames[m[1]]) text = `**${groupNames[m[1]]}:** ${text.slice(m[0].length)}`;
        if (p.basis === "cited") return `${text} <sub>[${[...new Set((p.evidence || []).map((e) => e.locator))].join("; ")}]</sub>`;
        if (p.basis === "inferred")
          return `*${text}* <sub>[${p.strength ?? "inferred"}${p.confidence ? `, ${p.confidence} confidence` : ""}]</sub>\n> ${p.reasoning}`;
        if (p.basis === "record") return text;
        return `**Undetermined:** ${text}${p.reason ? ` (${p.reason})` : ""}`;
      })
      .join("\n\n");

  // Workings
  const out = [`# ${title}: workings`, ""];
  out.push(
    `*Generated from \`overview.json\` (schema ${o.schema_version}, written ${o.written}, methods: ${(o.methods || []).join(", ")}). Do not edit.*`,
    "",
    `Changes are against: ${o.baseline}. Money in: ${o.measure}. Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.`,
    "",
  );
  for (const sec of schema.sections) {
    const got = S[sec.id];
    if (!got) continue;
    out.push(`## ${sec.title}`, "");
    if (sec.id === "social_contract") {
      for (const pr of SC.promises) {
        const P = got[pr.id];
        if (!P) continue;
        out.push(`### ${pr.name}`, "");
        for (const q of SC.per_promise_questions) if (P[q.id]) out.push(`**${q.id[0].toUpperCase() + q.id.slice(1)}.**`, "", passages(P[q.id]), "");
        const v = P.values || {};
        out.push("| | |", "| --- | --- |");
        out.push(`| Typical household | ${cell(fmtValue(v.typical))} |`);
        out.push(`| Worst off | ${cell(fmtValue(v.worst_off))}: ${cell(fmtValue(v.worst_off_change))} |`);
        out.push(`| Best off | ${cell(fmtValue(v.best_off))} |`);
        out.push(`| Gap | ${cell(fmtValue(v.gap))} |`);
        for (const [g, name] of Object.entries(groupNames)) if (v.by_group?.[g]) out.push(`| ${name} | ${cell(fmtValue(v.by_group[g]))} |`);
        out.push("");
      }
      continue;
    }
    for (const q of sec.questions) {
      const a = got[q.id];
      if (!a) continue;
      if (sec.questions.length > 1) out.push(`### ${q.id.replace(/_/g, " ")}`, "");
      if (sec.id === "figures" && Array.isArray(a.values?.figures)) {
        out.push(passages(a), "", "| Figure | Value | Unit | Year | Locator |", "| --- | --- | --- | --- | --- |");
        for (const f of a.values.figures) out.push(`| ${cell(f.label)} | ${cell(f.value)} | ${cell(f.unit)} | ${cell(f.year)} | ${cell(f.locator)} |`);
        out.push("");
        continue;
      }
      out.push(passages(a), "");
      const vals = (q.values || []).filter((s) => a.values?.[s.id] !== undefined && !s.list);
      if (vals.length) out.push("| Value | |", "| --- | --- |", ...vals.map((s) => `| ${s.id} | ${cell(fmtValue(a.values[s.id]))} |`), "");
    }
  }
  writeFileSync(join(dirname(file), "overview.md"), out.join("\n").replace(/\n{3,}/g, "\n\n"));

  // Brief
  const b = o.brief;
  if (b) {
    const sentences = (list) =>
      (list || []).map((s) => ((s.refs || []).some((r) => basisOf.get(r) === "inferred") ? `*${s.text.trim()}*` : s.text.trim())).join(" ");
    const val = (path) => {
      const [sec, q, k] = path.split(".");
      return S[sec]?.[q]?.values?.[k];
    };
    const src = S.source || {};
    const br = [`# ${title}`, ""];
    br.push(
      `**Set in:** ${fmtValue(val("source.geography.place"))}, ${fmtValue(val("timeline.horizon.window"))} · **Framing:** ${fmtValue(val("source.framing.framing"))} · **Policy:** ${fmtValue(val("premise.policy.stance"))} · **Read:** ${fmtValue(val("source.reading.read"))}`,
      "",
      `Plain text is what the source says. *Italic text rests on our inference.* The workings (\`overview.md\`) give locators and reasoning.`,
      "",
      "## The scenario in brief",
      "",
      sentences(b.summary),
      "",
      "## How the economy works",
      "",
      `| | Against ${o.baseline} |`,
      "| --- | --- |",
    );
    for (const [label, path] of [
      ["GDP", "economy.growth.gdp"],
      ["Productivity", "economy.growth.productivity"],
      ["Employment", "economy.labour.employment"],
      ["Typical pay", "economy.wages.median_wage"],
      ["Pay gap", "economy.wages.wage_inequality"],
      ["Labour's share of income", "economy.wages.labour_share"],
      ["Prices", "economy.prices.general_prices"],
      ["Gains", "economy.gains.distribution"],
      ["State capture", "economy.power.state_capture"],
      ["Public finances", "economy.public_finances.fiscal_position"],
    ])
      br.push(`| ${label} | ${cell(fmtValue(val(path)))} |`);
    br.push("");
    const econLabels = { growth: "Growth", labour: "Work", wages: "Pay", gains: "Gains", power: "Power", prices: "Prices", public_finances: "The state's finances", international: "Between countries" };
    for (const [k, label] of Object.entries(econLabels)) if (b.economy?.[k]) br.push(`**${label}.** ${sentences(b.economy[k])}`, "");
    br.push("## What it means for households", "", sentences(b.households?.channels), "");
    for (const pr of SC.promises) {
      const v = S.social_contract?.[pr.id]?.values || {};
      const t = v.typical;
      const head = t?.basis === "undetermined" || !t ? "undetermined" : t.direction === "unchanged" ? "unchanged" : `${t.direction}, ${t.size}`;
      const worst = v.worst_off?.value ? `; worst off: ${(groupNames[v.worst_off.value] ?? v.worst_off.value).toLowerCase()}` : "";
      br.push(`### ${pr.name}: ${head}${worst}`, "", sentences(b.households?.[pr.id]), "");
    }
    br.push(`**Across the six promises,** ${sentences(b.across)}`, "", "## Where this rests on inference", "");
    for (const s of b.inference_notes || []) br.push(`- ${sentences([s])}`);
    writeFileSync(join(dirname(file), "brief.md"), br.join("\n").replace(/\n{3,}/g, "\n\n") + "\n");
  }
  console.log(`rendered ${dirname(file).replace(root + "/", "")}/{overview,brief}.md`);
}
