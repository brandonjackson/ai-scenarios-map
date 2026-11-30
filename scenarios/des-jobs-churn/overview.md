# Jobs Are Lost and New Jobs Emerge: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: CBO's February 2026 extended baseline for 2026-2056 (which already includes a small AI effect), i.e. the same years without the scenario's additional AI effects. Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full paper (Brookings, August 2026, 39 pages) from fulltext.txt, skipping only the references. Followed section IV, which sets out this scenario, plus the introduction, Table 1, the shared budget method in sections II and III, and the conclusion. Locators are printed page numbers. The paper does not estimate debt separately for this scenario.

| Value | |
| --- | --- |
| read | full |

### set

This is the third of four illustrative scenarios for the US economy, built by layering effects onto CBO's long-term projections. It adds job losses and new jobs to the second scenario. <sub>[p. 1; p. 2]</sub>

| Value | |
| --- | --- |
| siblings | des-rising-tide, des-inequality, des-capital-wins: the same CBO-based calculation with proportional gains, gains to the top quintile, and gains to capital with permanent displacement |

### framing

The authors present the scenarios as illustrations, not predictions. Each is costed for the federal budget with no policy change, and then possible fiscal responses are discussed. <sub>[p. 1]</sub>

| Value | |
| --- | --- |
| framing | planning-scenario |

### authors likelihood

The authors decline to give probabilities for any scenario. <sub>[p. 1]</sub>

| Value | |
| --- | --- |
| stated | not-stated |

### geography

The scenario concerns the US economy and federal budget. Unlike the China shock, job losses are spread across the country rather than concentrated in particular places. <sub>[p. 1; p. 13]</sub>

| Value | |
| --- | --- |
| scope | country |
| place | United States |

## Timeline

### horizon

The scenario runs over the 30 years of CBO's extended baseline, from 2026 to about 2056. The labour-market effects build over the first decade, and displacement rolls across occupations over time. <sub>[p. 12]</sub>

| Value | |
| --- | --- |
| kind | path |
| window | over the next 30 years (2026 to about 2056) |
| precision | approximate |

### events

Displacement moves across occupations over time: first perhaps call-centre workers, then some types of lawyers, and so on. <sub>[p. 12]</sub>

Job losses arrive at a moderate pace, as the extra productivity emerges. <sub>[p. 3]</sub>

GDP follows the second scenario's path, about 5% above baseline after a decade and 16% after three. <sub>[p. 2; p. 10]</sub>

## The premise

### summary

AI raises productivity growth as in the first two scenarios, and the gains go to the top fifth as in the second. It also displaces large numbers of workers across occupations. New jobs emerge, but displaced workers struggle to find ones that match their skills, so some leave the labour force and others stay unemployed for long periods. <sub>[p. 12; p. 13]</sub>

### capabilities

*AI can take over whole jobs in a widening range of office occupations, from call centres to some legal work, while new jobs still emerge. That fits AI that handles broad swathes of cognitive work but not most of it. The paper says nothing about robotics.* <sub>[assumed, low confidence]</sub>
> Displacement of call-centre staff and some lawyers implies capable cognitive automation; continued job creation and a modest 2% fall in workers imply it stops short of most cognitive work. Physical capability is assumed limited.

| Value | |
| --- | --- |
| cognitive | *broad-assistance* |
| physical | *little* |

### adoption

Adoption is gradual: job losses come at a moderate pace, occupation by occupation. The authors note that faster change would be more disruptive. <sub>[p. 3]</sub>

| Value | |
| --- | --- |
| pace | gradual |

### provision

*The source does not say who supplies AI. Gains go to top earners as both labour and capital income, not to providers specifically, so no provider concentration is implied.* <sub>[assumed, low confidence]</sub>
> The distribution rule splits gains between capital and labour of the top fifth. Adds a market-structure reading the source does not give.

| Value | |
| --- | --- |
| concentration | *competitive* |

### policy

