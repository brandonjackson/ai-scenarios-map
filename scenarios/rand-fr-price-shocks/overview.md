# Price Shocks: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: the United States before labour-replacing AI: the 2024 federal revenue mix and the authors' no-AI baseline projection for 2025-2035. Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full text of the RAND report (version 2.0, May 2026, revising an August 2025 working paper): summary, main body, Appendices A-C. Skipped the references. Figures 2, 3 and A.1 are images with no text in the extraction. Locators are printed page numbers.

| Value | |
| --- | --- |
| read | full |

### set

One of four scenarios built from two questions: whether displaced workers find new paid tasks, and whether AI is priced monopolistically or at cost. This one has new tasks and at-cost pricing. Siblings: Business as Usual, Hyperconcentration, System Breaks. <sub>[p. 9]</sub>

Each scenario is examined twice: a long-run end state in which all existing jobs are displaced, and a simulated nearer-term case in which 10 percent of the workforce is replaced. <sub>[p. iv]</sub>

| Value | |
| --- | --- |
| siblings | rand-fr-business-as-usual, rand-fr-hyperconcentration, rand-fr-system-breaks (2x2 of new human tasks x AI pricing) |

### framing

The authors call the exercise a thought experiment: AI is a shock to labour and capital income, traced through to federal revenue. <sub>[p. 7]</sub>

To be conservative, AI is assumed to substitute for labour, not complement it, so the authors see their results as pessimistic. <sub>[p. 1]</sub>

The nearer-term case is a macroeconomic simulation (a FRB/US-based model) over ten years from 2025. <sub>[p. 28]</sub>

| Value | |
| --- | --- |
| framing | thought-experiment |

### authors likelihood

The four scenarios are extremes; the authors expect the real outcome to differ and to vary by market. <sub>[p. 9]</sub>

If AI complements some labour, the authors say scenarios with new human tasks (this one and Business as Usual) become more plausible. <sub>[p. 22]</sub>

None of Nordhaus's early-warning indicators of an AI singularity is triggered at present. <sub>[p. 20]</sub>

| Value | |
| --- | --- |
| stated | stated |

### geography

The United States, and specifically federal revenue; the framework assumes a closed economy. <sub>[p. 1; p. 22]</sub>

| Value | |
| --- | --- |
| scope | country |
| place | United States |

## Timeline

### horizon

The scenarios are undated end states, far enough ahead that automation has fully diffused through the economy. <sub>[p. 10]</sub>

The four end states are compared, not narrated; the dated 10-percent simulation (2025-2035) supplies figures for the transition. <sub>[p. 15]</sub>

| Value | |
| --- | --- |
| kind | comparison |
| window | the long-run end state once automation has fully diffused (simulated 10-percent case: 2025-2035) |
| precision | undated |

### events

In the simulation, unemployment rises to 14.2 percent for five years from 2025, then returns to baseline as people find new jobs. <sub>[p. 30]</sub>

Core consumer prices fall 2 percent a year for the whole decade, matching the deflation of US industrialisation in 1866-1897. <sub>[p. 30]</sub>

## The premise

### summary

AI is accessible at cost and displaces existing capital rather than labour income: firms competing with cheap AI see costs and prices driven to marginal cost. <sub>[p. 12]</sub>

Over time, displaced people find new jobs. <sub>[p. 12]</sub>

Profits in many sectors fall to about zero and automated services deflate, shrinking nominal national income and business tax revenue. <sub>[p. 12]</sub>

### capabilities

In the long run AI can do all existing jobs at the same quantity and quality as humans; the authors make no claim it does better. <sub>[p. 10]</sub>

The AI systems include robots doing physical work, though robotic tasks may cost more to run than knowledge tasks. <sub>[p. 6; p. 25]</sub>

| Value | |
| --- | --- |
| cognitive | most-cognitive-work |
| physical | widespread |

### adoption

The authors expect displacement to be gradual and job by job, partly because robots take time to build; the simulation instead imposes a one-year shock to gauge scale. <sub>[p. 15]</sub>

| Value | |
| --- | --- |
| pace | gradual |

### provision

AI is widely accessible at or near the cost of inference, like open-weight models run on personal devices; it need not be open-weight if access is priced so incumbents cannot compete. <sub>[p. 9]</sub>

The pace of algorithmic efficiency, letting models run on smartphones, is the indicator for at-cost pricing. <sub>[p. 20]</sub>

| Value | |
| --- | --- |
| concentration | public-or-open |

### policy

No new policy is part of the scenario; the simulation assumes no fiscal response. <sub>[p. 17]</sub>

