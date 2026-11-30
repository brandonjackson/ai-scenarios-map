# Hyperconcentration: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: the United States before labour-replacing AI: the 2024 federal revenue mix and the authors' no-AI baseline projection for 2025-2035. Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full text of the RAND report (version 2.0, May 2026, revising an August 2025 working paper): summary, main body, Appendices A-C. Skipped the references. Figures 2, 3 and A.1 are images with no text in the extraction. Locators are printed page numbers.

| Value | |
| --- | --- |
| read | full |

### set

One of four scenarios built from two questions: whether displaced workers find new paid tasks, and whether AI is priced monopolistically or at cost. This one has no new tasks and monopolistic pricing. Siblings: Business as Usual, Price Shocks, System Breaks. <sub>[p. 9]</sub>

Each scenario is examined twice: a long-run end state in which all existing jobs are displaced, and a simulated nearer-term case in which 10 percent of the workforce is replaced. <sub>[p. iv]</sub>

| Value | |
| --- | --- |
| siblings | rand-fr-business-as-usual, rand-fr-price-shocks, rand-fr-system-breaks (2x2 of new human tasks x AI pricing) |

### framing

The authors call the exercise a thought experiment: AI is a shock to labour and capital income, traced through to federal revenue. <sub>[p. 7]</sub>

To be conservative, AI is assumed to substitute for labour, not complement it, so the authors see their results as pessimistic. <sub>[p. 1]</sub>

The nearer-term case is a macroeconomic simulation (a FRB/US-based model) over ten years from 2025. <sub>[p. 28]</sub>

| Value | |
| --- | --- |
| framing | thought-experiment |

### authors likelihood

The four scenarios are extremes; the authors expect the real outcome to differ and to vary by market. <sub>[p. 9]</sub>

If AI complements some labour, the authors say the scenarios with new tasks become more plausible, implicitly making this one less so. <sub>[p. 22]</sub>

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

In the simulation, labour force participation falls from 62.7 to 52.7 percent in 2025 and stays down for the full ten years: displaced people never return to work. <sub>[p. 29]</sub>

## The premise

### summary

AI replaces human labour in existing industries and no new valuable tasks appear, so unemployment spreads to the vast majority of the population. <sub>[p. 11]</sub>

AI is owned by a small number of firms, possibly just one, which price it monopolistically and keep profits. <sub>[p. 11]</sub>

Labour-based federal revenue collapses, transfers cannot sustain living standards, and prices may stay too high for many. <sub>[p. 12]</sub>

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

Supply is hyperconcentrated: a few firms or a single one, possibly one monopolist per knowledge-work sector. High entry barriers such as proprietary data, compute needs or specialised algorithms sustain it. <sub>[p. 9]</sub>

A sizable performance gap between closed- and open-weight models would signal that monopolistic pricing is more likely. <sub>[p. 20]</sub>

| Value | |
| --- | --- |
| concentration | near-monopoly |

### policy

No new policy is part of the scenario: existing transfer programmes carry the load and the simulation assumes no fiscal response. <sub>[p. 17]</sub>

The authors' illustrative options include universal income for no-new-job scenarios and regulating, specially taxing or nationalising AI monopolies; they note universal income would worsen the fiscal position if federally funded. <sub>[p. vii; p. 21]</sub>

| Value | |
| --- | --- |
| stance | off |

## How the economy works

### growth

By assumption AI produces exactly what replaced workers produced, so real output is essentially unchanged; there is no new human work to add to it. <sub>[p. 17]</sub>

In the simulation, total factor productivity is raised 5 percent; real GDP growth in 2035 equals the 1.8 percent baseline, while nominal GDP is $48.3 trillion against $43.9 trillion because of higher inflation. <sub>[p. 29]</sub>

Capital productivity would need to rise about 77 percent to keep revenue neutral. <sub>[p. 15]</sub>

| Value | |
| --- | --- |
| gdp | unchanged · 1.8 vs 1.8 % annual real GDP growth |
| productivity | rises, moderate · 5 % total factor productivity increase (modelling device) |

### labour

AI replaces work outright and no new tasks appear; in the long run the vast majority are without paid work. <sub>[p. 1]</sub>

*Hours of paid work fall with employment; those still working are a shrinking minority.* <sub>[derived, high confidence]</sub>
> With no new tasks, paid hours fall in proportion to lost jobs.

| Value | |
| --- | --- |
| employment | falls, transformative |
| unemployment | rises, transformative |
| hours | *falls, transformative* |
| mode | mostly-replacement |