The scenario is costed under current law and CBO's projection methods, with no significant change in fiscal policy. <sub>[p. 4]</sub>

The authors' options for displaced workers: expand unemployment insurance, establish wage insurance, and expand training and employment services, on top of the earlier options on progressivity. <sub>[p. 15]</sub>

Arguments against a response include that retraining may not work and that special help may be unfair to others without suitable jobs. <sub>[p. 15]</sub>

| Value | |
| --- | --- |
| stance | off |

## How the economy works

### growth

GDP is the same as in the second scenario. Lost labour input is made up by more labour of other kinds, perhaps longer hours or AI-improved skills. <sub>[p. 13]</sub>

In an alternative version, job losses are not offset and GDP is lower than in the second scenario. <sub>[p. 14]</sub>

| Value | |
| --- | --- |
| gdp | rises, moderate · 16 % above baseline |
| productivity | rises, moderate · 0.5 percentage point a year added to NFB TFP growth |

### labour

Unemployment ends 1 point higher and participation 1 point lower, about 2% fewer workers, or some 3 million people out of work at any time. <sub>[p. 2; p. 13]</sub>

The shock is much bigger than the China shock, which cost about 1.5 to 2 million manufacturing jobs in 2000-2007, and over decades touches many millions. <sub>[p. 13]</sub>

Displaced workers often move to lower-paying jobs in other occupations because they lack the skills for new jobs in their own. After the China shock, local jobs recovered mostly through new entrants, not re-employment of those laid off. <sub>[p. 14]</sub>

Many of the highly exposed workers who would struggle to move are now in clerical or administrative roles, although exposure and adaptability are positively correlated. <sub>[p. 15]</sub>

*Those still employed work somewhat more, or more productively, to make up the lost labour; AI both replaces and creates work.* <sub>[derived, low confidence]</sub>
> The authors offset lost labour with extra hours or human capital; displacement alongside new jobs is a mixed mode. Which of the two offsets dominates is not settled.

| Value | |
| --- | --- |
| employment | falls, slight · 2 % fewer workers |
| unemployment | rises, slight · 1 percentage point |
| hours | *rises, slight* |
| mode | *mixed* |

### wages

As in the second scenario, all extra income goes to the top fifth, and labour's share of income is unchanged. <sub>[p. 10]</sub>

Workers who lose jobs suffer earnings losses that persist for years. <sub>[p. 14]</sub>

*Median real pay is roughly unchanged; top-fifth pay rises far faster than GDP; displaced workers fall back. Wage inequality rises sharply.* <sub>[assumed, medium confidence]</sub>
> Distribution rule as in the second scenario, plus persistent losses for the displaced 2%. Assumes the top fifth's baseline share is about half of income.

| Value | |
| --- | --- |
| median_wage | *unchanged* |
| wage_inequality | *rises, large* |
| labour_share | unchanged |

### gains

*Top-fifth earners and capital owners capture the gains. Displaced workers bear the losses. Because affected occupations are spread out, no region is hit as hard as under the China shock.* <sub>[derived, high confidence]</sub>
> Distribution rule plus cited dispersion of job losses.

| Value | |
| --- | --- |
| distribution | concentrated |
| main_winners | top-fifth earners and capital owners |

### power

The authors note worries that greater income inequality hinders democracy and gives some people the resources for disproportionate political power. <sub>[p. 12]</sub>

*Some influence shifts toward the top fifth; the state keeps its capacity, and displacement adds public pressure for a response.* <sub>[derived, medium confidence]</sub>
> Applies the authors' inequality mechanism; job losses raise pressure for policy, as the authors note for faster change.

| Value | |
| --- | --- |
| state_capture | *some* |

### prices

In the shared growth path, CBO expects interest rates to rise by about the increment to TFP growth. <sub>[p. 8]</sub>

*The general price level is unchanged. Top earners' spending may bid up housing and other scarce goods.* <sub>[assumed, low confidence]</sub>
> Assumes monetary policy holds inflation on its baseline path and that concentrated income raises demand for location-bound goods; neither is in the source.

