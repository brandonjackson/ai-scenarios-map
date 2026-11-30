# Broadly Shared SI Gains: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: the US economy at the time of the speech (November 2026), growing at its long-run average rate near full employment. Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full text of Chairman Warsh's opening remarks of 16 November 2026 (31 paragraphs and six footnotes). The scenario itself is two sentences in one paragraph; everything else is shared framing. Locators are paragraph numbers, counting 'Mary, thank you, and welcome.' as para. 1.

| Value | |
| --- | --- |
| read | full |

### set

The scenario is one of three that Federal Reserve Board staff generated with stylized models; the siblings are a displacement case and a disappointment case. <sub>[para. 24]</sub>

It is presented as the optimistic end of the range. <sub>[para. 27]</sub>

| Value | |
| --- | --- |
| siblings | fed-displacement (SI growth with job displacement and higher unemployment); fed-disappoint (SI investment bust, slowdown and recovery without productivity gains) |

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

The scenario is about the United States economy. <sub>[para. 26]</sub>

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

Growth runs above its long-run average persistently, not in a single burst. <sub>[para. 26]</sub>

*No phases or dates are given. We read the path as steady: output pulls further above the old trend each year while employment holds near full.* <sub>[derived, medium confidence]</sub>
> Persistent above-average growth compounds, so the level gap widens over the window; full employment is stated as a continuing condition.

## The premise

### summary

Super intelligence raises productivity, and the gains are shared broadly between workers and owners of capital. <sub>[para. 26]</sub>

*It is a growth boom without a jobs shock: the economy grows faster than its old trend and people stay in work. The source gives no further detail.* <sub>[derived, high confidence]</sub>
> Combines the stated productivity gain, above-average growth and near full employment.

### capabilities

In the shared framing, SI already gives people genius-level knowledge on demand. <sub>[para. 9]</sub>

Machines may exceed human knowledge, but the speaker holds they cannot replace human judgment. <sub>[para. 16]</sub>

SI could speed up the generation of new ideas itself. <sub>[para. 15]</sub>

*Physical capability is not discussed. The speaker's claim that human hands cannot be replaced suggests robotics plays little part.* <sub>[assumed, low confidence]</sub>
> The only reference to physical work asserts its irreplaceability; we assume robotics is not a driver in this scenario.

The speaker says human minds and hands cannot be replaced. <sub>[para. 16]</sub>

| Value | |
| --- | --- |
| cognitive | beyond-human |
| physical | *little* |

### adoption

The framing assumes widespread adoption. <sub>[para. 21]</sub>

*Adoption is fast enough to lift growth within several years.* <sub>[derived, medium confidence]</sub>
> Growth above trend within the window requires adoption broad enough to move aggregate productivity in a few years.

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

*The scenario names no policy. Broad sharing of gains happens without any stated intervention.* <sub>[derived, medium confidence]</sub>
> The scenario sentence describes outcomes only; nothing ties them to government action.

Outside the scenarios, the speaker flags consequences for monetary policy but recommends nothing. <sub>[para. 21]</sub>

| Value | |
| --- | --- |
| stance | *off* |

## How the economy works

### growth

The framing's mechanism is ideas: SI could keep growth well above its long-run average. <sub>[para. 15]</sub>

*Over several years of above-trend growth the level of real GDP ends moderately above the old trend; gains show up across the economy rather than in one sector.* <sub>[assumed, medium confidence]</sub>
> Above-average growth compounding for several years gives a level gap of a few per cent; nonrival ideas spread across industries. The size is our judgement.

| Value | |
| --- | --- |
| gdp | rises, moderate |
| productivity | rises, moderate |

### labour

Employment stays close to full. <sub>[para. 26]</sub>

*The sibling is defined by jobs being displaced rather than complemented; here, by contrast, SI mostly complements work.* <sub>[derived, medium confidence]</sub>
> The displacement sibling is the case where jobs are displaced rather than complemented, so this one is the complementing case.