### wages

Most of the wages and salaries of replaced labour become business profit for the AI monopolists. <sub>[p. iv]</sub>

Households lose most labour income; transfers replace part of it but leave a dramatic fall in the ability to consume. <sub>[p. 11]</sub>

*The source says nothing about pay dispersion among the few still employed; earnings inequality across the population rises because most earn nothing, but wage dispersion as such is unclear.* <sub>[derived, low confidence]</sub>
> Inequality of earnings rises mechanically when most earnings fall to zero; we add nothing about pay of the remaining workers.

| Value | |
| --- | --- |
| median_wage | *falls, transformative* |
| wage_inequality | *mixed, large* |
| labour_share | falls, transformative |

### gains

Gains are captured by the AI monopolists; business income may still rise or fall depending on how far lost consumption shrinks markets. <sub>[p. 12]</sub>

High-paid jobs may be the most profitable for a monopolist to replace, unless their compute costs are much higher. <sub>[p. 18]</sub>

| Value | |
| --- | --- |
| distribution | concentrated |
| main_winners | the AI monopolist firm or firms and their shareholders |

### power

*The source does not describe political power, but the authors raise regulating or nationalising AI monopolies. We infer substantial risk of capture: one or a few firms receive most national income while the state loses its labour tax base.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that firms holding most income and the remaining tax base gain leverage over a fiscally weakened state.

| Value | |
| --- | --- |
| state_capture | *substantial* |

### prices

Lower costs could cut prices, but monopolists keep profits, so prices may still be too high for many. <sub>[p. 12]</sub>

Concentrated AI drives inflation and interest rates up most when workers find no new jobs: simulated core inflation is 3.5 percent in 2035 against 2.0 percent; debt interest 4.1 against 3.5 percent. <sub>[p. 17]</sub>

Sticky prices would force households to draw on transfers or savings while labour income falls immediately. <sub>[p. 12]</sub>

| Value | |
| --- | --- |
| general_prices | rises, moderate · by 2035 in the 10-percent simulation · 3.5 vs 2.0 % core inflation |
| scarce | income and purchasing power; AI services controlled by monopolists |

### public finances

About 65 percent of federal revenue is directly vulnerable (all payroll tax and the labour share of income tax); business, excise and customs taxes are exposed to falling consumption. <sub>[p. 12]</sub>

Higher corporate tax cannot offset lost labour taxes because business income is taxed at lower rates, so revenue likely declines. <sub>[p. 12]</sub>

Spending rises as transfer payments increase. <sub>[p. 12]</sub>

In the 2035 simulation, personal income tax falls to 12.5 percent of GDP (baseline 14.0) while corporate tax is 3.0 percent (baseline 2.8), and debt interest rises to 4.1 percent. <sub>[p. vi]</sub>

*In the long-run end state the federal budget is in crisis: two-thirds of revenue erodes, transfer spending rises and borrowing costs climb, with no response assumed.* <sub>[derived, medium confidence]</sub>
> Revenue loss of this size plus higher spending and interest cannot be absorbed without new policy, which the scenario does not include.

| Value | |
| --- | --- |
| revenue | falls, transformative · 65 % of federal revenue directly vulnerable |
| spending_pressure | rises, large |
| fiscal_position | *crisis* |
| fiscal_response | unclear |

### finance

Monopoly returns attract investors and keep the economy growing in the model. <sub>[p. 17]</sub>

*Markets are volatile rather than in crisis: AI equity values are supported by monopoly profits, but rising inflation and interest rates, falling consumption and a strained Treasury add risk.* <sub>[assumed, low confidence]</sub>
> Profits support asset prices, while higher rates and fiscal stress raise the chance of repricing.

| Value | |
| --- | --- |
| stability | *volatile* |

### international

If the monopolist is foreign, the rents leave the country and business revenue falls instead of rising. <sub>[p. 22]</sub>

With mass unemployment at home and stronger labour markets abroad, Americans may emigrate, shrinking the tax base further. <sub>[p. 22]</sub>

### to households

*Households feel this world through the loss of jobs and wages above all, then through transfers that fall short and prices that stay high; only shareholders in AI firms gain through assets.* <sub>[derived, high confidence]</sub>
> Labour income was most households' main income; transfers and prices determine what remains.

| Value | |
| --- | --- |
| main_channels | *jobs and wages (lost), transfers, prices, asset income for AI shareholders* |

## The social contract

### Effort is rewarded

**What.**

