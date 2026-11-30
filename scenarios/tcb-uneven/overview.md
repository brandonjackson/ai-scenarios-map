# Uneven Disruption: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: the time of writing (United States, 2026). Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the publisher's HTML full text in full: summary, recommendations, introduction, current research, the four impact scenarios, public policy impacts and conclusion. Endnotes skipped; figure images are not in the text. The text is unpaginated, so locators are section headings. Each scenario exists in one version only; this overview follows the 'Uneven disruption' section, the shortest of the four.

| Value | |
| --- | --- |
| read | full |

### set

This is one of four impact scenarios in a short policy report. <sub>[section: Impact Scenarios]</sub>

The four are defined by how much AI replaces workers and how widely. This one has significant displacement, but in a limited set of occupations, unlike broad displacement. <sub>[section: Impact Scenarios]</sub>

| Value | |
| --- | --- |
| siblings | Gradual augmentation (tcb-augmentation), concentrated gains (tcb-concentrated), significant displacement (tcb-displacement); set by scale and spread of labour-market effects |

### framing

The Conference Board presents the scenarios as possibilities for leaders to prepare for, not as forecasts. <sub>[section: report summary; section: Conclusion]</sub>

| Value | |
| --- | --- |
| framing | planning-scenario |

### authors likelihood

The authors give no probability and say it is unclear which scenario will unfold. <sub>[section: Public Policy Impacts]</sub>

| Value | |
| --- | --- |
| stated | not-stated |

### geography

The report is about the US labour market. <sub>[section: report summary]</sub>

| Value | |
| --- | --- |
| scope | country |
| place | United States |

## Timeline

### horizon

The scenario gives no dates. It describes a transition like past technological upheavals, with evidence on how displaced workers fare over about four years. <sub>[section: Uneven disruption]</sub>

*We treat it as an undated snapshot of the labour market during the transition, some years after 2026.* <sub>[derived, medium confidence]</sub>
> No sequence of events is given; the four-year re-employment evidence describes how long the transition bites for individuals.

| Value | |
| --- | --- |
| kind | *snapshot* |
| window | *an undated transition some years after 2026* |
| precision | undated |

### events

**Undetermined:** No events or phases are given for this scenario. (The scenario section describes a state of the labour market, not a sequence.)

## The premise

### summary

AI's labour-market effects remain highly uneven across sectors and occupations. <sub>[section: Uneven disruption]</sub>

Some sectors and roles see significant job loss where AI does most tasks, while jobs grow in new or existing roles that use AI to be more productive. <sub>[section: Uneven disruption]</sub>

Aggregate jobs may even rise, but the transition is hard for affected workers and communities. <sub>[section: Uneven disruption]</sub>

*In household terms, the economy as a whole adapts, but displaced workers, often long-tenured, take years to recover and many never regain their earnings.* <sub>[derived, high confidence]</sub>
> Condenses the cited re-employment and earnings evidence attached to the scenario.

### capabilities

*AI can do most tasks in some roles and boosts productivity in others: strong assistance across cognitive work, near-full automation in a subset of occupations.* <sub>[assumed, medium confidence]</sub>
> Follows from roles 'where tasks are largely completed by AI' alongside roles that 'leverage AI'. We assume physical work is touched only in some tasks, as the source does not discuss robotics here.

| Value | |
| --- | --- |
| cognitive | *broad-assistance* |
| physical | *some-tasks* |

### adoption

Employers must bridge a generational divide between staff new to AI and those who grew up with it. <sub>[section: Uneven disruption]</sub>

*Adoption is fast in the sectors where AI can do most tasks and slower elsewhere; overall we class it as gradual.* <sub>[assumed, low confidence]</sub>
> Unevenness by sector implies different adoption speeds; the national pace averages to gradual. This is our reading.

| Value | |
| --- | --- |
| pace | *gradual* |

### provision

AI investment is projected to exceed $1 trillion in 2026. <sub>[section: Introduction]</sub>

*The source says nothing about who supplies AI. We assume today's market of a few large model providers persists.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that the current provider structure continues.

| Value | |
| --- | --- |
| concentration | *few-providers* |

### policy

The authors say this scenario may need targeted help for affected occupations, career stages or regions. <sub>[section: UI and public benefits]</sub>

Options include support modelled on Trade Adjustment Assistance and extended benefits triggered by occupational or regional displacement rather than state-wide unemployment. <sub>[section: UI and public benefits]</sub>