The sibling scenario describes jobs displaced rather than complemented. <sub>[para. 27]</sub>

*Hours are not mentioned; we assume they hold steady, with gains taken as pay rather than shorter weeks.* <sub>[assumed, low confidence]</sub>
> We add the assumption that US working hours follow their past pattern over a few years.

| Value | |
| --- | --- |
| employment | unchanged |
| unemployment | unchanged |
| hours | *unchanged* |
| mode | *mostly-augmentation* |

### wages

*With gains shared across labor and capital and the labour market tight, real wages rise roughly with productivity and labour's share holds.* <sub>[derived, medium confidence]</sub>
> Broad sharing between labor and capital implies neither share shrinks much; full employment keeps bargaining power.

*The pay gap between high and low earners may narrow a little as cheap expert knowledge erodes the premium on specialised expertise, though the source does not say so.* <sub>[assumed, low confidence]</sub>
> We assume that democratised specialist knowledge lowers the scarcity rent on credentials; the speaker raises this only as a question.

The speaker asks whether democratised specialist knowledge will raise living standards. <sub>[para. 22]</sub>

| Value | |
| --- | --- |
| median_wage | *rises, moderate* |
| wage_inequality | *falls, slight* |
| labour_share | *unchanged* |

### gains

*Both workers and owners of capital capture the gains; no sector or region is singled out.* <sub>[derived, high confidence]</sub>
> Restates the scenario's broad sharing; the source names no sectors or regions.

| Value | |
| --- | --- |
| distribution | broad |
| main_winners | workers and owners of capital alike |

### power

The speaker insists humans must remain the deciders. <sub>[para. 16]</sub>

*Power is not discussed. With gains broadly shared, we assume no shift of power toward AI owners and no loss of state capacity.* <sub>[assumed, low confidence]</sub>
> Broad sharing gives AI owners no outsized income to convert into political influence; we add the assumption that institutions carry on as before.

| Value | |
| --- | --- |
| state_capture | *none* |

### prices

The cost of expert knowledge is falling toward zero. <sub>[para. 9]</sub>

*Advice, information and education services get cheaper; the overall household basket falls slightly against incomes. Housing and energy are not discussed.* <sub>[assumed, low confidence]</sub>
> Near-free knowledge cuts the price of knowledge-intensive services; we assume other prices follow their usual path, so the effect on the whole basket is slight.

| Value | |
| --- | --- |
| general_prices | *falls, slight* |
| scarce | undetermined (The source names no scarce resource, asset prices or energy and housing costs for this scenario.) |

### public finances

*Faster growth with full employment widens the tax base and keeps benefit claims low, so public finances strengthen without new action.* <sub>[derived, medium confidence]</sub>
> Revenue tracks output and wages; unemployment spending stays low at full employment. Public finances are not mentioned in the source.

| Value | |
| --- | --- |
| revenue | *rises, moderate* |
| spending_pressure | *unchanged* |
| fiscal_position | *stronger* |
| fiscal_response | *none-needed* |

### finance

*Markets are not discussed for this scenario. Because returns materialise, we assume valuations are borne out and markets stay stable, unlike the disappointment sibling.* <sub>[assumed, low confidence]</sub>
> The sibling's crash comes from expected returns turning down; here productivity gains arrive, so that trigger is absent. We assume no other shock.

In the disappointment sibling, expected returns turn down and equity valuations fall. <sub>[para. 28]</sub>

| Value | |
| --- | --- |
| stability | *stable* |

### international

The speaker asks whether the surge comes sooner and faster in the US than elsewhere, and frames SI as a matter of superpower status. <sub>[para. 22; para. 17]</sub>

The source asserts that the US is leading. <sub>[para. 10]</sub>

**Undetermined:** Trade, capital flows, migration and poorer countries are not discussed for any scenario. (The speech raises international questions but answers none of them within the scenarios.)

### to households

