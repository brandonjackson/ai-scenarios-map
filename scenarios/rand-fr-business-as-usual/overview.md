# Business as Usual: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: the United States before labour-replacing AI: the 2024 federal revenue mix and the authors' no-AI baseline projection for 2025-2035. Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full text of the RAND report (version 2.0, May 2026, revising an August 2025 working paper): summary, main body, Appendices A-C. Skipped the references. Figures 2, 3 and A.1 are images with no text in the extraction. Locators are printed page numbers.

| Value | |
| --- | --- |
| read | full |

### set

One of four scenarios built from two questions: whether displaced workers find new paid tasks, and whether AI is priced monopolistically or at cost. This one has new tasks and monopolistic pricing. Siblings: Hyperconcentration, Price Shocks, System Breaks. <sub>[p. 9]</sub>

Each scenario is examined twice: a long-run end state in which all existing jobs are displaced, and a simulated nearer-term case in which 10 percent of the workforce is replaced. <sub>[p. iv]</sub>

| Value | |
| --- | --- |
| siblings | rand-fr-hyperconcentration, rand-fr-price-shocks, rand-fr-system-breaks (2x2 of new human tasks x AI pricing) |

### framing

The authors call the exercise a thought experiment: AI is a shock to labour and capital income, traced through to federal revenue. <sub>[p. 7]</sub>

To be conservative, AI is assumed to substitute for labour, not complement it, so the authors see their results as pessimistic. <sub>[p. 1]</sub>

The nearer-term case is a macroeconomic simulation (a FRB/US-based model) over ten years from 2025. <sub>[p. 28]</sub>

| Value | |
| --- | --- |
| framing | thought-experiment |

### authors likelihood

The four scenarios are extremes; the authors expect the real outcome to differ and to vary by market. <sub>[p. 9]</sub>

If AI complements some labour, the authors say scenarios with new human tasks (this one and Price Shocks) become more plausible. <sub>[p. 22]</sub>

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

In the simulation, unemployment jumps from 4.2 to 14.2 percent in 2025 and stays there for five years, then returns to baseline as people find new jobs. <sub>[p. 29]</sub>

In the long-run account, labour-market disruption is followed by stabilisation with people working in new industries. <sub>[p. 11]</sub>

## The premise

### summary

AI replaces human labour in existing industries, but displaced people find other valuable tasks paying the same wages on average. <sub>[p. 11]</sub>

AI is concentrated in a small number of firms in each market, which charge above input cost and earn higher profits than firms do today. <sub>[p. 11]</sub>

Labour income does not collapse, corporate profits rise, and this is the only scenario in which federal revenue is expected to increase. <sub>[p. 13]</sub>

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

AI resources are concentrated in a small number of firms within each market, possibly across markets, and priced monopolistically. <sub>[p. 11]</sub>

A sizable performance gap between closed- and open-weight models would signal that monopolistic pricing is more likely. <sub>[p. 20]</sub>

| Value | |
| --- | --- |
| concentration | few-providers |

### policy

No new policy is part of the scenario; the simulation assumes no fiscal response, leaving only the Federal Reserve's usual rate cuts. <sub>[p. 17]</sub>

The authors' illustrative options (not recommendations): shift taxes off labour, AI excise taxes, end profit shifting, cut debt, keep prices stable, pilot universal income, and regulate or nationalise AI monopolies. <sub>[p. 21; p. vii]</sub>

| Value | |
| --- | --- |
| stance | off |

## How the economy works

### growth

By assumption AI produces exactly what replaced workers produced, so real output is essentially unchanged by the switch; new human tasks add to it. <sub>[p. 17]</sub>

In the simulation, total factor productivity is raised 11 percent to hold output constant; real GDP growth in 2035 is 2.0 percent against a 1.8 percent baseline, while nominal GDP is $43.0 trillion against $43.9 trillion. <sub>[p. 29]</sub>

| Value | |
| --- | --- |
| gdp | rises, slight · 2.0 vs 1.8 % annual real GDP growth |
| productivity | rises, moderate · 11 % total factor productivity increase (modelling device) |

### labour

AI replaces rather than augments human work; displaced workers move into new industries, possibly social and emotional work ('smiles') that machines do not supply. <sub>[p. 8]</sub>

Historical precedent: about 60 percent of 2018 workers held job titles that did not exist in 1940. <sub>[p. 8]</sub>