The authors' illustrative options for at-cost AI: stabilise nominal demand or maintain price stability, possibly by inducing inflation, which would hurt fixed incomes; plus shifting taxes off labour and cutting debt. <sub>[p. 21]</sub>

| Value | |
| --- | --- |
| stance | off |

## How the economy works

### growth

By assumption real output is essentially unchanged by the switch to AI; new human tasks add to it. <sub>[p. 17]</sub>

In the simulation, real growth in 2035 is 1.9 percent against 1.8 at baseline, but nominal GDP is $32.4 trillion against $43.9 trillion because of deflation. <sub>[p. 17]</sub>

Total factor productivity is raised 11 percent in the simulation; about 15 percent would make AI revenue neutral. <sub>[p. 30; p. 15]</sub>

| Value | |
| --- | --- |
| gdp | rises, slight · 1.9 vs 1.8 % annual real GDP growth |
| productivity | rises, moderate · 11 % total factor productivity increase (modelling device) |

### labour

AI replaces work in existing firms, wholly so in services such as accounting, consulting and engineering; displaced people find new jobs over time. <sub>[p. 12]</sub>

New work may be social and emotional labour that machines do not supply. <sub>[p. 8]</sub>

*Employment returns to its prior level after the transition; we assume hours do too.* <sub>[assumed, medium confidence]</sub>
> The unemployment shock ends after five years; nothing in the source changes hours, so we assume them unchanged.

| Value | |
| --- | --- |
| employment | unchanged |
| unemployment | unchanged |
| hours | *unchanged* |
| mode | mostly-replacement |

### wages

Payroll revenue could stay stable if the income distribution after AI resembles the one before. <sub>[p. 13]</sub>

*Real pay rises: real output is unchanged, profits fall to near zero and prices fall, so the same work buys more.* <sub>[derived, medium confidence]</sub>
> With profits competed away, the share of real output paid to labour rises; falling prices against stable earnings raise purchasing power.

*We take pay dispersion as unchanged; the source assumes a similar distribution.* <sub>[assumed, low confidence]</sub>
> Only a similar distribution is posited; no mechanism shifts it.

| Value | |
| --- | --- |
| median_wage | *rises, moderate* |
| wage_inequality | *unchanged* |
| labour_share | *rises, large* |

### gains

Business income falls because widely available AI drives profits in many sectors to essentially zero; some profit survives in physical goods such as lumber, minerals and farm products. <sub>[p. 12]</sub>

*Consumers capture the gains through prices at marginal cost; the simulation describes the AI systems as owned by the population at large. Owners of service firms and digital-economy profits lose.* <sub>[derived, high confidence]</sub>
> With prices at cost, the surplus goes to buyers rather than producers.

| Value | |
| --- | --- |
| distribution | *broad* |
| main_winners | *consumers and workers; producers of physical goods* |

### power

*The source does not discuss political power. With AI commodified and profits competed away, no group gains outsized economic power; the state keeps capacity but faces a nominal revenue squeeze.* <sub>[assumed, low confidence]</sub>
> Dispersed ownership removes the mechanism for capture; adds the assumption that economic and political power move together.

| Value | |
| --- | --- |
| state_capture | *none* |

### prices

Automated services deflate sharply; the simulation sets core inflation at minus 2 percent a year for ten years against plus 2 percent at baseline. <sub>[p. 12]</sub>

Some physical goods may see inflation, as more money chases the same or slightly more goods, analogous to Baumol's cost disease. <sub>[p. 13]</sub>

Nominal values matter for capital gains cost bases, some deductions and credits, and transfer thresholds. <sub>[p. 13]</sub>

| Value | |
| --- | --- |
| general_prices | falls, large · -2.0 vs 2.0 % core inflation per year |
| scarce | physical goods and raw materials (lumber, minerals, farm products); things machines cannot cheapen |

### public finances

Business income tax declines but not to zero; payroll taxes could hold; personal income tax may fall with capital gains; new businesses could replace some of the loss. <sub>[p. 13]</sub>

Revenue is about a quarter lower than with monopolistic AI, and lower nominal GDP makes debt service harder because debt is fixed in nominal dollars. <sub>[p. vi; p. 17]</sub>

In the 2035 simulation, personal income tax is 15.6 percent of GDP (baseline 14.0) and corporate tax 1.9 percent (baseline 2.8); in real dollars, personal income tax is $4.7 trillion against $4.0 trillion. <sub>[p. 16]</sub>