| Value | |
| --- | --- |
| general_prices | *unchanged* |
| scarce | *jobs matching displaced workers' skills; housing favoured by top earners (assumed)* |

### public finances

With GDP and labour's share as in the second scenario, debt follows roughly the same path: about 49 points of GDP below baseline after 30 years. Extra means-tested spending on the jobless is not estimated. <sub>[p. 13; p. 11]</sub>

*Spending pressure is mixed: programmes lag GDP under current law, but unemployment, lost earnings and calls for support for the displaced push the other way.* <sub>[derived, medium confidence]</sub>
> Current-law drift from the shared scenarios plus unmodelled means-tested and unemployment costs for 3 million more people out of work.

| Value | |
| --- | --- |
| revenue | *rises, slight* |
| spending_pressure | *mixed, moderate* |
| fiscal_position | stronger |
| fiscal_response | unclear |

### finance

*No correction or crisis features in this scenario.* <sub>[assumed, low confidence]</sub>
> The source discusses no financial instability; a gradual shock with stable GDP gives no evident trigger. Assumed.

| Value | |
| --- | --- |
| stability | *stable* |

### international

The paper leaves out effects on other countries; it uses the China trade shock only as a domestic comparison. <sub>[p. 1]</sub>

### to households

*The main channel is jobs: displacement, long searches and lower-paid re-employment for those hit. Secondary channels are relative standing as the top fifth pulls away, and unemployment insurance and other support.* <sub>[derived, high confidence]</sub>
> This scenario's addition to the second is job loss; the distribution rule and support programmes are the other routes.

| Value | |
| --- | --- |
| main_channels | *jobs and re-employment; relative incomes; unemployment support* |

## The social contract

### Effort is rewarded

**What.**

Workers who lose jobs face large professional and personal obstacles. Many did everything asked of them, only to find their expertise outdated. <sub>[p. 14; p. 15]</sub>

*For the typical worker, pay is unchanged but the risk that skills suddenly stop paying rises; for the top fifth, effort pays far more.* <sub>[derived, medium confidence]</sub>
> Median pay is unchanged while displacement rolls through occupations and gains go to the top.

**Why.**

*AI replaces whole occupations; displaced workers lack the skills for new jobs and take lower-paid work or leave; gains go to the top fifth.* <sub>[derived, high confidence]</sub>
> Combines the cited displacement mechanism with the distribution rule.

**Who.**

***Young people entering work:** Least hurt by churn: new jobs go mostly to new entrants, who can choose unaffected fields.* <sub>[derived, medium confidence]</sub>
> After past shocks, recovery came through new entrants; gradual change lets new workers enter other fields.

***Mid-career office, knowledge and professional workers:** Split: top earners gain, while lawyers and others in exposed occupations risk displacement.* <sub>[derived, medium confidence]</sub>
> The group spans both subgroups.

***Manual, trades, in-person service and care workers:** Little direct exposure; pay unchanged, though displaced office workers may compete for their jobs.* <sub>[assumed, low confidence]</sub>
> Displaced workers move to other occupations, often lower-paid ones. Assumes in-person work is less exposed.

***Low-income households and those who rely on benefits:** Pay unchanged; call-centre and similar jobs at risk; relative position falls.* <sub>[derived, medium confidence]</sub>
> Early displacement hits call-centre work; no share of gains.

***Older workers and retirees:** Long-tenured workers who lose jobs face the largest losses; gradual change lets some simply retire.* <sub>[derived, medium confidence]</sub>
> High-seniority displaced workers suffer most; gradual demand shifts are absorbed partly by retirement.

***Owners of capital, firms and AI:** Top-fifth owners take the capital share of gains.* <sub>[derived, high confidence]</sub>
> Distribution rule.

***Workers displaced by AI who struggle to move, many in clerical or administrative roles:** Hardest hit: long searches, lower-paid re-employment or exit, with losses persisting for years.* <sub>[derived, high confidence]</sub>
> Cited evidence on displaced workers applied to the clerical group the authors name.