*Employment returns to its prior level in the long run, after a transition the simulation puts at five years of 14.2 percent unemployment.* <sub>[assumed, medium confidence]</sub>
> New tasks absorb displaced workers (premise) and the simulation's unemployment shock ends after five years; nothing in the source changes participation or hours, so we assume both return to baseline.

| Value | |
| --- | --- |
| employment | unchanged |
| unemployment | unchanged |
| hours | *unchanged* |
| mode | mostly-replacement |

### wages

New tasks pay the same wages on average as the jobs lost, though pay could be set by different factors and differ for individuals. <sub>[p. 8]</sub>

*Labour's share of income falls a little: wage income is held at its old level while monopoly profits from automated markets come on top.* <sub>[derived, medium confidence]</sub>
> Total labour income is unchanged while profits rise above today's level, so profits take a larger share of national income.

*The source gives no reason for the spread of pay to change; we take it as unchanged.* <sub>[assumed, low confidence]</sub>
> Average pay is unchanged and the distribution is described as possibly similar; we assume no shift in dispersion.

| Value | |
| --- | --- |
| median_wage | unchanged |
| wage_inequality | *unchanged* |
| labour_share | *falls, slight* |

### gains

Model-owning firms collect profits above input costs (electricity, water, chips); the more a market is dominated by one firm, the higher profits are. <sub>[p. 11]</sub>

Market size may still shrink where price cuts are not offset by higher quantity, reducing aggregate profit in that market. <sub>[p. 11]</sub>

*Gains are mixed: AI owners take new profits, workers keep their average pay, and consumers pay no more than human labour cost.* <sub>[derived, medium confidence]</sub>
> A monopolist prices at or below the cost of human labour, so consumers do not lose, wages are held, and the surplus goes to AI owners.

| Value | |
| --- | --- |
| distribution | *mixed* |
| main_winners | AI model-owning firms and their shareholders; the federal Treasury through corporate tax |

### power

*The source does not discuss political power in this scenario. We infer some risk of influence: profits concentrate in a few firms and federal revenue leans more on their taxes.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that firms whose profits carry a growing share of revenue gain political leverage. The state's own capacity is not weakened, since revenue rises.

| Value | |
| --- | --- |
| state_capture | *some* |

### prices

Where a closed model dominates, a task's price is the lower of the monopoly price and the human price, so automated services get cheaper or stay put. <sub>[p. 25]</sub>

Simulated core inflation is 1.7 percent in 2035 against 2.0 percent at baseline; the average interest rate on federal debt is 3.4 against 3.5 percent. <sub>[p. 17]</sub>

| Value | |
| --- | --- |
| general_prices | falls, slight · 1.7 vs 2.0 % core inflation |
| scarce | AI capacity controlled by a few firms; inputs to run it (electricity, chips) |

### public finances

Long run: labour taxes hold up and corporate tax rises with AI profits, so net federal revenue could plausibly be higher. <sub>[p. 11; p. 15]</sub>

In the simulation for 2035, personal income tax is 14.2 percent of GDP (baseline 14.0) and corporate tax 3.6 percent (baseline 2.8). <sub>[p. 16]</sub>

The transition still bites: even with reemployment at similar pay, the fiscal shock equals a recession, and unemployment insurance spending spikes temporarily. <sub>[p. iv; p. 6]</sub>

*The fiscal position ends stronger than baseline and needs no response; the gain depends on profits not being shifted abroad.* <sub>[derived, medium confidence]</sub>
> Higher revenue with spending pressure only temporary leaves the balance better; profit shifting is the stated caveat.

| Value | |
| --- | --- |
| revenue | rises, slight · 3.6 vs 2.8 % of GDP, corporate income tax |
| spending_pressure | unchanged |
| fiscal_position | *stronger* |
| fiscal_response | *none-needed* |

### finance

When investors see monopolistic returns in AI firms, the economy keeps growing after the Fed cuts rates. <sub>[p. 17]</sub>

*Markets stay stable: inflation and debt interest end near baseline and no crisis is described.* <sub>[derived, medium confidence]</sub>
> Near-baseline inflation and interest rates with rising profits give no mechanism for a correction.

| Value | |
| --- | --- |
| stability | *stable* |

### international

