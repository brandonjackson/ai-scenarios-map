# SI-Driven Expansion with Labour Disruption: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: the US economy at the time of the speech (November 2026), growing at its long-run average rate near full employment. Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full text of Chairman Warsh's opening remarks of 16 November 2026 (31 paragraphs and six footnotes). The scenario itself is three sentences in one paragraph; everything else is shared framing. Locators are paragraph numbers, counting 'Mary, thank you, and welcome.' as para. 1.

| Value | |
| --- | --- |
| read | full |

### set

The scenario is one of three that Federal Reserve Board staff generated with stylized models; the siblings are a shared-gains case and a disappointment case. <sub>[para. 24]</sub>

It is introduced as a less positive outcome than the shared-gains case. <sub>[para. 27]</sub>

| Value | |
| --- | --- |
| siblings | fed-shared-gains (broadly shared SI gains at full employment); fed-disappoint (SI investment bust, slowdown and recovery without productivity gains) |

### framing

The scenarios are offered as illustrations, not forecasts. <sub>[para. 25]</sub>

Their purpose is contingency planning for the Fed. <sub>[para. 19]</sub>

| Value | |
| --- | --- |
| framing | planning-scenario |

### authors likelihood

No likelihood is given; the speaker says the most accurate outcome is probably none of the three. <sub>[para. 25]</sub>

| Value | |
| --- | --- |
| stated | not-stated |

### geography

The scenarios concern the United States economy. <sub>[para. 17]</sub>

| Value | |
| --- | --- |
| scope | country |
| place | United States |

## Timeline

### horizon

The scenarios cover the next several years from late 2026. <sub>[para. 24]</sub>

| Value | |
| --- | --- |
| kind | *path* |
| window | over the next several years from November 2026 |
| precision | approximate |

### events

An SI-driven expansion brings substantial labour market disruption as some jobs are displaced rather than complemented. <sub>[para. 27]</sub>

*No phases or dates are given. We read the path as growth and displacement running together, with unemployment staying above full employment while frictions slow re-employment; the source does not say whether it comes back down.* <sub>[derived, medium confidence]</sub>
> Frictions delay matching displaced workers to new jobs; the source gives no recovery.

## The premise

### summary

Growth still rises above its long-term average. <sub>[para. 27]</sub>

*It is a boom with a jobs shock: output grows faster than trend while displaced workers struggle to find new work, so the gains go less to labour than in the shared-gains case.* <sub>[derived, high confidence]</sub>
> Combines the stated growth, displacement and higher unemployment; the contrast with the shared-gains sibling defines it.

### capabilities

In the shared framing, SI already gives people genius-level knowledge on demand. <sub>[para. 9]</sub>

Machines may exceed human knowledge, but the speaker holds they cannot replace human judgment. <sub>[para. 16]</sub>

The speaker says human minds and hands cannot be replaced, though this scenario has widespread automation. <sub>[para. 16]</sub>

*The automation is mainly of knowledge work: the framing stresses genius-level knowledge and never mentions robots, so physical automation is limited to some tasks.* <sub>[assumed, low confidence]</sub>
> SI's stated strength is knowledge; we assume robotics is a secondary channel, partly offsetting the framing's claim about hands against the scenario's widespread automation.

| Value | |
| --- | --- |
| cognitive | beyond-human |
| physical | *some-tasks* |

### adoption

The framing assumes widespread adoption. <sub>[para. 21]</sub>

*Adoption is fast: automation is widespread within several years, faster than workers can move.* <sub>[derived, medium confidence]</sub>
> Unemployment rises only if displacement outpaces re-employment, which implies rapid adoption.

| Value | |
| --- | --- |
| pace | *fast* |

### provision

**Undetermined:** The source says nothing about who provides or controls SI. (No provider, market structure or supply constraint is mentioned anywhere in the speech.)

| Value | |
| --- | --- |
| concentration | undetermined (The source is silent on providers and market structure.) |

### policy

The Fed presents itself as neutral on the technology. <sub>[para. 21]</sub>

*The scenario names no policy response to the displacement.* <sub>[derived, medium confidence]</sub>
> The scenario sentences describe outcomes only.

