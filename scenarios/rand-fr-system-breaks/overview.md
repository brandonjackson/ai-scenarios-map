# System Breaks: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: the United States before labour-replacing AI: the 2024 federal revenue mix and the authors' no-AI baseline projection for 2025-2035. Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full text of the RAND report (version 2.0, May 2026, revising an August 2025 working paper): summary, main body, Appendices A-C. Skipped the references. Figures 2, 3 and A.1 are images with no text in the extraction. Locators are printed page numbers.

| Value | |
| --- | --- |
| read | full |

### set

One of four scenarios built from two questions: whether displaced workers find new paid tasks, and whether AI is priced monopolistically or at cost. This one has no new tasks and at-cost pricing. Siblings: Business as Usual, Hyperconcentration, Price Shocks. <sub>[p. 9]</sub>

Each scenario is examined twice: a long-run end state in which all existing jobs are displaced, and a simulated nearer-term case in which 10 percent of the workforce is replaced. <sub>[p. iv]</sub>

| Value | |
| --- | --- |
| siblings | rand-fr-business-as-usual, rand-fr-hyperconcentration, rand-fr-price-shocks (2x2 of new human tasks x AI pricing) |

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

In the simulation, labour force participation falls from 62.7 to 52.7 percent in 2025 and stays down for ten years. <sub>[p. 30]</sub>

Core consumer prices fall 2 percent a year for the whole decade. <sub>[p. 31]</sub>

## The premise

### summary

Labour income disappears as demand for labour becomes demand for AI, and no new tasks appear. <sub>[p. 13]</sub>

AI is so cheap and widely available that human labour cannot compete and most capital loses its value; AI earns no substantive profit. <sub>[p. 13]</sub>

People without transfers cannot buy goods from nonautomated industries; the economy stops working as it has, and federal revenue may collapse. <sub>[p. 13]</sub>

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

Automated systems are widely distributed and accessible at cost, like open-weight models that run on personal devices. <sub>[p. 9; p. 13]</sub>

| Value | |
| --- | --- |
| concentration | public-or-open |

### policy

No new policy is part of the scenario; the simulation assumes no fiscal response. <sub>[p. 17]</sub>

The authors' illustrative options: a universal income or asset programme to sustain consumption where humans find no new jobs, needing a robust funding source, and tools to stabilise nominal demand under deflation. <sub>[p. vii; p. 21]</sub>

| Value | |
| --- | --- |
| stance | off |

## How the economy works

### growth

By assumption AI produces what replaced workers did, so real output is unchanged at first; the authors warn the model may not capture behaviour this far from the status quo. <sub>[p. 17; p. 32]</sub>

In the simulation, real growth in 2035 is 1.7 percent against 1.8 at baseline, and nominal GDP is $33.2 trillion against $43.9 trillion. <sub>[p. 17]</sub>

Productivity growth does not raise revenue here, so there is no revenue-neutral level. <sub>[p. 15]</sub>

| Value | |
| --- | --- |
| gdp | falls, slight · 1.7 vs 1.8 % annual real GDP growth |
| productivity | rises, moderate · 5 % total factor productivity increase (modelling device) |

### labour

AI replaces labour outright and no new tasks appear; human labour cannot compete with cheap automation. <sub>[p. 1]</sub>

*Paid employment and hours fall toward zero in the long run.* <sub>[derived, high confidence]</sub>
> With labour income gone and no new tasks, paid work disappears.

| Value | |
| --- | --- |
| employment | falls, transformative |
| unemployment | *rises, transformative* |
| hours | *falls, transformative* |
| mode | mostly-replacement |

### wages

Labour income goes away; capital income also declines. <sub>[p. 13]</sub>

*The source says nothing about pay for any work that remains; with most earnings at zero, wage dispersion as such is unclear.* <sub>[derived, low confidence]</sub>
> No remaining-wage mechanism is described.

*Labour's share collapses; output is priced at input cost, so income flows mainly to suppliers of energy, chips and physical inputs.* <sub>[assumed, low confidence]</sub>
> At-cost pricing means revenue covers only inputs; adds the assumption that input suppliers keep some margin.