***Workers in the top fifth of the income distribution:** Pay rises far faster than GDP.* <sub>[derived, high confidence]</sub>
> Distribution rule.

**When.**

*Job losses build over the first decade and keep rolling into new occupations; the top fifth's gains grow over all three decades.* <sub>[derived, medium confidence]</sub>
> Follows the cited timing of labour effects and GDP.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | *Workers displaced by AI who struggle to move, many in clerical or administrative roles*: *falls, large* |
| Best off | *Workers in the top fifth of the income distribution* |
| Gap | *widens* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *mixed, moderate* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *falls, slight* |
| Owners of capital, firms and AI | *rises, large* |
| Workers displaced by AI who struggle to move, many in clerical or administrative roles | *falls, large* |
| Workers in the top fifth of the income distribution | *rises, large* |

### Affordable essentials

**What.**

Most households can afford what they could before. Displaced households lose income: unemployment insurance replaces about half of former pay, up to a cap, for 26 weeks, and many take longer to find work. <sub>[p. 15; p. 16]</sub>

**Why.**

*Unchanged incomes for most, persistent earnings losses for the displaced, and short, capped unemployment support.* <sub>[derived, medium confidence]</sub>
> Combines the distribution rule with cited displacement losses and UI design.

**Who.**

***Young people entering work:** Unchanged.* <sub>[derived, medium confidence]</sub>
> Incomes and prices unchanged for them.

***Mid-career office, knowledge and professional workers:** Split between gaining top earners and displaced workers who struggle.* <sub>[derived, medium confidence]</sub>
> The group spans both subgroups.

***Manual, trades, in-person service and care workers:** Unchanged.* <sub>[assumed, low confidence]</sub>
> Little direct exposure; incomes unchanged.

***Low-income households and those who rely on benefits:** Those displaced from call-centre and similar jobs struggle; others unchanged.* <sub>[derived, low confidence]</sub>
> Early displacement in lower-paid office work.

***Older workers and retirees:** Retirees unchanged; displaced older workers face a sharp income drop before retirement.* <sub>[derived, medium confidence]</sub>
> Benefits unaffected; older displaced workers lose most.

***Owners of capital, firms and AI:** Better off.* <sub>[derived, high confidence]</sub>
> Capital income rises.

***Workers displaced by AI who struggle to move, many in clerical or administrative roles:** Income falls sharply; benefits replace about half of pay for six months, then lower-paid work or nothing.* <sub>[derived, high confidence]</sub>
> Cited UI design and earnings losses applied to this group.

***Workers in the top fifth of the income distribution:** Essentials take a much smaller share of income.* <sub>[derived, high confidence]</sub>
> Large real income gain.

**When.**

*Hardship arrives occupation by occupation, concentrated in the first decade's build-up of job losses and recurring as new occupations are hit.* <sub>[derived, medium confidence]</sub>
> Follows the cited timing of displacement.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Workers displaced by AI who struggle to move, many in clerical or administrative roles*: *falls, large* |
| Best off | *Workers in the top fifth of the income distribution* |
| Gap | *widens* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *mixed, moderate* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *rises, moderate* |
| Workers displaced by AI who struggle to move, many in clerical or administrative roles | *falls, large* |
| Workers in the top fifth of the income distribution | *rises, moderate* |

### Reliable safety net

**What.**

The existing net copes poorly with structural job loss. Some workers, such as gig and informal workers, are not covered; benefits stop after six months; and nothing tops up pay for those re-employed at lower wages. <sub>[p. 16]</sub>

Trade Adjustment Assistance, which offered training and wage insurance, has lapsed, and US spending on training and employment services is under a fifth of the advanced-economy average. <sub>[p. 17; p. 18]</sub>

Job loss also brings health harms: higher mortality for high-seniority men, and more fatal overdoses in places hit by the China shock. <sub>[p. 14]</sub>

**Why.**