*Households gain mainly through secure jobs and rising real pay, then through cheaper expert knowledge and, for those with savings, capital income.* <sub>[derived, medium confidence]</sub>
> Full employment and labor's share of gains make jobs and wages the main channels; near-free knowledge and capital's share are secondary.

| Value | |
| --- | --- |
| main_channels | *jobs and wages, then cheaper knowledge services and capital income* |

## The social contract

### Effort is rewarded

**What.**

*Work stays central and pays better: jobs are easy to find and real pay rises with productivity.* <sub>[derived, medium confidence]</sub>
> Follows from full employment and labor sharing in the gains.

**Why.**

*SI complements rather than displaces work, the labour market stays tight, and gains are split between labor and capital.* <sub>[derived, medium confidence]</sub>
> Points to the labour and wages mechanisms.

**Who.**

***Young people entering work:** A tight market and genius-level help on demand make it easier to start and learn skilled work; they gain most.* <sub>[assumed, low confidence]</sub>
> We assume on-demand expertise shortens the time to become productive, which matters most to newcomers.

***Mid-career office, knowledge and professional workers:** Keep their jobs and gain from complementarity, but their specialist premium erodes, so they gain least.* <sub>[assumed, low confidence]</sub>
> We assume democratised knowledge cuts the scarcity value of credentials.

***Manual, trades, in-person service and care workers:** Steady demand at full employment lifts their pay with the general rise.* <sub>[derived, low confidence]</sub>
> A tight labour market spreads wage gains to non-automated work.

***Low-income households and those who rely on benefits:** Full employment draws more people into work and lifts pay at the bottom.* <sub>[assumed, low confidence]</sub>
> Tight labour markets historically raise low-end pay and participation; we assume this holds.

***Older workers and retirees:** Older workers keep jobs; their experience is complemented rather than replaced.* <sub>[derived, low confidence]</sub>
> No displacement in this scenario.

***Owners of capital, firms and AI:** Share in the gains through capital income rather than effort.* <sub>[derived, medium confidence]</sub>
> Owners of capital share the gains by the scenario's terms.

**When.**

*Improves steadily across the window as growth stays above trend.* <sub>[derived, medium confidence]</sub>
> Persistent growth implies gradual, cumulative improvement.

| | |
| --- | --- |
| Typical household | *rises, moderate* |
| Worst off | *Mid-career office, knowledge and professional workers*: *rises, slight* |
| Best off | *Young people entering work* |
| Gap | *narrows* |
| Young people entering work | *rises, moderate* |
| Mid-career office, knowledge and professional workers | *rises, slight* |
| Manual, trades, in-person service and care workers | *rises, moderate* |
| Low-income households and those who rely on benefits | *rises, moderate* |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | *rises, moderate* |

### Affordable essentials

**What.**

*Essentials get somewhat easier to afford: incomes rise and knowledge-heavy services such as advice and learning get cheaper. Housing, food and energy are not addressed.* <sub>[assumed, low confidence]</sub>
> Rising real pay plus falling knowledge costs; the source is silent on other essentials, so we assume they track incomes.

**Why.**

*Driven by rising real wages and the near-zero marginal cost of expert knowledge.* <sub>[derived, medium confidence]</sub>
> Points to wages and prices.

**Who.**

***Young people entering work:** Higher pay and cheap learning help; housing costs unknown.* <sub>[assumed, low confidence]</sub>
> Wage and knowledge-price channels.

***Mid-career office, knowledge and professional workers:** Already afforded expert services, so cheaper knowledge helps them less.* <sub>[assumed, low confidence]</sub>
> The saving from cheap advice is smaller for those who already bought it easily.

***Manual, trades, in-person service and care workers:** Rising pay and cheaper advice both help.* <sub>[assumed, low confidence]</sub>
> Wage and price channels.

