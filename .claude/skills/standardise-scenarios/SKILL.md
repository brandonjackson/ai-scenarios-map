---
name: standardise-scenarios
description: Step 2 of the pipeline — write a standard scenario (scenarios/<id>/overview.json, with its workings and a brief of up to ~1,200 words) for each scenario from its source's full text, against schema/scenario.json. Use when asked to standardise, write overviews or briefs, re-run overviews after a schema or method change, or after find-scenarios captures new sources.
---

# Standardise scenarios (step 2)

1. **Scrape** — `/find-scenarios` captures full texts into `../ai-scenarios-map-data/sources/`.
2. **Standardise** — **this skill**: one `scenarios/<id>/overview.json` per scenario, against `schema/scenario.json`. It holds the workings (every question answered; cited passages carry verbatim quotes, inferred ones carry reasoning) and a brief written from them.
3. **Assess / meta-analyse** — `/assess-scenarios`, from the overviews.

Overviews are written from the full text only: never from `extract.md`, summaries, assessments or memory.

## 1. Scope

```bash
node scripts/check-overviews.mjs --todo
```

lists scenarios whose overview is missing or stale (schema version changed, or the source was re-captured). Use that list unless the user names scenarios. Skip scenarios whose source has no full text (`node ../ai-scenarios-map-data/scripts/check-sources.mjs --todo`) and say so in the report.

## 2. Group by source

Token cost is driven by how often a full text is read, so **one subagent per source**, writing every in-scope scenario from that source in one session. Find each scenario's source in `../ai-scenarios-map-data/sources/*/source.json` (`scenarios` list). Sources with many scenarios (more than five) may be split into two subagents.

## 3. Run the writers

Launch the subagents in parallel (about five at a time), each with this prompt, filled in:

> Follow `/home/user/ai-scenarios-map/.claude/skills/standardise-scenarios/writer.md` exactly. Source: `<slug>`. Scenarios: `<id>` (<title>), …. Write each overview to `<out>/<id>/overview.json`. Today is `<YYYY-MM-DD>`.

`<out>` is `scenarios` normally, or a scratch folder for a dry run. Don't add further instructions: the writer brief is tuned to keep the number of steps low.

## 4. Render, check, commit

```bash
node scripts/render-overview.mjs <out>/*/overview.json
```

```bash
node scripts/check-overviews.mjs <out>
```

All must pass. Read two or three briefs yourself before reporting: check they read well, that italics fall where you'd expect, and that the inferences aren't drifting into a default story (gaps always widening, the same group always worst off).

Report: scenarios written; skipped (no full text); per scenario, the checker's counts (cited/inferred, derived/assumed, brief length); anything that worried you. Commit `overview.json`, `overview.md` and `brief.md`.