*The net was built for short, cyclical job loss, not for occupations being hollowed out; without new policy, the gap falls on the displaced. Stronger public finances leave room to fix it.* <sub>[derived, high confidence]</sub>
> Cited limits of UI and lapsed TAA meet a structural shock; debt is lower than baseline.

**Who.**

***Young people entering work:** Rarely displaced, so rarely need it; unchanged.* <sub>[derived, medium confidence]</sub>
> New jobs go mostly to entrants.

***Mid-career office, knowledge and professional workers:** Higher earners who are displaced get capped benefits, so the net replaces a small share of their pay.* <sub>[derived, medium confidence]</sub>
> UI is capped, so replacement falls with former pay.

***Manual, trades, in-person service and care workers:** Little change; gig and informal workers among them remain outside unemployment insurance.* <sub>[assumed, low confidence]</sub>
> Little exposure; existing coverage gaps persist.

***Low-income households and those who rely on benefits:** Keep means-tested benefits; displaced low earners in uncovered work get little.* <sub>[derived, low confidence]</sub>
> Eligibility preserved by flat incomes; coverage gaps for some.

***Older workers and retirees:** Retirees' benefits unaffected; displaced older workers lose most and face health risks, and TAA's wage insurance for over-50s has lapsed.* <sub>[derived, medium confidence]</sub>
> Cited mortality evidence and TAA lapse.

***Owners of capital, firms and AI:** Little reliance on the safety net; unchanged.* <sub>[assumed, medium confidence]</sub>
> Owners rely little on public benefits.

***Workers displaced by AI who struggle to move, many in clerical or administrative roles:** The net falls short: six months of half pay, no top-up after lower-paid re-employment, little training.* <sub>[derived, high confidence]</sub>
> Cited limits applied to the group most likely to need them.

***Workers in the top fifth of the income distribution:** Rarely need it; unchanged.* <sub>[assumed, medium confidence]</sub>
> They gain income and are less exposed.

**When.**

*Strain on the net builds over the first decade as job losses rise, and continues as displacement rolls on.* <sub>[derived, medium confidence]</sub>
> Follows the timing of displacement.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | *Workers displaced by AI who struggle to move, many in clerical or administrative roles*: *falls, moderate* |
| Best off | *Young people entering work* |
| Gap | *widens* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *falls, slight* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *falls, slight* |
| Owners of capital, firms and AI | *unchanged* |
| Workers displaced by AI who struggle to move, many in clerical or administrative roles | *falls, moderate* |
| Workers in the top fifth of the income distribution | *unchanged* |

### Time for what matters

**What.**

If demand for a skill falls gradually, some workers with it retire and new workers enter other fields, so fewer are laid off. <sub>[p. 3]</sub>

*Those still in work may work somewhat longer hours to make up lost labour. Displaced workers gain empty time, not leisure: prolonged unemployment, exit from work and health harms.* <sub>[derived, low confidence]</sub>
> The authors' offset is perhaps extra hours; cited evidence on job loss shows health and personal costs.

**Why.**

*Lost labour is made up by those who remain, while displacement removes work's structure for others.* <sub>[derived, low confidence]</sub>
> Labour-input offset plus displacement.

**Who.**

***Young people entering work:** Little change.* <sub>[derived, low confidence]</sub>
> Rarely displaced.

***Mid-career office, knowledge and professional workers:** Those who stay may work somewhat longer.* <sub>[derived, low confidence]</sub>
> Extra hours make up lost labour input.

***Manual, trades, in-person service and care workers:** Little change.* <sub>[assumed, low confidence]</sub>
> Little exposure.

***Low-income households and those who rely on benefits:** Little change unless displaced.* <sub>[derived, low confidence]</sub>
> Exposure limited to some occupations.

***Older workers and retirees:** Some exposed older workers retire early rather than retrain; others lose jobs late in their careers.* <sub>[derived, medium confidence]</sub>
> With gradual change, some workers with declining skills retire rather than being laid off.

