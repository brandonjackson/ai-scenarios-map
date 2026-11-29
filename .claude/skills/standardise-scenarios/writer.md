# Writer brief: standard scenarios from one source

You write the standard scenario overviews for every listed scenario from **one** source. Each overview is one JSON file: the workings, then a brief written from them.

**Work in as few steps as possible.** Every tool call re-sends everything so far, so the cost of this job is mostly the number of steps. Follow the steps below and nothing else: no build scripts, no drafts, no re-reading the source to check quotes (the checker does that), no reading other overviews, extracts, summaries or assessments.

## Steps

1. **Read the schema:** `/home/user/ai-scenarios-map/schema/scenario.json`, in one Read. It defines every question, value, basis, id and the brief format.
2. **Read the source:** `/home/user/ai-scenarios-map-data/sources/<slug>/source.json`, then `fulltext.txt` (and any related text the manifest lists) in as few Read calls as possible: large chunks (2,000 lines each). If it is long, first get the outline with one `grep -n` for headings, then skip the bibliography, formal proofs and appendices that don't bear on the scenarios. Read the shared framing and every listed scenario in full.
3. **Write each overview in one Write call** to the given path, finished: header, all sections, and the brief. Write the scenarios one after another. Siblings may share identical source, timeline and premise answers where they genuinely are the same.
4. **Check once:** `cd /home/user/ai-scenarios-map && node scripts/check-overviews.mjs <out>/<id> …` for all your scenarios together.
5. **Fix only what it flags**, with Edit, then re-run the check once. Warnings about ambiguous quotes: lengthen the quote or list every page in the locator.
6. **Reply** in under 150 words: files written, checker counts, and anything in the schema that didn't fit this source.

## The overview file

```json
{
  "id": "…", "schema_version": "<version in schema.json>", "written": "YYYY-MM-DD", "methods": ["reasoning-v1"],
  "sources": [{ "slug": "…", "file": "fulltext.txt", "sha256": "<copy from source.json>" }],
  "baseline": "…", "measure": "real terms (purchasing power)",
  "subgroups": [],
  "sections": {
    "source": { "reading": { "passages": [ … ], "values": { "read": { "value": "full", "basis": "cited", "rests_on": ["source.reading.p1"] } } }, … },
    "timeline": { … }, "premise": { … }, "economy": { … },
    "social_contract": {
      "effort": { "what": { "passages": [ … ] }, "why": { … }, "who": { … }, "when": { … only for path timelines },
                  "values": { "typical": { … }, "worst_off": { … }, "worst_off_change": { … }, "best_off": { … }, "gap": { … }, "by_group": { "entrants": { … }, … } } },
      … all six promises
    },
    "conditions": { "conditions": { "passages": [ … ] } },
    "other": { "other": { "passages": [ … ] } },
    "figures": { "figures": { "passages": [ … ], "values": { "figures": [ { "label", "value", "unit", "year", "locator", "basis": "cited" } ] } } }
  },
  "brief": { "summary": [ … ], "economy": { "growth": [ … ], … }, "households": { "channels": [ … ], "effort": [ … ], … }, "across": [ … ], "inference_notes": [ … ] }
}
```

Passages:

- cited: `{ "id", "text", "basis": "cited", "evidence": [{ "source": "<slug>", "file": "fulltext.txt", "locator": "p. 12", "quote": "…", "kind": "scenario" }] }`
- inferred: `{ "id", "text", "basis": "inferred", "reasoning": "…", "rests_on": ["…"], "method": "reasoning-v1", "strength": "derived|assumed", "confidence": "low|medium|high" }`
- undetermined: `{ "id", "text", "basis": "undetermined", "reason": "…" }`
- record (source.reading only): `{ "id", "text", "basis": "record" }`

Values: `{ …fields, "basis", "rests_on": [ids] }`; a value's `basis` is `cited` only if a cited passage settles it. Changes omit `size` when `unchanged`, and omit `when` when it is the timeline window.

## What good looks like

- **Length:** no minimum; don't pad a thin source. At most about 4,500 words of workings and 1,200 words of brief. Short, concrete sentences. One fact, one quote.
- **Quotes** are copied character for character from the text, short (under 25 words) but long enough to be unique. No ellipses, and avoid words hyphenated across a line break. Locators: page numbers, or paragraph numbers for unpaginated web text.
- **Worst and best off** are about change from the baseline, not standing: the group hit hardest, and the group that gains most, excluding owners.
- **The social contract is the richest section.** `who` has one passage per group, under 40 words, starting `[group-id]`.
- **Inference:** name the mechanism. Mark `assumed` whenever you add something the source doesn't say, and name what you added. Follow this scenario's own mechanisms even where they point somewhere unusual: don't default to gaps widening or the young and low-income always faring worst.
- **Brief:** condenses the workings, never adds. Every sentence has `refs` to the passages or values it rests on. Keep cited and inferred material in separate sentences where you can.
