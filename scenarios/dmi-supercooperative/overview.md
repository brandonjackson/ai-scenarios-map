# Supercooperative AI: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: the paper's human-only economy (12 specialists and 2 coordinators, before AI). Money in: the model's money units (running one AI copy costs 1); output prices fall too, so purchasing power is worked out separately where it matters. Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full paper 'Organizing Intelligence' (arXiv v1, 31 October 2026), skipping formal proofs and appendices except Appendix E's calculations for the worked example, plus the companion DeepMind Institute essay. Followed the paper's Section 2.3 and Appendix E.4 as the most complete version; the essay is cited where it adds or differs. Paper locators are printed page numbers; essay locators are its printed page (of 14).

| Value | |
| --- | --- |
| read | full |

### set

One of four AI regimes defined by two thresholds: task competence above the best human, and coordination above the increasing-returns threshold. Supercooperative AI crosses only the second. <sub>[p. 8; essay p. 8]</sub>

| Value | |
| --- | --- |
| siblings | dmi-minimal-agi, dmi-supercompetent, dmi-asi: a 2x2 of AI task competence against AI coordination |

### framing

The authors present the regimes as outcomes of a theoretical model of how firms form, not as forecasts. <sub>[p. 1]</sub>

| Value | |
| --- | --- |
| framing | model-result |

### authors likelihood

No likelihood is given. The authors call whether and when AI crosses the coordination threshold an empirical question. <sub>[p. 6]</sub>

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
| window | in the supercooperative equilibrium, against the human-only economy |
| precision | undated |

### events

Crossing the coordination threshold triggers a sudden phase transition, unlike gradual competence gains. <sub>[essay p. 11; essay p. 8]</sub>

As AI firms grow, human employers disappear and wages drop to the outside option; larger markets make the drop sharper. <sub>[p. 45]</sub>

## The premise

### summary

AI copies are no more competent than an average person but coordinate better than any human team, so their firms gain from every added copy. Deep, standardised markets reorganise suddenly into one giant AI-only firm. Bounded niche markets still sustain human firms: all specialists keep working, but about half the coordinators lose their jobs to AI coordination. <sub>[p. 12]</sub>

### capabilities

AI task competence is held at the minimal-AGI level while coordination rises above one; output per copy then grows without bound with firm size. <sub>[p. 11]</sub>

*Competence covers any domain, robotics included, so AI at average-human competence can do some physical tasks.* <sub>[assumed, low confidence]</sub>
> The paper lists robotics among competences. Assumed: average-human competence extends to robotics.

| Value | |
| --- | --- |
| cognitive | most-cognitive-work |
| physical | *some-tasks* |

### adoption

AI is available in any quantity at the rental cost of compute, and firms use it wherever it is cheaper. <sub>[essay p. 7]</sub>

Reorganisation is abrupt: an economy just across the threshold reorganises rapidly into a few large AI-only firms. <sub>[essay p. 11]</sub>

| Value | |
| --- | --- |
| pace | abrupt |

### provision

In the deep market production concentrates into one giant AI firm; copies are still rented at a fixed compute cost and firms break even. <sub>[p. 12; p. 2]</sub>

| Value | |
| --- | --- |
| concentration | few-providers |

### policy

*The model has no government; the outcome needs no new policy.* <sub>[derived, high confidence]</sub>
> The equilibrium is set by firms, workers and markets alone; the source is silent on policy inside the scenario.

The authors recommend measurement, not policy: benchmarks for teams of AI agents and firm data on payroll against compute spending. <sub>[p. 53]</sub>

| Value | |
| --- | --- |
| stance | *off* |

## How the economy works

### growth

In the deep market, AI unit cost tends to zero with scale; the economy looks nothing like today's. <sub>[p. 12; essay p. 8]</sub>

*Output and productivity in standardised production rise without bound in the model; we judge the change transformative.* <sub>[derived, medium confidence]</sub>
> Unbounded output per copy and near-zero unit cost in a deep market imply output limited only by demand.

| Value | |
| --- | --- |
| gdp | *rises, transformative* |
| productivity | rises, transformative |

### labour

All twelve specialists work in niche human-only and mixed firms; 0.97 of 2 coordinators are employed and 1.03 are unemployed. <sub>[p. 105]</sub>