Outside the scenarios, the speaker flags consequences for monetary policy but recommends nothing. <sub>[para. 21]</sub>

| Value | |
| --- | --- |
| stance | *off* |

## How the economy works

### growth

The framing's mechanism is ideas: SI could keep growth well above its long-run average. <sub>[para. 15]</sub>

*Output ends moderately above the old trend; productivity rises because output grows while fewer people work.* <sub>[derived, medium confidence]</sub>
> Above-average growth with lower employment means higher output per worker. The size is our judgement.

| Value | |
| --- | --- |
| gdp | rises, moderate |
| productivity | *rises, moderate* |

### labour

Widespread automation plus labour market frictions push unemployment above full employment. <sub>[para. 27]</sub>

*Some jobs are replaced and others complemented; displaced workers face frictions (skills, place, pay expectations) in moving to new work. The rise in unemployment is cycle-sized rather than unprecedented.* <sub>[assumed, low confidence]</sub>
> 'Some jobs' implies a mix; frictions are named but not specified, so we name typical ones. The size is our judgement from 'substantial disruption'.

*Hours of those still employed are not discussed; we assume they hold steady while total hours fall with employment.* <sub>[assumed, low confidence]</sub>
> Displacement cuts headcount; we add that per-worker hours do not change.

| Value | |
| --- | --- |
| employment | *falls, moderate* |
| unemployment | rises, moderate |
| hours | *falls, slight* |
| mode | *mixed* |

### wages

*Workers whose jobs are complemented see pay rise with productivity; displaced workers lose earnings, and slack holds down pay for those competing with them. The median moves little while the spread widens.* <sub>[assumed, low confidence]</sub>
> Slack weakens bargaining; complementarity raises pay for some. We assume these roughly offset at the median.

*Labour's share of income falls: output rises while employment falls.* <sub>[derived, medium confidence]</sub>
> With output up, employment down and pay at the median flat, more income goes to capital.

| Value | |
| --- | --- |
| median_wage | *mixed, slight* |
| wage_inequality | *rises, moderate* |
| labour_share | *falls, moderate* |

### gains

*Gains go mainly to owners of capital and to workers whose jobs SI complements; displaced workers lose.* <sub>[derived, medium confidence]</sub>
> Falling labour share and displacement; the shared-gains sibling is explicitly the case where gains are shared broadly.

In the sibling, gains are shared broadly across labor and capital. <sub>[para. 26]</sub>

| Value | |
| --- | --- |
| distribution | *mixed* |
| main_winners | *owners of capital and workers complemented by SI* |

### power

The speaker insists humans must remain the deciders. <sub>[para. 16]</sub>

**Undetermined:** Power is not discussed. A shift of income to capital could give owners more influence, but nothing in the source says so. (The source says nothing about political power, and a few years of a falling labour share is too thin a basis to judge state capture.)

| Value | |
| --- | --- |
| state_capture | undetermined (The source is silent on power and politics.) |

### prices

The cost of expert knowledge is falling toward zero. <sub>[para. 9]</sub>

*Automated services get cheaper and slack labour markets restrain price pressure, so the household basket falls slightly in price. Housing and energy are not discussed.* <sub>[assumed, low confidence]</sub>
> Automation lowers costs of knowledge-intensive services; higher unemployment damps demand. We assume other prices follow their usual path.

| Value | |
| --- | --- |
| general_prices | *falls, slight* |
| scarce | undetermined (The source names no scarce resource, asset prices or energy and housing costs for this scenario.) |

### public finances

*Growth lifts corporate and capital tax receipts, but a falling labour share erodes payroll and income tax, and unemployment raises benefit spending. Finances come under some strain; the response is not described.* <sub>[assumed, low confidence]</sub>
> US revenue leans on labour income; unemployment insurance and other transfers rise with joblessness. Public finances are not mentioned in the source.

| Value | |
| --- | --- |
| revenue | *mixed, slight* |
| spending_pressure | *rises, moderate* |
| fiscal_position | *strained* |
| fiscal_response | *unclear* |

### finance