***Owners of capital, firms and AI:** Unchanged.* <sub>[assumed, low confidence]</sub>
> Nothing changes their time use.

***Workers displaced by AI who struggle to move, many in clerical or administrative roles:** Time freed by job loss brings stress and health risks, not rest.* <sub>[derived, medium confidence]</sub>
> Cited health effects of job loss.

***Workers in the top fifth of the income distribution:** May work somewhat longer, but can buy time with higher pay.* <sub>[assumed, low confidence]</sub>
> Extra hours offset; higher income buys services. The latter is assumed.

**When.**

*Changes build over the first decade with the job losses.* <sub>[derived, medium confidence]</sub>
> Follows the labour-market timing.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | *Workers displaced by AI who struggle to move, many in clerical or administrative roles*: *falls, moderate* |
| Best off | *Young people entering work* |
| Gap | *widens* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *falls, slight* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *unchanged* |
| Workers displaced by AI who struggle to move, many in clerical or administrative roles | *falls, moderate* |
| Workers in the top fifth of the income distribution | *mixed, slight* |

### A say in our future

**What.**

*Most people's voice weakens slightly as top earners gain political resources. Displacement creates pressure for a response, and the authors set out options, but the scenario assumes none is enacted.* <sub>[derived, medium confidence]</sub>
> Inequality mechanism plus cited policy options and no-policy costing.

**Why.**

*Concentrated gains shift political resources upward; dispersed job losses produce scattered rather than regional pressure.* <sub>[assumed, low confidence]</sub>
> Inequality mechanism; job losses are spread across places, so no single region pushes hard. The second point is assumed.

**Who.**

***Young people entering work:** Voice slightly weaker relative to the top.* <sub>[derived, low confidence]</sub>
> Political resources shift upward.

***Mid-career office, knowledge and professional workers:** Split between gaining top earners and exposed workers.* <sub>[derived, low confidence]</sub>
> The group spans both subgroups.

***Manual, trades, in-person service and care workers:** Voice slightly weaker relative to the top.* <sub>[derived, low confidence]</sub>
> Political resources shift upward.

***Low-income households and those who rely on benefits:** Lose ground relative to the top; depend on political will to redistribute.* <sub>[derived, low confidence]</sub>
> Furthest from gains and most reliant on transfers.

***Older workers and retirees:** Retirees keep strong voice through established programmes.* <sub>[assumed, low confidence]</sub>
> Social Security is politically protected; assumed from the paper's wider discussion.

***Owners of capital, firms and AI:** Gain influence with income.* <sub>[derived, medium confidence]</sub>
> Resources for disproportionate political power.

***Workers displaced by AI who struggle to move, many in clerical or administrative roles:** Their case for help is argued by others, but they are scattered across places and occupations.* <sub>[assumed, low confidence]</sub>
> The authors cite arguments for helping them; dispersion weakens organised voice. The latter is assumed.

***Workers in the top fifth of the income distribution:** Gain influence with income.* <sub>[derived, medium confidence]</sub>
> Resources for disproportionate political power.

**When.**

*Pressure peaks as job losses build in the first decade; the influence shift grows over all three.* <sub>[derived, low confidence]</sub>
> Follows labour and income timing.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | *Workers displaced by AI who struggle to move, many in clerical or administrative roles*: *falls, slight* |
| Best off | *Workers in the top fifth of the income distribution* |
| Gap | *widens* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *mixed, slight* |
| Manual, trades, in-person service and care workers | *falls, slight* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *rises, moderate* |
| Workers displaced by AI who struggle to move, many in clerical or administrative roles | *falls, slight* |
| Workers in the top fifth of the income distribution | *rises, slight* |

### A fair share of progress

**What.**

*AI's gains go to the top fifth, while its costs fall on displaced workers. Others share only through public services that grow a little with the economy.* <sub>[derived, medium confidence]</sub>
> Distribution rule plus displacement; public services track GDP after the first decade and a half.

**Why.**

