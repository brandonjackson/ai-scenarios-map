# Baseline Economy: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-29, methods: reasoning-v1). Do not edit.*

Changes are against: the US economy at the time of writing (June 2026). Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full text of Anthropic's Economic Policy Framework (June 2026, 14 printed pages). Tier 1 is described on p. 7, with its recommended interventions on pp. 8–10; the shared framing on pp. 1–7 was read in full. Locators are printed page numbers. The cited studies in the footnotes were not read.

| Value | |
| --- | --- |
| read | full |

### set

The framework anchors its US policy recommendations on three possible scenarios, tiered by the severity of AI-driven labour-market disruption, with the unemployment rate as the primary trigger. <sub>[p. 6]</sub>

The siblings are Tier 2, recession-level disruption at about 10% unemployment, and Tier 3, transformative disruption with unemployment above historical peaks. <sub>[p. 10; p. 12]</sub>

| Value | |
| --- | --- |
| siblings | anthropic-epf-tier2 (recession-level, ~10% unemployment); anthropic-epf-tier3 (transformative, unemployment above historical peaks) |

### framing

The tiers are presented as scenarios to prepare for, not forecasts: the authors cannot know which will unfold. <sub>[p. 6]</sub>

The document is a US policy framework organised by how severe the impact on jobs turns out to be; each scenario is a short sketch that organises a set of recommendations. <sub>[p. 3]</sub>

| Value | |
| --- | --- |
| framing | planning-scenario |

### authors likelihood

No likelihood is given for any tier; the authors say they cannot forecast AI capabilities even a few years ahead. <sub>[p. 3]</sub>

| Value | |
| --- | --- |
| stated | not-stated |

### geography

The framework is about the United States, though the authors intend its principles to be global. <sub>[p. 4]</sub>

| Value | |
| --- | --- |
| scope | country |
| place | United States |

## Timeline

### horizon

The recommendations are calibrated to the diffusion of AI capabilities that exist today or arrive within about a year; the tiers themselves carry no dates. <sub>[p. 3]</sub>

*Each tier is a picture of a labour-market state the US could be in, defined by its unemployment rate, not a dated path.* <sub>[derived, high confidence]</sub>
> The tiers are defined by unemployment levels and carry no dates or sequence of events within them.

| Value | |
| --- | --- |
| kind | *snapshot* |
| window | *an undated state of the US labour market as today's AI diffuses* |
| precision | *undated* |

### events

The tiers are ordered: each buys time to adapt and to judge whether the next tier's interventions are needed. <sub>[p. 4]</sub>

Disruption may be a temporary shock after which the labour market re-stabilises, or an enduring restructuring with persistently lower demand for human labour. <sub>[p. 7]</sub>

## The premise

### summary

Unemployment stays around 5% and the headline numbers look normal, but underneath the labour market churns faster than workers can adapt. <sub>[p. 7]</sub>

AI automates tasks across many occupations at once, steadily compressing the value of skills workers spent years acquiring. <sub>[p. 7]</sub>

The authors' aim for this tier is to prepare for disruption and make sure families share in AI's upside. <sub>[p. 7]</sub>

### capabilities

*AI is broad assistance: it automates tasks across occupations but does not yet replace whole jobs at a scale that raises unemployment.* <sub>[derived, medium confidence]</sub>
> Task automation across occupations coexists with normal headline unemployment, so AI takes over tasks within jobs rather than entire jobs.

*The source says nothing about robotics; we assume physical work is little affected at this tier.* <sub>[assumed, medium confidence]</sub>
> Adds the assumption that today's AI, which the framework is calibrated to, does little physical work.

| Value | |
| --- | --- |
| cognitive | *broad-assistance* |
| physical | *little* |

### adoption

Adoption is still at an early stage. <sub>[p. 1]</sub>

*Adoption spreads steadily across occupations: fast enough to cause churn, not fast enough to raise unemployment.* <sub>[derived, medium confidence]</sub>
> Churn faster than workers adapt, with unemployment unchanged, implies steady rather than abrupt diffusion.

| Value | |
| --- | --- |
| pace | *gradual* |

### provision

Firms adopting AI choose whether to produce the same output with fewer people or more output with the same people. <sub>[p. 3]</sub>