Corporate-tax gains assume no tax avoidance such as moving intellectual property to foreign subsidiaries. <sub>[p. 9]</sub>

The analysis is closed-economy: if non-U.S. firms lead AI, the rents go abroad and business revenue falls; U.S. exporters of AI could raise it. <sub>[p. 22]</sub>

### to households

*Households feel this world mainly through jobs (a long transition into new work at similar average pay), through prices of automated services, and, for shareholders, through AI profits.* <sub>[derived, medium confidence]</sub>
> These are the channels the scenario moves; taxes and benefits change little because revenue is held up.

| Value | |
| --- | --- |
| main_channels | *jobs (transition to new tasks), prices of automated services, asset income from AI profits* |

## The social contract

### Effort is rewarded

**What.**

Work stays the organising principle: people lose existing jobs but find new paid tasks at the same average wage, after years of elevated unemployment. <sub>[p. 11]</sub>

**Why.**

*New industries absorb displaced labour while AI does the old tasks; returns to particular skills reset because new work is priced by different factors.* <sub>[derived, medium confidence]</sub>
> Follows from replacement plus new-task creation: old credentials lose value, average pay holds.

**Who.**

***Young people entering work:** Start careers in new industries with no sunk old-job skills to lose; first jobs come once the transition settles.* <sub>[assumed, low confidence]</sub>
> Assumes newcomers adapt to new tasks at least as easily as incumbents.

***Mid-career office, knowledge and professional workers:** Knowledge jobs are prime targets; experience and credentials in automated tasks lose value, and individual pay in new work may differ sharply.* <sub>[assumed, low confidence]</sub>
> Assumes high-paid knowledge work is among the first automated, as the authors' variant considers; their specific human capital does not carry over.

***Manual, trades, in-person service and care workers:** Social and emotional work is the source's candidate for new jobs, and robots arrive later and cost more, so their skills hold value best.* <sub>[assumed, low confidence]</sub>
> Derived from the 'smiles' channel and higher robot costs; assumes in-person workers are best placed for it.

***Low-income households and those who rely on benefits:** Face the same transition; new jobs at similar pay restore earnings, though spells of unemployment hit those with no savings hardest.* <sub>[derived, low confidence]</sub>
> Displacement is spread across the income distribution in the simulation; long run pay unchanged on average.

***Older workers and retirees:** Older displaced workers have the least time to retrain and recover through new tasks; some may leave work early.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that a five-year transition costs older workers more of their remaining career.

**Owners of capital, firms and AI:** AI owners earn profits above input costs on work humans used to do. <sub>[p. 11]</sub>

| | |
| --- | --- |
| Typical household | unchanged |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, slight* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *narrows* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *falls, slight* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *falls, slight* |
| Owners of capital, firms and AI | rises, moderate |

### Affordable essentials

**What.**

*Essentials stay within reach and become slightly easier: automated services cost no more than human labour did, wages hold, and inflation runs a little below baseline.* <sub>[derived, medium confidence]</sub>
> Prices capped at the human price, slightly lower inflation and unchanged average pay give a small real gain.

**Why.**

*Monopoly pricing keeps most of the cost saving as profit, so the fall in service prices is modest; physical essentials (housing, food, energy) are not discussed.* <sub>[derived, medium confidence]</sub>
> A monopolist prices between input cost and human cost, passing on little of the saving.

**Who.**

***Young people entering work:** Little change; earnings in new jobs buy roughly what earnings did before.* <sub>[derived, low confidence]</sub>
> Average pay and prices barely move.

***Mid-career office, knowledge and professional workers:** Gain most from cheaper automated services such as legal, accounting and advice, which loom larger in their spending.* <sub>[assumed, low confidence]</sub>
> Assumes higher earners spend more on knowledge services, where AI cuts prices.

***Manual, trades, in-person service and care workers:** Little change in what pay buys.* <sub>[assumed, low confidence]</sub>
> No mechanism moves their prices or pay.

***Low-income households and those who rely on benefits:** Budgets weighted to physical essentials gain little from cheaper services; unemployment spells during the transition strain them most.* <sub>[assumed, low confidence]</sub>
> Assumes low-income budgets are dominated by goods AI pricing does not touch.

***Older workers and retirees:** Retirees on indexed incomes see little change; slightly lower inflation is neutral to them.* <sub>[assumed, low confidence]</sub>
> Assumes indexed pensions and Social Security track prices.