| Value | |
| --- | --- |
| median_wage | falls, transformative |
| wage_inequality | *mixed, large* |
| labour_share | *falls, transformative* |

### gains

*There are few winners: workers lose labour income, owners lose profits and capital value, and cheap goods benefit only those who still have income.* <sub>[derived, medium confidence]</sub>
> Both income channels shrink; low prices help only those with transfers or other income.

| Value | |
| --- | --- |
| distribution | *mixed* |
| main_winners | *consumers who keep an income (transfer recipients); suppliers of physical inputs* |

### power

*The source does not discuss political power. No owner class gains from AI, so capture is unlikely; but with 83 percent of revenue exposed, the state's capacity to act is gravely weakened.* <sub>[assumed, low confidence]</sub>
> Without concentrated profits there is no capturing interest; adds the assumption that fiscal collapse limits state action.

| Value | |
| --- | --- |
| state_capture | *none* |

### prices

Prices of AI-produced goods fall toward input cost; the simulation sets core inflation at minus 2 percent a year against plus 2 at baseline. <sub>[p. 24]</sub>

Goods from nonautomated industries are hard to afford for anyone without transfers. <sub>[p. 13]</sub>

| Value | |
| --- | --- |
| general_prices | falls, large · -2.0 vs 2.0 % core inflation per year |
| scarce | income; goods from nonautomated industries |

### public finances

83 percent of federal tax revenue is directly vulnerable, from both labour and capital; every tax type is expected to fall except other revenue. <sub>[p. 13]</sub>

In the simulation, the productivity gain from AI is not taxed as corporate income because AI is provided at cost; corporate tax falls to 0.7 percent of GDP in 2035 against 2.8 percent. <sub>[p. 30]</sub>

Deflation cuts nominal GDP and revenue against a nominal debt, making debt service harder. <sub>[p. 17]</sub>

Spending pressure rises as nearly everyone needs transfers; the model's assumption that transfers sustain 60 percent of prior consumption may not hold in this scenario. <sub>[p. 17]</sub>

*The fiscal position is in crisis: most of the tax base disappears while transfer needs soar and deflation enlarges the real debt, with no response assumed.* <sub>[derived, high confidence]</sub>
> Revenue collapse, rising needs and higher real debt cannot coexist without new policy.

| Value | |
| --- | --- |
| revenue | falls, transformative · 83 % of federal revenue directly vulnerable |
| spending_pressure | *rises, large* |
| fiscal_position | *crisis* |
| fiscal_response | unclear |

### finance

*Financial markets are in crisis: the value of most capital declines, profits vanish, and sustained deflation raises the real weight of all nominal debts.* <sub>[derived, medium confidence]</sub>
> Asset values follow expected profits, which fall to near zero; debt deflation adds defaults.

| Value | |
| --- | --- |
| stability | *crisis* |

### international

With mass unemployment at home and stronger labour markets abroad, Americans may emigrate, shrinking the tax base further. <sub>[p. 22]</sub>

### to households

*Households feel this world through the loss of jobs and of asset values, through transfers, now the main income, and through very cheap automated goods that only those with income can buy.* <sub>[derived, high confidence]</sub>
> Both labour and capital income shrink, leaving transfers and prices.

| Value | |
| --- | --- |
| main_channels | *jobs and wages (lost), transfers, prices, asset values* |

## The social contract

### Effort is rewarded

**What.**

Effort no longer pays for most people: human labour cannot compete with automation and no new tasks appear. <sub>[p. 13]</sub>

**Why.**

*Cheap, widely available AI undercuts human labour in every task, so skills and credentials lose their market value.* <sub>[derived, high confidence]</sub>
> With no demand for labour, credentials have no return.

**Who.**

***Young people entering work:** Never get a first job.* <sub>[derived, high confidence]</sub>
> No hiring.

***Mid-career office, knowledge and professional workers:** Lose high pay and the value of long training; service firms vanish entirely.* <sub>[derived, medium confidence]</sub>
> Largest earnings and human capital lost.

***Manual, trades, in-person service and care workers:** Lose jobs too, perhaps later, as robots take time to build and cost more.* <sub>[derived, medium confidence]</sub>
> Physical automation is slower but complete in the end state.