*The source does not describe AI supply; we assume a few frontier labs, Anthropic among them, provide the models.* <sub>[assumed, low confidence]</sub>
> Adds an assumption about market structure; the source refers only to 'AI labs' and 'AI companies'.

| Value | |
| --- | --- |
| concentration | *few-providers* |

### policy

One relevant policy already exists: the federal government has created capital accounts seeded at birth. <sub>[p. 8]</sub>

The authors recommend universal pre-distributive capital accounts, funded partly with equity in AI companies, extended first to young adults and workers in the most exposed occupations. <sub>[p. 8]</sub>

They also recommend wage insurance, retention tax credits and employer-connected sectoral training grants. <sub>[p. 9; p. 10]</sub>

The authors say the capital accounts do not cushion near-term displacement; they must start before disruption is visible. <sub>[p. 8]</sub>

*Tier 1's conditions arise without new policy; the recommendations prepare for worse tiers rather than produce this one.* <sub>[derived, high confidence]</sub>
> The tier is defined by labour-market conditions, and the recommended measures are framed as preparation, not as causes of those conditions.

| Value | |
| --- | --- |
| stance | *off* |

## How the economy works

### growth

AI is already fuelling growth. <sub>[p. 8]</sub>

Economists' models range from modest productivity-driven growth to output doubling while wages collapse. <sub>[p. 1]</sub>

*With employment steady and tasks automated, output and productivity rise slightly above trend, mostly in firms in exposed occupations.* <sub>[derived, medium confidence]</sub>
> Automating tasks while keeping employment near normal raises output per worker; the scale is the modest end of the range the authors cite.

| Value | |
| --- | --- |
| gdp | rises, slight |
| productivity | *rises, slight* |

### labour

Entry-level workers in the most AI-exposed US occupations already show weaker employment growth. <sub>[p. 1]</sub>

Disruption can show up as eroding pay, security and job quality while people keep their jobs. <sub>[p. 6]</sub>

*Employment and hours hold roughly steady; the change is in turnover, with more workers moving between jobs, some into lower-paid ones, and fewer entry-level openings in exposed occupations.* <sub>[derived, medium confidence]</sub>
> Churn at unchanged unemployment means more job-to-job moves; compressed skill value means some moves are downward.

*AI both automates tasks and augments workers within jobs; neither dominates at this tier.* <sub>[derived, medium confidence]</sub>
> Firms can use AI for fewer people or more output; with employment steady, both uses are occurring.

| Value | |
| --- | --- |
| employment | *unchanged* |
| unemployment | unchanged · ~5 % unemployment |
| hours | *unchanged* |
| mode | *mixed* |

### wages

*Skill compression lowers the premium on years of experience in exposed occupations, and displaced workers who move to lower-paid jobs take pay cuts.* <sub>[derived, medium confidence]</sub>
> Follows from the stated compression of skill value and from churn into lower-paid work.

*The median wage roughly holds; the gap between high and low earners narrows slightly as experienced professionals' premiums are squeezed, and labour's share edges down as firms substitute AI for some tasks.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that the compressed skills are mostly those that carried high pay premiums, and that some task automation shifts income to capital.

| Value | |
| --- | --- |
| median_wage | *unchanged* |
| wage_inequality | *falls, slight* |
| labour_share | *falls, slight* |

### gains

The authors see the central challenge not as growth but as making sure the gains are widely shared. <sub>[p. 1]</sub>

*Without new policy, gains go mainly to AI providers, adopting firms and their shareholders; consumers gain somewhat from cheaper services, while workers in exposed occupations lose skill value.* <sub>[assumed, medium confidence]</sub>
> Adds the assumption that, absent redistribution, productivity gains from task automation accrue first to the firms that own and deploy AI.

| Value | |
| --- | --- |
| distribution | *mixed* |
| main_winners | *AI providers, adopting firms and their shareholders; consumers modestly* |

### power

Firms, including Anthropic, shape the transition by how they deploy AI; governments are not the only actors whose choices matter. <sub>[p. 3]</sub>

Government statistics do not yet track AI adoption or its labour-market effects fast enough. <sub>[p. 5]</sub>

*The state keeps its capacity to act; its main weakness is seeing the shift in time. The source gives no sign of AI owners shaping the state.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that, at normal unemployment, political institutions are unchanged; the source is silent on capture.

| Value | |
| --- | --- |
| state_capture | *none* |

### prices

