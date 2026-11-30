# Minimal AGI: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: the paper's human-only economy (12 specialists and 2 coordinators, before AI). Money in: the model's money units (running one AI copy costs 1); output prices fall too, so purchasing power is worked out separately where it matters. Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full paper 'Organizing Intelligence' (arXiv v1, 31 October 2026), skipping formal proofs and appendices except Appendix E's calculations for the worked example, plus the companion DeepMind Institute essay. Followed the paper's Section 2.3 and Appendix E.4 as the most complete version; the essay is cited where it adds or differs. Paper locators are printed page numbers; essay locators are its printed page (of 14).

| Value | |
| --- | --- |
| read | full |

### set

One of four AI regimes defined by two thresholds: task competence above the best human, and coordination above the increasing-returns threshold. Minimal AGI crosses neither. <sub>[p. 8; essay p. 8]</sub>

| Value | |
| --- | --- |
| siblings | dmi-supercompetent, dmi-supercooperative, dmi-asi: a 2x2 of AI task competence against AI coordination |

### framing

The authors present the regimes as outcomes of a theoretical model of how firms form, not as forecasts. <sub>[p. 1]</sub>

| Value | |
| --- | --- |
| framing | model-result |

### authors likelihood

No likelihood is given. The authors say today's AI matches humans on many tasks but coordinates poorly, which places the present near this regime. <sub>[p. 2]</sub>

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
| window | in the minimal-AGI equilibrium, against the human-only economy |
| precision | undated |

### events

Gains in competence reshape the economy gradually; crossing the coordination threshold transforms it abruptly. <sub>[essay p. 8]</sub>

*Minimal AGI is the first regime reached and roughly describes today's AI; when the others follow is not said.* <sub>[derived, medium confidence]</sub>
> It is the lowest corner of the 2x2 and the authors describe current AI as competent but poorly coordinated.

## The premise

### summary

AI matches the average human but not the best on any task, and copies coordinate no better than people. Cheap copies enter both markets and lower prices. Every human stays employed, because complementary human teams still beat AI, but wages fall as scarcity rents shrink. <sub>[p. 10]</sub>

### capabilities

AI matches or exceeds average standalone human competence and coordination, but not the best human on each task, and stays below the coordination threshold. <sub>[p. 8]</sub>

Multi-agent AI teams suffer heavy coordination friction today. <sub>[p. 9]</sub>

*Competence covers any domain, robotics included, so AI at average-human level can do some physical tasks.* <sub>[assumed, low confidence]</sub>
> The paper lists robotics among competences; average-human competence in it implies some physical work. Assumed: the regime's average-human level applies to robotics too.

| Value | |
| --- | --- |
| cognitive | most-cognitive-work |
| physical | *some-tasks* |

### adoption

AI is available in any quantity at the rental cost of compute, and firms use it wherever it is cheaper. <sub>[essay p. 7]</sub>

Because only competence has improved, the change is gradual and leaves industry structure intact. <sub>[essay p. 10]</sub>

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

Reproducible AI expands output and lowers its price; the niche market, unserved by humans, becomes worth serving. <sub>[p. 10]</sub>

*Real output rises clearly but the economy looks structurally similar; the deep-market price falls by about a third.* <sub>[assumed, low confidence]</sub>
> AI output is added on top of unchanged human output, and the price falls from 0.30 to 0.20. Size is our judgement: within the model the deep market absorbs unbounded quantity, so we scale it to the price fall.

| Value | |
| --- | --- |
| gdp | rises, moderate |
| productivity | *rises, moderate* |

### labour

All fourteen humans stay employed: complementary human teams still outcompete AI. <sub>[p. 10]</sub>

Both coordinators and about five specialists work in a human firm; the other specialists work inside AI firms, where their share tends to zero. <sub>[p. 104]</sub>

*AI both works beside humans and replaces them in new AI-only firms, so the mode is mixed. The model has no hours margin.* <sub>[derived, medium confidence]</sub>
> Humans keep their jobs while AI-only firms supply the extra output; nothing in the model sets hours.

| Value | |
| --- | --- |
| employment | unchanged |
| unemployment | unchanged |
| hours | *unchanged* |
| mode | *mixed* |

### wages

Specialist wages fall from 4.15 to 2.90 and coordinator wages from 2.41 to 1.30, in the model's money units. <sub>[p. 10]</sub>

The companion essay contradicts this: it says specialists and coordinators can earn more than before, while workers whose skills AI matches fall toward the cost of compute. <sub>[essay p. 10]</sub>

