# Income Inequality Increases: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: CBO's February 2026 extended baseline for 2026-2056 (which already includes a small AI effect), i.e. the same years without the scenario's additional AI effects. Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full paper (Brookings, August 2026, 39 pages) from fulltext.txt, skipping only the references. Followed section III, which sets out this scenario, plus the introduction, Table 1, the shared budget method in section II and the conclusion. Locators are printed page numbers. Figure 1 is a chart whose data are not in the text.

| Value | |
| --- | --- |
| read | full |

### set

This is the second of four illustrative scenarios for the US economy, built by layering effects onto CBO's long-term projections. By construction it is the first scenario plus an upward shift of income. <sub>[p. 1; p. 11]</sub>

| Value | |
| --- | --- |
| siblings | des-rising-tide, des-jobs-churn, des-capital-wins: the same CBO-based calculation with proportional gains, then added job churn, then gains to capital with permanent displacement |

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

The scenario concerns the US economy and the US federal budget. Effects on other countries and on trade and financial flows are left out. <sub>[p. 1]</sub>

| Value | |
| --- | --- |
| scope | country |
| place | United States |

## Timeline

### horizon

The scenario runs over the 30 years of CBO's extended baseline, from 2026 to about 2056, with effects reported after one and three decades. <sub>[p. 10; p. 6]</sub>

| Value | |
| --- | --- |
| kind | path |
| window | over the next 30 years (2026 to about 2056) |
| precision | approximate |

### events

GDP is about 5% above baseline after a decade and 16% after three. <sub>[p. 10]</sub>

After 30 years, federal debt is 49 percentage points of GDP lower than in the baseline. <sub>[p. 11]</sub>

## The premise

### summary

AI is again a rising tide, but it lifts only some boats. Productivity and GDP grow as in the first scenario, but the extra capital and labour income goes only to people in the top fifth of the distribution. The result is a sizable rise in income inequality. <sub>[p. 2]</sub>

### capabilities

*The paper says nothing about what AI can do. Extra productivity with no job losses, whose gains go to the top fifth, fits AI as broad assistance that raises the value of high earners' work, with little physical automation.* <sub>[assumed, low confidence]</sub>
> A TFP increment without displacement suggests complementarity; gains accruing to top earners suggest AI complements skilled work. Adds a capability reading the source does not give.

| Value | |
| --- | --- |
| cognitive | *broad-assistance* |
| physical | *little* |

### adoption

*AI's effects build steadily over three decades rather than arriving at once.* <sub>[derived, medium confidence]</sub>
> GDP rises from 5% to 16% above baseline between the first and third decade, which implies gradual diffusion.

| Value | |
| --- | --- |
| pace | *gradual* |

### provision

*The source does not say who supplies AI. The gains go to top earners as both labour and capital income, not to AI providers specifically, so no provider concentration is implied.* <sub>[assumed, low confidence]</sub>
> The distribution rule splits gains between capital and labour of the top fifth rather than routing them to providers. Adds a market-structure reading the source does not give.

| Value | |
| --- | --- |
| concentration | *competitive* |

### policy

The scenario is costed under current law and CBO's projection methods, with no significant change in fiscal policy. <sub>[p. 4]</sub>

The authors' options: rely on the redistribution built into today's taxes and transfers, or make them more progressive, for example by returning to mid-2010s tax rules and expanding means-tested benefits or free public services. <sub>[p. 11; p. 12]</sub>

Recent US policy has moved both ways: health and tax-credit expansions reduced inequality, while the 2017 and 2025 tax cuts and 2025 benefit cuts increased it. <sub>[p. 12]</sub>

| Value | |
| --- | --- |
| stance | off |

## How the economy works

### growth

Growth is as in the first scenario: TFP growth in the nonfarm business sector rises from 1.1% to 1.6% a year, partly amplified by extra capital investment, and GDP ends 16% above baseline. <sub>[p. 4; p. 10]</sub>

| Value | |
| --- | --- |
| gdp | rises, moderate · 16 % above baseline |
| productivity | rises, moderate · 0.5 percentage point a year added to NFB TFP growth |

### labour

Job losses enter only in the third scenario, which adds them to this one. <sub>[p. 2]</sub>

*Employment, unemployment and hours stay as in the baseline. AI raises the value of top earners' work rather than replacing anyone's.* <sub>[derived, medium confidence]</sub>
> No job losses and unchanged labour input; gains to top-fifth labour income imply augmentation concentrated at the top.

| Value | |
| --- | --- |
| employment | *unchanged* |
| unemployment | *unchanged* |
| hours | *unchanged* |
| mode | *mostly-augmentation* |