The authors also recommend better data and early-warning indicators, more training, and modernising unemployment insurance before a shock. <sub>[section: Recommendations]</sub>

*The scenario happens without new policy; targeted measures are the authors' recommendations.* <sub>[derived, high confidence]</sub>
> The scenario text describes market outcomes; policy is discussed separately.

| Value | |
| --- | --- |
| stance | *off* |

## How the economy works

### growth

*Output and productivity rise moderately: AI-leveraging roles grow more productive, and sectors where AI does most tasks produce with fewer workers.* <sub>[assumed, low confidence]</sub>
> Both halves of the cited split raise output per worker; aggregate jobs holding up keeps demand intact. The size is our judgement.

| Value | |
| --- | --- |
| gdp | *rises, moderate* |
| productivity | *rises, moderate* |

### labour

*Jobs are lost where AI does most tasks and gained in roles that use AI; aggregate employment may rise slightly.* <sub>[derived, medium confidence]</sub>
> Restates the cited split and the cited possibility that aggregate jobs increase.

In past displacement of long-tenured workers, about 16% were unemployed and 18% out of the labour force afterwards. <sub>[section: Uneven disruption]</sub>

Only about 60% of trade-displaced workers were re-employed after four years. <sub>[section: Uneven disruption]</sub>

*Unemployment rises slightly as displaced workers take years to find work; hours are unchanged overall.* <sub>[assumed, low confidence]</sub>
> Slow re-employment of the displaced lifts unemployment even if aggregate jobs grow; we assume no change in hours.

| Value | |
| --- | --- |
| employment | *rises, slight* |
| unemployment | *rises, slight* |
| hours | *unchanged* |
| mode | mixed |

### wages

Trade-displaced workers who returned to work replaced only slightly more than half of their former earnings. <sub>[section: Uneven disruption]</sub>

About 40% of re-employed displaced long-tenured workers earned less than before. <sub>[section: Uneven disruption]</sub>

*Typical pay edges up with productivity in AI-leveraging roles, while displaced workers lose heavily; pay inequality widens moderately and labour's share holds roughly steady.* <sub>[assumed, low confidence]</sub>
> Productivity gains in growing roles feed pay; cited earnings losses for the displaced pull the bottom of the affected sectors down. We assume no shift in bargaining power.

| Value | |
| --- | --- |
| median_wage | *rises, slight* |
| wage_inequality | *rises, moderate* |
| labour_share | *unchanged* |

### gains

*Gains go to workers and firms in roles that use AI and to consumers; losses fall on displaced workers in affected sectors and their communities. We judge the distribution mixed.* <sub>[assumed, medium confidence]</sub>
> Follows the cited split between growing AI-leveraging roles and displaced roles; the consumer share is our assumption.

| Value | |
| --- | --- |
| distribution | *mixed* |
| main_winners | *workers and firms in roles that use AI; younger workers who grew up with it* |

### power

*The scenario says nothing about political power; with aggregate jobs holding up, nothing in it shifts power to AI owners or weakens the state.* <sub>[assumed, medium confidence]</sub>
> No concentration or mass-displacement mechanism operates; we assume the existing balance holds.

| Value | |
| --- | --- |
| state_capture | *none* |

### prices

*The source says nothing on prices. The price level is roughly unchanged; places in high-return training programmes become scarce as displaced workers seek them.* <sub>[assumed, low confidence]</sub>
> Moderate productivity gains move the price level little; the source's point that training capacity diverts students to lower-return programmes marks the scarcity.

| Value | |
| --- | --- |
| general_prices | *unchanged* |
| scarce | *places in high-return training programmes* |

### public finances

If AI mostly raises productivity and preserves employment, tax revenue is neutral to positive. <sub>[section: Fiscal impacts]</sub>

*Revenue edges up with aggregate jobs, while spending on unemployment, retraining and disability rises in affected places; the overall position is roughly unchanged and the response unclear.* <sub>[assumed, low confidence]</sub>
> Aggregate job growth supports revenue; concentrated displacement adds targeted costs. We assume these roughly offset.

| Value | |
| --- | --- |
| revenue | *rises, slight* |
| spending_pressure | *rises, slight* |
| fiscal_position | *unchanged* |
| fiscal_response | *unclear* |

### finance