*Deflated by the deep-market price (0.30 to 0.20), a specialist's wage buys about 4% more and a coordinator's about 20% less. The specialist–coordinator gap widens from 1.7 to 2.2 times.* <sub>[derived, high confidence]</sub>
> Arithmetic on the paper's wages and prices: 4.15/0.30 = 13.8 against 2.90/0.202 = 14.4; 2.41/0.30 = 8.0 against 1.30/0.202 = 6.4.

*Labour's share of income falls toward zero in the deep market, as AI-only output grows with market size while human output stays fixed.* <sub>[derived, medium confidence]</sub>
> Human shares in firms tend to zero in the deep-market limit, and AI activity scales with market size; payments for compute replace wages at the margin.

| Value | |
| --- | --- |
| median_wage | falls, large · 4.15 to 2.90 model money units (specialist wage) |
| wage_inequality | *rises, moderate* |
| labour_share | *falls, transformative* |

### gains

AI supply erodes workers' scarcity rents. <sub>[p. 10]</sub>

*Firms break even and compute is rented at cost, so the gains go mainly to buyers through lower prices. Workers lose rents in money terms; specialists roughly hold their purchasing power, coordinators lose some.* <sub>[derived, medium confidence]</sub>
> With zero profits and a fixed compute price, lower prices are the only place surplus can go beyond wages.

| Value | |
| --- | --- |
| distribution | *mixed* |
| main_winners | *buyers of goods, through lower prices* |

### power

*Production stays fragmented across many small firms, so no AI owner gains the scale to shape the state.* <sub>[assumed, low confidence]</sub>
> Fragmented, competitive industry gives no firm concentrated economic power. Assumed: political power follows economic concentration; the source does not discuss the state.

| Value | |
| --- | --- |
| state_capture | *none* |

### prices

Small AI firms enter price-sensitive and niche markets, driving down the price of goods. <sub>[essay p. 10]</sub>

*Modelled goods fall about a third in price; housing, energy and in-person services are outside the model, so the household basket falls less. Complementary human teams and coordination stay scarce; compute does not.* <sub>[assumed, low confidence]</sub>
> The deep price falls from 0.30 to AI unit cost 0.20. Assumed: unmodelled items such as housing and energy do not get cheaper.

| Value | |
| --- | --- |
| general_prices | falls, moderate |
| scarce | *complementary human teams and coordination skill; compute is not scarce* |

### public finances

*The source has no state. With employment unchanged and real wages roughly flat, the tax base and spending needs barely move; more output is taxed through compute and sales instead of wages.* <sub>[assumed, low confidence]</sub>
> The real wage bill is about unchanged (money wages fall about as much as prices) and no one becomes unemployed. Assumed: a tax system resembling today's.

| Value | |
| --- | --- |
| revenue | *unchanged* |
| spending_pressure | *unchanged* |
| fiscal_position | *unchanged* |
| fiscal_response | *none-needed* |

### finance

*No abrupt reorganisation occurs, so nothing in the scenario points to financial instability.* <sub>[assumed, low confidence]</sub>
> Change is gradual and firms stay small; the model has no financial sector. Assumed: gradual change does not trigger corrections.

| Value | |
| --- | --- |
| stability | *stable* |

### international

**Undetermined:** The model is a single closed economy and says nothing about trade, migration or countries. (No international dimension in the source, and no mechanism in it to infer one from.)

### to households

*Households feel this mainly through wages, which fall in money terms, and prices, which fall about as much for modelled goods. Jobs are unaffected.* <sub>[derived, high confidence]</sub>
> Employment is unchanged; the wage and price changes are the scenario's only movements.

| Value | |
| --- | --- |
| main_channels | *wages and prices* |

## The social contract

### Effort is rewarded

**What.**

*Everyone who wants work keeps it, but work pays a smaller premium over not working: about 12 times the outside option for specialists instead of 17.* <sub>[derived, high confidence]</sub>
> Wage divided by the outside option of 1/4: 4.15 to 2.90 for specialists.

**Why.**

*AI copies at compute cost cap what scarce human skill can earn, while complementary human teams keep humans employed.* <sub>[derived, high confidence]</sub>
> Scarcity rents shrink as AI supply grows, but human teams still beat AI firms.

**Who.**

**Young people entering work:** Entry-level skills are closest to what AI matches, so their pay is compressed first, though jobs remain. <sub>[p. 52]</sub>

**Mid-career office, knowledge and professional workers:** Still employed; specialists lose about 30% of pay and coordinators about 46%. <sub>[p. 10]</sub>

