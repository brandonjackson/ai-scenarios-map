# Capital Wins Amid Major Permanent Job Displacement: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: CBO's February 2026 extended baseline for 2026-2056 (which already includes a small AI effect), i.e. the same years without the scenario's additional AI effects. Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full paper (Brookings, August 2026, 39 pages) from fulltext.txt, skipping only the references. Followed section V, which sets out this scenario, plus the introduction, Table 1, the shared budget method in sections II and III, and the conclusion. Locators are printed page numbers. Debt estimates leave aside interest-rate changes.

| Value | |
| --- | --- |
| read | full |

### set

This is the fourth and most disruptive of four illustrative scenarios for the US economy, built by layering effects onto CBO's long-term projections. <sub>[p. 1; p. 30]</sub>

| Value | |
| --- | --- |
| siblings | des-rising-tide, des-inequality, des-jobs-churn: the same CBO-based calculation with proportional gains, gains to the top quintile, and added job churn |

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

The scenario concerns the US economy and the US federal budget. Effects on other countries are left out. <sub>[p. 1]</sub>

| Value | |
| --- | --- |
| scope | country |
| place | United States |

## Timeline

### horizon

The scenario runs over the 30 years of CBO's extended baseline, 2026 to about 2056. Job displacement phases in over the three decades as productivity rises. <sub>[p. 19]</sub>

| Value | |
| --- | --- |
| kind | path |
| window | over the next 30 years (2026 to about 2056) |
| precision | approximate |

### events

GDP is about 9% above baseline after a decade, 21% after two and 35% after three. <sub>[p. 19]</sub>

Job losses gradually raise unemployment by 2 points and cut participation by 4 points. <sub>[p. 2]</sub>

After three decades, federal debt is 49 points of GDP below baseline, before any interest-rate effects. <sub>[p. 21]</sub>

## The premise

### summary

AI has more profound effects: faster growth, major permanent job displacement, and income gains going only to capital. TFP growth is 1 point a year higher, twice the other scenarios. All extra income goes to capital owners in the top fifth; workers who keep jobs see living standards unchanged apart from more public services, and those who lose them fall behind. <sub>[p. 2; p. 18; p. 19]</sub>

### capabilities

*AI and capital replace a large share of human work permanently, and the capital and labour shares nearly reverse. That fits AI able to do most cognitive work. The authors expect AI-enabled machines to provide more personal care, though not all of it.* <sub>[assumed, low confidence]</sub>
> A near-reversal of income shares with permanent displacement implies broad automation of cognitive work; the cited expectation about care machines implies some physical capability. The cognitive level is our reading.

| Value | |
| --- | --- |
| cognitive | *most-cognitive-work* |
| physical | *some-tasks* |

### adoption

Adoption is gradual: displacement phases in over three decades at a moderate pace as productivity rises. <sub>[p. 3]</sub>

| Value | |
| --- | --- |
| pace | gradual |

### provision

*Half of AI's capital income comes from existing assets and above-normal profits, and much AI wealth is created in private markets. That suggests returns concentrated in a limited set of firms.* <sub>[assumed, low confidence]</sub>
> The authors' tax calculation assumes half the income is supernormal returns or existing assets; supernormal returns imply market power. Adds a market-structure reading the source does not state.

| Value | |
| --- | --- |
| concentration | *few-providers* |

### policy

The scenario is costed under current law and CBO's projection methods, with no significant change in fiscal policy. <sub>[p. 4]</sub>

The authors' further options: foster jobs (subsidies, public care jobs, earlier retirement, shorter weeks), a universal basic income, higher taxes on capital, and public ownership through a sovereign wealth fund or individual accounts. <sub>[p. 24; p. 25]</sub>

A UBI of $15,000 a year would cost over $5 trillion annually; with permanently weak labour demand, reduced labour supply may matter little. <sub>[p. 26]</sub>

The authors suggest starting now with small, scalable steps, such as a modernised Trade Adjustment Assistance or modest equity purchases by a sovereign wealth fund. <sub>[p. 32]</sub>