*The source does not discuss prices for this tier. We assume the household basket is roughly unchanged: AI cheapens some services, but not enough to move the overall price level.* <sub>[assumed, low confidence]</sub>
> Adds an assumption: at slight productivity gains, the effect on the general price level is small.

About 24% of US workers hold a licence or certification, and licensing raises prices. <sub>[p. 9]</sub>

| Value | |
| --- | --- |
| general_prices | *unchanged* |
| scarce | *none named by the source* |

### public finances

The US may face AI disruption with elevated deficits and recent inflation, limiting fiscal headroom. <sub>[p. 13]</sub>

Many states run unemployment insurance on legacy systems that buckled under pandemic claims. <sub>[p. 6]</sub>

*With unemployment near 5% and slight growth, revenue edges up and spending pressure barely moves; the fiscal position stays as it was, with elevated deficits.* <sub>[derived, medium confidence]</sub>
> Normal unemployment means no surge in claims; slight growth slightly raises tax receipts.

| Value | |
| --- | --- |
| revenue | *rises, slight* |
| spending_pressure | *unchanged* |
| fiscal_position | *unchanged* |
| fiscal_response | *none-needed* |

### finance

*The source is silent on financial markets; we assume they are stable, with AI firms' valuations supported by growth.* <sub>[assumed, low confidence]</sub>
> Adds an assumption: nothing in a 5%-unemployment economy with slight growth points to financial stress.

| Value | |
| --- | --- |
| stability | *stable* |

### international

Only 52% of the world's population is covered by any social protection scheme. <sub>[p. 6]</sub>

The US comes first because Claude is used more there than in any other country. <sub>[p. 4]</sub>

**Undetermined:** The source says nothing about trade, capital flows, migration or gaps between countries. (The framework addresses US domestic policy only.)

### to households

*Households feel Tier 1 mainly through jobs and pay: faster churn, devalued skills and weaker entry-level hiring. Prices, taxes and benefits barely change.* <sub>[derived, medium confidence]</sub>
> The cited changes are all in the labour market; other channels are judged unchanged.

| Value | |
| --- | --- |
| main_channels | *jobs (churn, entry-level hiring) and wages (skill premiums)* |

## The social contract

### Effort is rewarded

**What.**

*Work stays available, but years of skill-building pay off less, and young people find fewer entry-level openings in exposed occupations.* <sub>[derived, medium confidence]</sub>
> Restates the cited skill compression and weaker entry-level hiring as households experience them.

**Why.**

*Task automation compresses skill premiums, and churn moves some workers into lower-paid jobs.* <sub>[derived, medium confidence]</sub>
> Points to the wage and labour mechanisms.

**Who.**

***Young people entering work:** The first rung is harder to reach: hiring into AI-exposed entry-level roles is weaker.* <sub>[derived, medium confidence]</sub>
> Follows from the cited weaker entry-level employment growth.

***Mid-career office, knowledge and professional workers:** Hit hardest: experience and credentials built over years are worth less as AI does more of their tasks.* <sub>[derived, medium confidence]</sub>
> Skill compression bites most where accumulated skills carried the largest premium.

***Manual, trades, in-person service and care workers:** Little changed; their tasks are less exposed at this tier.* <sub>[assumed, medium confidence]</sub>
> Adds the assumption that physical and in-person tasks are little automated.

***Low-income households and those who rely on benefits:** Little changed directly; a few displaced from exposed jobs slip into lower-paid work.* <sub>[assumed, low confidence]</sub>
> Churn into lower-paid jobs touches some households; most low-income work is not the exposed kind.

***Older workers and retirees:** Experienced workers in exposed occupations lose part of their premium; those displaced late find it harder to re-enter on similar terms.* <sub>[derived, medium confidence]</sub>
> Long-acquired skills are the ones being compressed.

***Owners of capital, firms and AI:** Not affected on this promise; returns rise with AI adoption.* <sub>[derived, medium confidence]</sub>
> Owners gain from automation rather than relying on wages.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, moderate* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *narrows* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *falls, slight* |
| Owners of capital, firms and AI | *unchanged* |

### Affordable essentials

**What.**

*The cost of living barely changes: prices are steady and most incomes hold, but workers moved into lower-paid jobs find essentials harder to afford.* <sub>[derived, medium confidence]</sub>
> Combines steady prices with churn into lower pay.

