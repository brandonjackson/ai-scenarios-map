# The scenario pipeline

## Why

Published AI scenarios say a lot about AI, less about how the economy would work, and least about how households would fare. To review the literature on the questions that matter, every scenario is retold as a **standard scenario**: the same questions answered for each, about how the economy works and how households fare across the six promises of the social contract. Where a source is silent, we infer, and say so. Inference methods are expected to improve over time; the claims sources make stay fixed.

The design favours data integrity over cleverness: one copy of each thing, every derived claim traceable, and checks done by scripts rather than judgement.

## The three steps

| Step | Skill | Reads | Writes | Re-run when |
| --- | --- | --- | --- | --- |
| **1. Scrape** | `/find-scenarios` | the web | `ai-scenarios-map-data/sources/<slug>/` (manifest, original, full text, hash); `discovery/log.csv`; catalogue rows in `data/scenarios.csv` | once per source |
| **2. Standardise** | `/standardise-scenarios` | full texts; `schema/scenario.json` | `scenarios/<id>/overview.json` (workings and brief), rendered to `overview.md` and `brief.md` | the schema or inference method changes, or a source is re-captured |
| **3. Assess / meta-analyse** | `/assess-scenarios` (and meta-analyses, to come) | overviews | `data/assessments.csv`, goal scores, `meta/` | a goal, axis or analysis changes |

The two repos are cloned side by side. `ai-scenarios-map-data` is private and holds every full text, whatever its licence; this repo is public and holds no full text. The site build never needs the data repo.

## The standard scenario

Defined in [`schema/scenario.json`](../schema/scenario.json) (version 0.4). Sections, in order:

1. **The source** — what was read, the set it belongs to, the authors' framing and view of likelihood, geography.
2. **Timeline** — the scenario's own, as the source gives it: kind (path, snapshot or comparison), window, precision. No standard horizon is imposed.
3. **The premise** — capabilities, adoption, who provides AI, policy stance. Kept short: scenarios already cover this.
4. **How the economy works** — growth, labour, wages, who gains, power, prices, public finances, finance, international, and the channels to households.
5. **The social contract** — the six promises (effort is rewarded, affordable essentials, reliable safety net, time for what matters, a say in our future, a fair share of progress): what happens, why, for whom (six standard household groups, plus scenario-specific subgroups), and when.
6. **What it depends on**, **other dynamics**, **key figures**.

Each overview has two parts:

- **Workings** — every question answered in passages. A passage is `cited` (verbatim quote, file, locator, kind of evidence), `inferred` (reasoning, what it rests on, method, `derived` or `assumed`, confidence), `undetermined` (why) or, for the reading record only, `record`. Standardised values (direction and size of changes, categories, groups) sit beside the passages and point to them.
- **Brief** — up to about 1,200 words for people to read, written from the workings. Every sentence lists the passages and values it rests on; the renderer italicises any sentence resting on an inference, so the marking can't be lost.

### Integrity checks (`npm run overviews:check`)

- Every section, question and value is present and of an allowed type.
- Every quote is found verbatim in its named file (allowing for line breaks), and flagged if it could match more than one place.
- Every source hash matches the data repo's copy, so an overview can't silently outlive a re-captured text.
- Every `rests_on` and brief reference points to something that exists.

`npm run overviews:todo` lists overviews that are missing or stale (older schema, or re-captured source).

### Rules worth knowing

- Overviews are written from the full text only, never from extracts, assessments or memory.
- Inferences drawing on other scenarios may use only their cited content, never their inferences.
- Don't default to the usual story (gaps widening, the same groups always worst off); follow the scenario's own mechanisms.
- Worst and best off are measured by change from the baseline, not by end standing, and exclude owners.
- Values marked `assumed` or low-confidence can move between runs; meta-analyses should report with and without them.

### Cost

One subagent per source, reading the full text once and writing every scenario from it, with as few steps as possible. In the second dry run this cost about 55k–75k tokens per scenario. A full run of 89 scenarios is therefore of the order of 5–7 million tokens.

## Decisions made

- Two repos: private data repo for sources, public site repo for everything derived. Sibling clones, no submodule.
- Extracts are retired in favour of standard scenarios written straight from the full text. Existing `extract.md` files stay in use by `/assess-scenarios` until it moves to the overviews.
- The social contract has six promises and is the household layer; there is no separate household section.
- Each scenario keeps its own timeline.
- Keep the full workings for quality and audit; produce a brief from them.
- Write overviews with Claude Code subagents, not the API.
- First inference method `reasoning-v1` (the scenario's own content plus general economic reasoning); `analogue-v1` (drawing on comparable scenarios' cited content) later.

## Status and next steps

1. **Re-scrape** (in progress, separate session): fill in the 34 missing full texts and 2 related texts (`node ../ai-scenarios-map-data/scripts/check-sources.mjs --todo`), and find sources for the three Windfall Trust Radar scenarios (`wf-*`).
2. **Full standardise run**: `/standardise-scenarios` across all 89 scenarios once the texts are in. Review a sample of briefs before committing to the rest.
3. **Move step 3 onto the overviews**: rewrite `/assess-scenarios` and its `analyses.md` to read `overview.json` instead of `extract.md`; derive map coordinates and goal inputs from overview values where possible; then retire the extracts and the extract template.
4. **Update the social contract goal** (`goals/social-contract/`) from five promises to six, with the new names and ids (`effort`, `say`).
5. **Meta-analyses**: scripts over overview values (distributions by promise, policy-on versus policy-off, which assumptions drive outcomes), reported with and without assumed values.
6. **Site**: show briefs on scenario pages.
7. **Later**: define `analogue-v1`; measure run-to-run stability by re-running a sample.