*The source says nothing on financial markets; with aggregate jobs and output growing, we assume they stay stable.* <sub>[assumed, low confidence]</sub>
> No shock is described.

| Value | |
| --- | --- |
| stability | *stable* |

### international

**Undetermined:** Not covered: the scenario concerns only the US labour market. (The source discusses no trade, capital or migration effects for this scenario.)

### to households

*Households feel this world through job loss and lasting earnings loss in affected sectors, job growth in AI-using roles, and the adequacy of benefits and retraining.* <sub>[derived, medium confidence]</sub>
> The scenario's mechanisms act on jobs and earnings, with the safety net deciding how hard the transition is.

| Value | |
| --- | --- |
| main_channels | *jobs and lasting earnings loss for the displaced; job growth in AI-using roles; benefits and retraining* |

## The social contract

### Effort is rewarded

**What.**

Retraining capacity is limited: during recessions, capacity limits in higher-earning programmes push students into lower-return ones. <sub>[section: Education and training]</sub>

*For most, work still pays and new AI-using roles open up; for those in affected sectors, years of experience lose their value overnight and re-employment is slow and lower-paid.* <sub>[derived, medium confidence]</sub>
> Combines aggregate job growth with the cited re-employment and earnings evidence.

**Why.**

*Sector-specific displacement destroys job-specific skills, while growth goes to roles that use AI.* <sub>[derived, medium confidence]</sub>
> Points to labour and wages; loss of tenure-specific skill explains why the long-tenured lose most.

**Who.**

***Young people entering work:** Gain: the generation that grew up with AI is well placed for growing AI-using roles.* <sub>[assumed, low confidence]</sub>
> The cited generational divide favours those who grew up with AI; we assume this outweighs entry-level losses in affected sectors.

***Mid-career office, knowledge and professional workers:** Mixed: gains in AI-using roles, sharp losses where AI does most tasks.* <sub>[derived, medium confidence]</sub>
> The split cuts through knowledge work.

***Manual, trades, in-person service and care workers:** Mixed, depending on whether their sector is among those disrupted; the scenario does not say which.* <sub>[derived, low confidence]</sub>
> Affected sectors are unspecified.

***Low-income households and those who rely on benefits:** Slightly worse if displaced, as lower-return training is what capacity limits leave them.* <sub>[assumed, low confidence]</sub>
> Cited diversion into lower-return programmes; we assume low-income displaced workers are most affected by it.

***Older workers and retirees:** Hit hardest: displaced long-tenured workers take years to find work and often earn far less.* <sub>[derived, medium confidence]</sub>
> The scenario's own evidence concerns long-tenured displaced workers; they are newest to AI tools.

***Owners of capital, firms and AI:** Firms in AI-using sectors gain.* <sub>[derived, medium confidence]</sub>
> Productivity gains.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Older workers and retirees*: *falls, moderate* |
| Best off | *Young people entering work* |
| Gap | *widens* |
| Young people entering work | *rises, slight* |
| Mid-career office, knowledge and professional workers | *mixed, moderate* |
| Manual, trades, in-person service and care workers | *mixed, slight* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *falls, moderate* |
| Owners of capital, firms and AI | *rises, moderate* |

### Affordable essentials

**What.**

*For most households the cost of living against income is unchanged; displaced households lose up to half their earnings while prices stay put.* <sub>[derived, medium confidence]</sub>
> Stable prices with cited earnings losses for the displaced.

**Why.**

*Prices hold while earnings diverge between growing and displaced roles.* <sub>[derived, medium confidence]</sub>
> Points to wages and prices.

**Who.**

***Young people entering work:** Slightly better with growing AI-using jobs.* <sub>[assumed, low confidence]</sub>
> Follows their effort position.

***Mid-career office, knowledge and professional workers:** Mixed: displaced professionals struggle with fixed costs.* <sub>[derived, low confidence]</sub>
> Earnings losses where displaced.

***Manual, trades, in-person service and care workers:** Mostly unchanged.* <sub>[derived, low confidence]</sub>
> Sector exposure unspecified; prices stable.

***Low-income households and those who rely on benefits:** Slightly worse where displacement hits.* <sub>[assumed, low confidence]</sub>
> Thin buffers against earnings loss.

***Older workers and retirees:** Displaced long-tenured workers lose a large share of income late in their careers.* <sub>[derived, medium confidence]</sub>
> Cited earnings losses for long-tenured displaced.

