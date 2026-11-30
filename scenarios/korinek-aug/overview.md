# AI Augments Workers: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: the time of writing (2023). Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full text of the four-page IMF Finance & Development article (December 2023, pp. 30-33). This overview follows Scenario I (traditional, business as usual). Charts 1 and 2 are images not in the text layer, so their curves were not read. Locators are printed page numbers. The text layer interleaves two columns, so some quotes are short single-line fragments.

| Value | |
| --- | --- |
| read | full |

### set

The article sets out three technological scenarios for economic policymakers. <sub>[p. 32]</sub>

The set is built on two views of the brain (unbounded versus finite task complexity) plus the timing of AGI. Scenario I follows the unbounded view; Scenarios II and III (sibling korinek-agi) follow the finite view with AGI in 20 or five years. <sub>[p. 32]</sub>

| Value | |
| --- | --- |
| siblings | korinek-agi (Scenario II, AGI in 20 years; Scenario III, AGI in five years); set built from unbounded vs finite human task complexity and AGI timing |

### framing

The author presents the scenarios as a planning portfolio to stress-test policy frameworks, not as predictions. <sub>[p. 32; p. 33]</sub>

| Value | |
| --- | --- |
| framing | planning-scenario |

### authors likelihood

The author puts each of the three scenarios at more than a 10 percent probability. <sub>[p. 32]</sub>

| Value | |
| --- | --- |
| stated | stated |

### geography

*No country or region is named. The scenario is a generic macroeconomy addressed to policymakers in general.* <sub>[derived, high confidence]</sub>
> The article names no place and analyses one stylised economy, so the geography is unspecified.

| Value | |
| --- | --- |
| scope | *unspecified* |
| place | *Not specified; a stylised economy, read as a typical advanced economy* |

## Timeline

### horizon

A macro model (Korinek and Suh 2023) traces paths of output and wages over time for each scenario. <sub>[p. 32; p. 33]</sub>

*Scenario I has no end date. We take its window as the coming two decades, the span the sibling scenarios cover.* <sub>[assumed, medium confidence]</sub>
> The set is compared over the 20-year horizon of Scenario II; Scenario I is the business-as-usual path over the same span. Adds the assumption that the same window applies.

| Value | |
| --- | --- |
| kind | path |
| window | *the coming two decades or so (from 2023)* |
| precision | *undated* |

### events

Wages rise at first in all three scenarios, and keep rising for as long as labour stays scarce. <sub>[p. 33]</sub>

*Scenario I has no phases or turning points: automation and reallocation continue steadily through the window.* <sub>[derived, high confidence]</sub>
> Labour never stops being scarce in Scenario I, so the wage turning point of the AGI scenarios never arrives.

## The premise

### summary

AI raises productivity and automates a range of cognitive tasks, but displaced workers move into new jobs that are on average more productive. <sub>[p. 32]</sub>

It rests on the view that the human brain can take on ever more complex tasks, as workers have done since the Industrial Revolution. <sub>[p. 31]</sub>

*The result is a familiar world: growth on its past trend, rising wages, and the usual churn of jobs, with no turning point for labour.* <sub>[derived, high confidence]</sub>
> Combines the scenario definition with the model results for Scenario I (trend growth, wages rising while labour is scarce).

### capabilities

*AI automates a growing range of cognitive tasks but never reaches the most complex tasks humans can do, which keep moving outward.* <sub>[derived, high confidence]</sub>
> Under the unbounded-brain view humans always have more complex tasks to move into, so AI stays behind the human frontier.

*Physical work is not discussed. We assume mechanical automation continues at its historical pace, covering some tasks.* <sub>[assumed, low confidence]</sub>
> The framing says past automation covered mechanical as well as cognitive tasks; adds the assumption that this continues unchanged.

| Value | |
| --- | --- |
| cognitive | *broad-assistance* |
| physical | *some-tasks* |

### adoption

*Adoption proceeds at the pace of past technologies: steady enough to keep growth on trend, slowed by organisational frictions and regulation.* <sub>[assumed, medium confidence]</sub>
> Trend growth implies trend-like diffusion; the frictions the author lists for AGI rollout apply here too. Adds the assumption that they apply to Scenario I.

| Value | |
| --- | --- |
| pace | *gradual* |

### provision

The underlying model assumes an efficient, competitive economy. Who supplies AI is not discussed. <sub>[p. 33]</sub>

