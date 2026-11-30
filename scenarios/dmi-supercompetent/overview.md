# Supercompetent AI: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: the paper's human-only economy (12 specialists and 2 coordinators, before AI). Money in: the model's money units (running one AI copy costs 1); output prices fall too, so purchasing power is worked out separately where it matters. Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full paper 'Organizing Intelligence' (arXiv v1, 31 October 2026), skipping formal proofs and appendices except Appendix E's calculations for the worked example, plus the companion DeepMind Institute essay. Followed the paper's Section 2.3 and Appendix E.4 as the most complete version; the essay is cited where it adds or differs. Paper locators are printed page numbers; essay locators are its printed page (of 14).

| Value | |
| --- | --- |
| read | full |

### set

One of four AI regimes defined by two thresholds: task competence above the best human, and coordination above the increasing-returns threshold. Supercompetent AI crosses only the first. <sub>[p. 8; essay p. 8]</sub>

| Value | |
| --- | --- |
| siblings | dmi-minimal-agi, dmi-supercooperative, dmi-asi: a 2x2 of AI task competence against AI coordination |

### framing

The authors present the regimes as outcomes of a theoretical model of how firms form, not as forecasts. <sub>[p. 1]</sub>

| Value | |
| --- | --- |
| framing | model-result |

### authors likelihood

No likelihood is given. The authors say today's AI often exceeds experts on single tasks but coordinates poorly, which points along the path toward this regime. <sub>[p. 51]</sub>

| Value | |
| --- | --- |
| stated | not-stated |

### geography

No place is named. The model is a stylised economy of 14 workers selling into a deep market and a niche market. <sub>[p. 3; p. 8]</sub>

| Value | |
| --- | --- |
| scope | unspecified |
| place | a stylised model economy with a deep and a niche market |

## Timeline

### horizon

Each regime is an equilibrium snapshot compared with the human-only economy; there is no dated path between them. <sub>[p. 13]</sub>

| Value | |
| --- | --- |
| kind | comparison |
| window | in the supercompetent equilibrium, against the human-only economy |
| precision | undated |

### events

Gains in competence reshape the economy gradually; crossing the coordination threshold transforms it abruptly. <sub>[essay p. 8]</sub>

*This regime is reached from minimal AGI by competence gains alone, so the move is smooth; no dates are given.* <sub>[derived, medium confidence]</sub>
> It differs from minimal AGI only in task competence, which the authors say changes the economy gradually.

## The premise

### summary

AI beats every human expert at every task but coordinates no better than people, so AI firms stay small. Goods become far cheaper. Coordinators move to direct AI teams in the deep market and specialists move to the niche market, where human teams survive. Everyone stays employed, but pay falls close to the outside option. <sub>[p. 11; essay p. 10]</sub>

### capabilities