### wages

The extra national income goes entirely to the top fifth and not at all to anyone else. Labour's share of income is the same as in the first scenario. <sub>[p. 10; p. 13]</sub>

*Median real pay is unchanged from the baseline. Top-fifth pay rises by much more than GDP, perhaps around a third, so the gap between high and other earners widens sharply.* <sub>[assumed, medium confidence]</sub>
> All of a 16% rise in national income lands on a group that receives roughly half of income, roughly doubling the proportional gain. Assumes the top fifth's baseline share is about half, which the source does not state.

| Value | |
| --- | --- |
| median_wage | *unchanged* |
| wage_inequality | *rises, large* |
| labour_share | unchanged |

### gains

*Gains are concentrated in the top fifth, as both higher pay and higher capital income. The other four-fifths keep the incomes they would have had.* <sub>[derived, high confidence]</sub>
> Restates the distribution rule in terms of who captures the gains.

| Value | |
| --- | --- |
| distribution | concentrated |
| main_winners | top-fifth earners and capital owners |

### power

The authors note worries that greater income inequality hinders democracy by weakening solidarity and giving some people the resources for disproportionate political power. <sub>[p. 12]</sub>

*Some political influence shifts toward the top fifth, but the state keeps its capacity to act and its finances improve.* <sub>[derived, medium confidence]</sub>
> Applies the authors' stated mechanism to a sizable rise in top incomes; stronger finances preserve capacity.

| Value | |
| --- | --- |
| state_capture | *some* |

### prices

In the shared growth path, CBO expects interest rates to rise by about the increment to TFP growth, and share prices rise in anticipation of AI-driven growth. <sub>[p. 8]</sub>

*The general price level is unchanged. Spending by richer top earners may bid up prices of scarce goods they favour, such as housing in high-income areas.* <sub>[assumed, low confidence]</sub>
> Assumes monetary policy holds inflation on its baseline path; concentrated income growth raises demand for positional and location-bound goods. Both are additions the source does not make.

| Value | |
| --- | --- |
| general_prices | *unchanged* |
| scarce | *housing and other goods favoured by top earners (assumed)* |

### public finances

The upward shift raises income tax revenue, because the tax is progressive, but cuts payroll tax revenue, as more earnings exceed the Social Security cap. The authors tax the extra GDP at the top fifth's 25.9% average rate. <sub>[p. 11]</sub>

Benefit payments are higher than in the first scenario, because lower-income people do not get the gains that would have taken them off programmes; the authors assume the fall in Medicaid and CHIP spending is a third smaller. <sub>[p. 11]</sub>

As in the first scenario, benefits, taxes and public spending drift relative to incomes under current law, raising the same choices for policymakers. <sub>[p. 11]</sub>

*Debt ends 49 points of GDP below baseline, more than the 39 points of the first scenario, because extra income is taxed at top-fifth rates. Debt still rises from today's level.* <sub>[derived, high confidence]</sub>
> The cited 49-point reduction against a baseline that rises from 101% to 175% of GDP leaves debt above today's level; the higher tax rate on the increment explains the larger gain.

| Value | |
| --- | --- |
| revenue | rises, slight |
| spending_pressure | *falls, moderate* |
| fiscal_position | stronger |
| fiscal_response | unclear |

### finance

*No correction or crisis features. Share prices rise; more income in the hands of high savers adds to saving.* <sub>[assumed, low confidence]</sub>
> The source describes rising share prices but no instability; richer households save more. Assumes no crisis, which the source does not discuss.

| Value | |
| --- | --- |
| stability | *stable* |

### international

The paper leaves out effects on other countries and on trade and capital flows. <sub>[p. 1]</sub>

### to households

*For most households the economy reaches them through relative standing: their incomes, taxes and benefits are as before while the top fifth pulls away. For the top fifth, the channel is much higher pay and capital income.* <sub>[derived, high confidence]</sub>
> The scenario changes only the incomes of the top fifth; others are affected through relative position, prices and politics.

| Value | |
| --- | --- |
| main_channels | *top earners' pay and capital income; relative standing; taxes and transfers* |

## The social contract

### Effort is rewarded

**What.**

*For four households in five, work pays exactly what it would have without AI. For the top fifth, the same effort earns far more. Getting into the top fifth becomes the route to sharing in growth.* <sub>[derived, high confidence]</sub>
> Follows from the distribution rule with labour input unchanged.

**Why.**

*The productivity gain is real, but all its labour income goes to top earners.* <sub>[derived, high confidence]</sub>
> Distribution rule plus unchanged labour share.

**Who.**