*Markets are not discussed. With growth and profits up, we assume valuations hold and markets stay broadly stable.* <sub>[assumed, low confidence]</sub>
> The crash trigger in the disappointment sibling, returns falling short, is absent here; we assume no other shock.

| Value | |
| --- | --- |
| stability | *stable* |

### international

The speaker asks whether the surge comes sooner and faster in the US than elsewhere, and frames SI as a matter of superpower status. <sub>[para. 22; para. 17]</sub>

**Undetermined:** Trade, capital flows, migration and poorer countries are not discussed for any scenario. (The speech raises international questions but answers none of them within the scenarios.)

### to households

*Jobs are the main channel: displacement and slow re-employment decide who loses. Wages, cheaper knowledge services and capital income come next, the last favouring those with assets.* <sub>[derived, medium confidence]</sub>
> The scenario is defined by unemployment; the labour share shift moves income to capital.

| Value | |
| --- | --- |
| main_channels | *jobs (displacement and unemployment), then wages, capital income and cheaper knowledge services* |

## The social contract

### Effort is rewarded

**What.**

*For many, effort stops paying reliably: some jobs disappear, displaced workers struggle to find new ones, and skills built for automated tasks lose value. Those complemented by SI do well.* <sub>[derived, medium confidence]</sub>
> Displacement plus frictions break the link between past effort and income for those affected.

**Why.**

*Driven by automation replacing some jobs, frictions slowing re-employment and a falling labour share.* <sub>[derived, medium confidence]</sub>
> Points to labour and wages.

**Who.**

***Young people entering work:** Fewer openings in automated knowledge roles make first jobs harder to find; they compete with displaced workers.* <sub>[assumed, low confidence]</sub>
> Firms cut hiring before firing; slack favours experienced applicants. We assume this usual pattern.

***Mid-career office, knowledge and professional workers:** Hit hardest: SI's strength is genius-level knowledge, so knowledge jobs are most exposed, and specialised skills transfer poorly.* <sub>[assumed, low confidence]</sub>
> We assume automation targets the knowledge work that the framing stresses, and that frictions bite hardest on specialised skills.

***Manual, trades, in-person service and care workers:** Least affected: hands-on work is hard to automate, though displaced workers add some competition.* <sub>[assumed, low confidence]</sub>
> Follows the framing's view of hands; we assume some spill-over of job seekers.

***Low-income households and those who rely on benefits:** Slack reduces openings and bargaining power at the bottom.* <sub>[assumed, low confidence]</sub>
> Higher unemployment weakens low-wage labour markets.

***Older workers and retirees:** Older displaced workers face the longest searches and may retire early.* <sub>[assumed, low confidence]</sub>
> We assume the usual pattern that older displaced workers re-employ slowly.

***Owners of capital, firms and AI:** Gain from automation through capital income.* <sub>[derived, medium confidence]</sub>
> Labour share falls, capital share rises.

**When.**

*Worsens as automation spreads and stays poor while frictions last; the source gives no recovery.* <sub>[derived, low confidence]</sub>
> Follows the inferred path.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, moderate* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *widens* |
| Young people entering work | *falls, moderate* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *falls, slight* |
| Owners of capital, firms and AI | *rises, moderate* |

### Affordable essentials

**What.**

*Mixed: knowledge-heavy services get cheaper, but displaced households lose income. Housing, food and energy are not addressed.* <sub>[assumed, low confidence]</sub>
> Price falls help everyone a little; income losses are concentrated.

**Why.**

*Falling knowledge costs set against job and income loss.* <sub>[derived, medium confidence]</sub>
> Points to prices and labour.

**Who.**

***Young people entering work:** Slower starts strain budgets; cheap learning helps.* <sub>[assumed, low confidence]</sub>
> Hiring slowdown versus price channel.

***Mid-career office, knowledge and professional workers:** Displaced professionals lose large incomes against fixed costs such as mortgages; hit hardest.* <sub>[assumed, low confidence]</sub>
> We assume commitments sized to past incomes.