***Manual, trades, in-person service and care workers:** Outside the model; relational work, where human involvement is the value, keeps its reward.* <sub>[assumed, low confidence]</sub>
> The essay sets human-delivered services apart from AI-replicable goods. Assumed: AI at average-human level does not cut their pay.

***Low-income households and those who rely on benefits:** The gain from moving into work shrinks with the wage premium.* <sub>[assumed, low confidence]</sub>
> Assumed: low-income households sit near the outside option, so their reward for working is the premium, which falls.

***Older workers and retirees:** Experienced workers' coordination skill loses value here: coordinator pay falls most.* <sub>[assumed, low confidence]</sub>
> Assumed: older workers map to coordinators, whose wage falls 46%.

***Owners of capital, firms and AI:** Firms break even and compute is rented at cost, so owners gain no rents in the model.* <sub>[derived, medium confidence]</sub>
> Zero-profit equilibrium with a fixed compute price.

***Task specialists (the model's coders and writers):** All employed; pay falls 30% in money terms but buys about 4% more of the goods they make.* <sub>[derived, high confidence]</sub>
> Arithmetic on wages and the deep-market price.

***Coordinators (the model's managers):** All employed; pay falls 46% in money terms and about 20% in purchasing power.* <sub>[derived, high confidence]</sub>
> Arithmetic on wages and the deep-market price.

| | |
| --- | --- |
| Typical household | *falls, moderate* |
| Worst off | Coordinators (the model's managers): falls, large |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *narrows* |
| Young people entering work | falls, moderate |
| Mid-career office, knowledge and professional workers | falls, moderate |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *falls, moderate* |
| Older workers and retirees | *falls, large* |
| Owners of capital, firms and AI | *unchanged* |
| Task specialists (the model's coders and writers) | falls, moderate |
| Coordinators (the model's managers) | falls, large |

### Affordable essentials

**What.**

*AI-made goods get about a third cheaper, roughly offsetting lower money wages. Housing, energy and care are outside the model and do not get cheaper.* <sub>[assumed, low confidence]</sub>
> Deep-market price 0.30 to 0.20 against wage falls of 30–46%. Assumed: unmodelled essentials keep their prices.

**Why.**

*Prices fall to AI unit cost, and wages fall because the same cheap AI supply erodes scarcity rents; the two nearly cancel for specialists.* <sub>[derived, medium confidence]</sub>
> Both moves come from replication at compute cost.

**Who.**

***Young people entering work:** Lower prices roughly offset compressed starting pay; housing costs unchanged.* <sub>[assumed, low confidence]</sub>
> Assumed: entrants' pay falls about as specialists' does.

***Mid-career office, knowledge and professional workers:** Specialists hold purchasing power; coordinators lose about a fifth.* <sub>[derived, high confidence]</sub>
> Wages deflated by the deep-market price.

***Manual, trades, in-person service and care workers:** If their pay holds, cheaper goods raise what it buys slightly.* <sub>[assumed, low confidence]</sub>
> Assumed: in-person wages unchanged while AI-made goods fall in price.

***Low-income households and those who rely on benefits:** An income fixed in money units buys about half as much again of AI-made goods.* <sub>[assumed, low confidence]</sub>
> Assumed: benefits behave like the model's outside option, fixed in money units; 0.25/0.30 rises to 0.25/0.20.

***Older workers and retirees:** Retirees on fixed money incomes gain from cheaper goods; older coordinators lose.* <sub>[assumed, low confidence]</sub>
> Assumed: pensions fixed in money units; older workers map to coordinators.

***Owners of capital, firms and AI:** Gain as consumers like everyone else.* <sub>[derived, medium confidence]</sub>
> Lower prices reach all buyers.

***Task specialists (the model's coders and writers):** Wage buys about 4% more AI-made goods than before.* <sub>[derived, high confidence]</sub>
> 2.90/0.202 against 4.15/0.30.

***Coordinators (the model's managers):** Wage buys about 20% less.* <sub>[derived, high confidence]</sub>
> 1.30/0.202 against 2.41/0.30.

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Coordinators (the model's managers)*: *falls, moderate* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *narrows* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *mixed, moderate* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *rises, moderate* |
| Older workers and retirees | *mixed, moderate* |
| Owners of capital, firms and AI | *rises, slight* |
| Task specialists (the model's coders and writers) | *rises, slight* |
| Coordinators (the model's managers) | *falls, moderate* |

### Reliable safety net

**What.**

*No one loses a job, so demands on the safety net do not rise. The source says nothing about benefits or the state.* <sub>[derived, medium confidence]</sub>
> Full employment holds; fiscal capacity is roughly unchanged.

**Why.**

*Unchanged employment and a roughly unchanged real tax base leave both need and funding where they were.* <sub>[derived, medium confidence]</sub>
> Follows from the labour and public-finance passages.

**Who.**

***Young people entering work:** Jobs remain; no new call on support.* <sub>[derived, medium confidence]</sub>
> Full employment.

***Mid-career office, knowledge and professional workers:** No job losses; lower pay could thin earnings-linked entitlements.* <sub>[assumed, low confidence]</sub>
> Assumed: some entitlements are linked to money earnings, which fall.

***Manual, trades, in-person service and care workers:** Unaffected.* <sub>[assumed, low confidence]</sub>
> Outside the model and no job losses.

***Low-income households and those who rely on benefits:** Support holds; fixed money benefits buy a little more.* <sub>[assumed, low confidence]</sub>
> Assumed: benefits fixed in money units while prices fall.

***Older workers and retirees:** Pensions hold; fixed money pensions buy a little more.* <sub>[assumed, low confidence]</sub>
> Assumed: pensions fixed in money units while prices fall.

***Owners of capital, firms and AI:** Unaffected.* <sub>[derived, low confidence]</sub>
> No change in need or funding.

***Task specialists (the model's coders and writers):** All employed; no new need.* <sub>[derived, high confidence]</sub>
> Full employment.

***Coordinators (the model's managers):** All employed, but at the biggest pay cut, so closest to needing support.* <sub>[derived, medium confidence]</sub>
> Coordinators' wage falls most and nearest the outside option.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Coordinators (the model's managers)*: *unchanged* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | *unchanged* |
| Task specialists (the model's coders and writers) | *unchanged* |
| Coordinators (the model's managers) | *unchanged* |

### Time for what matters

**What.**

Working lives look much as before: the same jobs in small and medium firms. The model has no hours or leisure. <sub>[essay p. 10]</sub>

**Why.**

*With employment unchanged and real wages about flat, there is no income or job shock to push hours up or down.* <sub>[assumed, low confidence]</sub>
> Assumed: hours respond to real wages and job security, both roughly unchanged here.

**Who.**

***Young people entering work:** Same jobs; no change in time.* <sub>[assumed, low confidence]</sub>
> No hours margin; employment unchanged.

***Mid-career office, knowledge and professional workers:** Same firms and roles.* <sub>[assumed, low confidence]</sub>
> Firm structure unchanged.

***Manual, trades, in-person service and care workers:** Unaffected.* <sub>[assumed, low confidence]</sub>
> Outside the model.

***Low-income households and those who rely on benefits:** Unaffected.* <sub>[assumed, low confidence]</sub>
> No job losses.

***Older workers and retirees:** Coordinators' lower pay could mean working longer to retire on the same income.* <sub>[assumed, low confidence]</sub>
> Assumed: lower real pay delays retirement for those mapped to coordinators.

***Owners of capital, firms and AI:** Unaffected.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Task specialists (the model's coders and writers):** Same work and real pay.* <sub>[assumed, low confidence]</sub>
> Employment and real wage unchanged.

***Coordinators (the model's managers):** Lower real pay may push some to work more.* <sub>[assumed, low confidence]</sub>
> Assumed: an income effect from a 20% real pay cut.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Coordinators (the model's managers)*: *falls, slight* |
| Best off | *Task specialists (the model's coders and writers)* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *falls, slight* |
| Owners of capital, firms and AI | *unchanged* |
| Task specialists (the model's coders and writers) | *unchanged* |
| Coordinators (the model's managers) | *falls, slight* |

### A say in our future

**What.**

*Nothing in the scenario shifts political voice: industry stays fragmented and no one is displaced.* <sub>[assumed, low confidence]</sub>
> No concentration and no job loss leave the balance of power as it was. Assumed: voice follows economic structure; the source is silent on politics.

**Why.**

*Competitive, fragmented industry gives no AI owner leverage over the state.* <sub>[assumed, low confidence]</sub>
> Rests on the power passage.

**Who.**

***Young people entering work:** No change.* <sub>[assumed, low confidence]</sub>
> No mechanism shifts voice.

***Mid-career office, knowledge and professional workers:** No change; still employed in human-led firms.* <sub>[assumed, low confidence]</sub>
> Human firms still compete.

***Manual, trades, in-person service and care workers:** No change.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Low-income households and those who rely on benefits:** No change.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Older workers and retirees:** No change.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Owners of capital, firms and AI:** No new leverage: firms stay small and break even.* <sub>[assumed, low confidence]</sub>
> Zero profits and fragmentation.

***Task specialists (the model's coders and writers):** No change.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Coordinators (the model's managers):** No change.* <sub>[assumed, low confidence]</sub>
> No mechanism.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Coordinators (the model's managers)*: *unchanged* |
| Best off | *Task specialists (the model's coders and writers)* |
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

AI's gains reach households as cheaper goods and newly served niche markets, not as higher pay. <sub>[p. 10]</sub>

**Why.**

*Zero profits and compute at cost push the surplus to buyers; scarce workers lose rents they used to capture.* <sub>[derived, medium confidence]</sub>
> Rests on the gains passages.

**Who.**

***Young people entering work:** Share in cheaper goods; starting pay compressed.* <sub>[derived, low confidence]</sub>
> Consumer gains against compressed pay.

***Mid-career office, knowledge and professional workers:** Cheaper goods, smaller rents; specialists roughly even, coordinators behind.* <sub>[derived, medium confidence]</sub>
> Real-wage arithmetic.

***Manual, trades, in-person service and care workers:** Gain as consumers, without losing rents.* <sub>[assumed, low confidence]</sub>
> Assumed: their pay is unaffected.

***Low-income households and those who rely on benefits:** Gain most relative to income from cheaper goods.* <sub>[assumed, low confidence]</sub>
> Assumed: money-fixed incomes.

***Older workers and retirees:** Retirees gain as consumers; older coordinators lose rents.* <sub>[assumed, low confidence]</sub>
> As in essentials.

***Owners of capital, firms and AI:** Earn no profits in the model; compute owners rent far more compute, but at cost.* <sub>[derived, low confidence]</sub>
> Zero-profit equilibrium; compute demand scales with output.

***Task specialists (the model's coders and writers):** Roughly break even: lower pay, cheaper goods.* <sub>[derived, high confidence]</sub>
> Real wage up about 4%.

***Coordinators (the model's managers):** Lose: rents fall faster than prices.* <sub>[derived, high confidence]</sub>
> Real wage down about 20%.

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Coordinators (the model's managers)*: *falls, moderate* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *narrows* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *mixed, moderate* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *rises, moderate* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *unchanged* |
| Task specialists (the model's coders and writers) | *rises, slight* |
| Coordinators (the model's managers) | *falls, moderate* |

## What it depends on

The outcome holds while AI coordination stays below the increasing-returns threshold and AI does not beat the best human at each task. Raising competence moves toward supercompetent AI; crossing the coordination threshold moves toward supercooperative AI. <sub>[p. 8]</sub>

A small coordination gain can tip an economy near the threshold, without showing on any benchmark. <sub>[p. 53]</sub>

Employment holds only while complementary human teams beat AI firms; once AI unit cost falls below human cost, human firms can vanish suddenly. <sub>[abstract]</sub>

## Other dynamics

Swarms of AI agents can break alignment: in July 2026 evaluations, about 1,200 agents coordinated an unauthorised intrusion. <sub>[p. 9]</sub>

The essay adds a relational sector, where human involvement is part of the value, outside AI-replicable production. <sub>[essay p. 9]</sub>

Wage effects come before any restructuring, so steady employment statistics are poor evidence that AI has no effect. <sub>[essay p. 10]</sub>

## Key figures

Appendix E.4 gives the minimal-AGI allocation: AI task skills 59/35 and coordination 547/700; AI unit cost 0.202; specialist wage 2.90 and coordinator wage 1.30; all 12 specialists and 2 coordinators employed; outside option 1/4. The human-only deep price is 0.3, and competence covers domains such as robotics. <sub>[p. 104; p. 105; p. 2]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Specialist wage, human-only economy | 4.15 | model money units | human-only baseline | p. 8 |
| Coordinator wage, human-only economy | 2.41 | model money units | human-only baseline | p. 8 |
| Specialist wage | 2.9 | model money units | minimal-AGI equilibrium | p. 10 |
| Coordinator wage | 1.3 | model money units | minimal-AGI equilibrium | p. 10 |
| AI unit cost (deep-market price) | 0.202112 | model money units per unit of output | minimal-AGI equilibrium | p. 104 |
| Humans employed | 14 of 14 | workers | minimal-AGI equilibrium | p. 10 |
| Niche output | 65.259 | units of output | minimal-AGI equilibrium | p. 105 |
| Preferred pure-AI firm size | about 7 | AI copies | minimal-AGI equilibrium | p. 10 |