Effort no longer leads anywhere for most people: there are no paid tasks to find, and the vast majority are unemployed. <sub>[p. 15]</sub>

**Why.**

*AI replaces labour at least as cheaply as humans and no new tasks emerge, so the return to work and to skills falls toward zero.* <sub>[derived, high confidence]</sub>
> Without demand for labour, credentials and experience have no market value.

**Who.**

***Young people entering work:** Never get a first job; there is no ladder to climb.* <sub>[derived, high confidence]</sub>
> No hiring into any existing or new task.

***Mid-career office, knowledge and professional workers:** Lose high pay, careers and the value of years of training; high-paid jobs may be the most profitable to automate.* <sub>[derived, medium confidence]</sub>
> Largest earnings and human capital lost; monopolist incentive to target them first.

***Manual, trades, in-person service and care workers:** Lose their jobs too, perhaps later, as robots take time to build and cost more to run.* <sub>[derived, medium confidence]</sub>
> Physical automation is slower and dearer, delaying but not preventing displacement.

***Low-income households and those who rely on benefits:** Lose low-paid work; the drop in earnings is smaller in absolute terms than for higher earners.* <sub>[derived, medium confidence]</sub>
> All labour income goes; those earning least lose least in money.

***Older workers and retirees:** Older workers lose jobs; retirees, whose working lives are behind them, are least affected on this promise.* <sub>[derived, medium confidence]</sub>
> Retirees no longer depend on returns to effort.

**Owners of capital, firms and AI:** Earn the returns that labour used to earn. <sub>[p. iv]</sub>

| | |
| --- | --- |
| Typical household | falls, transformative |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, transformative* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *falls, transformative* |
| Mid-career office, knowledge and professional workers | *falls, transformative* |
| Manual, trades, in-person service and care workers | *falls, transformative* |
| Low-income households and those who rely on benefits | *falls, large* |
| Older workers and retirees | *falls, moderate* |
| Owners of capital, firms and AI | rises, transformative |

### Affordable essentials

**What.**

Essentials move out of reach for many: incomes collapse to partial transfers while monopoly pricing keeps prices up. <sub>[p. 11]</sub>

**Why.**

*Labour income disappears, transfers replace only part of it, and monopolists keep profits, so prices fall too little; simulated inflation rises.* <sub>[derived, high confidence]</sub>
> Income falls far more than prices.

**Who.**

***Young people entering work:** With no work history, many fail programme qualifications and have no savings to draw on.* <sub>[assumed, medium confidence]</sub>
> Assumes unemployment insurance and disability insurance require a work record young people lack.

**Mid-career office, knowledge and professional workers:** Lose the most income but can draw on savings and assets for a time. <sub>[p. 18]</sub>

***Manual, trades, in-person service and care workers:** Lose wages with modest savings; essentials become hard to afford.* <sub>[assumed, low confidence]</sub>
> Assumes average savings for middle earners.

***Low-income households and those who rely on benefits:** Already rely partly on in-kind programmes for food, housing and energy; their relative fall in income is smaller, but higher prices bite.* <sub>[assumed, low confidence]</sub>
> Existing need-based in-kind programmes target essentials; rising inflation erodes cash income.

**Older workers and retirees:** Retirees keep Social Security until its payroll-funded trust fund runs dry, then benefits shrink. <sub>[p. 6]</sub>

***Owners of capital, firms and AI:** Unaffected; incomes rise.* <sub>[derived, high confidence]</sub>
> Profits replace wages as income.

| | |
| --- | --- |
| Typical household | *falls, large* |
| Worst off | *Young people entering work*: *falls, transformative* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *falls, transformative* |
| Mid-career office, knowledge and professional workers | *falls, large* |
| Manual, trades, in-person service and care workers | *falls, large* |
| Low-income households and those who rely on benefits | *falls, large* |
| Older workers and retirees | *falls, moderate* |
| Owners of capital, firms and AI | *unchanged* |

### Reliable safety net

**What.**

The safety net is overwhelmed: programmes have qualifications that exclude some of the unemployed and time limits, and were never built for permanent mass joblessness. <sub>[p. 11]</sub>

With high and rising debt, the government may be unable to provide a strong safety net in a large labour disruption. <sub>[p. 6]</sub>

**Why.**

Demand for transfers surges while payroll and income taxes that fund them collapse; existing programmes are temporary or cover specific goods only. <sub>[p. 6]</sub>

**Who.**

***Young people entering work:** Largely excluded: no earnings record for unemployment or disability insurance.* <sub>[assumed, medium confidence]</sub>
> Assumes current work-history eligibility rules continue.

