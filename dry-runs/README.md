# Dry runs of the standard scenario

Trial runs of step 2 (standardise), kept for reference while the schema settles. They are not read by the site. Each overview was written against the schema version in its folder name, so the current checker reports older ones as out of date.

## 1 — schema 0.1 (2026-11-29)

Three contrasting sources, one subagent per scenario: `fed-displacement` (a three-sentence scenario in an 1,900-word speech), `cedefop-unleashed` (a 42,000-word foresight report) and `dmi-supercompetent` (a 41,000-word theory paper). `cedefop-unleashed/brief.md` is a hand-written 1,200-word brief made to test the length.

- All 440 quotes were found verbatim in the source texts.
- About half the passages were inferred, and nearly all of the social contract. On the thin Fed source, most inferences were generic labour economics, some adding assumptions the source never makes.
- Scenarios converged on a default story: the gap between best- and worst-off widened in 17 of 18 promise ratings.
- Too long to read: 8,000–10,000 words each.
- Cost: 120k–225k tokens per scenario.

Led to schema 0.3: inference marked `derived` or `assumed` with a confidence; a rule against the default story; a baseline and measure for every change; timeline kinds; subgroups; evidence kinds; questions on power and on what the outcome depends on; a brief linked sentence by sentence to the workings; one writer per source.

## 2 — schema 0.3 (2026-11-29)

Every scenario from two sources, one subagent per source: the four Cedefop scenarios and the three Fed scenarios.

- All checks passed; every quote exact.
- Cost: 55k tokens per Fed scenario (was 123k) and 75k per Cedefop scenario (was 225k), about 60% less.
- Gaps now narrow or hold in the positive scenarios, but low-income households were "worst off" in 37 of 42 ratings, because worst off was defined by end standing.
- Briefs 670–790 words; workings 2,000–2,250 words.
- One value moved between runs (AI Unleashed public finances: "strained" in run 1, "crisis" in run 2).

Led to schema 0.4: worst and best off measured by change from the baseline; no minimum lengths; paragraph locators for web pages; a stability rule for assumed and low-confidence values.