| Value | |
| --- | --- |
| stance | off |

## How the economy works

### growth

Lost labour is replaced by extra capital investment, so GDP growth rises by the full TFP increment and GDP ends 35% above baseline. <sub>[p. 19]</sub>

Because the top saves heavily, there is a higher risk that demand falls short of supply on an ongoing basis, not only in recessions, constraining monetary policy at the lower bound. <sub>[p. 19; p. 20]</sub>

| Value | |
| --- | --- |
| gdp | rises, large · 35 % above baseline |
| productivity | rises, large · 1 percentage point a year added to TFP growth |

### labour

About 6% fewer people work. The scenario posits ongoing weak labour demand, unlike typical experience. <sub>[p. 25]</sub>

If AI supplants junior workers' immediate tasks, firms will under-provide junior positions, the apprenticeships that train future seniors. <sub>[p. 25]</sub>

*AI and capital mostly replace labour. Hours of those who stay employed are not discussed and are taken as unchanged.* <sub>[assumed, low confidence]</sub>
> Lost labour is made up by capital, not by extra hours; the source says nothing on hours per worker, so we assume no change.

| Value | |
| --- | --- |
| employment | falls, moderate · 6 % fewer workers |
| unemployment | rises, moderate · 2 percentage points |
| hours | *unchanged* |
| mode | *mostly-replacement* |

### wages

The capital and labour shares of income nearly reverse. <sub>[p. 23]</sub>

For people who keep their jobs, living standards are unchanged apart from more government services; for those who lose them, living standards presumably fall. <sub>[p. 19]</sub>

*Median real pay is unchanged. Wage inequality among workers changes little, since no wages gain; the divide runs between capital and labour and between workers and the jobless.* <sub>[derived, medium confidence]</sub>
> All gains go to capital, so pay is flat across the wage distribution.

| Value | |
| --- | --- |
| median_wage | unchanged |
| wage_inequality | *unchanged* |
| labour_share | falls, transformative |

### gains

Capital owners in the top fifth capture all the gains. Much AI wealth is generated in private markets, and digital firms are well placed to avoid tax. <sub>[p. 28]</sub>

| Value | |
| --- | --- |
| distribution | concentrated |
| main_winners | capital owners in the top fifth |

### power

Capital owners with a much larger share of income would presumably gain more political power. Waiting to see the outcome could foreclose policy options as vested interests strengthen. <sub>[p. 28; p. 32]</sub>

*Owners of AI come to shape policy substantially, though the state keeps fiscal capacity and options such as public ownership remain open early on.* <sub>[derived, medium confidence]</sub>
> The authors' power mechanism applied to a near-reversal of income shares; lower debt preserves capacity.

| Value | |
| --- | --- |
| state_capture | *substantial* |

### prices

More saving at the top lowers interest rates. <sub>[p. 20]</sub>

*The general price level is roughly unchanged, with chronic weak demand pushing it down at times. Jobs are the scarce good.* <sub>[assumed, low confidence]</sub>
> Demand shortfall with monetary policy at the lower bound implies disinflation pressure; assumes policy broadly holds inflation, which the source does not discuss.

Demand for human care stays high in an ageing population, even as AI-enabled machines take on more of it; many will want eldercare and be unable to afford it. <sub>[p. 25]</sub>

| Value | |
| --- | --- |
| general_prices | *unchanged* |
| scarce | jobs; human care, especially eldercare |

### public finances

The extra income is taxed at a low capital rate, so although growth is twice the second scenario's, debt falls by the same 49 points of GDP. <sub>[p. 21]</sub>

The authors build an effective capital tax rate of 15%: 10% on new investment, 28% on existing assets and above-normal returns, averaging 19%, cut to 15% for evasion. <sub>[p. 21]</sub>

If the gains went to both capital and labour at the top, debt would fall by 94 points of GDP, below today's level. <sub>[p. 21]</sub>