***Owners of capital, firms and AI:** Unaffected on essentials; their gains come through profits.* <sub>[assumed, low confidence]</sub>
> Essentials are a small share of owners' budgets.

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Low-income households and those who rely on benefits*: *unchanged* |
| Best off | *Mid-career office, knowledge and professional workers* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *rises, slight* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### Reliable safety net

**What.**

The safety net is tested by a recession-sized transition, then holds: unemployment insurance spikes temporarily and revenue ends higher. <sub>[p. 6]</sub>

**Why.**

*Labour taxes, including the payroll taxes behind Social Security, recover as people return to work, and higher corporate tax adds to revenue.* <sub>[derived, medium confidence]</sub>
> Payroll tax depends on wages, which recover; profits add corporate revenue.

**Who.**

***Young people entering work:** Those without a work record get little from unemployment insurance during the transition, but the long-run net is unchanged.* <sub>[assumed, low confidence]</sub>
> Assumes standard eligibility rules tied to work history.

***Mid-career office, knowledge and professional workers:** Displaced professionals rely on temporary benefits through a five-year spell; long run unchanged.* <sub>[derived, low confidence]</sub>
> Temporary benefits are shorter than the simulated unemployment spell.

***Manual, trades, in-person service and care workers:** Unchanged; the net is no weaker once the transition ends.* <sub>[derived, low confidence]</sub>
> Revenue recovers and rises.

***Low-income households and those who rely on benefits:** Programmes are funded at least as well as before; no expansion is assumed.* <sub>[derived, low confidence]</sub>
> Higher revenue but no policy change.

***Older workers and retirees:** Older workers displaced late face years out of work on temporary benefits; Social Security financing is not weakened.* <sub>[assumed, low confidence]</sub>
> Assumes older workers find new tasks hardest, so they lean longest on short benefits.

***Owners of capital, firms and AI:** Unaffected; they do not depend on the net.* <sub>[assumed, low confidence]</sub>
> Owners' income rises.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Older workers and retirees*: *falls, slight · during the transition* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *falls, slight · during the transition* |
| Owners of capital, firms and AI | *unchanged* |

### Time for what matters

**What.**

*The source says nothing about hours or leisure. With work restored at similar pay, time for family and community is roughly as before, after a transition of unwanted idleness for the displaced.* <sub>[assumed, low confidence]</sub>
> Assumes hours in new tasks match those in old jobs.

**Why.**

*No mechanism in the scenario changes working time; AI output replaces labour one-for-one and new work replaces old.* <sub>[derived, low confidence]</sub>
> Without productivity gains to workers there is no income effect to buy more leisure.

**Who.**

***Young people entering work:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Mid-career office, knowledge and professional workers:** Unchanged in the long run; career disruption during the move to new work.* <sub>[assumed, low confidence]</sub>
> Transition costs fall on displaced knowledge workers.

***Manual, trades, in-person service and care workers:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Low-income households and those who rely on benefits:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Older workers and retirees:** Some displaced older workers retire earlier than planned, gaining time but not by choice.* <sub>[assumed, low confidence]</sub>
> Assumes early exit for those who cannot re-enter.

***Owners of capital, firms and AI:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Older workers and retirees*: *mixed, slight* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *unchanged* |

### A say in our future

**What.**

*Democratic institutions keep working and the state keeps fiscal room, but economic weight shifts toward a few AI firms whose windfall profits the authors suggest may need regulating.* <sub>[assumed, low confidence]</sub>
> Stronger finances preserve state capacity; concentration adds the assumed influence risk.

**Why.**

*Monopolistic AI markets concentrate profit and make federal revenue more dependent on a few firms.* <sub>[derived, low confidence]</sub>
> Corporate tax rises as a share of GDP while it comes from concentrated firms.

**Who.**

***Young people entering work:** Slightly less weight against concentrated corporate interests.* <sub>[assumed, low confidence]</sub>
> Assumed general shift of influence to AI owners.

***Mid-career office, knowledge and professional workers:** Slightly less weight; professional bodies lose leverage as their tasks are automated.* <sub>[assumed, low confidence]</sub>
> Assumes occupational bargaining power falls with displacement.