***Young people entering work:** Pay as before unless they reach the top fifth; the reward for climbing there grows.* <sub>[derived, medium confidence]</sub>
> Gains are reserved for top-fifth earners, raising the premium for getting there.

***Mid-career office, knowledge and professional workers:** Split: those in the top fifth gain, the rest see no change.* <sub>[derived, medium confidence]</sub>
> The group straddles the top-fifth threshold.

***Manual, trades, in-person service and care workers:** Pay unchanged from the baseline.* <sub>[assumed, medium confidence]</sub>
> Few are in the top fifth.

***Low-income households and those who rely on benefits:** Pay unchanged; they fall further behind the top in relative terms.* <sub>[derived, high confidence]</sub>
> No gain while the top gains most.

***Older workers and retirees:** Older workers outside the top fifth see no change; those inside gain.* <sub>[derived, medium confidence]</sub>
> Distribution rule applied by income.

***Owners of capital, firms and AI:** Top-fifth owners take the capital share of the gain.* <sub>[derived, high confidence]</sub>
> Capital income rises only for the top fifth.

***Workers in the top fifth of the income distribution:** Pay rises far faster than GDP.* <sub>[derived, high confidence]</sub>
> They receive all of the extra labour income.

**When.**

*The gap opens gradually, about a third of the way after one decade and fully after three.* <sub>[derived, high confidence]</sub>
> Top earnings track the GDP gain of 5% then 16%.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Low-income households and those who rely on benefits*: *unchanged* |
| Best off | *Workers in the top fifth of the income distribution* |
| Gap | *widens* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *mixed, moderate* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *rises, large* |
| Workers in the top fifth of the income distribution | *rises, large* |

### Affordable essentials

**What.**

*Most households can afford what they could before: their incomes and the general price level are unchanged. Where top earners bid up housing and other scarce goods, others may be priced out.* <sub>[assumed, low confidence]</sub>
> Real incomes of the bottom four-fifths are unchanged; concentrated demand may lift prices of scarce goods. The bidding-up is assumed.

**Why.**

*Unchanged incomes for most, plus possible demand pressure from richer top earners on scarce goods.* <sub>[assumed, low confidence]</sub>
> Combines the distribution rule with the assumed price effect.

**Who.**

***Young people entering work:** Unchanged incomes; first-time buyers may face dearer housing where top earners cluster.* <sub>[assumed, low confidence]</sub>
> Entrants buy into housing markets that top earners may bid up.

***Mid-career office, knowledge and professional workers:** Split: top-fifth members gain, others unchanged.* <sub>[derived, medium confidence]</sub>
> The group straddles the threshold.

***Manual, trades, in-person service and care workers:** Affordability unchanged.* <sub>[derived, medium confidence]</sub>
> Incomes and prices unchanged.

***Low-income households and those who rely on benefits:** Incomes unchanged and they keep the benefits they would have had; most exposed if scarce goods get dearer.* <sub>[assumed, low confidence]</sub>
> They stay eligible for means-tested help but have least slack for price rises.

***Older workers and retirees:** Retirees outside the top fifth unchanged; share-owning retirees gain.* <sub>[derived, medium confidence]</sub>
> Benefits unaffected within the window; equity gains go to those who own shares.

***Owners of capital, firms and AI:** Better off.* <sub>[derived, high confidence]</sub>
> Top-fifth capital income rises.

***Workers in the top fifth of the income distribution:** Essentials take a much smaller share of income.* <sub>[derived, high confidence]</sub>
> Large real income gain.

**When.**

*Any pressure on scarce goods builds as top incomes pull ahead over the three decades.* <sub>[assumed, low confidence]</sub>
> Top incomes follow the GDP path.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Low-income households and those who rely on benefits*: *falls, slight* |
| Best off | *Workers in the top fifth of the income distribution* |
| Gap | *widens* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *mixed, moderate* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *rises, moderate* |
| Workers in the top fifth of the income distribution | *rises, moderate* |

### Reliable safety net

**What.**

The safety net holds: people outside the top fifth stay eligible for the benefits they would have had, so federal benefit spending is higher than in the first scenario. The authors judge the effect on Social Security benefits within 30 years very small. <sub>[p. 11]</sub>

The authors' options include expanding means-tested benefits, such as health subsidies and housing assistance for lower-income households. <sub>[p. 12]</sub>

**Why.**

*Existing programmes keep supporting the four-fifths whose incomes do not rise, and stronger public finances leave room to expand them. Lower payroll tax revenue slightly weakens Social Security's own financing.* <sub>[derived, medium confidence]</sub>
> Eligibility is preserved by flat incomes; debt falls; more earnings above the payroll cap reduce dedicated revenue.