Lost jobs would cut employer-sponsored health insurance, pushing for wider public insurance; demand shortfalls add pressure for countercyclical spending. <sub>[p. 23]</sub>

*Spending pressure rises overall: health insurance, support for the jobless and countercyclical demands outweigh the current-law drift of programmes below GDP.* <sub>[assumed, low confidence]</sub>
> Cited pressures from job loss and weak demand against the drift from faster growth; the net balance is our judgement.

| Value | |
| --- | --- |
| revenue | rises, slight |
| spending_pressure | *rises, moderate* |
| fiscal_position | stronger |
| fiscal_response | unclear |

### finance

*Persistent demand shortfalls and policy rates stuck near zero make the economy more prone to slumps, though no crisis is described.* <sub>[derived, low confidence]</sub>
> The cited risk of ongoing demand shortfall at the lower bound implies macro volatility; no financial crisis is stated.

| Value | |
| --- | --- |
| stability | *volatile* |

### international

Global capital mobility means higher US capital taxes, without international coordination, raise less revenue and cost more growth. <sub>[p. 26]</sub>

### to households

*Households feel this world through jobs and through ownership: whether they keep work, and whether they own capital. Public services, health insurance and benefits come next.* <sub>[derived, high confidence]</sub>
> Gains go only to capital owners; losses come through displacement; public services are the only shared channel.

| Value | |
| --- | --- |
| main_channels | *jobs; capital ownership; public services and health insurance* |

## The social contract

### Effort is rewarded

**What.**

Work stops being the route to sharing in growth. Pay for those in work is flat, about 6% fewer people work, and the jobless lose purpose and social contact as well as income. <sub>[p. 22]</sub>

**Why.**

*Capital replaces labour and takes all the gains, so no extra reward flows to work.* <sub>[derived, high confidence]</sub>
> Labour share collapses and lost labour is replaced by capital.

**Who.**

***Young people entering work:** Hardest hit: junior posts shrink if AI supplants their tasks, and there is no surge of new jobs for newcomers.* <sub>[derived, medium confidence]</sub>
> Cited under-provision of junior positions plus permanently weak demand; unlike past shocks, new entrants cannot absorb the slack.

***Mid-career office, knowledge and professional workers:** Pay flat; growing risk of permanent displacement with large lasting losses.* <sub>[derived, medium confidence]</sub>
> Displacement plus flat pay; technological job loss brings lasting losses.

***Manual, trades, in-person service and care workers:** Least hurt: care work stays in demand because people want human care.* <sub>[derived, medium confidence]</sub>
> The authors expect desire for human care to remain high.

**Low-income households and those who rely on benefits:** Pay flat; if displaced workers are disproportionately low-wage, they bear much of the job loss. <sub>[p. 20]</sub>

***Older workers and retirees:** Older workers who lose jobs struggle; many may leave for retirement instead.* <sub>[derived, low confidence]</sub>
> Gradual demand shifts are absorbed partly through retirement; work matters less to people of retirement age.

***Owners of capital, firms and AI:** Capture all the gains.* <sub>[derived, high confidence]</sub>
> Distribution rule.

**When.**

*The erosion deepens steadily as displacement phases in over three decades.* <sub>[derived, high confidence]</sub>
> Follows the cited phasing.

| | |
| --- | --- |
| Typical household | *falls, moderate* |
| Worst off | *Young people entering work*: *falls, large* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *widens* |
| Young people entering work | *falls, large* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *falls, moderate* |
| Older workers and retirees | *falls, slight* |
| Owners of capital, firms and AI | *rises, transformative* |

### Affordable essentials

**What.**

*Households in work can afford what they could before. Those who lose jobs lose income and often employer health insurance. Eldercare stays out of reach for many.* <sub>[derived, medium confidence]</sub>
> Cited flat living standards for keepers, loss of employer insurance, and unaffordable eldercare.

**Why.**

*Flat pay, job loss tied to health cover, and scarce human care drive it; lower interest rates are the only general relief.* <sub>[assumed, low confidence]</sub>
> Combines cited mechanisms; assumes lower rates ease borrowing costs, which the source does not discuss for households.