***Manual, trades, in-person service and care workers:** Little change; their work gains relative value.* <sub>[assumed, low confidence]</sub>
> Bargaining position holds.

***Low-income households and those who rely on benefits:** Slightly less weight as public priorities lean toward the firms that fund more of the budget.* <sub>[assumed, low confidence]</sub>
> Assumed influence shift.

***Older workers and retirees:** Little change.* <sub>[assumed, low confidence]</sub>
> No specific mechanism.

***Owners of capital, firms and AI:** Gain influence as AI profits and their tax payments grow.* <sub>[assumed, low confidence]</sub>
> Assumed link from economic to political weight.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, slight* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *widens* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *falls, slight* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *rises, moderate* |

### A fair share of progress

**What.**

AI's gains go mainly to its owners: the wages of replaced labour largely become business profit, while workers end up where they were. <sub>[p. iv]</sub>

**Why.**

*Monopoly pricing captures the cost saving as profit; consumers get services no dearer than before and workers' average pay is unchanged.* <sub>[derived, medium confidence]</sub>
> Surplus goes to owners; others see small price gains.

**Who.**

***Young people entering work:** Little share: few assets, wages as before.* <sub>[assumed, low confidence]</sub>
> Assumes young people hold little equity.

***Mid-career office, knowledge and professional workers:** A small share through retirement savings and shares in AI firms.* <sub>[assumed, low confidence]</sub>
> Assumes moderate equity holdings.

***Manual, trades, in-person service and care workers:** Little share beyond slightly cheaper services.* <sub>[assumed, low confidence]</sub>
> Few assets.

***Low-income households and those who rely on benefits:** Almost no share in AI wealth; gains limited to services priced no higher than human labour.* <sub>[assumed, low confidence]</sub>
> No equity, no redistribution assumed.

***Older workers and retirees:** Retirees holding equities and pension funds share in higher AI profits.* <sub>[assumed, low confidence]</sub>
> Assumes retirement wealth is invested in listed firms including AI owners.

**Owners of capital, firms and AI:** Capture most of the gain as monopoly profit. <sub>[p. 9]</sub>

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Low-income households and those who rely on benefits*: *unchanged* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *rises, slight* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | rises, large |

## What it depends on

Everything rests on displaced people finding new paid tasks; without them this becomes Hyperconcentration, where labour revenue collapses. <sub>[p. 11]</sub>

It also rests on AI staying closed and concentrated; if open-weight models match closed ones, pricing falls to cost and the world tips toward Price Shocks. <sub>[p. 20]</sub>

Revenue gains require that profits are taxed in the U.S.; foreign AI leaders or profit shifting would erase them. If high earners are displaced first with a gap in replacement pay, the shock is severe even with new jobs. <sub>[p. 18]</sub>

## Other dynamics

The authors expect broad social changes but do not analyse them; the model treats households as identical, so distributional effects are not estimated. <sub>[p. 22; p. 32]</sub>

## Key figures

In 2024, 84 percent of federal revenue came from individual income and payroll taxes; about two-thirds is tied directly to labour. <sub>[p. iv]</sub>

Under the 2024 revenue mix, 0 percent of federal revenue is directly vulnerable in this scenario; simulated 2035 results are in Table 4. <sub>[p. 15]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Share of federal revenue directly vulnerable | 0 | % | 2024 revenue mix | p. 14, Table 3 |
| Simulated unemployment rate during transition | 14.2 | % | 2025-2030 | p. 29 |
| Total factor productivity increase used to hold output constant | 11 | % | 2025-2035 | p. 29 |
| Annual real GDP growth (baseline 1.8) | 2 | % | 2035 | p. 16, Table 4 |
| Nominal GDP (baseline 43.9) | 43 | $ trillions | 2035 | p. 16, Table 4 |
| Personal income tax revenue (baseline 14.0) | 14.2 | % of GDP | 2035 | p. 16, Table 4 |
| Corporate income tax revenue (baseline 2.8) | 3.6 | % of GDP | 2035 | p. 16, Table 4 |
| Real corporate income tax revenue (baseline 0.80) | 1.05 | $ trillions | 2035 | p. 31, Table B.1 |
| Average interest rate on federal debt (baseline 3.5) | 3.4 | % | 2035 | p. 16, Table 4 |
| Core inflation (baseline 2.0) | 1.7 | % | 2035 | p. 16, Table 4 |