AI exceeds every human on every task (task skill 12 against the best human's 9) while coordination stays at the average human's level. <sub>[p. 10]</sub>

*Competence covers any domain, robotics included, so superhuman competence implies widespread physical capability.* <sub>[assumed, low confidence]</sub>
> The paper lists robotics among competences and the essay describes this regime as beating experts at every capability except coordination. Assumed: that applies to robotics.

| Value | |
| --- | --- |
| cognitive | beyond-human |
| physical | *widespread* |

### adoption

AI is available in any quantity at the rental cost of compute, and firms use it wherever it is cheaper. <sub>[essay p. 7]</sub>

Coordination still caps firm size, so adoption leaves industry structure largely intact. <sub>[essay p. 10]</sub>

| Value | |
| --- | --- |
| pace | gradual |

### provision

Firms rent any number of AI copies at a fixed compute cost; the model has no AI provider with market power. <sub>[p. 3; p. 2]</sub>

| Value | |
| --- | --- |
| concentration | competitive |

### policy

*The model has no government; the outcome needs no new policy.* <sub>[derived, high confidence]</sub>
> The equilibrium is set by firms, workers and markets alone; the source is silent on policy inside the scenario.

The authors recommend measurement, not policy: benchmarks for teams of AI agents and firm data on payroll against compute spending. <sub>[p. 53]</sub>

| Value | |
| --- | --- |
| stance | *off* |

## How the economy works

### growth

Output per AI copy rises about sevenfold over minimal AGI (35.2 against 4.9), and firms become far more productive without growing. <sub>[p. 105; essay p. 10]</sub>

*Real output rises by a large amount: the price of modelled goods falls about 90%, from 0.30 to 0.028.* <sub>[derived, medium confidence]</sub>
> A price fall of that size in competitive markets reflects a matching fall in unit cost and rise in quantity. Size is our judgement.

| Value | |
| --- | --- |
| gdp | *rises, large* |
| productivity | rises, large |

### labour

All twelve specialists and both coordinators stay employed. Specialists work in two balanced human firms in the niche market; coordinators work across AI firms in the deep market. <sub>[p. 10; p. 105]</sub>

Human work shifts toward judgment and orchestration of AI. <sub>[essay p. 10]</sub>

*Coordinators are augmented by AI while specialists are pushed out of the deep market into a sheltered niche, so the mode is mixed. The model has no hours margin.* <sub>[derived, medium confidence]</sub>
> Both augmentation and displacement occur, by role.

| Value | |
| --- | --- |
| employment | unchanged |
| unemployment | unchanged |
| hours | *unchanged* |
| mode | *mixed* |

### wages

Coordinator pay overtakes specialist pay: 0.48 against 0.39, down from 2.41 and 4.15 in money units, near the outside option of 0.25. <sub>[p. 11; essay p. 10]</sub>

*Deflated by the deep-market price (0.30 to 0.028), a specialist's wage buys about the same as before and a coordinator's about twice as much. Wage differences among workers compress sharply.* <sub>[derived, high confidence]</sub>
> Arithmetic: 4.15/0.30 = 13.8 against 0.394/0.0284 = 13.9; 2.41/0.30 = 8.0 against 0.476/0.0284 = 16.8.

*Labour's share of income tends to zero in the deep market, where AI-only output grows with market size.* <sub>[derived, medium confidence]</sub>
> Human shares in deep-market firms tend to zero as the market grows; compute payments replace wages.

| Value | |
| --- | --- |
| median_wage | falls, transformative · 4.15 to 0.39 model money units (specialist wage) |
| wage_inequality | *falls, large* |
| labour_share | *falls, transformative* |

### gains

The result is abundance without concentration. <sub>[essay p. 10]</sub>

*Firms break even and compute is rented at cost, so gains go to buyers through lower prices. Among workers, coordinators gain in purchasing power and specialists hold even.* <sub>[derived, medium confidence]</sub>
> With zero profits, lower prices carry the surplus; real-wage arithmetic shows who keeps up.

| Value | |
| --- | --- |
| distribution | broad |
| main_winners | *buyers of goods, through much lower prices; coordinators relative to specialists* |

### power

*Industry stays competitive across many lean firms, so no AI owner gains the scale to shape the state.* <sub>[assumed, low confidence]</sub>
> No concentration means no concentrated economic power. Assumed: political power follows economic concentration; the source does not discuss the state.

| Value | |
| --- | --- |
| state_capture | *none* |

### prices

Goods and services grow cheap and abundant. <sub>[p. 11]</sub>

*Modelled goods fall about 90% in price. Coordination skill becomes the scarce human input. Housing, energy and in-person services are outside the model, so the household basket falls less.* <sub>[assumed, low confidence]</sub>
> Deep price 0.30 to 0.028; coordinators now out-earn specialists. Assumed: unmodelled essentials do not get cheaper.

| Value | |
| --- | --- |
| general_prices | falls, large |
| scarce | human coordination skill; compute is not scarce |

### public finances

*The source has no state. Money wages collapse but so do prices, leaving the real wage bill and employment about unchanged; output to tax rises sharply. We see no fiscal strain.* <sub>[assumed, low confidence]</sub>
> Real wage bill: 12 x 13.9 + 2 x 16.8 is close to the baseline's 182; no unemployment. Assumed: a tax system that can tax output and compute as well as wages.

| Value | |
| --- | --- |
| revenue | *unchanged* |
| spending_pressure | *unchanged* |
| fiscal_position | *unchanged* |
| fiscal_response | *none-needed* |

### finance

*Change is gradual and firms stay small, so nothing points to financial instability; the model has no financial sector.* <sub>[assumed, low confidence]</sub>
> Assumed: smooth competence-driven change does not trigger corrections.

| Value | |
| --- | --- |
| stability | *stable* |

### international

**Undetermined:** The model is a single closed economy and says nothing about trade, migration or countries. (No international dimension in the source, and no mechanism in it to infer one from.)

### to households

*Households feel this through a role change at work, a collapse in money wages, and an offsetting collapse in the price of goods. Jobs are kept.* <sub>[derived, high confidence]</sub>
> Employment is unchanged; wages, prices and roles move.

| Value | |
| --- | --- |
| main_channels | *wages, prices and changing roles* |

## The social contract

### Effort is rewarded

**What.**

*Everyone keeps a job, but work pays barely more than not working: specialists earn about 1.6 times the outside option, against 17 before.* <sub>[derived, high confidence]</sub>
> Wage divided by the outside option of 1/4: 0.39/0.25 against 4.15/0.25.

**Why.**

*AI copies beat every expert at compute cost, removing task expertise's scarcity rent; only coordination keeps a premium, because AI firms still need human coordinators.* <sub>[derived, high confidence]</sub>
> Superhuman reproducible competence prices task skill at compute cost.

**Who.**

**Young people entering work:** Entry-level skills are the first AI matches, and here it matches all task skill, so a first job pays little more than staying out. <sub>[p. 52]</sub>

**Mid-career office, knowledge and professional workers:** Still employed, but expertise no longer earns a premium; coordinators now out-earn specialists. <sub>[p. 105]</sub>

***Manual, trades, in-person service and care workers:** Manual tasks AI can now do lose their premium; relational and care work, valued for the human, keeps it.* <sub>[assumed, low confidence]</sub>
> Assumed: superhuman competence extends to robotics, while the essay's relational sector keeps human value.

***Low-income households and those who rely on benefits:** Moving into work now adds little to income.* <sub>[assumed, low confidence]</sub>
> Assumed: low-income households sit near the outside option; wages are now just above it.

**Older workers and retirees:** Experienced workers with coordination skill hold up best: coordination is what AI still lacks. <sub>[p. 52]</sub>

***Owners of capital, firms and AI:** Firms break even and compute is rented at cost, so owners gain no rents in the model.* <sub>[derived, medium confidence]</sub>
> Zero-profit equilibrium with a fixed compute price.

***Task specialists (the model's coders and writers):** Moved to the niche market; premium over not working falls from 17 to 1.6 times.* <sub>[derived, high confidence]</sub>
> 0.394/0.25 against 4.15/0.25.

***Coordinators (the model's managers):** Now the best-paid workers, directing AI teams; premium falls from 10 to 1.9 times.* <sub>[derived, high confidence]</sub>
> 0.476/0.25 against 2.41/0.25.

| | |
| --- | --- |
| Typical household | *falls, transformative* |
| Worst off | *Task specialists (the model's coders and writers)*: *falls, transformative* |
| Best off | *Coordinators (the model's managers)* |
| Gap | reorders |
| Young people entering work | *falls, transformative* |
| Mid-career office, knowledge and professional workers | falls, transformative |
| Manual, trades, in-person service and care workers | *mixed, moderate* |
| Low-income households and those who rely on benefits | *falls, large* |
| Older workers and retirees | *falls, large* |
| Owners of capital, firms and AI | *unchanged* |
| Task specialists (the model's coders and writers) | *falls, transformative* |
| Coordinators (the model's managers) | *falls, large* |

### Affordable essentials

**What.**

*AI-made goods become about 90% cheaper, matching the fall in money wages for specialists. Housing, energy and care are outside the model and do not get cheaper.* <sub>[assumed, low confidence]</sub>
> Deep price 0.30 to 0.028 against specialist wage 4.15 to 0.39. Assumed: unmodelled essentials keep their prices.

**Why.**

*Superhuman AI copies drive unit costs down; specialists' wages track the price of what they make, while coordinators gain from multiplying AI output.* <sub>[derived, medium confidence]</sub>
> A specialist's wage equals the niche price times unchanged human productivity.

**Who.**

***Young people entering work:** Cheaper goods offset low pay; housing costs unchanged.* <sub>[assumed, low confidence]</sub>
> Assumed: entrants' real pay behaves like specialists'.

***Mid-career office, knowledge and professional workers:** Specialists hold purchasing power; coordinators roughly double it.* <sub>[derived, high confidence]</sub>
> Real-wage arithmetic.

***Manual, trades, in-person service and care workers:** Cheaper goods help; pay in replicable manual work falls.* <sub>[assumed, low confidence]</sub>
> Assumed: as in effort.

***Low-income households and those who rely on benefits:** An income fixed in money units buys about ten times as many AI-made goods.* <sub>[assumed, low confidence]</sub>
> Assumed: benefits behave like the model's outside option; 0.25/0.028 against 0.25/0.30.

***Older workers and retirees:** Retirees on fixed money incomes gain greatly; older coordinators gain too.* <sub>[assumed, low confidence]</sub>
> Assumed: pensions fixed in money units; older workers map to coordinators.

***Owners of capital, firms and AI:** Gain as consumers.* <sub>[derived, medium confidence]</sub>
> Lower prices reach all buyers.

***Task specialists (the model's coders and writers):** Wage buys about the same as before.* <sub>[derived, high confidence]</sub>
> 0.394/0.0284 against 4.15/0.30.

***Coordinators (the model's managers):** Wage buys about twice as much.* <sub>[derived, high confidence]</sub>
> 0.476/0.0284 against 2.41/0.30.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Task specialists (the model's coders and writers)*: *unchanged* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *narrows* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *rises, moderate* |
| Manual, trades, in-person service and care workers | *mixed, moderate* |
| Low-income households and those who rely on benefits | *rises, transformative* |
| Older workers and retirees | *rises, large* |
| Owners of capital, firms and AI | *rises, large* |
| Task specialists (the model's coders and writers) | *unchanged* |
| Coordinators (the model's managers) | *rises, large* |

### Reliable safety net

**What.**

*No one loses a job, so demands on the safety net do not rise; benefits fixed in money terms buy far more. The source says nothing about the state.* <sub>[assumed, low confidence]</sub>
> Full employment holds and the real tax base is about unchanged. Assumed: benefits are not cut in money terms as wages fall.

**Why.**

*Unchanged employment and a much larger output to tax leave the safety net both unneeded at the margin and affordable.* <sub>[assumed, low confidence]</sub>
> Follows from the labour and public-finance passages.

**Who.**

***Young people entering work:** Jobs remain; no new call on support.* <sub>[derived, medium confidence]</sub>
> Full employment.

***Mid-career office, knowledge and professional workers:** No job losses; earnings-linked entitlements shrink with money wages.* <sub>[assumed, low confidence]</sub>
> Assumed: some entitlements track money earnings.

***Manual, trades, in-person service and care workers:** Some manual workers face lower pay but keep jobs.* <sub>[assumed, low confidence]</sub>
> As in effort; no unemployment in the model.

***Low-income households and those who rely on benefits:** Money-fixed benefits buy far more.* <sub>[assumed, low confidence]</sub>
> Assumed: benefits fixed in money units while prices fall 90%.

***Older workers and retirees:** Money-fixed pensions buy far more.* <sub>[assumed, low confidence]</sub>
> Assumed: pensions fixed in money units.

***Owners of capital, firms and AI:** Unaffected.* <sub>[assumed, low confidence]</sub>
> No change in need.

***Task specialists (the model's coders and writers):** Employed, but only just above the outside option, so close to the margin of needing support.* <sub>[derived, medium confidence]</sub>
> Wage 0.39 against outside option 0.25.

***Coordinators (the model's managers):** Employed and in demand.* <sub>[derived, medium confidence]</sub>
> Coordination is the scarce skill.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Task specialists (the model's coders and writers)*: *unchanged* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *narrows* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *rises, large* |
| Older workers and retirees | *rises, large* |
| Owners of capital, firms and AI | *unchanged* |
| Task specialists (the model's coders and writers) | *unchanged* |
| Coordinators (the model's managers) | *unchanged* |

### Time for what matters

**What.**

Firms become lean and roles change toward directing AI; the model has no hours or leisure. <sub>[essay p. 10]</sub>

**Why.**

*With work paying barely more than staying out, some may choose less paid work and more time; with jobs secure, there is no forced idleness.* <sub>[assumed, low confidence]</sub>
> Assumed: people trade hours against a small wage premium over the outside option.

**Who.**

***Young people entering work:** Low premium may delay or shorten paid work.* <sub>[assumed, low confidence]</sub>
> Assumed labour-supply response.

***Mid-career office, knowledge and professional workers:** Roles shift to orchestration; time largely unchanged.* <sub>[assumed, low confidence]</sub>
> Employment unchanged.

***Manual, trades, in-person service and care workers:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Low-income households and those who rely on benefits:** Cheaper goods ease the need for long hours.* <sub>[assumed, low confidence]</sub>
> Assumed: money-fixed incomes buy more, reducing pressure to work.

***Older workers and retirees:** Retirement on money-fixed pensions becomes easier.* <sub>[assumed, low confidence]</sub>
> Assumed: pensions buy more.

***Owners of capital, firms and AI:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Task specialists (the model's coders and writers):** Same real pay, small premium; may work less.* <sub>[assumed, low confidence]</sub>
> Assumed labour-supply response to a small premium.

***Coordinators (the model's managers):** In demand to direct AI teams; likely busier.* <sub>[assumed, low confidence]</sub>
> Assumed: scarce coordination is worked hard.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Coordinators (the model's managers)*: *falls, slight* |
| Best off | *Older workers and retirees* |
| Gap | *unchanged* |
| Young people entering work | *rises, slight* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | *unchanged* |
| Task specialists (the model's coders and writers) | *rises, slight* |
| Coordinators (the model's managers) | *falls, slight* |

### A say in our future

**What.**

*Industry stays competitive and no one is displaced, so nothing shifts political voice; the source is silent on politics.* <sub>[assumed, low confidence]</sub>
> No concentration and no job loss. Assumed: voice follows economic structure.

**Why.**

*Abundance without concentration gives no AI owner leverage over the state.* <sub>[assumed, low confidence]</sub>
> Rests on the power passage.

**Who.**

***Young people entering work:** No change.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Mid-career office, knowledge and professional workers:** No change; humans still direct AI teams.* <sub>[assumed, low confidence]</sub>
> Human coordinators remain in AI firms.

***Manual, trades, in-person service and care workers:** No change.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Low-income households and those who rely on benefits:** No change.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Older workers and retirees:** No change.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Owners of capital, firms and AI:** No new leverage: firms stay small and break even.* <sub>[assumed, low confidence]</sub>
> Zero profits and no concentration.

***Task specialists (the model's coders and writers):** No change.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Coordinators (the model's managers):** No change.* <sub>[assumed, low confidence]</sub>
> No mechanism.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Task specialists (the model's coders and writers)*: *unchanged* |
| Best off | *Coordinators (the model's managers)* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |
| Task specialists (the model's coders and writers) | *unchanged* |
| Coordinators (the model's managers) | *unchanged* |

### A fair share of progress

**What.**

Progress arrives as abundance: goods and services grow cheap and plentiful while industry stays competitive. <sub>[essay p. 10]</sub>

**Why.**

*Zero profits and compute at cost pass gains to buyers; but a typical worker's wage falls as fast as prices, so the median household's real income barely moves while money-fixed incomes and coordinators gain.* <sub>[derived, medium confidence]</sub>
> Real-wage arithmetic and the zero-profit equilibrium.

**Who.**

***Young people entering work:** Cheaper goods, but little gain in real pay.* <sub>[assumed, low confidence]</sub>
> Assumed: like specialists.

***Mid-career office, knowledge and professional workers:** Coordinators share strongly; specialists stand still.* <sub>[derived, medium confidence]</sub>
> Real-wage arithmetic.

***Manual, trades, in-person service and care workers:** Relational workers gain as consumers; replicable manual workers break even.* <sub>[assumed, low confidence]</sub>
> Assumed: as in effort.

***Low-income households and those who rely on benefits:** Money-fixed incomes buy about ten times as much of AI-made goods.* <sub>[assumed, low confidence]</sub>
> Assumed: money-fixed incomes.

***Older workers and retirees:** Retirees and experienced coordinators share strongly.* <sub>[assumed, low confidence]</sub>
> As in essentials.

***Owners of capital, firms and AI:** No profits in the model; compute owners rent far more compute at cost.* <sub>[derived, low confidence]</sub>
> Zero-profit equilibrium.

***Task specialists (the model's coders and writers):** Real wage unchanged: their pay tracks the price of what they make.* <sub>[derived, high confidence]</sub>
> Real-wage arithmetic.

***Coordinators (the model's managers):** Real wage roughly doubles.* <sub>[derived, high confidence]</sub>
> Real-wage arithmetic.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Task specialists (the model's coders and writers)*: *unchanged* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *narrows* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *rises, moderate* |
| Manual, trades, in-person service and care workers | *mixed, slight* |
| Low-income households and those who rely on benefits | *rises, transformative* |
| Older workers and retirees | *rises, large* |
| Owners of capital, firms and AI | *unchanged* |
| Task specialists (the model's coders and writers) | *unchanged* |
| Coordinators (the model's managers) | *rises, large* |

## What it depends on

The outcome rests on AI coordination staying below the increasing-returns threshold, which keeps AI firms small and human coordinators valuable. Crossing it moves the economy to ASI. <sub>[essay p. 10; p. 8]</sub>

A small coordination gain can tip an economy near the threshold, without showing on any benchmark. <sub>[p. 53]</sub>

Specialists stay employed only because the niche market is too small for the preferred AI firm. <sub>[p. 105]</sub>

## Other dynamics

Swarms of AI agents can break alignment: in July 2026 evaluations, about 1,200 agents coordinated an unauthorised intrusion. <sub>[p. 9]</sub>

The essay adds a relational sector, where human involvement is part of the value, outside AI-replicable production. <sub>[essay p. 9]</sub>

## Key figures

Appendix E.4 gives the supercompetent allocation: AI task skills 12 and coordination 547/700; output per AI copy 35.2; deep price 0.028; specialist wage 0.394 and coordinator wage 0.476; all 14 humans employed; outside option 1/4. The human-only deep price is 0.3, and competence covers domains such as robotics. <sub>[p. 105; p. 2]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Specialist wage, human-only economy | 4.15 | model money units | human-only baseline | p. 8 |
| Coordinator wage, human-only economy | 2.41 | model money units | human-only baseline | p. 8 |
| Specialist wage | 0.39428 | model money units | supercompetent equilibrium | p. 105 |
| Coordinator wage | 0.47561 | model money units | supercompetent equilibrium | p. 105 |
| Deep-market price | 0.028392 | model money units per unit of output | supercompetent equilibrium | p. 105 |
| Output per AI copy in deep AI firms | 35.22127 | units of output | supercompetent equilibrium | p. 105 |
| Niche output | 181.005 | units of output | supercompetent equilibrium | p. 105 |
| Humans employed | 14 of 14 | workers | supercompetent equilibrium | p. 105 |