**Who.**

***Young people entering work:** Without work, many struggle to cover housing and health costs on their own.* <sub>[derived, low confidence]</sub>
> Fewer jobs for newcomers and no employer cover.

***Mid-career office, knowledge and professional workers:** Unchanged in work; displaced lose income and health insurance.* <sub>[derived, medium confidence]</sub>
> Cited split between keepers and job losers.

***Manual, trades, in-person service and care workers:** Unchanged; care work holds up.* <sub>[derived, medium confidence]</sub>
> Demand for human care remains high.

***Low-income households and those who rely on benefits:** Most exposed: if displaced workers are mostly low-wage, they lose income and employer cover with least cushion.* <sub>[derived, low confidence]</sub>
> Applies the authors' conditional on who is displaced.

***Older workers and retirees:** Retirees on Medicare keep health cover; many cannot afford the eldercare they need.* <sub>[derived, medium confidence]</sub>
> Medicare unaffected; cited eldercare affordability gap.

***Owners of capital, firms and AI:** Much better off.* <sub>[derived, high confidence]</sub>
> All gains accrue to them.

**When.**

*Hardship grows with displacement over the three decades.* <sub>[derived, medium confidence]</sub>
> Follows the cited phasing.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Low-income households and those who rely on benefits*: *falls, moderate* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *widens* |
| Young people entering work | *falls, moderate* |
| Mid-career office, knowledge and professional workers | *mixed, moderate* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *falls, moderate* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *rises, large* |

### Reliable safety net

**What.**

The net is built for temporary job loss, not a permanent shortfall. People out of work for years earn fewer credits and get smaller Social Security benefits; displaced workers lose employer health cover. <sub>[p. 23]</sub>

Social Security and Medicare are seen as earned and enjoy political protection other programmes lack. <sub>[p. 23]</sub>

**Why.**

*Programmes tied to work history and employers fail people with no work; public finances are stronger, so the state could respond but, in the scenario, does not.* <sub>[derived, medium confidence]</sub>
> Earnings-linked benefits and employer cover lapse with permanent job loss; costing assumes no policy change.

**Who.**

***Young people entering work:** Thin work histories mean little unemployment cover and fewer pension credits.* <sub>[derived, medium confidence]</sub>
> Benefits depend on earnings records.

***Mid-career office, knowledge and professional workers:** Displaced mid-career workers lose employer health cover and get capped, short unemployment benefits; future pensions shrink.* <sub>[derived, medium confidence]</sub>
> Cited loss of employer insurance and earnings credits.

***Manual, trades, in-person service and care workers:** Mostly unchanged; care work holds up.* <sub>[derived, low confidence]</sub>
> Lower displacement risk.

***Low-income households and those who rely on benefits:** Means-tested help remains, but displaced low earners lose cover and credits.* <sub>[derived, low confidence]</sub>
> Means-tested programmes persist; work-linked cover lapses.

***Older workers and retirees:** Retirees keep politically protected Social Security and Medicare.* <sub>[derived, high confidence]</sub>
> Cited political protection of these programmes.

***Owners of capital, firms and AI:** Little reliance on the safety net; unchanged.* <sub>[assumed, medium confidence]</sub>
> Owners rely little on public benefits.

**When.**

*Gaps widen as displacement phases in; pension shortfalls show up only as the long-term jobless reach retirement, late in or after the window.* <sub>[derived, medium confidence]</sub>
> Earnings credits affect benefits only at retirement.

| | |
| --- | --- |
| Typical household | *falls, moderate* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, moderate* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *falls, moderate* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### Time for what matters

**What.**

Work matters far more to people of working age than of retirement age: the long-term unemployed report a big rise in life satisfaction when they retire. <sub>[p. 22]</sub>

Two-thirds of Americans think a world where most people lack traditional jobs would be mostly bad. Whether attitudes would shift to accept dignified non-work is an open question. <sub>[p. 22; p. 23]</sub>