***Mid-career office, knowledge and professional workers:** Get temporary unemployment insurance, then little; savings are the real cushion.* <sub>[derived, medium confidence]</sub>
> Time-limited benefits run out in permanent unemployment.

***Manual, trades, in-person service and care workers:** Same exhaustion of temporary benefits, with fewer savings.* <sub>[assumed, low confidence]</sub>
> As above.

***Low-income households and those who rely on benefits:** Already in need-based in-kind programmes, which are not time-limited; these are strained but remain, so their relative loss is smallest.* <sub>[assumed, low confidence]</sub>
> Need-based programmes continue; their pre-shock income relied less on wages.

***Older workers and retirees:** Social Security depends on payroll tax, which collapses; once the trust fund is exhausted, benefits shrink sharply.* <sub>[derived, medium confidence]</sub>
> Payroll tax revenue is fully vulnerable; current law cuts benefits to match.

***Owners of capital, firms and AI:** Do not rely on the net.* <sub>[derived, high confidence]</sub>
> Their income rises.

| | |
| --- | --- |
| Typical household | falls, large |
| Worst off | *Older workers and retirees*: *falls, large* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *widens* |
| Young people entering work | *falls, large* |
| Mid-career office, knowledge and professional workers | *falls, large* |
| Manual, trades, in-person service and care workers | *falls, large* |
| Low-income households and those who rely on benefits | *falls, moderate* |
| Older workers and retirees | *falls, large* |
| Owners of capital, firms and AI | *unchanged* |

### Time for what matters

**What.**

*Most people have time freed from paid work, but as enforced idleness without income rather than chosen leisure; the authors expect broad social change but do not describe it.* <sub>[assumed, low confidence]</sub>
> Hours fall to near zero while income and consumption collapse; adds the assumption that involuntary idleness is not experienced as time for what matters.

**Why.**

*Paid work disappears, but income does not follow people into their new time; money pressure and loss of work's structure crowd out family and community life.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that financial stress and lost routine reduce the value of free time.

**Who.**

***Young people entering work:** Unlimited time, no work-based identity or income to build a life on.* <sub>[assumed, low confidence]</sub>
> As above.

***Mid-career office, knowledge and professional workers:** Lose career identity; savings let some use the time well for a while.* <sub>[assumed, low confidence]</sub>
> Wealth cushions; identity loss is assumed.

***Manual, trades, in-person service and care workers:** More time, under financial strain.* <sub>[assumed, low confidence]</sub>
> As above.

***Low-income households and those who rely on benefits:** More time, under the most financial strain.* <sub>[assumed, low confidence]</sub>
> As above.

***Older workers and retirees:** Retirees' time is unchanged; older workers are pushed into early retirement.* <sub>[derived, low confidence]</sub>
> Retirees were already out of work.

***Owners of capital, firms and AI:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

| | |
| --- | --- |
| Typical household | *mixed, large* |
| Worst off | *Young people entering work*: *mixed, large* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *mixed, large* |
| Mid-career office, knowledge and professional workers | *mixed, large* |
| Manual, trades, in-person service and care workers | *mixed, large* |
| Low-income households and those who rely on benefits | *mixed, large* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### A say in our future

**What.**

Most people lose economic leverage and the state loses its tax base, while one or a few AI firms hold most of the income; the authors float regulation or nationalisation, which would need large legal changes. <sub>[p. 21]</sub>

**Why.**

*Concentrated ownership plus the collapse of labour-based revenue shifts power toward AI owners and weakens the state's capacity to act.* <sub>[assumed, low confidence]</sub>
> See economy.power.p1.

**Who.**

***Young people entering work:** No labour-market voice; dependent on public decisions they have little power over.* <sub>[assumed, low confidence]</sub>
> Assumed.

***Mid-career office, knowledge and professional workers:** Lose professional influence but keep resources to organise.* <sub>[assumed, low confidence]</sub>
> Wealth supports voice.

***Manual, trades, in-person service and care workers:** Lose bargaining power with their jobs.* <sub>[assumed, low confidence]</sub>
> Assumed.

***Low-income households and those who rely on benefits:** Most dependent on a state whose revenue now hinges on a few firms.* <sub>[assumed, low confidence]</sub>
> Assumed.

***Older workers and retirees:** A large voting bloc defending Social Security, but its funding base is gone.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that older voters keep electoral weight.

***Owners of capital, firms and AI:** Gain great influence as holders of most income and the remaining tax base.* <sub>[assumed, low confidence]</sub>
> Assumed.