***Low-income households and those who rely on benefits:** Gain most: expert help they could not afford, in legal, health or education matters, becomes nearly free.* <sub>[assumed, low confidence]</sub>
> A fall to near-zero cost matters most to those previously priced out; we assume access is universal.

***Older workers and retirees:** Retirees on fixed incomes see little wage gain; cheaper advice helps a little.* <sub>[assumed, low confidence]</sub>
> Pension income does not track wages fully; we assume no indexation change.

***Owners of capital, firms and AI:** Essentials were already within reach; little change.* <sub>[assumed, low confidence]</sub>
> Essentials are a small share of high-wealth budgets.

**When.**

*Knowledge costs fall early (already under way in the framing); income gains build over the window.* <sub>[derived, low confidence]</sub>
> The framing describes falling costs as current; wage gains compound with growth.

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Older workers and retirees*: *rises, slight* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *narrows* |
| Young people entering work | *rises, slight* |
| Mid-career office, knowledge and professional workers | *rises, slight* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *rises, moderate* |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | *unchanged* |

### Reliable safety net

**What.**

*The safety net is not tested: few people lose jobs, and stronger public finances make it easier to fund. No change to it is described.* <sub>[derived, medium confidence]</sub>
> Full employment keeps claims low and revenue rises; the source describes no policy change.

**Why.**

*Rests on full employment and a stronger fiscal position.* <sub>[derived, medium confidence]</sub>
> Points to labour and public finances.

**Who.**

***Young people entering work:** Rarely need it; unchanged.* <sub>[derived, low confidence]</sub>
> Low unemployment.

***Mid-career office, knowledge and professional workers:** Rarely need it; unchanged.* <sub>[derived, low confidence]</sub>
> Low unemployment.

***Manual, trades, in-person service and care workers:** Rarely need it; unchanged.* <sub>[derived, low confidence]</sub>
> Low unemployment.

***Low-income households and those who rely on benefits:** Benefits keep their current form; funding is more secure.* <sub>[derived, low confidence]</sub>
> No policy change, stronger finances.

***Older workers and retirees:** Pensions and health cover are easier to fund as the tax base grows.* <sub>[derived, low confidence]</sub>
> Revenue rises with growth.

***Owners of capital, firms and AI:** Do not rely on it; unchanged.* <sub>[derived, low confidence]</sub>
> Not dependent on public support.

**When.**

*Funding pressure eases gradually as revenue grows over the window.* <sub>[derived, low confidence]</sub>
> Revenue follows cumulative growth.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | undetermined (No group is under strain and no change to the safety net is described.): undetermined (No worst-off group can be identified.) |
| Best off | undetermined (No group is singled out; differences are too small to rank.) |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### Time for what matters

**What.**

*Little changes: people keep working similar hours and take gains as pay.* <sub>[assumed, low confidence]</sub>
> Hours are assumed steady; nothing in the source points to shorter working time.

**Why.**

*A tight labour market and rising pay give no push toward shorter hours within several years.* <sub>[assumed, low confidence]</sub>
> Points to labour; we assume hours respond slowly to income.

**Who.**

***Young people entering work:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No hours change assumed.

***Mid-career office, knowledge and professional workers:** Unchanged; SI help may save some time on tasks, absorbed by more output.* <sub>[assumed, low confidence]</sub>
> Augmentation raises output per hour rather than cutting hours.

***Manual, trades, in-person service and care workers:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No hours change assumed.

***Low-income households and those who rely on benefits:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No hours change assumed.

***Older workers and retirees:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No hours change assumed.

***Owners of capital, firms and AI:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No hours change assumed.

**When.**