***Owners of capital, firms and AI:** Unchanged.* <sub>[derived, medium confidence]</sub>
> No mechanism.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Older workers and retirees*: *falls, moderate* |
| Best off | *Young people entering work* |
| Gap | *widens* |
| Young people entering work | *rises, slight* |
| Mid-career office, knowledge and professional workers | *mixed, slight* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *falls, moderate* |
| Owners of capital, firms and AI | *unchanged* |

### Reliable safety net

**What.**

Unemployment insurance reaches only about 28% of laid-off workers and replaces about 40% of earnings. <sub>[section: UI and public benefits]</sub>

Each point of local unemployment raises first-time community-college enrolment by about 2%. <sub>[section: Education and training]</sub>

*A net that triggers extra help on state-wide unemployment misses shocks concentrated in particular occupations; benefits that run for months meet re-employment that takes years.* <sub>[assumed, medium confidence]</sub>
> The authors' proposal to trigger on occupational or regional displacement implies current triggers miss such shocks; we assume standard benefit durations of months.

**Why.**

*Displacement is concentrated and long-lasting, while aggregate unemployment stays low.* <sub>[derived, medium confidence]</sub>
> Points to labour.

**Who.**

***Young people entering work:** Unchanged; few need it.* <sub>[assumed, low confidence]</sub>
> Growing AI-using roles.

***Mid-career office, knowledge and professional workers:** Displaced professionals find benefits replace a small share of pay.* <sub>[derived, medium confidence]</sub>
> 40% replacement against higher earnings.

***Manual, trades, in-person service and care workers:** Unchanged unless their sector is hit.* <sub>[derived, low confidence]</sub>
> Sector exposure unspecified.

***Low-income households and those who rely on benefits:** Slightly worse where displaced: benefits run out before work returns.* <sub>[assumed, low confidence]</sub>
> Benefit duration against slow re-employment.

***Older workers and retirees:** Worst served: long-tenured displaced workers face long jobless spells, and many leave the labour force.* <sub>[derived, medium confidence]</sub>
> Cited 16% unemployed and 18% out of the labour force.

***Owners of capital, firms and AI:** Unchanged.* <sub>[derived, medium confidence]</sub>
> No mechanism.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Older workers and retirees*: *falls, moderate* |
| Best off | *Young people entering work* |
| Gap | *widens* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *falls, slight* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *falls, moderate* |
| Owners of capital, firms and AI | *unchanged* |

### Time for what matters

**What.**

*The scenario says nothing about hours or free time. We judge time for what matters unchanged for most and worse for displaced workers facing long, insecure job searches.* <sub>[assumed, low confidence]</sub>
> Hours are unchanged overall; long jobless spells bring insecurity rather than leisure. We assume no other change.

**Why.**

*Only concentrated displacement acts on time.* <sub>[derived, low confidence]</sub>
> Points to labour.

**Who.**

***Young people entering work:** Unchanged.* <sub>[derived, low confidence]</sub>
> No mechanism.

***Mid-career office, knowledge and professional workers:** Slightly worse for the displaced.* <sub>[assumed, low confidence]</sub>
> Job search and insecurity.

***Manual, trades, in-person service and care workers:** Unchanged.* <sub>[derived, low confidence]</sub>
> No mechanism.

***Low-income households and those who rely on benefits:** Unchanged.* <sub>[derived, low confidence]</sub>
> No mechanism.

***Older workers and retirees:** Slightly worse: displaced long-tenured workers face long, insecure spells out of work.* <sub>[assumed, low confidence]</sub>
> Cited jobless and out-of-labour-force shares.

***Owners of capital, firms and AI:** Unchanged.* <sub>[derived, low confidence]</sub>
> No mechanism.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Older workers and retirees*: *falls, slight* |
| Best off | *Young people entering work* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *falls, slight* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *falls, slight* |
| Owners of capital, firms and AI | *unchanged* |

### A say in our future

**What.**

In the displacement scenario the source links past job disruption from offshoring to political polarisation. <sub>[section: Significant displacement]</sub>

*Here the same mechanism operates on a smaller scale, in the communities where displacement concentrates; national voice is roughly unchanged.* <sub>[assumed, low confidence]</sub>
> Offshoring-style concentrated job loss is the closest analogue to this scenario; we assume a localised political effect.

**Why.**