| | |
| --- | --- |
| Typical household | *falls, large* |
| Worst off | *Low-income households and those who rely on benefits*: *falls, large* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *falls, large* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *falls, large* |
| Low-income households and those who rely on benefits | *falls, large* |
| Older workers and retirees | *falls, moderate* |
| Owners of capital, firms and AI | *rises, large* |

### A fair share of progress

**What.**

*AI's gains are not shared: the wages it replaces become profit for one or a few firms, and most households can afford less than before.* <sub>[derived, high confidence]</sub>
> Concentrated ownership with monopoly pricing and no new work routes the surplus to owners.

**Why.**

*Ownership, not work, determines who benefits; prices stay above cost, so even access to AI's products is limited by income.* <sub>[derived, high confidence]</sub>
> Follows from monopoly pricing plus lost labour income.

**Who.**

***Young people entering work:** No assets and no wages: shut out of both the products and the wealth.* <sub>[assumed, medium confidence]</sub>
> Assumes young people hold little equity.

***Mid-career office, knowledge and professional workers:** Some share via savings invested in equities, outweighed by lost pay.* <sub>[assumed, low confidence]</sub>
> Assumes moderate equity holdings.

***Manual, trades, in-person service and care workers:** Little share.* <sub>[assumed, low confidence]</sub>
> Few assets.

***Low-income households and those who rely on benefits:** No share in the wealth; reliant on transfers.* <sub>[assumed, medium confidence]</sub>
> No assets.

***Older workers and retirees:** Retirement portfolios holding AI firms share in monopoly profits, partly offsetting Social Security cuts.* <sub>[assumed, low confidence]</sub>
> Assumes retirement wealth is in listed equities.

***Owners of capital, firms and AI:** Capture most of the gain.* <sub>[derived, high confidence]</sub>
> Profits take the place of wages.

| | |
| --- | --- |
| Typical household | *falls, large* |
| Worst off | *Young people entering work*: *falls, large* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *falls, large* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *falls, large* |
| Low-income households and those who rely on benefits | *falls, large* |
| Older workers and retirees | *mixed, moderate* |
| Owners of capital, firms and AI | *rises, transformative* |

## What it depends on

The outcome rests on no new paid tasks appearing; if they do, the world becomes Business as Usual, where revenue can rise. <sub>[p. 11]</sub>

It also rests on closed models keeping a performance lead; if open-weight models catch up, pricing falls to cost and the world tips toward System Breaks. <sub>[p. 20]</sub>

Whatever corporate revenue there is depends on monopoly profits being taxed at home rather than shifted to foreign subsidiaries. <sub>[p. 9]</sub>

The simulation is gentler than the end state: it assumes transfers sustain 60 percent of prior consumption, which may not hold. <sub>[p. 17]</sub>

## Other dynamics

The authors expect broad social changes but do not analyse them; the model treats households as identical, so distributional effects are not estimated. <sub>[p. 22; p. 32]</sub>

## Key figures

In 2024, 84 percent of federal revenue came from individual income and payroll taxes. <sub>[p. iv]</sub>

Two-thirds of federal revenue is directly vulnerable in this scenario; simulated 2035 results are in Table 4. <sub>[p. 12]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Share of federal revenue directly vulnerable | 65 | % | 2024 revenue mix | p. 14, Table 3 |
| Capital productivity increase needed for revenue neutrality | 77 | % | end state | p. 15 |
| Simulated labour force participation rate (baseline 62.7) | 52.7 | % | 2025-2035 | p. 29 |
| Total factor productivity increase used to hold output constant | 5 | % | 2025-2035 | p. 29 |
| Annual real GDP growth (baseline 1.8) | 1.8 | % | 2035 | p. 16, Table 4 |
| Nominal GDP (baseline 43.9) | 48.3 | $ trillions | 2035 | p. 16, Table 4 |
| Personal income tax revenue (baseline 14.0) | 12.5 | % of GDP | 2035 | p. 16, Table 4 |
| Corporate income tax revenue (baseline 2.8) | 3 | % of GDP | 2035 | p. 16, Table 4 |
| Real personal income tax revenue (baseline 4.0) | 3.5 | $ trillions | 2035 | p. 31, Table B.1 |
| Average interest rate on federal debt (baseline 3.5) | 4.1 | % | 2035 | p. 16, Table 4 |
| Core inflation (baseline 2.0) | 3.5 | % | 2035 | p. 16, Table 4 |