*The position is strained: revenue falls in nominal terms against a fixed nominal debt, even though real tax receipts hold up better, and no response is assumed.* <sub>[derived, medium confidence]</sub>
> Deflation raises the real burden of existing debt while the corporate base shrinks; the debt-to-GDP ratio rises as nominal GDP falls.

| Value | |
| --- | --- |
| revenue | falls, moderate · 20 % of federal revenue directly vulnerable |
| spending_pressure | *rises, moderate* |
| fiscal_position | *strained* |
| fiscal_response | unclear |

### finance

*Markets are volatile: profits and the value of existing firms in service sectors collapse, capital gains fall, interest rates drop to about 1.5 percent and deflation raises the real burden of nominal debts.* <sub>[derived, medium confidence]</sub>
> Equity values track expected profits, which fall to near zero in many sectors; sustained deflation transfers wealth from debtors to creditors.

| Value | |
| --- | --- |
| stability | *volatile* |

### international

The analysis is closed-economy; the authors suggest future work on US firms exporting AI or foreign-owned AI displacing US labour. <sub>[p. 22]</sub>

### to households

*Households feel this world mainly through prices (services much cheaper, some physical goods dearer), then through a transition into new jobs and falling values of business assets.* <sub>[derived, medium confidence]</sub>
> Deflation is the scenario's defining mechanism; jobs recover; asset values fall with profits.

| Value | |
| --- | --- |
| main_channels | *prices (deflation of services), jobs (transition), asset values* |

## The social contract

### Effort is rewarded

**What.**

*After five years of high unemployment, work pays again, and stretches further because prices are falling; whole service professions are commodified.* <sub>[derived, medium confidence]</sub>
> Combines cited reemployment with derived real-wage gains.

**Why.**

*At-cost AI wipes out service firms and their profits while new tasks absorb workers; the surplus flows to wages and consumers rather than owners.* <sub>[derived, medium confidence]</sub>
> See economy.wages.p2.

**Who.**

***Young people entering work:** Enter new kinds of work after the transition, with pay that buys more.* <sub>[assumed, low confidence]</sub>
> Assumes newcomers adapt at least as well as incumbents.

**Mid-career office, knowledge and professional workers:** Accounting, consulting and engineering firms disappear; their credentials lose value and they restart in new work. <sub>[p. 9]</sub>

***Manual, trades, in-person service and care workers:** Social and emotional work is the likely new work, and physical goods keep some value, so their skills hold best.* <sub>[assumed, low confidence]</sub>
> Derived from the 'smiles' channel and Baumol pricing; assumes in-person workers are best placed.

***Low-income households and those who rely on benefits:** Regain work at similar nominal pay; cheaper services raise its value, partly offset if physical goods inflate.* <sub>[derived, low confidence]</sub>
> Real gain depends on budget mix.

***Older workers and retirees:** Older displaced workers have least time to move into new work.* <sub>[assumed, low confidence]</sub>
> Assumes retraining is harder late in a career.

**Owners of capital, firms and AI:** Lose: firms' profits are competed down to about zero. <sub>[p. 8]</sub>

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, moderate* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *narrows* |
| Young people entering work | *rises, slight* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *rises, moderate* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *falls, slight* |
| Owners of capital, firms and AI | falls, large |

### Affordable essentials

**What.**

*Services AI can provide become far cheaper, but physical essentials may grow dearer as spending shifts to them; the net effect depends on what a household buys.* <sub>[assumed, low confidence]</sub>
> Housing, food and energy are largely physical; Baumol-type inflation could hit them while services deflate.

**Why.**

*At-cost AI drives service prices to marginal cost; money released chases physical goods whose supply grows little.* <sub>[derived, medium confidence]</sub>
> Stated mechanism, applied to the household basket.

**Who.**

***Young people entering work:** Gain from cheap services such as advice and education; rent remains a physical cost.* <sub>[assumed, low confidence]</sub>
> Assumes housing is not cheapened by AI.

***Mid-career office, knowledge and professional workers:** Gain from cheap services, which weigh more in their budgets.* <sub>[assumed, low confidence]</sub>
> Assumes higher earners spend more on knowledge services.

***Manual, trades, in-person service and care workers:** Moderate gain; mixed basket.* <sub>[assumed, low confidence]</sub>
> Assumed average budget.

***Low-income households and those who rely on benefits:** Budgets dominated by food, housing and energy, which may inflate, so they gain least.* <sub>[assumed, low confidence]</sub>
> Assumes low-income budgets are weighted to physical essentials.

***Older workers and retirees:** Fixed nominal incomes such as private pensions buy more as prices fall; care, being in-person, may cost more.* <sub>[assumed, low confidence]</sub>
> The authors note inflation would hurt fixed incomes; deflation does the reverse. Adds the assumption that care is a physical, in-person service.