*Concentrated losses in particular communities, within an economy that is growing overall.* <sub>[derived, low confidence]</sub>
> Points to labour and power.

**Who.**

***Young people entering work:** Unchanged.* <sub>[derived, low confidence]</sub>
> No mechanism.

***Mid-career office, knowledge and professional workers:** Unchanged.* <sub>[derived, low confidence]</sub>
> No mechanism.

***Manual, trades, in-person service and care workers:** Unchanged.* <sub>[derived, low confidence]</sub>
> No mechanism.

***Low-income households and those who rely on benefits:** Slightly less voice in hard-hit communities.* <sub>[assumed, low confidence]</sub>
> Localised polarisation.

***Older workers and retirees:** Displaced long-tenured workers may feel left behind.* <sub>[assumed, low confidence]</sub>
> Localised polarisation applied to the hardest-hit group.

***Owners of capital, firms and AI:** Unchanged.* <sub>[derived, low confidence]</sub>
> No concentration of power.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Older workers and retirees*: *falls, slight* |
| Best off | *Young people entering work* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *falls, slight* |
| Owners of capital, firms and AI | *unchanged* |

### A fair share of progress

**What.**

*AI's gains are fairly widely shared through job growth in AI-using roles, but those displaced bear concentrated, lasting costs.* <sub>[derived, medium confidence]</sub>
> Aggregate gains with concentrated losses.

**Why.**

*Growth in AI-using roles spreads gains; displacement concentrates losses.* <sub>[derived, medium confidence]</sub>
> Points to gains.

**Who.**

***Young people entering work:** Gain most, as natives of AI tools in growing roles.* <sub>[assumed, low confidence]</sub>
> Generational divide favours them.

***Mid-career office, knowledge and professional workers:** Mixed: share gains in AI-using roles, lose in displaced ones.* <sub>[derived, medium confidence]</sub>
> Split cuts through knowledge work.

***Manual, trades, in-person service and care workers:** Gain slightly as consumers.* <sub>[assumed, low confidence]</sub>
> We assume some productivity gains reach consumers.

***Low-income households and those who rely on benefits:** Gain slightly as consumers; lose if displaced.* <sub>[assumed, low confidence]</sub>
> Consumer gains against displacement risk.

***Older workers and retirees:** Displaced long-tenured workers bear the heaviest costs of the transition.* <sub>[derived, medium confidence]</sub>
> Cited earnings losses.

***Owners of capital, firms and AI:** Gain from productivity.* <sub>[derived, medium confidence]</sub>
> Productivity gains.

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Older workers and retirees*: *falls, moderate* |
| Best off | *Young people entering work* |
| Gap | *widens* |
| Young people entering work | *rises, moderate* |
| Mid-career office, knowledge and professional workers | *mixed, moderate* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *mixed, slight* |
| Older workers and retirees | *falls, moderate* |
| Owners of capital, firms and AI | *rises, moderate* |

## What it depends on

The authors say outcomes depend on choices by businesses, educators and policymakers, not only on technology. <sub>[section: Conclusion]</sub>

*The outcome rests on new AI-using roles growing faster than jobs are lost, as in past technological shifts. If labour-reducing effects outrun job creation, it tips into significant displacement; if few roles are automated outright, toward gradual augmentation.* <sub>[derived, medium confidence]</sub>
> The siblings differ on the scale and breadth of displacement; the balance of job creation and loss is the lever this scenario names.

## Other dynamics

The report notes AI developers' claims of existential risk; the scenario itself is about jobs, not safety. <sub>[section: Introduction]</sub>

## Key figures

Figures given for this scenario, all evidence from past displacement, are listed below. <sub>[section: Uneven disruption]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Trade-displaced workers re-employed after four years | about 60 | % | four years after displacement | section: Uneven disruption |
| Share of pre-separation earnings replaced by re-employed trade-displaced workers | slightly more than half | share of earnings | four years after displacement | section: Uneven disruption |
| Long-tenured workers displaced 2021–2023 who were unemployed | about 16 | % | 2024 | section: Uneven disruption |
| Long-tenured workers displaced 2021–2023 out of the labour force | 18 | % | 2024 | section: Uneven disruption |
| Re-employed displaced long-tenured workers earning less than before | about 40 | % | 2024 | section: Uneven disruption |
| Rise in first-time community-college enrolment per point of local unemployment | about 2 | % | undated | section: Education and training |
