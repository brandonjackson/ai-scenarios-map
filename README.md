# AI Scenario Literature Map

An interactive site mapping AI scenario literature across multiple analytical dimensions, alongside a catalogue of policy responses.

## Site Structure

A left nav is shared across all pages (hash routes, so deep links work on GitHub Pages):

- **Overview** (`#/`) — the social contract scale and the average trajectory of policy-off scenarios, overall and promise by promise, against the policy-on average
- **Latest** (`#/latest`) — the newest scenarios first, by publication date, with sub-scenarios from the same release grouped together
- **Goals** (`#/goals`) — goal functions that scenarios are assessed against; each goal has a detail page (`#/goals/<id>`) with its criteria, scale and a scorecard of assessed scenarios. Scenario pages show their assessment under each goal.
- **Maps** (`#/maps`) — the interactive 2×2 scatter plot
- **Scenarios** (`#/scenarios`) — searchable list, filterable by type, policy stance and likelihood, sortable by date or likelihood; each scenario has a detail page (`#/scenarios/<id>`) with tabs for an overview (position on every axis pair, goal assessments), its social contract summary (with draft scores beside each promise) and its assumptions analysis, read from `scenarios/<id>/`
- **Policies** (`#/policies`) — the Windfall Policy Atlas, filterable by category, horizon and who it affects; each policy has a detail page (`#/policies/<slug>`) showing the social contract promises it serves; the list can be filtered by promise

## Data Model

All source data lives in `data/`:

- **`scenarios.csv`** — The catalogue: one row per source or framework sub-scenario, with only facts about it (`id`, `title`, `author`, `year`, `date`, `type`, `framework`, `desc`, `url`).
- **`assessments.csv`** — What we derive from each scenario's extract under today's frameworks: `tags`, map coordinates (`[-1, +1]`; empty = not rated for that axis), `policy`, `likelihood`, `likelihood_reason`, and the date it was `assessed`. Kept apart from the catalogue so assessments can be re-run without touching the source material.
- **`scenarios.json`** — Generated: the catalogue and assessments merged by `id`. The app reads this.
- **`axes.json`** — Defines available axis pairs (what fields to plot, labels, orientation).
- **`likelihood.json`** — The five-step likelihood scale (Improbable, Possible, Plausible, Probable, Happening) and the date the ratings were last reviewed.
- **`scenario-policies.csv`** — Which Policy Atlas policies each policy-on or mixed scenario names (`scenario,policy,evidence`). An empty `policy` records that a scenario names none. Checked by `npm run scenarios:check-policies`, which also runs before `dev` and `build`.
- **`ai_scenario_literature.xlsx`** — Editable spreadsheet version with colour coding and a README sheet.

## Goals

A **goal function** is a yardstick for judging scenarios: a set of criteria, a scoring scale, and a rule for combining criterion scores into one headline rating. Goals live in `goals/`, one folder per goal:

```
goals/
  config.json              ← { "default": "<goal id>" }
  social-contract/
    goal.json              ← criteria, scale, rules, aggregation
    scores.csv             ← scenario,policy,criterion,score,reason
    policies.csv           ← policy,criterion,reason (which promises each policy serves)
```

The default goal is **The Social Contract** (Windfall Trust): five promises — hard work pays, affordable essentials, reliable safety net, responsive government, time for what matters — each scored 1–5 for the worst-off group, averaged, and capped by the weakest-link rule (the headline rating can sit at most one point above the weakest promise). Every Policy Atlas policy is mapped to the promises it is meant to strengthen, and the goal page's rating distribution counts only policy-off scenarios.

To add your own goal, copy `goals/social-contract/`, edit it, and see [`goals/README.md`](goals/README.md) for the full format. `npm run goals:check` validates every goal (it also runs before `dev` and `build`).

## Pipeline

Scenarios reach the site in three steps. The full plan, the standard scenario's design and the next steps are in [`docs/pipeline.md`](docs/pipeline.md).

1. **Scrape** (once per source) — `/find-scenarios` captures each publication's manifest, original file and full text into the private [`ai-scenarios-map-data`](https://github.com/brandonjackson/ai-scenarios-map-data) repo, cloned beside this one, and adds catalogue rows here.
2. **Standardise** (whenever the schema or inference method changes) — `/standardise-scenarios` writes a standard scenario for each scenario, `scenarios/<id>/overview.json`, from the full text against [`schema/scenario.json`](schema/scenario.json): how the economy works and how households fare across the six promises of the social contract, every answer cited (with a verbatim quote) or inferred (with its reasoning), plus a brief written from those workings. `npm run overviews:check` verifies every quote against the full texts; `npm run overviews:todo` lists what is missing or stale. *Not yet run across the map; see [`dry-runs/`](dry-runs/README.md).*
3. **Assess / meta-analyse** — `/assess-scenarios` rates scenarios, scores goals and writes summaries and analyses. It still reads the older `extract.md` files until it moves onto the overviews.

## Scenario folders