***Owners of capital, firms and AI:** Unaffected on essentials; losses come through assets.* <sub>[assumed, low confidence]</sub>
> Essentials are a small share of their budgets.

| | |
| --- | --- |
| Typical household | *rises, moderate* |
| Worst off | *Low-income households and those who rely on benefits*: *mixed, slight* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *rises, slight* |
| Mid-career office, knowledge and professional workers | *rises, moderate* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *mixed, slight* |
| Older workers and retirees | *rises, moderate* |
| Owners of capital, firms and AI | *unchanged* |

### Reliable safety net

**What.**

*The net faces a five-year unemployment surge and a nominal revenue squeeze, but payroll taxes, which fund Social Security, can hold steady.* <sub>[derived, medium confidence]</sub>
> Combines cited transition, revenue and payroll findings.

**Why.**

*Deflation shrinks nominal revenue against fixed nominal debt, tightening fiscal room, while the jobs-based revenue base survives.* <sub>[derived, medium confidence]</sub>
> See economy.public_finances.p4.

**Who.**

***Young people entering work:** Little unemployment cover during the transition without a work record; long run unchanged.* <sub>[assumed, low confidence]</sub>
> Assumes eligibility tied to work history.

***Mid-career office, knowledge and professional workers:** Displaced from commodified service firms, they rely on temporary benefits through a long spell.* <sub>[derived, low confidence]</sub>
> Benefits are shorter than a five-year spell.

***Manual, trades, in-person service and care workers:** Little change.* <sub>[assumed, low confidence]</sub>
> No specific mechanism.

***Low-income households and those who rely on benefits:** Programmes face a tighter budget, but fixed nominal benefits buy more as prices fall.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that benefit amounts are not cut in nominal terms.

***Older workers and retirees:** Social Security's payroll base holds; nominal benefits gain real value if not cut.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that benefits are not reduced in nominal terms during deflation.

***Owners of capital, firms and AI:** Do not rely on the net.* <sub>[assumed, low confidence]</sub>
> No mechanism.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, slight · during the transition* |
| Best off | *Older workers and retirees* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *falls, slight · during the transition* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *mixed, slight* |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | *unchanged* |

### Time for what matters

**What.**

*The source says nothing about hours or leisure. We assume hours return to normal; higher real pay could let some work less, but no mechanism in the source says so.* <sub>[assumed, low confidence]</sub>
> Adds the assumption of unchanged hours; an income effect on leisure is possible but not stated.

**Why.**

*Reemployment restores working patterns; cheaper services (paperwork, tax filing) may save households some time.* <sub>[assumed, low confidence]</sub>
> Assumes at-cost AI takes over satisficing chores like filing taxes.

**Who.**

***Young people entering work:** Little change.* <sub>[assumed, low confidence]</sub>
> No specific mechanism.

***Mid-career office, knowledge and professional workers:** Career disruption during the move to new work.* <sub>[assumed, low confidence]</sub>
> Transition falls on displaced service workers.

***Manual, trades, in-person service and care workers:** Little change.* <sub>[assumed, low confidence]</sub>
> No specific mechanism.

***Low-income households and those who rely on benefits:** Slight gain: cheap AI help with paperwork and benefit claims saves time.* <sub>[assumed, low confidence]</sub>
> Assumes they face the most administrative burden.

***Older workers and retirees:** Little change; some displaced older workers retire early.* <sub>[assumed, low confidence]</sub>
> Assumed.

***Owners of capital, firms and AI:** Little change.* <sub>[assumed, low confidence]</sub>
> No specific mechanism.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, slight · during the transition* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *falls, slight · during the transition* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### A say in our future

**What.**

*No group gains outsized economic power from AI, so influence is not newly concentrated; the state keeps capacity but has less fiscal room.* <sub>[assumed, low confidence]</sub>
> See economy.power.p1.

**Why.**

*Commodified AI and vanishing profits disperse economic weight away from firm owners.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that political influence follows economic weight.

**Who.**

***Young people entering work:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No specific mechanism.

***Mid-career office, knowledge and professional workers:** Professional bodies lose standing as their services are commodified.* <sub>[assumed, low confidence]</sub>
> Assumes occupational influence falls with displacement.

***Manual, trades, in-person service and care workers:** Unchanged or slightly stronger as their work gains value.* <sub>[assumed, low confidence]</sub>
> Assumed.

***Low-income households and those who rely on benefits:** Unchanged; cheap AI advice may ease dealing with institutions.* <sub>[assumed, low confidence]</sub>
> Assumed.