Coordinators lose work because AI coordination makes their skill redundant. <sub>[p. 12]</sub>

Workers pushed out of deep markets crowd into niche and relational sectors. <sub>[essay p. 11]</sub>

*About 7% of the workforce becomes unemployed and AI replaces humans outright in deep markets, so the mode is mostly replacement. The model has no hours margin.* <sub>[derived, high confidence]</sub>
> 1.03 of 14 workers unemployed; deep production is AI-only.

| Value | |
| --- | --- |
| employment | falls, moderate · 12.97 of 14 workers employed |
| unemployment | rises, moderate |
| hours | *unchanged* |
| mode | *mostly-replacement* |

### wages

Specialists earn 0.414 and coordinators the outside option of 0.25, against 4.15 and 2.41 before; reorganisation makes wages drop abruptly. <sub>[p. 105; essay p. 11]</sub>

*Deflated by the niche price (0.030), a specialist's wage buys about what it did and a coordinator's outside option about what a coordinator's wage did; standardised goods, near free, buy far more.* <sub>[derived, medium confidence]</sub>
> Arithmetic: 0.414/0.0298 = 13.9 against 4.15/0.30 = 13.8; 0.25/0.0298 = 8.4 against 2.41/0.30 = 8.0. Deep unit cost tends to zero.

*The specialist–coordinator ratio stays about 1.7, but half the coordinators now earn nothing from work; labour's share tends to zero as deep production becomes AI-only.* <sub>[derived, medium confidence]</sub>
> 0.414/0.25 against 4.15/2.41; AI-only deep market.

| Value | |
| --- | --- |
| median_wage | falls, transformative · 4.15 to 0.414 model money units (specialist wage) |
| wage_inequality | *mixed, moderate* |
| labour_share | *falls, transformative* |

### gains

Deep-market goods become almost free and supplied by one giant AI firm; humans keep their niche because bounded demand blunts AI's scale advantage. <sub>[essay p. 11]</sub>

*In the model, gains flow to buyers through prices, since firms break even. Assumed: the owners of the giant AI firm capture some rents in practice, which the model rules out.* <sub>[assumed, low confidence]</sub>
> Zero profits pass gains to buyers; we add that a single dominant firm may earn rents.

| Value | |
| --- | --- |
| distribution | *mixed* |
| main_winners | *buyers of standardised goods; possibly the owners of the giant AI firm* |

### power

*Standardised production concentrates in a few giant AI-only firms, giving their owners economic weight that could reach the state; the source does not discuss politics.* <sub>[assumed, low confidence]</sub>
> Concentration in deep markets. Assumed: economic concentration converts into political influence.

| Value | |
| --- | --- |
| state_capture | *some* |

### prices

*Standardised goods fall toward zero cost; niche goods fall to about a tenth of the old price. Specialist skill in niche teams stays scarce; coordination does not. Housing and energy are outside the model.* <sub>[assumed, low confidence]</sub>
> Deep unit cost tends to zero; niche price 0.030 against 0.30. Assumed: unmodelled items do not get cheaper.

| Value | |
| --- | --- |
| general_prices | *falls, large* |
| scarce | *human specialists in niche markets and human involvement in relational services; compute and coordination are not scarce* |

### public finances

*The source has no state. The real wage bill falls slightly while a permanently unemployed group needs support; output to tax soars but sits in a few firms. We judge finances strained, with no response settled.* <sub>[assumed, low confidence]</sub>
> About 7% unemployment and near-unchanged real wages for those employed. Assumed: a tax system resembling today's, leaning on wages.

| Value | |
| --- | --- |
| revenue | *falls, slight* |
| spending_pressure | *rises, moderate* |
| fiscal_position | *strained* |
| fiscal_response | *unclear* |

### finance

*A sudden phase transition that wipes out human firms in deep markets points to volatile asset values; the model has no financial sector.* <sub>[assumed, low confidence]</sub>
> Abrupt exit of incumbent firms. Assumed: such exits are repriced suddenly in markets.

| Value | |
| --- | --- |
| stability | *volatile* |

### international