Every scenario has a folder in `scenarios/<id>/` for context about it: a generated `README.md` (metadata, map position, draft scores), the standard scenario once written (`overview.json`, rendered to `overview.md` and `brief.md`), an older `extract.md` recording everything the source says in a fixed, framework-neutral structure, a `summary.md` reading the scenario through the five promises of the social contract, an `analysis.md` of its big assumptions (policy on or off, what must be true), and any notes you add. The publications themselves — manifests and full texts — are kept in the private [`ai-scenarios-map-data`](https://github.com/brandonjackson/ai-scenarios-map-data) repo, cloned beside this one. See [`scenarios/README.md`](scenarios/README.md) for the index.

Three Claude Code skills maintain them:

- **`/find-scenarios`** (`.claude/skills/find-scenarios/`) — step 1: finds new scenarios (or re-captures missing texts), saves each source into the data repo, logs every candidate and adds the catalogue rows.
- **`/standardise-scenarios`** (`.claude/skills/standardise-scenarios/`) — step 2: writes each scenario's standard scenario from its full text, one subagent per source.
- **`/assess-scenarios`** (`.claude/skills/assess-scenarios/`) — step 3: rates scenarios from their extracts: `data/assessments.csv`, policy links, goal scores, `summary.md` and `analysis.md`. Re-run it whenever a framework, axis or goal changes; the extracts stay put.

`node scripts/assessment-status.mjs --todo` lists scenarios with missing or stale assessments (stale = the extract was committed after the assessment).

### Adding a new scenario

Add a row to `scenarios.csv` with `id`, `title`, `author`, `year`, `date`, `type`, `framework`, `desc` and `url`. `date` is the publication date as `YYYY-MM-DD`, or `YYYY-MM` / `YYYY` when that is all that is known; it orders the Latest page. Run `npm run scenarios:folders` to create its folder.

Then add its row to `assessments.csv` with the same `id`. Set `policy` to `off`, `on` or `mixed` once you know whether the scenario assumes policy is absent, depends on deliberate policy, or has both versions. Empty coordinate cells are fine — the visualisation only shows scenarios that have data for the selected axes. Set `likelihood` to one of `improbable`, `possible`, `plausible`, `probable` or `happening`, with a one-sentence `likelihood_reason`. A scenario with no assessment row still appears on the site, unrated.

### Likelihood ratings

Each scenario carries an editorial likelihood rating: how likely its core dynamics are over the scenario's own horizon, given the evidence when it was last reviewed (`reviewed` in `data/likelihood.json`). It is a judgement, not a probability forecast, and the reason column says why. `npm run data:csv2json` (run by `dev` and `build`) rejects unknown likelihood values and malformed dates.

### Adding a new axis pair

1. Add two columns to `assessments.csv` (e.g., `x_inequality`, `y_inequality`) and to `NUMERIC_FIELDS` in `scripts/csv2json.mjs`
2. Add an entry to `axes.json` describing the new axis pair
3. Describe the poles in the `map` section of `.claude/skills/assess-scenarios/analyses.md`, then run `/assess-scenarios` with the `map` analysis across all scenarios (blank where it can't assess)
4. The UI will automatically pick up the new axis

### Coordinate conventions

All coordinates are in `[-1, +1]`:
- **x**: left (`-1`) to right (`+1`)  
- **y**: meaning depends on `yInvert` in `axes.json`:
  - `yInvert: false` → negative y = top of chart (e.g., augmentation at top)
  - `yInvert: true` → positive y = top of chart (e.g., stronger finances at top)

## Project Structure

```
data/
  scenarios.csv          ← catalogue: what each scenario is
  assessments.csv        ← derived ratings: tags, coordinates, policy, likelihood
  scenarios.json         ← generated: the two merged
  axes.json              ← axis pair definitions
  ai_scenario_literature.xlsx  ← spreadsheet for editing
goals/                   ← goal functions (see goals/README.md)
schema/scenario.json     ← the standard scenario: questions, values, rules, brief format
scenarios/               ← one folder of context per scenario (see scenarios/README.md)
docs/pipeline.md         ← the scrape → standardise → assess pipeline and its plan
dry-runs/                ← trial runs of the standard scenario
scripts/
  csv2json.mjs           ← scenarios.csv + assessments.csv → scenarios.json
  assessment-status.mjs  ← which assessments are missing or stale
  check-goals.mjs        ← validates goals/
  scenario-folders.mjs   ← creates scenarios/<id>/ and regenerates each README.md
  check-overviews.mjs    ← validates overviews against the schema and the full texts; --todo
  render-overview.mjs    ← overview.json → overview.md and brief.md
src/
  App.jsx                ← layout shell + route table
  router.js              ← tiny hash router
  data.js                ← shared data imports + helpers
  goals.js               ← loads every goals/*/ folder
  lib/goals.js           ← scoring + validation (pure, shared with scripts)
  styles.css             ← site-wide styles (layout, nav, cards)
  components/Sidebar.jsx ← left nav
  pages/
    Overview.jsx         ← scatter plot (data-driven)
    Scenarios.jsx        ← scenario list + detail
    Goals.jsx            ← goal list + detail (scorecard)
    Policies.jsx         ← policy list + detail
index.html               ← entry point
public/
  (static assets)
package.json
vite.config.js
```

## Development

```bash
npm install
npm run dev
```

## Build & Deploy

```bash
npm run build
# Output in dist/ — deploy to any static host (Vercel, Netlify, GitHub Pages)
```

## Tech Stack

- React 18 + Vite
- No component library — pure SVG rendering
- Data loaded from JSON at build time (or fetched at runtime for dynamic updates)