**Who.**

***Young people entering work:** Cover unchanged.* <sub>[derived, medium confidence]</sub>
> No change in their incomes or the rules.

***Mid-career office, knowledge and professional workers:** Cover unchanged.* <sub>[derived, medium confidence]</sub>
> No displacement and no rule change.

***Manual, trades, in-person service and care workers:** Cover unchanged.* <sub>[derived, medium confidence]</sub>
> No displacement and no rule change.

***Low-income households and those who rely on benefits:** Keep their benefits in full, but relative need grows as the top pulls away.* <sub>[derived, medium confidence]</sub>
> Eligibility preserved; the authors note some see need as relative.

***Older workers and retirees:** Social Security and Medicare are essentially unaffected within the window.* <sub>[derived, medium confidence]</sub>
> The authors judge the Social Security effect very small within 30 years.

***Owners of capital, firms and AI:** Little reliance on the safety net; unchanged.* <sub>[assumed, medium confidence]</sub>
> Owners rely little on public benefits.

***Workers in the top fifth of the income distribution:** Need it less; more of their earnings escape payroll tax above the cap.* <sub>[derived, medium confidence]</sub>
> Higher earnings exceed the Social Security cap.

**When.**

*Little changes over the window; pressure for redistribution grows as the income gap widens in later decades.* <sub>[derived, medium confidence]</sub>
> The gap follows the GDP path.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Low-income households and those who rely on benefits*: *unchanged* |
| Best off | *Older workers and retirees* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |
| Workers in the top fifth of the income distribution | *unchanged* |

### Time for what matters

**What.**

*Working time and work patterns stay as they are for everyone.* <sub>[derived, medium confidence]</sub>
> Labour input follows the baseline; nothing in the scenario changes hours.

**Why.**

*No displacement and no change in hours.* <sub>[derived, medium confidence]</sub>
> Hours are unchanged by construction.

**Who.**

***Young people entering work:** No change.* <sub>[derived, medium confidence]</sub>
> Hours unchanged.

***Mid-career office, knowledge and professional workers:** No change.* <sub>[derived, medium confidence]</sub>
> Hours unchanged.

***Manual, trades, in-person service and care workers:** No change.* <sub>[derived, medium confidence]</sub>
> Hours unchanged.

***Low-income households and those who rely on benefits:** No change.* <sub>[derived, medium confidence]</sub>
> Hours unchanged.

***Older workers and retirees:** No change in retirement timing.* <sub>[derived, medium confidence]</sub>
> No displacement or policy change.

***Owners of capital, firms and AI:** Unchanged.* <sub>[assumed, low confidence]</sub>
> Nothing changes their time use.

***Workers in the top fifth of the income distribution:** Hours unchanged in the scenario, though higher pay would let them buy time.* <sub>[assumed, low confidence]</sub>
> Labour input held at baseline; higher income can buy services that free time. The latter is assumed.

**When.**

*No change across the three decades.* <sub>[derived, medium confidence]</sub>
> Labour input follows the baseline throughout.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Low-income households and those who rely on benefits*: *unchanged* |
| Best off | *Workers in the top fifth of the income distribution* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |
| Workers in the top fifth of the income distribution | *unchanged* |

### A say in our future

**What.**

*Most people's voice weakens a little as top earners gain the resources for disproportionate political influence, and social solidarity frays.* <sub>[derived, medium confidence]</sub>
> Applies the authors' cited worry about inequality and democracy to this scenario's sizable rise in inequality.

**Why.**

*Concentrated income gains translate into political resources; recent policy has moved toward less redistribution as well as more.* <sub>[derived, medium confidence]</sub>
> The authors' power mechanism plus their record of recent tax and benefit cuts.

**Who.**

***Young people entering work:** Voice slightly weaker relative to the top.* <sub>[derived, low confidence]</sub>
> Relative political resources shift upward.

***Mid-career office, knowledge and professional workers:** Split: those in the top fifth gain influence, the rest lose a little.* <sub>[derived, low confidence]</sub>
> The group straddles the threshold.

***Manual, trades, in-person service and care workers:** Voice slightly weaker relative to the top.* <sub>[derived, low confidence]</sub>
> Relative political resources shift upward.

***Low-income households and those who rely on benefits:** Lose most ground relative to the top; their programmes depend on political will to redistribute.* <sub>[derived, low confidence]</sub>
> Furthest from the gaining group and most reliant on redistribution.

***Older workers and retirees:** Retirees keep strong voice through politically protected Social Security and Medicare.* <sub>[assumed, low confidence]</sub>
> Social insurance programmes are politically protected, as the authors note elsewhere in the paper. Draws on the fourth scenario's discussion.