***Older workers and retirees:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No specific mechanism.

***Owners of capital, firms and AI:** Lose influence as profits are competed away.* <sub>[assumed, low confidence]</sub>
> Assumed.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, slight* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *narrows* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *falls, slight* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *falls, moderate* |

### A fair share of progress

**What.**

AI's gains are widely shared through prices: AI is accessible to the general population near the cost of inference, and goods are delivered near marginal cost. <sub>[p. v]</sub>

**Why.**

*With no profit margin, the surplus goes to users rather than owners; the wealth stored in profitable firms shrinks.* <sub>[derived, high confidence]</sub>
> See economy.gains.p2.

**Who.**

***Young people entering work:** Gain cheap access to education, advice and services without needing assets.* <sub>[derived, medium confidence]</sub>
> Benefits come through use, not ownership.

***Mid-career office, knowledge and professional workers:** Gain as consumers; lose some savings value in service-sector equities.* <sub>[assumed, low confidence]</sub>
> Assumes moderate equity holdings.

***Manual, trades, in-person service and care workers:** Gain as consumers with little asset exposure.* <sub>[assumed, medium confidence]</sub>
> Few assets.

***Low-income households and those who rely on benefits:** Gain most relative to their start: services like tax filing, legal and medical advice that were out of reach become nearly free.* <sub>[assumed, medium confidence]</sub>
> Assumes the poorest were most priced out of human-provided services.

***Older workers and retirees:** Gain as consumers but retirement portfolios lose as corporate profits and capital gains fall.* <sub>[assumed, low confidence]</sub>
> Assumes retirement savings are in equities.

**Owners of capital, firms and AI:** Lose: existing capital is displaced and profits vanish. <sub>[p. 12]</sub>

| | |
| --- | --- |
| Typical household | *rises, large* |
| Worst off | *Older workers and retirees*: *mixed, moderate* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *narrows* |
| Young people entering work | *rises, moderate* |
| Mid-career office, knowledge and professional workers | *mixed, moderate* |
| Manual, trades, in-person service and care workers | *rises, moderate* |
| Low-income households and those who rely on benefits | *rises, large* |
| Older workers and retirees | *mixed, moderate* |
| Owners of capital, firms and AI | falls, large |

## What it depends on

The outcome rests on new paid tasks appearing; without them the world becomes System Breaks, where labour and capital income both collapse. <sub>[p. 13]</sub>

It rests on open or cheap AI matching closed models; a sizable closed-model lead tips the world toward monopolistic pricing and Business as Usual. <sub>[p. 20]</sub>

Fiscal outcomes depend on whether policy stabilises nominal demand; the authors warn monetary or fiscal tools should be used cautiously to avoid adding to debt. <sub>[p. vii]</sub>

## Other dynamics

The authors expect broad social changes but do not analyse them; the model treats households as identical, so distributional effects are not estimated. <sub>[p. 22; p. 32]</sub>

The source gives two shares of revenue at risk: 17 percent in the text and 20 percent in Table 3. <sub>[p. 13]</sub>

## Key figures

Revenue is about a quarter lower than with monopolistic AI; simulated 2035 results are in Table 4 and Table B.1. <sub>[p. 16]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Share of federal revenue directly vulnerable (Table 3) | 20 | % | 2024 revenue mix | p. 14, Table 3 |
| Share of federal revenue directly vulnerable (text) | 17 | % | 2024 revenue mix | p. 13 |
| Total factor productivity increase needed for revenue neutrality | 15 | % | end state | p. 15 |
| Simulated unemployment rate during transition | 14.2 | % | 2025-2030 | p. 30 |
| Simulated core inflation (baseline 2.0) | -2 | % per year | 2025-2035 | p. 30 |
| Annual real GDP growth (baseline 1.8) | 1.9 | % | 2035 | p. 16, Table 4 |
| Nominal GDP (baseline 43.9) | 32.4 | $ trillions | 2035 | p. 16, Table 4 |
| Personal income tax revenue (baseline 14.0) | 15.6 | % of GDP | 2035 | p. 16, Table 4 |
| Corporate income tax revenue (baseline 2.8) | 1.9 | % of GDP | 2035 | p. 16, Table 4 |
| Real personal income tax revenue (baseline 4.0) | 4.7 | $ trillions | 2035 | p. 31, Table B.1 |
| Real corporate income tax revenue (baseline 0.80) | 0.57 | $ trillions | 2035 | p. 31, Table B.1 |
| Average interest rate on federal debt (baseline 3.5) | 1.5 | % | 2035 | p. 16, Table 4 |