**Why.**

*No mechanism moves essential prices; the only pressure is on the incomes of those displaced or delayed.* <sub>[derived, medium confidence]</sub>
> Points to the price and labour passages.

**Who.**

***Young people entering work:** Weaker entry hiring delays first incomes, putting housing slightly further out of reach.* <sub>[derived, low confidence]</sub>
> Delayed or lower first earnings against unchanged prices.

***Mid-career office, knowledge and professional workers:** Mostly unchanged; those displaced into lower-paid jobs feel a squeeze.* <sub>[derived, low confidence]</sub>
> Pay cuts on re-employment for a minority.

***Manual, trades, in-person service and care workers:** Unchanged.* <sub>[assumed, low confidence]</sub>
> Neither their pay nor prices move.

***Low-income households and those who rely on benefits:** Unchanged: benefits and prices are as before.* <sub>[assumed, low confidence]</sub>
> No change to benefits or prices in this tier.

***Older workers and retirees:** Unchanged for retirees; slightly squeezed for older workers displaced late.* <sub>[assumed, low confidence]</sub>
> Pensions unaffected; late displacement lowers earnings.

***Owners of capital, firms and AI:** Unaffected.* <sub>[derived, medium confidence]</sub>
> Rising returns cover essentials easily.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Young people entering work*: *falls, slight* |
| Best off | *Older workers and retirees* |
| Gap | *unchanged* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### Reliable safety net

**What.**

The unemployment insurance system is not prepared for a large shock. <sub>[p. 6]</sub>

*At about 5% unemployment the net copes, but it does not compensate for devalued skills or lower pay in a new job, and offers nothing to entrants who never held a covered job.* <sub>[assumed, medium confidence]</sub>
> Unemployment insurance replaces lost wages during spells of unemployment only; the losses in this tier come mostly through pay and hiring.

**Why.**

*Claims stay normal, so the net is not tested; its gaps matter because the risks have shifted towards pay and entry rather than job loss.* <sub>[derived, medium confidence]</sub>
> Points to unchanged unemployment and the wage channel.

**Who.**

***Young people entering work:** Most exposed: weaker entry hiring, and no unemployment insurance without a work record.* <sub>[assumed, medium confidence]</sub>
> Insurance eligibility depends on prior covered work.

***Mid-career office, knowledge and professional workers:** Covered if laid off, but nothing offsets lower pay in a new role.* <sub>[derived, medium confidence]</sub>
> Insurance covers unemployment, not downward moves.

***Manual, trades, in-person service and care workers:** Unchanged.* <sub>[assumed, low confidence]</sub>
> Little exposure; the net is as before.

***Low-income households and those who rely on benefits:** Unchanged: existing programmes continue as before.* <sub>[assumed, low confidence]</sub>
> No change in claims or spending.

***Older workers and retirees:** Unchanged: pensions and health cover are unaffected.* <sub>[assumed, medium confidence]</sub>
> No fiscal pressure on old-age programmes in this tier.

***Owners of capital, firms and AI:** Unaffected.* <sub>[derived, medium confidence]</sub>
> Owners do not rely on the safety net.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Young people entering work*: *falls, slight* |
| Best off | *Older workers and retirees* |
| Gap | *unchanged* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### Time for what matters

**What.**

*Hours and leisure are broadly unchanged; churn adds job-search and retraining time, and some insecurity, for those moved on.* <sub>[derived, low confidence]</sub>
> Steady hours with more job-to-job moves.

**Why.**

*Nothing changes working time; the only pressure comes from turnover and eroding job security.* <sub>[derived, low confidence]</sub>
> Points to churn and the erosion of job quality.

**Who.**

***Young people entering work:** Slightly longer searches for a first job.* <sub>[derived, low confidence]</sub>
> Weaker entry hiring.

***Mid-career office, knowledge and professional workers:** Most affected: retraining and job changes eat into time, and security erodes.* <sub>[derived, low confidence]</sub>
> Their skills are compressed fastest, so they change jobs and retrain most.

***Manual, trades, in-person service and care workers:** Unchanged.* <sub>[assumed, low confidence]</sub>
> Little exposure.

***Low-income households and those who rely on benefits:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No change in their work or benefits.

***Older workers and retirees:** Unchanged for retirees; older workers displaced late may retire early.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that late displacement prompts early retirement.