***Low-income households and those who rely on benefits:** Lose low-paid work; smaller absolute drop in earnings.* <sub>[derived, medium confidence]</sub>
> Least earnings to lose.

***Older workers and retirees:** Older workers lose jobs; retirees are least affected on this promise.* <sub>[derived, medium confidence]</sub>
> Retirees no longer depend on returns to work.

**Owners of capital, firms and AI:** Lose too: the value of most types of capital declines. <sub>[p. 13]</sub>

| | |
| --- | --- |
| Typical household | falls, transformative |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, transformative* |
| Best off | *Older workers and retirees* |
| Gap | *narrows* |
| Young people entering work | *falls, transformative* |
| Mid-career office, knowledge and professional workers | *falls, transformative* |
| Manual, trades, in-person service and care workers | *falls, transformative* |
| Low-income households and those who rely on benefits | *falls, large* |
| Older workers and retirees | *falls, moderate* |
| Owners of capital, firms and AI | falls, large |

### Affordable essentials

**What.**

Automated goods become very cheap, but with labour and capital income gone, goods from nonautomated industries are hard to afford for anyone without transfers. <sub>[p. 13]</sub>

**Why.**

*Falling prices cannot offset income falling to transfers alone; essentials with physical, nonautomated parts (land, housing) stay costly.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that housing and land are among the goods automation does not cheapen.

**Who.**

***Young people entering work:** No earnings record for insurance-based transfers and no savings; most exposed.* <sub>[assumed, medium confidence]</sub>
> Assumes current eligibility rules tied to work history.

***Mid-career office, knowledge and professional workers:** Lose pay, and savings lose value as capital declines.* <sub>[derived, medium confidence]</sub>
> Unlike in Hyperconcentration, wealth is no cushion as asset values fall.

***Manual, trades, in-person service and care workers:** Lose wages; dependent on transfers.* <sub>[derived, medium confidence]</sub>
> As above.

***Low-income households and those who rely on benefits:** Already reliant on in-kind help for food, housing and energy; cheap automated goods help; smallest relative loss.* <sub>[assumed, low confidence]</sub>
> Their income relied least on wages; adds the assumption that need-based programmes continue.

***Older workers and retirees:** Social Security shrinks with payroll tax; deflation raises the value of whatever nominal benefits remain.* <sub>[derived, low confidence]</sub>
> Two opposing cited mechanisms.

***Owners of capital, firms and AI:** Lose income as capital value falls, but start with ample reserves.* <sub>[assumed, low confidence]</sub>
> Assumes owners hold enough wealth to cover essentials.

| | |
| --- | --- |
| Typical household | *falls, large* |
| Worst off | *Young people entering work*: *falls, transformative* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *narrows* |
| Young people entering work | *falls, transformative* |
| Mid-career office, knowledge and professional workers | *falls, large* |
| Manual, trades, in-person service and care workers | *falls, large* |
| Low-income households and those who rely on benefits | *falls, moderate* |
| Older workers and retirees | *falls, large* |
| Owners of capital, firms and AI | *falls, slight* |

### Reliable safety net

**What.**

*The safety net becomes the main source of income just as the revenue funding it collapses; the authors doubt transfers could sustain even 60 percent of prior consumption here.* <sub>[derived, high confidence]</sub>
> Combines cited revenue loss with the authors' caveat on transfers.

**Why.**

Existing programmes are temporary, conditional or limited to specific goods, and Social Security shrinks once its trust fund runs out. <sub>[p. 6]</sub>

**Who.**

***Young people entering work:** Largely excluded from work-record-based insurance.* <sub>[assumed, medium confidence]</sub>
> Assumes current eligibility rules continue.

***Mid-career office, knowledge and professional workers:** Temporary benefits run out; savings shrink with asset values.* <sub>[derived, medium confidence]</sub>
> Time limits plus capital decline.

***Manual, trades, in-person service and care workers:** Temporary benefits run out.* <sub>[derived, medium confidence]</sub>
> Time limits.