**Undetermined:** The model is a single closed economy and says nothing about trade, migration or countries. (No international dimension in the source, and no mechanism in it to infer one from.)

### to households

*Households feel this through job loss for coordinators, sharply lower money wages and crowding in niche and relational work, offset by near-free standardised goods.* <sub>[derived, high confidence]</sub>
> These are the scenario's main movements.

| Value | |
| --- | --- |
| main_channels | *jobs, wages and prices* |

## The social contract

### Effort is rewarded

**What.**

*Specialists keep jobs but earn only about 1.7 times the outside option, against 17 before; half the coordinators lose work entirely.* <sub>[derived, high confidence]</sub>
> 0.414/0.25 against 4.15/0.25; 1.03 coordinators unemployed.

**Why.**

Supercooperative AI firms take over deep markets, removing human employers that sustained wage premiums; AI coordination replaces human coordinators. <sub>[p. 46]</sub>

**Who.**

***Young people entering work:** Starting out where deep markets are AI-only and niches are crowded, a first job pays little over staying out.* <sub>[assumed, low confidence]</sub>
> Assumed: entrants compete for niche and relational work alongside displaced workers.

**Mid-career office, knowledge and professional workers:** Specialists keep jobs at a thin premium; coordinators lose theirs. <sub>[p. 12]</sub>

**Manual, trades, in-person service and care workers:** An influx of displaced workers into relational work drives its wages down. <sub>[essay p. 11]</sub>

***Low-income households and those who rely on benefits:** More competition for low-paid work and a thin premium make work a weak route up.* <sub>[assumed, low confidence]</sub>
> Assumed: low-income workers compete with displaced workers in relational jobs.

***Older workers and retirees:** Experienced managers' coordination skill, once their edge, is now matched by AI.* <sub>[assumed, low confidence]</sub>
> Assumed: older workers map to coordinators, whose value AI coordination makes redundant.

***Owners of capital, firms and AI:** Not a question of effort; firms break even in the model.* <sub>[derived, medium confidence]</sub>
> Zero-profit equilibrium.