***Owners of capital, firms and AI:** Gain influence along with income.* <sub>[derived, medium confidence]</sub>
> Resources for disproportionate political power.

***Workers in the top fifth of the income distribution:** Gain influence along with income.* <sub>[derived, medium confidence]</sub>
> Resources for disproportionate political power.

**When.**

*The shift in influence grows as the income gap widens over the decades.* <sub>[derived, low confidence]</sub>
> Follows the income path.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | *Low-income households and those who rely on benefits*: *falls, slight* |
| Best off | *Workers in the top fifth of the income distribution* |
| Gap | *widens* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *mixed, slight* |
| Manual, trades, in-person service and care workers | *falls, slight* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *rises, moderate* |
| Workers in the top fifth of the income distribution | *rises, slight* |

### A fair share of progress

**What.**

*AI's gains go to the top fifth alone. Everyone else's income is what it would have been; their only share comes through public services, which grow a little in real terms with the larger economy.* <sub>[derived, medium confidence]</sub>
> Distribution rule; discretionary spending tracks GDP after the first decade and a half, so services rise slightly in real terms.

**Why.**

*The scenario's defining assumption routes all extra income to the top fifth; only taxes and public spending spread any of it further.* <sub>[derived, high confidence]</sub>
> Distribution rule plus the tax and transfer system.

**Who.**

***Young people entering work:** Share only if they reach the top fifth; otherwise through public services.* <sub>[derived, medium confidence]</sub>
> Distribution rule.

***Mid-career office, knowledge and professional workers:** Split: the top-fifth share fully, the rest barely.* <sub>[derived, medium confidence]</sub>
> The group straddles the threshold.

***Manual, trades, in-person service and care workers:** Barely share, through public services only.* <sub>[derived, medium confidence]</sub>
> Distribution rule.

***Low-income households and those who rely on benefits:** Barely share and fall furthest behind the top in relative terms.* <sub>[derived, medium confidence]</sub>
> No income gain from the lowest base.

***Older workers and retirees:** Share-owning retirees gain from higher share prices; others barely share.* <sub>[derived, medium confidence]</sub>
> Equity gains go to shareholders.

***Owners of capital, firms and AI:** Top-fifth owners take the capital share of the gains.* <sub>[derived, high confidence]</sub>
> Distribution rule.

***Workers in the top fifth of the income distribution:** Take the labour share of all the gains.* <sub>[derived, high confidence]</sub>
> Distribution rule.

**When.**

*The divergence builds steadily over three decades.* <sub>[derived, high confidence]</sub>
> Follows the GDP path.

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Low-income households and those who rely on benefits*: *rises, slight* |
| Best off | *Workers in the top fifth of the income distribution* |
| Gap | *widens* |
| Young people entering work | *rises, slight* |
| Mid-career office, knowledge and professional workers | *mixed, moderate* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | *rises, large* |
| Workers in the top fifth of the income distribution | *rises, large* |

## What it depends on

The outcome rests on all gains going to the top fifth with no job losses. Shared gains would make it the first scenario; added job losses would make it the third. <sub>[p. 1; p. 2]</sub>

*How households fare depends on whether policymakers make taxes and transfers more progressive; recent policy has moved in both directions.* <sub>[derived, high confidence]</sub>
> The scenario is costed without policy change; the authors list progressive options and note mixed recent history.

The authors set aside a future in which AI raises productivity more for workers outside the top fifth, which would reverse this scenario's pattern. <sub>[p. 4]</sub>

## Other dynamics

The paper leaves out AI's effects on the environment, social interactions and national security, and does not examine AI regulation. <sub>[p. 1]</sub>

Half of Americans were more concerned than excited about AI in 2025. <sub>[p. 3]</sub>

## Key figures

CBO's 2022 average federal tax rate was 20.6% for all households and 25.9% for the top fifth. <sub>[p. 11]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Added NFB TFP growth | 0.5 | percentage point a year (1.1% to 1.6%) | 2026-2056 | p. 10 |
| GDP above baseline | 5 / 16 | % | after 10 / 30 years | p. 10 |
| Average federal tax rate, all households / top quintile | 20.6 / 25.9 | % | 2022 | p. 11 |
| Assumed shrinkage of Medicaid and CHIP savings vs first scenario | one-third | share | 2026-2056 | p. 11 |
| Federal debt vs baseline | -49 | percentage points of GDP | after 30 years | p. 11 |
| CBO baseline federal debt | 101 to 175 | % of GDP | 2026 to 2056 | p. 6 |