***Manual, trades, in-person service and care workers:** Jobs mostly intact and cheaper services help slightly.* <sub>[assumed, low confidence]</sub>
> Low exposure plus price channel.

***Low-income households and those who rely on benefits:** Gain most from near-free expert help they could not afford before, partly offset by weaker job prospects.* <sub>[assumed, low confidence]</sub>
> A fall to near-zero cost matters most to those priced out; we assume universal access.

***Older workers and retirees:** Retirees' incomes are unaffected; older displaced workers are squeezed.* <sub>[assumed, low confidence]</sub>
> Pensions do not depend on current jobs.

***Owners of capital, firms and AI:** Unaffected.* <sub>[assumed, low confidence]</sub>
> Essentials are a small share of high-wealth budgets.

**When.**

*Pressure on displaced households grows as savings run down over the window.* <sub>[assumed, low confidence]</sub>
> Unemployment lasting several years depletes buffers.

| | |
| --- | --- |
| Typical household | *mixed, slight* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, moderate* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *narrows* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *unchanged* |

### Reliable safety net

**What.**

*The safety net is tested: more people claim unemployment support, and it was built for short spells, not for jobs that do not come back. Its funding comes under some strain.* <sub>[assumed, low confidence]</sub>
> Higher, friction-prolonged unemployment raises claims; we add that US unemployment insurance is time-limited and replaces part of prior pay.

**Why.**

*Rests on higher unemployment and a strained fiscal position with no stated policy response.* <sub>[derived, medium confidence]</sub>
> Points to labour, public finances and policy.

**Who.**

***Young people entering work:** Often lack the work history to qualify for unemployment insurance.* <sub>[assumed, low confidence]</sub>
> We add that eligibility depends on past earnings.

***Mid-career office, knowledge and professional workers:** Benefits replace a small share of high pay and run out before re-employment; hit hardest.* <sub>[assumed, low confidence]</sub>
> Capped, time-limited benefits against long searches.

***Manual, trades, in-person service and care workers:** Rarely need it; unchanged.* <sub>[assumed, low confidence]</sub>
> Low exposure to displacement.

***Low-income households and those who rely on benefits:** Benefits under funding pressure as claims rise.* <sub>[assumed, low confidence]</sub>
> Strained finances with more claimants.

***Older workers and retirees:** Pensions and health cover continue; older displaced workers may lean on early retirement.* <sub>[assumed, low confidence]</sub>
> Retirement programmes are not tied to the displacement.

***Owners of capital, firms and AI:** Do not rely on it.* <sub>[derived, low confidence]</sub>
> Not dependent on public support.

**When.**

*Strain grows as spells lengthen and benefits expire.* <sub>[assumed, low confidence]</sub>
> Time-limited benefits against persistent unemployment.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, moderate* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *widens* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### Time for what matters

**What.**

*The displaced have more time but not by choice, with lost income, status and meaning; others work as before.* <sub>[assumed, low confidence]</sub>
> Unemployment frees time involuntarily; we assume hours of those in work hold steady.

**Why.**

*Driven by displacement, not by shorter working weeks.* <sub>[derived, low confidence]</sub>
> Points to labour.

**Who.**

***Young people entering work:** Idle time between failed applications; little gain.* <sub>[assumed, low confidence]</sub>
> Slower hiring.

***Mid-career office, knowledge and professional workers:** Displaced professionals gain time but lose the work that gave them identity; worst off.* <sub>[assumed, low confidence]</sub>
> Involuntary idleness carries a loss of meaning; most exposed group.

***Manual, trades, in-person service and care workers:** Unchanged.* <sub>[assumed, low confidence]</sub>
> Low exposure.

***Low-income households and those who rely on benefits:** Some lose hours as slack spreads.* <sub>[assumed, low confidence]</sub>
> Slack cuts hours at the bottom.

***Older workers and retirees:** Early retirement gives some more time, partly unwanted.* <sub>[assumed, low confidence]</sub>
> Older displaced workers retire early.

***Owners of capital, firms and AI:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

**When.**