*No change over the window.* <sub>[assumed, low confidence]</sub>
> Follows from steady hours.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | undetermined (No group's time changes in a way the source or a mechanism identifies.): undetermined (No worst-off group can be identified.) |
| Best off | undetermined (No group's time changes in a way the source or a mechanism identifies.) |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### A say in our future

**What.**

*Democratic voice is not discussed. With gains broadly shared and humans kept as deciders, we assume people keep the influence they have now.* <sub>[assumed, low confidence]</sub>
> No concentration of gains to translate into political power; we add the assumption that institutions are unchanged.

**Why.**

*Rests on the absence of state capture when gains are broadly shared.* <sub>[assumed, low confidence]</sub>
> Points to power.

**Who.**

***Young people entering work:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism shifts voice.

***Mid-career office, knowledge and professional workers:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism shifts voice.

***Manual, trades, in-person service and care workers:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism shifts voice.

***Low-income households and those who rely on benefits:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism shifts voice.

***Older workers and retirees:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism shifts voice.

***Owners of capital, firms and AI:** Unchanged; their share of gains does not outgrow labor's.* <sub>[assumed, low confidence]</sub>
> Broad sharing limits outsized economic power.

**When.**

*No change over the window.* <sub>[assumed, low confidence]</sub>
> Follows from unchanged power.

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
| Owners of capital, firms and AI | *unchanged* |

### A fair share of progress

**What.**

*Progress is widely shared: income gains go to labor and capital, and expert knowledge becomes available to almost everyone.* <sub>[derived, medium confidence]</sub>
> Combines the scenario's broad sharing with the framing's near-free knowledge.

**Why.**

*Gains reach households through both wages and capital income, plus direct access to cheap expertise.* <sub>[derived, medium confidence]</sub>
> Points to gains, wages and prices.

**Who.**

***Young people entering work:** Share through rising pay and cheap learning.* <sub>[derived, low confidence]</sub>
> Labor share plus knowledge access.

***Mid-career office, knowledge and professional workers:** Gain most: higher pay plus retirement savings that share capital's gains.* <sub>[assumed, low confidence]</sub>
> We assume professionals hold more savings in equities, so they draw on both labor and capital shares.

***Manual, trades, in-person service and care workers:** Share through pay; little capital income.* <sub>[assumed, low confidence]</sub>
> Labor share only; we assume modest savings.

***Low-income households and those who rely on benefits:** Those outside work hold neither labor nor capital; they gain mainly through cheap knowledge, so least.* <sub>[derived, low confidence]</sub>
> The scenario names labor and capital as the sharing channels; those with neither get only the access channel.

***Older workers and retirees:** Share through savings and pensions invested in capital.* <sub>[assumed, low confidence]</sub>
> We assume retirees hold capital through pensions.

***Owners of capital, firms and AI:** Share broadly, as the scenario states.* <sub>[derived, medium confidence]</sub>
> Restates the scenario.

**When.**

*Access to knowledge spreads early; income gains accumulate over the window.* <sub>[derived, low confidence]</sub>
> Knowledge costs are already falling; growth compounds.

| | |
| --- | --- |
| Typical household | rises, moderate |
| Worst off | *Low-income households and those who rely on benefits*: *rises, slight* |
| Best off | *Mid-career office, knowledge and professional workers* |
| Gap | *unchanged* |
| Young people entering work | *rises, moderate* |
| Mid-career office, knowledge and professional workers | *rises, moderate* |
| Manual, trades, in-person service and care workers | *rises, moderate* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | *rises, moderate* |

## What it depends on

The outcome depends on how SI progresses; the speaker lists magnitude, scope and timing as the open questions. <sub>[para. 23]</sub>

*It tips into the displacement sibling if SI replaces rather than complements jobs and labour market frictions slow re-employment, and into the disappointment sibling if returns fall short of the investment made.* <sub>[derived, high confidence]</sub>
> The siblings are defined by exactly these differences.

## Other dynamics

The speaker warns that SI also empowers bad actors and puts critical infrastructure at risk. <sub>[para. 20]</sub>

He asks whether adversaries will race to deploy SI against the US economy. <sub>[para. 22]</sub>

## Key figures

The source gives no figures for this scenario; the only numbers in the speech concern past research effort. <sub>[para. 12]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