*We read supply as competitive, with chip supply as the main constraint.* <sub>[assumed, low confidence]</sub>
> Follows the model's efficient-market assumption; chips are named as a capital bottleneck and an indicator of AI investment. Adds the assumption that no provider gains market power.

| Value | |
| --- | --- |
| concentration | *competitive* |

### policy

No new policy is part of the scenario. The author recommends stress-testing institutions, reforming taxation, expanding safety nets and small basic incomes that can be scaled up. <sub>[p. 33]</sub>

| Value | |
| --- | --- |
| stance | off |

## How the economy works

### growth

Growth continues along the trajectory of past decades. <sub>[p. 33]</sub>

*AI's productivity gains are what keep growth on trend; they show up as workers moving into more productive jobs.* <sub>[derived, medium confidence]</sub>
> The scenario has AI boost productivity and move workers to more productive jobs, and the model shows trend growth, so AI sustains rather than lifts the trend.

| Value | |
| --- | --- |
| gdp | unchanged |
| productivity | *rises, moderate* |

### labour

Cognitive tasks are automated, but displaced workers find new, on average more productive jobs, as in past waves of automation. <sub>[p. 32]</sub>

*Employment and hours hold steady. Unemployment stays near normal, with transitional spells for those whose tasks are automated.* <sub>[assumed, medium confidence]</sub>
> Reallocation into new jobs keeps labour in demand; switching jobs takes time. Adds the assumption that transitions are no slower than in past automation waves.

*AI replaces tasks but not workers: people are redeployed to more complex work that AI complements.* <sub>[derived, medium confidence]</sub>
> Tasks are automated (replacement) while workers move up the complexity distribution (augmentation of what remains), a mix of both.

| Value | |
| --- | --- |
| employment | *unchanged* |
| unemployment | *unchanged* |
| hours | *unchanged* |
| mode | *mixed* |

### wages

In the model, wages rise as long as labour stays scarce. In Scenario I labour stays scarce, so wages keep rising. <sub>[p. 33]</sub>

*Real wages rise with productivity. Workers who move into complex tasks gain more than those still in automatable work, so the wage spread shifts in mixed ways.* <sub>[assumed, low confidence]</sub>
> Productivity-led growth with scarce labour lifts real pay; reallocation rewards complex-task skills while displaced workers may lose firm-specific pay. Adds the assumption that these effects roughly offset.

*Labour's share of income stays roughly stable, as in past decades.* <sub>[assumed, medium confidence]</sub>
> A competitive model in which labour stays scarce and growth stays on trend gives no force for a large shift in factor shares. Adds the assumption of historical stability.

| Value | |
| --- | --- |
| median_wage | rises, moderate |
| wage_inequality | *mixed, slight* |
| labour_share | *unchanged* |

### gains

*Gains are broadly shared: workers through rising wages and better jobs, consumers through cheaper cognitive services, capital through normal returns.* <sub>[derived, medium confidence]</sub>
> With labour scarce and markets competitive, productivity gains pass to wages and prices rather than pooling with AI owners.

| Value | |
| --- | --- |
| distribution | *broad* |
| main_winners | *workers who move into more productive jobs; consumers* |

### power

*Power is not discussed. With labour still scarce and gains broad, we see no shift of power to AI owners.* <sub>[assumed, low confidence]</sub>
> Labour keeps its economic leverage when it stays scarce. Adds the assumption that politics follows that leverage.

| Value | |
| --- | --- |
| state_capture | *none* |

### prices

*Cognitive services that AI automates get cheaper. The general price level changes little relative to rising wages. Human skill at complex tasks and AI chips stay scarce.* <sub>[assumed, low confidence]</sub>
> Automation lowers the cost of the tasks it takes over; trend growth implies no break in overall prices. Chips are named as a supply bottleneck. Adds the assumption of ordinary monetary policy.

| Value | |
| --- | --- |
| general_prices | *falls, slight* |
| scarce | *complex-task human skills; AI chips* |

### public finances

The scenarios differ on growth, wages, returns to capital, fiscal sustainability, inequality and political stability, and call for reform of safety nets and taxation. <sub>[p. 32]</sub>

*In Scenario I the wage-based tax base grows with pay, and spending pressure rises only slightly, for retraining and transitional support. Public finances need no special response.* <sub>[assumed, medium confidence]</sub>
> Rising wages and stable employment keep income and payroll taxes growing; job churn adds modest support costs. Adds the assumption of current tax systems.