**Why.**

*Displacement frees time without income or status; for working-age people that time is experienced as loss, not leisure.* <sub>[derived, medium confidence]</sub>
> Cited loss of purpose and social contact, and attitudes to work by age.

**Who.**

**Young people entering work:** Most at risk of idle years without purpose; young people prefer a jobs programme to cash. <sub>[p. 22]</sub>

***Mid-career office, knowledge and professional workers:** Displaced mid-career workers lose work's structure and social contact.* <sub>[derived, medium confidence]</sub>
> Cited non-income harms of joblessness.

***Manual, trades, in-person service and care workers:** Little change.* <sub>[derived, low confidence]</sub>
> Lower displacement risk.

***Low-income households and those who rely on benefits:** Displaced low earners lose purpose as well as pay.* <sub>[derived, low confidence]</sub>
> Cited non-income harms; conditional on who is displaced.

***Older workers and retirees:** Leaving work near retirement fits social norms and can raise satisfaction.* <sub>[derived, medium confidence]</sub>
> Cited evidence on retirement from unemployment.

***Owners of capital, firms and AI:** Free to choose how to spend time.* <sub>[assumed, low confidence]</sub>
> Large income gains without dependence on work. Assumed.

**When.**

*The loss grows as participation falls over three decades; attitudes might shift later if displacement becomes widespread.* <sub>[derived, low confidence]</sub>
> Follows the cited phasing and the authors' open question on attitudes.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | *Young people entering work*: *falls, moderate* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *falls, moderate* |
| Mid-career office, knowledge and professional workers | *falls, slight* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *rises, slight* |

### A say in our future

**What.**

*Political power follows economic power toward capital owners, and the longer policymakers wait, the more options close as vested interests strengthen. Public concern about AI is already high.* <sub>[derived, medium confidence]</sub>
> Cited power mechanism and foreclosure risk, plus survey evidence of concern.

**Why.**

*A near-reversal of income shares hands capital owners resources and influence; public ownership is discussed partly as a way to keep power dispersed.* <sub>[derived, medium confidence]</sub>
> The authors argue ownership stakes are harder to reverse than tax rates, which matters when owners gain power.

**Who.**

***Young people entering work:** Lose influence; their preference for job programmes may go unmet.* <sub>[derived, low confidence]</sub>
> Power shifts to owners; cited youth preference for jobs.

***Mid-career office, knowledge and professional workers:** Lose influence relative to owners.* <sub>[derived, medium confidence]</sub>
> Labour's share collapses.

***Manual, trades, in-person service and care workers:** Lose influence relative to owners.* <sub>[derived, medium confidence]</sub>
> Labour's share collapses.

***Low-income households and those who rely on benefits:** Lose most: most reliant on redistribution as political power moves to capital.* <sub>[derived, low confidence]</sub>
> Furthest from gains and most dependent on policy.

***Older workers and retirees:** Keep a strong voice through politically protected programmes.* <sub>[derived, medium confidence]</sub>
> Cited political protection of Social Security and Medicare.

***Owners of capital, firms and AI:** Gain substantial political power.* <sub>[derived, high confidence]</sub>
> Cited power mechanism.

**When.**

*Power shifts steadily as capital's share grows; policy windows close over time.* <sub>[derived, medium confidence]</sub>
> Cited foreclosure risk with delay.

| | |
| --- | --- |
| Typical household | *falls, moderate* |
| Worst off | *Low-income households and those who rely on benefits*: *falls, moderate* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *falls, moderate* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *falls, moderate* |
| Low-income households and those who rely on benefits | *falls, moderate* |
| Older workers and retirees | *falls, slight* |
| Owners of capital, firms and AI | *rises, large* |

### A fair share of progress

**What.**

AI's gains go only to capital owners at the top. Others share only through government services, which grow by less than GDP. Observers warn AI could widen wealth inequality unless ownership broadens. <sub>[p. 23]</sub>

**Why.**