***Low-income households and those who rely on benefits:** Need-based programmes persist but are stretched; relative loss smallest.* <sub>[assumed, low confidence]</sub>
> Assumes need-based programmes are not cut.

***Older workers and retirees:** Payroll tax vanishes, so Social Security benefits shrink sharply once the trust fund is exhausted.* <sub>[derived, medium confidence]</sub>
> Payroll revenue is fully exposed; current law cuts benefits to match.

***Owners of capital, firms and AI:** Do not rely on the net.* <sub>[assumed, low confidence]</sub>
> No mechanism.

| | |
| --- | --- |
| Typical household | *falls, transformative* |
| Worst off | *Older workers and retirees*: *falls, transformative* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *unchanged* |
| Young people entering work | *falls, large* |
| Mid-career office, knowledge and professional workers | *falls, large* |
| Manual, trades, in-person service and care workers | *falls, large* |
| Low-income households and those who rely on benefits | *falls, large* |
| Older workers and retirees | *falls, transformative* |
| Owners of capital, firms and AI | *unchanged* |

### Time for what matters

**What.**

*Paid work disappears, leaving time without income or structure; the authors expect broad social change but do not describe it.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that enforced idleness under financial stress is not time for what matters.

**Why.**

*Work ends but income does not continue; money pressure and lost routine crowd out family and community life.* <sub>[assumed, low confidence]</sub>
> Assumed behavioural link from financial stress to time use.

**Who.**

***Young people entering work:** Unlimited time, no foothold to build a life on.* <sub>[assumed, low confidence]</sub>
> As above.

***Mid-career office, knowledge and professional workers:** Lose career identity, with shrinking savings.* <sub>[assumed, low confidence]</sub>
> As above.

***Manual, trades, in-person service and care workers:** More time, under financial strain.* <sub>[assumed, low confidence]</sub>
> As above.

***Low-income households and those who rely on benefits:** More time, under financial strain.* <sub>[assumed, low confidence]</sub>
> As above.

***Older workers and retirees:** Retirees' time unchanged; older workers pushed into early retirement.* <sub>[derived, low confidence]</sub>
> Retirees were already out of work.

***Owners of capital, firms and AI:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

| | |
| --- | --- |
| Typical household | *mixed, large* |
| Worst off | *Young people entering work*: *mixed, large* |
| Best off | *Older workers and retirees* |
| Gap | *unchanged* |
| Young people entering work | *mixed, large* |
| Mid-career office, knowledge and professional workers | *mixed, large* |
| Manual, trades, in-person service and care workers | *mixed, large* |
| Low-income households and those who rely on benefits | *mixed, large* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### A say in our future

**What.**

*No private interest captures the state, but the state loses most of its revenue and with it the capacity to solve collective problems; the economy stops working as it has.* <sub>[assumed, low confidence]</sub>
> See economy.power.p1.

**Why.**

*Fiscal collapse limits what any government can deliver, whatever voters want; the authors' remedies (universal income, nominal demand support) need funding the scenario lacks.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that a state without revenue cannot be responsive.

**Who.**

***Young people entering work:** Little leverage and few prospects to bargain with.* <sub>[assumed, low confidence]</sub>
> Assumed.

***Mid-career office, knowledge and professional workers:** Lose professional influence; keep organising skills.* <sub>[assumed, low confidence]</sub>
> Assumed.

***Manual, trades, in-person service and care workers:** Lose workplace bargaining power.* <sub>[assumed, low confidence]</sub>
> Assumed.

***Low-income households and those who rely on benefits:** Most dependent on a state that can no longer deliver.* <sub>[assumed, low confidence]</sub>
> Assumed.

***Older workers and retirees:** Large voting bloc, but the payroll base behind its benefits is gone.* <sub>[assumed, low confidence]</sub>
> Assumes older voters keep electoral weight.

***Owners of capital, firms and AI:** Lose economic weight as capital values fall.* <sub>[assumed, low confidence]</sub>
> Assumed link from wealth to influence.