| Value | |
| --- | --- |
| revenue | *rises, slight* |
| spending_pressure | *rises, slight* |
| fiscal_position | *unchanged* |
| fiscal_response | *none-needed* |

### finance

*Financial markets are not described for this scenario. Trend growth with no labour shock gives no reason for instability.* <sub>[assumed, low confidence]</sub>
> Without a break in growth or incomes, there is no shock to asset valuations or credit. Adds the assumption of no AI investment bubble.

| Value | |
| --- | --- |
| stability | *stable* |

### international

The author says the scenarios affect industrial and development strategies, but gives no detail. <sub>[p. 32]</sub>

**Undetermined:** Trade, capital flows, migration and gaps between countries are not addressed for Scenario I. (The article models one stylised economy and says nothing on cross-country effects.)

### to households

*Households feel this economy mainly through jobs and wages: task automation, moves to new jobs, and rising real pay. Prices of cognitive services matter less.* <sub>[derived, high confidence]</sub>
> The scenario's mechanisms run through labour reallocation and wages; no fiscal or asset shock is described.

| Value | |
| --- | --- |
| main_channels | *jobs (reallocation) and wages* |

## The social contract

### Effort is rewarded

**What.**

Work keeps paying. People whose tasks are automated must move jobs, but the new jobs are on average more productive and pay rises while labour is scarce. <sub>[p. 32; p. 33]</sub>

**Why.**

*Labour stays scarce because humans can always move to more complex tasks, so effort spent on new skills is rewarded.* <sub>[derived, high confidence]</sub>
> The unbounded-brain premise keeps a frontier of human-only tasks; scarce labour earns rising competitive wages.

**Who.**

***Young people entering work:** Start careers aimed at the new, more complex tasks without sunk skills in automated ones; rising pay rewards them.* <sub>[assumed, low confidence]</sub>
> Reallocation is cheapest for those not yet invested in automated tasks. Adds that assumption.

***Mid-career office, knowledge and professional workers:** Cognitive tasks they do are the ones automated; many must retrain and switch jobs, though new jobs are more productive on average.* <sub>[derived, medium confidence]</sub>
> The scenario automates cognitive work, which concentrates displacement in office and knowledge jobs.

***Manual, trades, in-person service and care workers:** Little directly automated; pay rises with general wage growth.* <sub>[assumed, low confidence]</sub>
> The scenario centres on cognitive tasks; scarce labour lifts wages across the board. Adds the assumption that physical automation stays at historical pace.

***Low-income households and those who rely on benefits:** Rising wages make work pay a little more; routine cognitive jobs some hold may be automated.* <sub>[assumed, low confidence]</sub>
> General wage growth plus automation of simpler cognitive tasks. Adds the assumption that some low-paid jobs are routine cognitive work.

***Older workers and retirees:** Older workers find switching harder; retirees are largely unaffected.* <sub>[assumed, low confidence]</sub>
> Reallocation favours those with long careers ahead. Adds that behavioural assumption.

***Owners of capital, firms and AI:** Earn normal returns; no special gain from effort's reward shifting.* <sub>[derived, medium confidence]</sub>
> With labour scarce, gains go mostly to wages.

**When.**

*Steady through the window: no turning point, just continued churn.* <sub>[derived, high confidence]</sub>
> Scenario I has no phase in which labour stops being scarce.

| | |
| --- | --- |
| Typical household | *rises, moderate* |
| Worst off | *Mid-career office, knowledge and professional workers*: *mixed, slight* |
| Best off | *Young people entering work* |
| Gap | *unchanged* |
| Young people entering work | *rises, moderate* |
| Mid-career office, knowledge and professional workers | *mixed, slight* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *unchanged* |

### Affordable essentials

**What.**

*Essentials stay about as affordable as now, a little more so as real wages rise. Housing, energy and care are not discussed.* <sub>[derived, medium confidence]</sub>
> Rising real wages against a stable price level improve affordability; the article is silent on specific essentials.

**Why.**

*Driven by wage growth and modestly cheaper cognitive services, not by any change in the supply of housing, energy or care.* <sub>[derived, medium confidence]</sub>
> These are the only price and income mechanisms the scenario contains.

**Who.**

***Young people entering work:** Rising starting pay improves affordability.* <sub>[derived, medium confidence]</sub>
> Wages rise while labour is scarce.