***Owners of capital, firms and AI:** Unchanged.* <sub>[assumed, low confidence]</sub>
> Nothing in the tier touches their time.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, slight* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *unchanged* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *falls, slight* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### A say in our future

**What.**

*Democratic institutions work as before; the main gap is that government cannot yet see AI's labour effects in time to respond.* <sub>[derived, low confidence]</sub>
> The only cited weakness of the state at this tier is measurement.

**Why.**

*The state keeps its capacity, and firms' deployment choices, not politics, set the pace of change.* <sub>[derived, low confidence]</sub>
> Points to the power passages.

**Who.**

***Young people entering work:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No change in institutions.

***Mid-career office, knowledge and professional workers:** Unchanged, though their concerns about skill erosion are slow to show in official data.* <sub>[derived, low confidence]</sub>
> Measurement lags hide churn and skill compression.

***Manual, trades, in-person service and care workers:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No change in institutions.

***Low-income households and those who rely on benefits:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No change in institutions.

***Older workers and retirees:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No change in institutions.

***Owners of capital, firms and AI:** Firms, AI companies among them, shape the transition through deployment choices.* <sub>[derived, medium confidence]</sub>
> Restates the cited role of firms for owners.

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
| Owners of capital, firms and AI | *rises, slight* |

### A fair share of progress

**What.**

*AI fuels growth, but without new mechanisms most households share in it only as consumers; the existing capital accounts reach only children born now.* <sub>[derived, medium confidence]</sub>
> Gains accrue to firms; the only ownership channel in place is accounts seeded at birth.

**Why.**

*Productivity gains go first to AI providers and adopters; consumer gains are small at this scale.* <sub>[derived, medium confidence]</sub>
> Points to the gains and growth passages.

**Who.**

***Young people entering work:** Small consumer gains, offset by weaker entry hiring; no ownership stake yet.* <sub>[derived, low confidence]</sub>
> Capital accounts cover children, not young adults, until expanded.

***Mid-career office, knowledge and professional workers:** Consumer gains offset by the falling value of their skills; little net share.* <sub>[derived, low confidence]</sub>
> They bear the skill compression that produces the gains.

***Manual, trades, in-person service and care workers:** Gain slightly as consumers of cheaper AI services while their jobs are unaffected.* <sub>[assumed, low confidence]</sub>
> Consumer gains without the offsetting skill loss.

***Low-income households and those who rely on benefits:** Slight consumer gains; no ownership stake.* <sub>[assumed, low confidence]</sub>
> Consumer channel only.

***Older workers and retirees:** Retirees with savings in equities gain from rising AI-firm valuations; others gain slightly as consumers.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that many retirees hold equity through pensions.

***Owners of capital, firms and AI:** Gain most: returns to AI providers and adopting firms rise.* <sub>[derived, medium confidence]</sub>
> Gains accrue to capital.

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Mid-career office, knowledge and professional workers*: *unchanged* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *widens* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | *rises, moderate* |

## What it depends on

Tier 1 holds while the economy absorbs the churn; in normal times it is built to absorb disruptions. <sub>[p. 4]</sub>

Adaptation is not automatic; it depends on choices society makes. <sub>[p. 3]</sub>

If disruption outruns adaptation and unemployment reaches about 10%, the world tips into Tier 2. <sub>[p. 10]</sub>

*Whether churn stays churn depends largely on firms: using AI to do more with the same people keeps Tier 1; using it to cut headcount pushes towards Tier 2.* <sub>[derived, medium confidence]</sub>
> Employment holds only while firms' augmenting uses offset their labour-saving ones.

## Other dynamics

Anthropic says it is not seeking job displacement and is working to prevent or minimise it. <sub>[p. 2]</sub>

The authors see dignity in work and want society to keep searching for ways to stay at full employment. <sub>[p. 2]</sub>

**Undetermined:** The source does not discuss AI safety, loss of control, geopolitics, the information ecosystem, health or the environment. (The framework is confined to labour-market and fiscal policy.)

## Key figures

Tier 1 is defined by unemployment of about 5%, with churn. <sub>[p. 7]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Unemployment rate in Tier 1 | ~5 | % |  | p. 7 |
| Share of US workers holding a certification or licence | 24 | % | 2025 | p. 9 |
| Share of world population covered by any social protection scheme | 52 | % |  | p. 6 |