| | |
| --- | --- |
| Typical household | *falls, large* |
| Worst off | *Low-income households and those who rely on benefits*: *falls, large* |
| Best off | *Older workers and retirees* |
| Gap | *narrows* |
| Young people entering work | *falls, large* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *falls, large* |
| Low-income households and those who rely on benefits | *falls, large* |
| Older workers and retirees | *falls, moderate* |
| Owners of capital, firms and AI | *falls, moderate* |

### A fair share of progress

**What.**

*AI's output is cheap and open to all, but nobody earns from it: wages and profits both vanish, so access is limited by transfer income.* <sub>[derived, medium confidence]</sub>
> At-cost, widely available AI plus no labour income.

**Why.**

*With no profit margin, there is no wealth for anyone to own; the gain shows up only as low prices for those with income.* <sub>[derived, medium confidence]</sub>
> See economy.gains.p1.

**Who.**

***Young people entering work:** Cheap services in principle, little income to use them.* <sub>[derived, low confidence]</sub>
> As above.

***Mid-career office, knowledge and professional workers:** Lose pay and savings value; gain only cheap services.* <sub>[derived, low confidence]</sub>
> Capital decline hits savings.

***Manual, trades, in-person service and care workers:** Lose pay; gain cheap services.* <sub>[derived, low confidence]</sub>
> As above.

***Low-income households and those who rely on benefits:** Services once out of reach become nearly free; small loss of wage income.* <sub>[assumed, low confidence]</sub>
> Assumes they were most priced out of human services before.

***Older workers and retirees:** Retirement savings lose value as capital declines.* <sub>[assumed, low confidence]</sub>
> Assumes retirement wealth is in financial assets.

**Owners of capital, firms and AI:** Lose: most capital loses its value. <sub>[p. 13]</sub>

| | |
| --- | --- |
| Typical household | *falls, large* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, large* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *narrows* |
| Young people entering work | *falls, moderate* |
| Mid-career office, knowledge and professional workers | *falls, large* |
| Manual, trades, in-person service and care workers | *falls, moderate* |
| Low-income households and those who rely on benefits | *mixed, moderate* |
| Older workers and retirees | *falls, moderate* |
| Owners of capital, firms and AI | falls, large |

## What it depends on

The outcome rests on no new paid tasks appearing; if they do, the world becomes Price Shocks, where payroll revenue can hold. <sub>[p. 13]</sub>

It rests on cheap or open AI matching closed models; a closed-model lead points to monopolistic pricing and Hyperconcentration. <sub>[p. 20]</sub>

*Household outcomes depend on a policy the scenario does not include: an income floor sustaining consumption, which the authors say needs robust funding.* <sub>[derived, medium confidence]</sub>
> Transfers are the only remaining income channel.

## Other dynamics

The authors expect broad social changes but do not analyse them; the model treats households as identical, so distributional effects are not estimated. <sub>[p. 22; p. 32]</sub>

## Key figures

83 percent of federal tax revenue is directly vulnerable; simulated 2035 results are in Table 4 and Table B.1. <sub>[p. 13]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Share of federal revenue directly vulnerable | 83 | % | 2024 revenue mix | p. 13; p. 14, Table 3 |
| Simulated labour force participation rate (baseline 62.7) | 52.7 | % | 2025-2035 | p. 30 |
| Simulated core inflation (baseline 2.0) | -2 | % per year | 2025-2035 | p. 31 |
| Annual real GDP growth (baseline 1.8) | 1.7 | % | 2035 | p. 16, Table 4 |
| Nominal GDP (baseline 43.9) | 33.2 | $ trillions | 2035 | p. 16, Table 4 |
| Personal income tax revenue (baseline 14.0) | 14.5 | % of GDP | 2035 | p. 16, Table 4 |
| Corporate income tax revenue (baseline 2.8) | 0.7 | % of GDP | 2035 | p. 16, Table 4 |
| Real personal income tax revenue (baseline 4.0) | 4.2 | $ trillions | 2035 | p. 31, Table B.1 |
| Real corporate income tax revenue (baseline 0.80) | 0.21 | $ trillions | 2035 | p. 31, Table B.1 |
| Average interest rate on federal debt (baseline 3.5) | 1.4 | % | 2035 | p. 16, Table 4 |