*The distribution rule routes gains upward; displacement imposes losses lower down; no new policy spreads either.* <sub>[derived, high confidence]</sub>
> Combines the distribution rule, displacement and no-policy costing.

**Who.**

***Young people entering work:** Share only if they reach the top fifth; otherwise through public services.* <sub>[derived, medium confidence]</sub>
> Distribution rule.

***Mid-career office, knowledge and professional workers:** Split: top earners share fully, exposed workers bear costs.* <sub>[derived, medium confidence]</sub>
> The group spans both subgroups.

***Manual, trades, in-person service and care workers:** Barely share, through public services.* <sub>[derived, medium confidence]</sub>
> Distribution rule.

***Low-income households and those who rely on benefits:** Barely share and fall further behind.* <sub>[derived, medium confidence]</sub>
> No income gain from a low base.

***Older workers and retirees:** Share-owning retirees gain; displaced older workers lose.* <sub>[derived, low confidence]</sub>
> Equity gains go to shareholders; older displaced workers lose most.

***Owners of capital, firms and AI:** Take the capital share of gains.* <sub>[derived, high confidence]</sub>
> Distribution rule.

***Workers displaced by AI who struggle to move, many in clerical or administrative roles:** Bear the costs of progress: lasting earnings losses.* <sub>[derived, high confidence]</sub>
> Cited persistent losses.

***Workers in the top fifth of the income distribution:** Take the labour share of gains.* <sub>[derived, high confidence]</sub>
> Distribution rule.

**When.**

*Costs come early with job losses; gains to the top build over all three decades.* <sub>[derived, medium confidence]</sub>
> Follows the cited timing.

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Workers displaced by AI who struggle to move, many in clerical or administrative roles*: *falls, moderate* |
| Best off | *Workers in the top fifth of the income distribution* |
| Gap | *widens* |
| Young people entering work | *rises, slight* |
| Mid-career office, knowledge and professional workers | *mixed, moderate* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *rises, large* |
| Workers displaced by AI who struggle to move, many in clerical or administrative roles | *falls, moderate* |
| Workers in the top fifth of the income distribution | *rises, large* |

## What it depends on

The outcome rests on new jobs emerging and on lost labour being made up elsewhere. If it is not, GDP is lower and debt falls less. <sub>[p. 14]</sub>

It rests on the shock's moderate pace and geographic spread, which lessen the risk of regional downward spirals; faster change would be more disruptive. <sub>[p. 15]</sub>

If displacement became permanent, with gains going wholly to capital, this would tip into the fourth scenario. <sub>[p. 2]</sub>

*Household outcomes depend on whether policymakers expand unemployment insurance, wage insurance and training, whose design matters; the scenario assumes they do not.* <sub>[derived, high confidence]</sub>
> The costing assumes no policy change; the authors set out the options and their trade-offs.

## Other dynamics

Health is the main other dynamic: job loss raises mortality and overdoses, as already noted. The paper leaves out the environment, social interactions, national security and AI regulation. <sub>[p. 14; p. 1]</sub>

## Key figures

Some sector-focused training programmes produce substantial and persistent earnings gains, though the overall US record is mixed. <sub>[p. 18]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Added NFB TFP growth | 0.5 | percentage point a year (1.1% to 1.6%) | 2026-2056 | p. 12 |
| Unemployment rate / participation rate vs baseline | +1 / -1 | percentage points | over the next decade | p. 2 |
| People affected at any time | 3 million (2% of about 170 million) | people | 2026-2056 | p. 13 |
| China shock manufacturing job losses (comparison) | 1.5 to 2 million | jobs | 2000-2007 | p. 13 |
| Unemployment insurance | about half of former wage, capped, 26 weeks | benefit | current | p. 15 |
| US training and employment spending vs advanced-economy average | less than one-fifth | ratio, relative to GDP | 2026 | p. 18 |
| Federal debt vs baseline (as second scenario) | about -49 | percentage points of GDP | after 30 years | p. 13 |