*Ownership, not work, decides who shares; without public ownership or higher capital taxes, nothing spreads the gains.* <sub>[derived, high confidence]</sub>
> Distribution rule plus no-policy costing; the authors' ownership options target exactly this.

**Who.**

***Young people entering work:** Share least: no capital, fewer jobs.* <sub>[assumed, medium confidence]</sub>
> Young people own little capital and face the job shortfall. Assumes low youth ownership.

***Mid-career office, knowledge and professional workers:** Share through public services and any savings; displaced ones lose.* <sub>[derived, medium confidence]</sub>
> Keepers unchanged except services; displaced fall.

***Manual, trades, in-person service and care workers:** Share through public services only.* <sub>[derived, medium confidence]</sub>
> Keepers' living standards unchanged except services.

***Low-income households and those who rely on benefits:** Share through services but lose most if displaced.* <sub>[derived, low confidence]</sub>
> Conditional on who is displaced.

***Older workers and retirees:** Retirees who own shares gain; others share through services.* <sub>[assumed, low confidence]</sub>
> Capital gains accrue to owners, including retired ones. Assumes many retirees hold shares.

***Owners of capital, firms and AI:** Capture all the gains.* <sub>[derived, high confidence]</sub>
> Distribution rule.

**When.**

*The divergence grows with GDP: 9% after a decade, 35% after three, all to capital.* <sub>[derived, high confidence]</sub>
> Follows the cited GDP path.

| | |
| --- | --- |
| Typical household | rises, slight |
| Worst off | *Young people entering work*: *falls, moderate* |
| Best off | *Older workers and retirees* |
| Gap | widens |
| Young people entering work | *falls, moderate* |
| Mid-career office, knowledge and professional workers | *mixed, moderate* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *mixed, moderate* |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | *rises, transformative* |

## What it depends on

*The fiscal result rests on gains going to capital, taxed at about 15%; if top earners' labour shared them, debt would fall by 94 rather than 49 points.* <sub>[derived, high confidence]</sub>
> Restates the cited alternative version and tax assumptions.

The capital share might rise even higher, or stabilise well below 100% even with near-complete automation. <sub>[p. 23]</sub>

Household outcomes turn on early policy: the authors propose small steps now, or automatic triggers such as equity purchases when the capital share passes a threshold. <sub>[p. 32]</sub>

If new jobs emerged and displacement were temporary, this would look more like the third scenario. <sub>[p. 2]</sub>

## Other dynamics

The paper leaves out AI's effects on the environment, social interactions and national security, and does not examine AI regulation. <sub>[p. 1]</sub>

Half of Americans were more concerned than excited about AI in 2025. <sub>[p. 3]</sub>

Asked how to secure incomes if AI did almost all paid work, 39% of Americans chose a guaranteed jobs programme and 31% a universal cash payment. <sub>[p. 22]</sub>

## Key figures

Eliminating payroll taxes would cut the cost of employing workers by about 15%; the tax code favours capital over employment. <sub>[p. 24]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Added TFP growth | 1 | percentage point a year | 2026-2056 | p. 18 |
| GDP above baseline | 9 / 21 / 35 | % | after 10 / 20 / 30 years | p. 19 |
| Unemployment / participation vs baseline | +2 / -4 | percentage points | phased in by 2056 | p. 2 |
| Effective tax rate on AI capital income | 15 | % | 2026-2056 | p. 21 |
| Tax rate on existing assets and supernormal returns | 28 | % | 2026-2056 | p. 21 |
| Federal debt vs baseline | -49 | percentage points of GDP | after 30 years | p. 21 |
| Federal debt vs baseline if gains shared with top-fifth labour | -94 | percentage points of GDP | after 30 years | p. 21 |
| Cost of a $15,000 UBI | over 5 | trillion dollars a year | today | p. 26 |
| Americans who think a mostly jobless future is mostly bad / good | 67 / 21 | % | 2025 | p. 22 |
| Payroll-tax share of employment cost | about 15 | % | current | p. 24 |