***Mid-career office, knowledge and professional workers:** Pay mostly rises; a job switch can bring a temporary squeeze.* <sub>[derived, low confidence]</sub>
> Displacement spells interrupt income before the new, more productive job.

***Manual, trades, in-person service and care workers:** Wage growth lifts affordability a little.* <sub>[derived, low confidence]</sub>
> General wage growth.

***Low-income households and those who rely on benefits:** Gains a little from wages; benefit levels are not discussed.* <sub>[derived, low confidence]</sub>
> Wage growth helps those in work; the article says nothing on benefits in this scenario.

***Older workers and retirees:** Retirees gain least: their income does not track wage growth.* <sub>[assumed, low confidence]</sub>
> The scenario's gains come through wages. Adds the assumption that pensions follow prices rather than wages.

***Owners of capital, firms and AI:** Unaffected; essentials were already within reach.* <sub>[derived, medium confidence]</sub>
> No asset-price or capital-income shock is described.

**When.**

*Improves gradually across the window.* <sub>[derived, medium confidence]</sub>
> Wages rise steadily with trend growth.

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Older workers and retirees*: *unchanged* |
| Best off | *Young people entering work* |
| Gap | *unchanged* |
| Young people entering work | *rises, slight* |
| Mid-career office, knowledge and professional workers | *rises, slight* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### Reliable safety net

**What.**

*The safety net carries on as now. It mostly handles transitional job loss and retraining, which it was built for.* <sub>[derived, medium confidence]</sub>
> Job losses are temporary because displaced workers find new jobs; finances are stable.

The author argues safety nets and taxation should be stress-tested and reformed across the scenarios. <sub>[p. 32]</sub>

**Why.**

*A growing wage tax base and only transitional unemployment leave the system funded and fit for purpose.* <sub>[derived, medium confidence]</sub>
> Follows from stable public finances and normal unemployment.

**Who.**

***Young people entering work:** Rarely need it; little change.* <sub>[derived, low confidence]</sub>
> New jobs are available.

***Mid-career office, knowledge and professional workers:** Lean on unemployment support and retraining more often as cognitive tasks are automated.* <sub>[assumed, low confidence]</sub>
> Displacement concentrates in cognitive jobs; existing support was designed for knowledge workers less often.

***Manual, trades, in-person service and care workers:** Little change.* <sub>[assumed, low confidence]</sub>
> Little direct automation of their work.

***Low-income households and those who rely on benefits:** Benefits continue as now on stable public finances.* <sub>[derived, low confidence]</sub>
> No fiscal strain arises.

***Older workers and retirees:** Pensions are secure; a growing wage base funds them.* <sub>[assumed, low confidence]</sub>
> Rising wages raise contributions. Adds the assumption of wage-funded pensions.

***Owners of capital, firms and AI:** Unaffected.* <sub>[derived, low confidence]</sub>
> No change in taxes on capital is described.

**When.**

*No change over the window.* <sub>[derived, medium confidence]</sub>
> No phase of permanent job loss arrives.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Mid-career office, knowledge and professional workers*: *unchanged* |
| Best off | *Older workers and retirees* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### Time for what matters

**What.**

*Working time and rest look much as now. The article says nothing on hours, leisure or community.* <sub>[assumed, low confidence]</sub>
> Employment and hours hold steady; no mechanism changes time use.

**Why.**

*Labour stays scarce and in demand, so work keeps its place in people's time.* <sub>[derived, medium confidence]</sub>
> Scarce labour sustains employment at normal hours.

**Who.**

***Young people entering work:** Little change.* <sub>[assumed, low confidence]</sub>
> No mechanism alters their hours.

***Mid-career office, knowledge and professional workers:** Retraining and job moves take time; otherwise little change.* <sub>[assumed, low confidence]</sub>
> Displacement brings transition time costs.

***Manual, trades, in-person service and care workers:** Little change.* <sub>[assumed, low confidence]</sub>
> No mechanism alters their hours.

***Low-income households and those who rely on benefits:** Little change.* <sub>[assumed, low confidence]</sub>
> No mechanism alters their hours.

***Older workers and retirees:** Little change.* <sub>[assumed, low confidence]</sub>
> No mechanism alters their time use.

***Owners of capital, firms and AI:** Little change.* <sub>[assumed, low confidence]</sub>
> No mechanism alters their time use.

**When.**