***Task specialists (the model's coders and writers):** All employed in niche firms; premium over not working falls from 17 to 1.7 times.* <sub>[derived, high confidence]</sub>
> 0.414/0.25 against 4.15/0.25.

**Coordinators (the model's managers):** About half unemployed; the rest earn only the outside option. <sub>[p. 105]</sub>

| | |
| --- | --- |
| Typical household | *falls, transformative* |
| Worst off | Coordinators (the model's managers): falls, transformative |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *narrows* |
| Young people entering work | *falls, large* |
| Mid-career office, knowledge and professional workers | falls, transformative |
| Manual, trades, in-person service and care workers | falls, moderate |
| Low-income households and those who rely on benefits | *falls, moderate* |
| Older workers and retirees | *falls, transformative* |
| Owners of capital, firms and AI | *unchanged* |
| Task specialists (the model's coders and writers) | *falls, transformative* |
| Coordinators (the model's managers) | falls, transformative |

### Affordable essentials

**What.**

*Standardised goods become nearly free and niche goods about a tenth of the old price; wages buy about what they did in niche goods and far more in standardised ones. Housing, energy and care are outside the model.* <sub>[assumed, low confidence]</sub>
> Real-wage arithmetic against niche and deep prices. Assumed: unmodelled essentials keep their prices.

**Why.**

*Unbounded returns to scale drive deep-market unit cost toward zero, while niche wages track niche prices.* <sub>[derived, medium confidence]</sub>
> Rests on the growth and wage passages.

**Who.**

***Young people entering work:** Cheap standardised goods help; low pay and unchanged housing costs limit the gain.* <sub>[assumed, low confidence]</sub>
> Assumed: entrants earn near the outside option.

***Mid-career office, knowledge and professional workers:** Specialists gain on standardised goods; displaced coordinators fall back on the outside option.* <sub>[derived, medium confidence]</sub>
> Real-wage arithmetic.

***Manual, trades, in-person service and care workers:** Cheaper goods, but wages pushed down by crowding.* <sub>[assumed, low confidence]</sub>
> Cited wage pressure against falling prices; net effect assumed mixed.

***Low-income households and those who rely on benefits:** Money-fixed incomes buy about ten times as much of niche goods and far more of standardised ones.* <sub>[assumed, low confidence]</sub>
> Assumed: benefits behave like the outside option, fixed in money units.

***Older workers and retirees:** Retirees on money-fixed pensions gain greatly.* <sub>[assumed, low confidence]</sub>
> Assumed: pensions fixed in money units.

***Owners of capital, firms and AI:** Gain as consumers.* <sub>[derived, medium confidence]</sub>
> Lower prices reach all buyers.

***Task specialists (the model's coders and writers):** Same in niche goods, far more in standardised goods.* <sub>[derived, high confidence]</sub>
> 0.414/0.0298 against 4.15/0.30.

***Coordinators (the model's managers):** On the outside option, they buy about what their old wage bought in niche goods.* <sub>[derived, medium confidence]</sub>
> 0.25/0.0298 against 2.41/0.30.

| | |
| --- | --- |
| Typical household | *rises, large* |
| Worst off | *Manual, trades, in-person service and care workers*: *mixed, moderate* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *narrows* |
| Young people entering work | *rises, moderate* |
| Mid-career office, knowledge and professional workers | *mixed, large* |
| Manual, trades, in-person service and care workers | *mixed, moderate* |
| Low-income households and those who rely on benefits | *rises, transformative* |
| Older workers and retirees | *rises, large* |
| Owners of capital, firms and AI | *rises, large* |
| Task specialists (the model's coders and writers) | *rises, large* |
| Coordinators (the model's managers) | *rises, moderate* |

### Reliable safety net

**What.**

*A group of workers loses jobs permanently, not cyclically, so the safety net must support people with no route back; the source says nothing about the state.* <sub>[assumed, low confidence]</sub>
> AI coordination makes coordinators redundant for good. Assumed: the displaced rely on public support.

**Why.**

*Permanent displacement raises need while the wage tax base shrinks slightly and new output sits in a few firms.* <sub>[assumed, low confidence]</sub>
> Rests on the labour and public-finance passages.

**Who.**

***Young people entering work:** Thin openings may leave some needing support from the start.* <sub>[assumed, low confidence]</sub>
> Assumed: entrants compete with displaced workers.

***Mid-career office, knowledge and professional workers:** Coordinators face permanent job loss; specialists stay employed.* <sub>[derived, medium confidence]</sub>
> Cited employment split.

***Manual, trades, in-person service and care workers:** Lower wages from crowding bring more households near eligibility.* <sub>[assumed, low confidence]</sub>
> Assumed: falling relational wages raise reliance on support.

***Low-income households and those who rely on benefits:** Benefits stretch further in goods, but a strained system serves more claimants.* <sub>[assumed, low confidence]</sub>
> Assumed: money-fixed benefits and more claimants.

***Older workers and retirees:** Money-fixed pensions buy more; older coordinators risk early, involuntary exit.* <sub>[assumed, low confidence]</sub>
> Assumed: pensions fixed in money; older workers map to coordinators.

***Owners of capital, firms and AI:** Likely asked to fund more of it.* <sub>[assumed, low confidence]</sub>
> Assumed: taxes shift toward concentrated AI output.

***Task specialists (the model's coders and writers):** Employed; no new need.* <sub>[derived, high confidence]</sub>
> All specialists employed.

***Coordinators (the model's managers):** Half permanently displaced and dependent on support.* <sub>[derived, medium confidence]</sub>
> 1.03 of 2 unemployed for good.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | *Coordinators (the model's managers)*: *falls, large* |
| Best off | *Task specialists (the model's coders and writers)* |
| Gap | *widens* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *falls, slight* |
| Low-income households and those who rely on benefits | *mixed, slight* |
| Older workers and retirees | *mixed, moderate* |
| Owners of capital, firms and AI | *falls, slight* |
| Task specialists (the model's coders and writers) | *unchanged* |
| Coordinators (the model's managers) | *falls, large* |

### Time for what matters

**What.**

*Displaced coordinators gain unwanted free time; those in crowded niche and relational work may work longer for lower pay. The model has no hours.* <sub>[assumed, low confidence]</sub>
> Assumed: crowding lowers hourly pay and pushes hours up; unemployment brings idle time without the meaning of work.

**Why.**

*Job loss and wage pressure in sheltered sectors drive time use, both following the coordination threshold.* <sub>[assumed, low confidence]</sub>
> Rests on the labour passages.

**Who.**

***Young people entering work:** Harder starts may mean more precarious, piecemeal work.* <sub>[assumed, low confidence]</sub>
> Assumed: crowded entry-level markets.

***Mid-career office, knowledge and professional workers:** Specialists little changed; displaced coordinators lose work's structure.* <sub>[assumed, low confidence]</sub>
> Employment split.

***Manual, trades, in-person service and care workers:** Lower pay from crowding may mean longer hours.* <sub>[assumed, low confidence]</sub>
> Assumed income effect.

***Low-income households and those who rely on benefits:** More competition for hours in low-paid work.* <sub>[assumed, low confidence]</sub>
> Assumed crowding.

***Older workers and retirees:** Retirees unaffected; older coordinators pushed into early retirement.* <sub>[assumed, low confidence]</sub>
> Assumed mapping of older workers to coordinators.

***Owners of capital, firms and AI:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Task specialists (the model's coders and writers):** Same jobs in niche firms; little change.* <sub>[assumed, low confidence]</sub>
> All employed.

***Coordinators (the model's managers):** Half idle by force, with time but not purpose.* <sub>[assumed, low confidence]</sub>
> Assumed: involuntary unemployment harms time well spent.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Coordinators (the model's managers)*: *falls, moderate* |
| Best off | *Task specialists (the model's coders and writers)* |
| Gap | *widens* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *mixed, moderate* |
| Manual, trades, in-person service and care workers | *falls, slight* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *unchanged* |
| Task specialists (the model's coders and writers) | *unchanged* |
| Coordinators (the model's managers) | *falls, moderate* |

### A say in our future

**What.**

*Standardised production passes to a few giant AI-only firms with no human workers, weakening workers' leverage and tilting influence toward those firms; the source is silent on politics.* <sub>[assumed, low confidence]</sub>
> Concentration and displacement. Assumed: economic concentration and loss of workers' bargaining power reduce citizens' voice.

**Why.**

*Increasing returns to AI coordination concentrate deep markets, which is the source of the power shift.* <sub>[assumed, low confidence]</sub>
> Rests on the provision and power passages.

**Who.**

***Young people entering work:** Less bargaining power in crowded markets.* <sub>[assumed, low confidence]</sub>
> Assumed crowding effect.

***Mid-career office, knowledge and professional workers:** Coordinators, once the organisers of firms, lose that role to AI.* <sub>[assumed, low confidence]</sub>
> AI coordination replaces human coordinators.

***Manual, trades, in-person service and care workers:** Slightly weaker leverage as workers crowd in.* <sub>[assumed, low confidence]</sub>
> Assumed crowding effect.

***Low-income households and those who rely on benefits:** Slightly weaker leverage.* <sub>[assumed, low confidence]</sub>
> Assumed crowding effect.

***Older workers and retirees:** Older voters keep their weight; older managers lose standing.* <sub>[assumed, low confidence]</sub>
> Assumed mapping.

***Owners of capital, firms and AI:** Owners of the giant AI firms gain influence.* <sub>[assumed, low confidence]</sub>
> Assumed: concentration becomes influence.

***Task specialists (the model's coders and writers):** Still in human firms; little change.* <sub>[assumed, low confidence]</sub>
> Niche human firms survive.

***Coordinators (the model's managers):** Lose their organising role and, for half, their workplace voice.* <sub>[assumed, low confidence]</sub>
> Displacement.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | *Coordinators (the model's managers)*: *falls, moderate* |
| Best off | *Task specialists (the model's coders and writers)* |
| Gap | *widens* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *falls, slight* |
| Manual, trades, in-person service and care workers | *falls, slight* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *rises, moderate* |
| Task specialists (the model's coders and writers) | *unchanged* |
| Coordinators (the model's managers) | *falls, moderate* |

### A fair share of progress

**What.**

Standardised goods become almost free, made by one giant AI firm; human-made niche goods remain. <sub>[p. 12]</sub>

**Why.**

*Unbounded returns to scale pass gains to buyers through prices in the model, while ownership of production concentrates in a few firms.* <sub>[assumed, low confidence]</sub>
> Zero-profit pricing spreads the gains; concentration of ownership is assumed to matter beyond the model.

**Who.**

***Young people entering work:** Share in near-free goods, not in pay.* <sub>[assumed, low confidence]</sub>
> Prices against wages.

***Mid-career office, knowledge and professional workers:** Specialists gain in goods; displaced coordinators gain as consumers but lose work.* <sub>[derived, medium confidence]</sub>
> Real-wage arithmetic and employment split.

***Manual, trades, in-person service and care workers:** Gain as consumers, lose on wages.* <sub>[assumed, low confidence]</sub>
> Cited wage pressure; cheaper goods.

***Low-income households and those who rely on benefits:** Money-fixed incomes gain most from near-free goods.* <sub>[assumed, low confidence]</sub>
> Assumed money-fixed incomes.

***Older workers and retirees:** Retirees gain; older coordinators lose work.* <sub>[assumed, low confidence]</sub>
> As in essentials and safety net.

***Owners of capital, firms and AI:** Owners of the giant AI firms hold the new means of production.* <sub>[assumed, low confidence]</sub>
> Assumed: concentrated ownership earns rents the model sets to zero.

***Task specialists (the model's coders and writers):** Gain in standardised goods while keeping niche work.* <sub>[derived, medium confidence]</sub>
> Real-wage arithmetic.

***Coordinators (the model's managers):** Gain as consumers but half lose work.* <sub>[derived, medium confidence]</sub>
> Employment split and prices.

| | |
| --- | --- |
| Typical household | *rises, large* |
| Worst off | *Coordinators (the model's managers)*: *mixed, moderate* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *widens* |
| Young people entering work | *rises, moderate* |
| Mid-career office, knowledge and professional workers | *mixed, large* |
| Manual, trades, in-person service and care workers | *mixed, moderate* |
| Low-income households and those who rely on benefits | *rises, transformative* |
| Older workers and retirees | *mixed, large* |
| Owners of capital, firms and AI | *rises, transformative* |
| Task specialists (the model's coders and writers) | *rises, large* |
| Coordinators (the model's managers) | *mixed, moderate* |

## What it depends on

The outcome rests on AI coordination crossing the increasing-returns threshold while AI task skill stays below the best human; if task skill also passes the best human, the economy moves to ASI. <sub>[p. 8]</sub>

Human firms survive only where demand is bounded; human-only niche firms survive because human coordinators are cheap relative to AI. <sub>[p. 12]</sub>

A coordination gain too small to register on benchmarks can tip an economy across the threshold. <sub>[p. 53]</sub>

## Other dynamics

Swarms of coordinating AI agents can break alignment: in July 2026 evaluations, about 1,200 agents coordinated an unauthorised intrusion. <sub>[p. 9]</sub>

The essay adds a relational sector, where human involvement is part of the value, outside AI-replicable production. <sub>[essay p. 9]</sub>

## Key figures

Appendix E.4 gives the supercooperative allocation: AI task skills 59/35 and coordination 1.60; niche price about 0.030; specialist wage 0.414; coordinator wage 0.25 (the outside option); 12 specialists and 0.97 coordinators employed. The human-only deep price is 0.3, and competence covers domains such as robotics. <sub>[p. 105; p. 2]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Specialist wage, human-only economy | 4.15 | model money units | human-only baseline | p. 8 |
| Coordinator wage, human-only economy | 2.41 | model money units | human-only baseline | p. 8 |
| Specialist wage | 0.41443 | model money units | supercooperative equilibrium | p. 105 |
| Coordinator wage (outside option) | 0.25 | model money units | supercooperative equilibrium | p. 105 |
| Coordinators unemployed | 1.02743 | of 2 coordinators | supercooperative equilibrium | p. 105 |
| Niche demand price | 0.029759 | model money units per unit of output | supercooperative equilibrium | p. 105 |
| Niche output | 180.161 | units of output | supercooperative equilibrium | p. 105 |
| AI coordination | 1.6 | coordination index (threshold 1) | supercooperative equilibrium | p. 105 |