*Grows with unemployment across the window.* <sub>[derived, low confidence]</sub>
> Follows the path.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Mid-career office, knowledge and professional workers*: *mixed, moderate* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *unchanged* |
| Young people entering work | *mixed, slight* |
| Mid-career office, knowledge and professional workers | *mixed, moderate* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *mixed, slight* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *unchanged* |

### A say in our future

**What.**

*Political voice is not discussed. Displacement would likely raise pressure for a response, but the source gives no politics, so we assume no change in formal influence.* <sub>[assumed, low confidence]</sub>
> Unemployment usually raises political salience; we add the assumption that institutions and voting power are unchanged within the window.

**Why.**

*No mechanism in the source shifts power; the shift of income to capital is the main latent risk.* <sub>[assumed, low confidence]</sub>
> Points to power and wages.

**Who.**

***Young people entering work:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Mid-career office, knowledge and professional workers:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Manual, trades, in-person service and care workers:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Low-income households and those who rely on benefits:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Older workers and retirees:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Owners of capital, firms and AI:** A larger income share could buy more influence; not described.* <sub>[assumed, low confidence]</sub>
> Rising capital share is the only lever in the scenario.

**When.**

*No change described over the window.* <sub>[assumed, low confidence]</sub>
> Source silent.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | undetermined (The source says nothing about political voice for any group.): undetermined (No worst-off group can be identified.) |
| Best off | undetermined (The source says nothing about political voice for any group.) |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | undetermined (Whether a larger income share becomes political influence is not described.) |

### A fair share of progress

**What.**

*Progress is unevenly shared: the economy grows, but more of the gain goes to capital and complemented workers, while displaced workers lose. Cheap expertise still reaches almost everyone.* <sub>[derived, medium confidence]</sub>
> Combines the falling labour share with the framing's near-free knowledge.

**Why.**

*Driven by the fall in labour's share and the concentration of losses on displaced workers.* <sub>[derived, medium confidence]</sub>
> Points to gains and wages.

**Who.**

***Young people entering work:** Get cheap expertise but a weaker start in work; little net share.* <sub>[assumed, low confidence]</sub>
> Access channel against labour market channel.

***Mid-career office, knowledge and professional workers:** Split: the complemented gain, the displaced lose most of all groups.* <sub>[assumed, low confidence]</sub>
> Most exposed to knowledge automation.

***Manual, trades, in-person service and care workers:** Keep jobs and gain cheaper services; a small share.* <sub>[assumed, low confidence]</sub>
> Low exposure plus price channel.

***Low-income households and those who rely on benefits:** Gain access to near-free expertise but little income share.* <sub>[assumed, low confidence]</sub>
> Access channel only.

***Older workers and retirees:** Retirees with pensions invested in capital share in rising profits; gain most among non-owners.* <sub>[assumed, low confidence]</sub>
> We assume retirement savings are partly in equities that gain from a rising capital share.

***Owners of capital, firms and AI:** Capture a growing share of the gains.* <sub>[derived, medium confidence]</sub>
> Labour share falls.

**When.**

*The split widens as automation spreads over the window.* <sub>[derived, low confidence]</sub>
> Follows the path.

| | |
| --- | --- |
| Typical household | *mixed, slight* |
| Worst off | *Mid-career office, knowledge and professional workers*: *mixed, moderate* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *mixed, slight* |
| Mid-career office, knowledge and professional workers | *mixed, moderate* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | *rises, moderate* |

## What it depends on

The outcome depends on how SI progresses; the speaker lists magnitude, scope and timing as the open questions. <sub>[para. 23]</sub>

*It rests on SI replacing rather than complementing some jobs and on frictions slowing re-employment. If SI mainly complemented work, it would tip into the shared-gains sibling; if returns fell short of the investment, into the disappointment sibling.* <sub>[derived, high confidence]</sub>
> The siblings differ on exactly these mechanisms.

## Other dynamics

The speaker warns that SI also empowers bad actors and puts critical infrastructure at risk. <sub>[para. 20]</sub>

He asks whether adversaries will race to deploy SI against the US economy. <sub>[para. 22]</sub>

## Key figures

The source gives no figures for this scenario; the only numbers in the speech concern past research effort. <sub>[para. 12]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