*No change over the window.* <sub>[derived, low confidence]</sub>
> No phase change in labour demand.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, slight* |
| Best off | *Older workers and retirees* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *falls, slight* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### A say in our future

**What.**

*Democratic voice is unchanged. Political stability is listed as an outcome that differs across scenarios, but nothing here threatens it.* <sub>[assumed, low confidence]</sub>
> Broadly shared gains and scarce labour leave the balance of economic power, and so of voice, as it is.

**Why.**

*Workers keep economic leverage because their labour stays scarce, and no group captures AI's gains.* <sub>[assumed, low confidence]</sub>
> Economic leverage underpins political voice. Adds that assumption.

**Who.**

***Young people entering work:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No shift in power is described.

***Mid-career office, knowledge and professional workers:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No shift in power is described.

***Manual, trades, in-person service and care workers:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No shift in power is described.

***Low-income households and those who rely on benefits:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No shift in power is described.

***Older workers and retirees:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No shift in power is described.

***Owners of capital, firms and AI:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No shift in power is described.

**When.**

*No change over the window.* <sub>[assumed, low confidence]</sub>
> No phase change in economic power.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Mid-career office, knowledge and professional workers*: *unchanged* |
| Best off | *Young people entering work* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### A fair share of progress

**What.**

*AI's gains are shared much as past technology's were: through better jobs, rising pay and cheaper cognitive services.* <sub>[derived, medium confidence]</sub>
> With labour scarce and markets competitive, productivity gains reach households as wages and prices.

**Why.**

*Reallocation to more productive jobs passes productivity gains to workers rather than leaving them with AI's owners.* <sub>[derived, medium confidence]</sub>
> Scarce labour captures a stable share of rising output.

**Who.**

***Young people entering work:** Gain most: they build careers in the new, more productive jobs.* <sub>[assumed, low confidence]</sub>
> As in effort, entrants avoid displacement costs. Assumed.

***Mid-career office, knowledge and professional workers:** Gain overall, net of transition costs.* <sub>[derived, low confidence]</sub>
> New jobs are more productive on average.

***Manual, trades, in-person service and care workers:** Gain through rising wages and cheaper services.* <sub>[derived, low confidence]</sub>
> General wage growth.

***Low-income households and those who rely on benefits:** Gain a little through wages and cheaper services.* <sub>[derived, low confidence]</sub>
> General wage growth and slight price falls.

***Older workers and retirees:** Gain mainly as consumers, since gains flow through wages.* <sub>[assumed, low confidence]</sub>
> Retirees do not share in wage growth. Adds the assumption that pensions track prices.

***Owners of capital, firms and AI:** Normal returns; their share of gains does not rise.* <sub>[assumed, low confidence]</sub>
> Labour share is stable.

**When.**

*Gains accrue steadily across the window.* <sub>[derived, medium confidence]</sub>
> Trend growth with no turning point.

| | |
| --- | --- |
| Typical household | *rises, moderate* |
| Worst off | *Older workers and retirees*: *rises, slight* |
| Best off | *Young people entering work* |
| Gap | *unchanged* |
| Young people entering work | *rises, moderate* |
| Mid-career office, knowledge and professional workers | *rises, slight* |
| Manual, trades, in-person service and care workers | *rises, moderate* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | *rises, moderate* |

## What it depends on

The scenario holds only if the human brain's capacity for complex tasks is unbounded. If it is finite, the world moves to the AGI scenarios, in 20 years or in five. <sub>[p. 32]</sub>

Frictions could slow AI rollout: organisational frictions, regulation, capital constraints such as chip bottlenecks, and societal choices. Society may keep humans in roles such as priests and judges. <sub>[p. 33]</sub>

Policymakers can tell which scenario is unfolding from benchmarks, AI investment, adoption, and productivity and labour-market data. <sub>[p. 33]</sub>

## Other dynamics

*The article notes uncertainty about the ratio of benefit to harm from AI, but this scenario raises no safety, geopolitical or information-ecosystem issues.* <sub>[derived, medium confidence]</sub>
> Scenario I is defined only by its labour-market mechanism; nothing else is described.

## Key figures

Each scenario has a greater than 10 percent probability in the author's estimate. Training compute for frontier AI doubled every six months over the past decade. <sub>[p. 32; p. 31]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Author's probability for each scenario | >10 | percent | 2023 | p. 32 |
| Doubling time of frontier AI training compute | 6 | months | 2023 | p. 31 |
