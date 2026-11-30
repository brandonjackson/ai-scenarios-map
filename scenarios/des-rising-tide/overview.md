# A Rising Tide Lifts All Boats Proportionally: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: CBO's February 2026 extended baseline for 2026-2056 (which already includes a small AI effect), i.e. the same years without the scenario's additional AI effects. Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full paper (Brookings, August 2026, 39 pages) from fulltext.txt, skipping only the references. Followed section II, which sets out this scenario, plus the introduction, Table 1 and the conclusion. Locators are printed page numbers. Figure 1 is a chart whose data are not in the text.

| Value | |
| --- | --- |
| read | full |

### set

This is the first of four illustrative scenarios for the US economy, built by layering effects onto CBO's long-term projections; the second is this one plus an upward shift of income. <sub>[p. 1; p. 11]</sub>

| Value | |
| --- | --- |
| siblings | des-inequality, des-jobs-churn, des-capital-wins: the same CBO-based calculation with, in turn, gains to the top quintile, job churn, and gains to capital with permanent displacement |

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

The scenario runs over the 30 years of CBO's extended baseline, from 2026 to about 2056, with effects reported after one, two and three decades. <sub>[p. 1; p. 6]</sub>

| Value | |
| --- | --- |
| kind | path |
| window | over the next 30 years (2026 to about 2056) |
| precision | approximate |

### events

GDP rises gradually above the baseline: about 5% after a decade, 10% after two and 16% after three. <sub>[p. 4]</sub>

In the first decade, Medicare spending is held at baseline and discretionary spending rises only with inflation; by 2056 discretionary spending falls to 4.5% of GDP from 6.1% in 2025. <sub>[p. 5; p. 6]</sub>

After three decades, federal debt is 39 percentage points of GDP lower than in the baseline. <sub>[p. 6]</sub>

## The premise

### summary

AI is a rising tide that lifts all boats in proportion. It adds 0.5 percentage point a year to productivity growth, and GDP ends about 16% above the baseline. The extra national income goes to capital owners and workers in proportion to the incomes they would have had without AI. <sub>[p. 1; p. 2]</sub>

### capabilities

*The paper says nothing about what AI can do. It specifies only extra productivity growth. A boost of this size with no job losses fits AI as broad assistance in office work, with little physical automation.* <sub>[assumed, low confidence]</sub>
> The scenario is defined by a TFP increment alone; a moderate TFP gain with labour demand intact implies AI that complements rather than replaces workers. Adds a capability reading the source does not give.

| Value | |
| --- | --- |
| cognitive | *broad-assistance* |
| physical | *little* |

### adoption

*AI's effects build steadily over three decades rather than arriving at once.* <sub>[derived, medium confidence]</sub>
> GDP rises step by step to 16% above baseline over 30 years, which implies gradual diffusion.

The authors set aside a world in which AI has only small effects, for example because public resistance slows its spread. <sub>[p. 3]</sub>

| Value | |
| --- | --- |
| pace | *gradual* |

### provision

*The source does not say who supplies AI. Because gains are shared in proportion to existing incomes, there is no outsized return to AI providers, which fits a competitive market.* <sub>[assumed, low confidence]</sub>
> A proportional split of new income leaves no room for large provider rents. Adds a market-structure reading the source does not give.

| Value | |
| --- | --- |
| concentration | *competitive* |

### policy

The scenario is costed under current law and CBO's projection methods, with no significant change in fiscal policy. <sub>[p. 4]</sub>

The authors' option: accept that benefits, taxes and public spending drift relative to incomes, or adjust policy to keep budget categories in their historical relation to GDP. <sub>[p. 9]</sub>

Across scenarios, the authors suggest starting now with policies that work in several futures, such as a modernised Trade Adjustment Assistance or small equity purchases by a sovereign wealth fund. <sub>[p. 32]</sub>

| Value | |
| --- | --- |
| stance | off |

## How the economy works

### growth

The nonfarm business sector is about 75% of the economy, so extra TFP growth adds 0.38 percentage point a year to GDP growth directly. Extra capital investment adds more, taking GDP 16% above baseline after 30 years. <sub>[p. 4]</sub>

| Value | |
| --- | --- |
| gdp | rises, moderate · 16 % above baseline |
| productivity | rises, moderate · 0.5 percentage point a year added to NFB TFP growth |

### labour

Job losses enter only in the third scenario, which adds them to this one. <sub>[p. 2]</sub>

*Employment, unemployment and hours stay as in the baseline. AI raises the output of existing work rather than replacing it.* <sub>[derived, medium confidence]</sub>
> With no job losses and income shared in proportion, labour input follows CBO's baseline and AI acts as augmentation.

The authors set aside a variant in which workers use higher earnings to choose more leisure. <sub>[p. 4]</sub>

| Value | |
| --- | --- |
| employment | *unchanged* |
| unemployment | *unchanged* |
| hours | *unchanged* |
| mode | *mostly-augmentation* |

### wages

Labour and capital incomes rise in proportion across the distribution. <sub>[p. 4]</sub>

*Typical real pay ends roughly 16% above baseline after 30 years. The gap between high and low earners and labour's share of income are unchanged.* <sub>[derived, high confidence]</sub>
> If all incomes rise in proportion to GDP, the median wage tracks GDP and shares are fixed by construction.

| Value | |
| --- | --- |
| median_wage | *rises, moderate* |
| wage_inequality | *unchanged* |
| labour_share | *unchanged* |

### gains

*Gains are shared across all income groups, workers and capital owners alike. People on fixed public benefits gain least, because benefits do not keep pace with others' incomes.* <sub>[derived, high confidence]</sub>
> Proportional sharing spreads gains broadly; price-indexed benefits and fixed programme rules leave beneficiaries behind in relative terms.

| Value | |
| --- | --- |
| distribution | *broad* |
| main_winners | workers and capital owners in proportion to their incomes |

### power

*The source does not discuss power in this scenario. With income shares unchanged and public finances stronger, the balance of power and the state's capacity to act stay as they are.* <sub>[assumed, medium confidence]</sub>
> Nothing shifts income or wealth between groups, so there is no new source of political influence; better finances add fiscal room. Assumes political power tracks economic shares.

| Value | |
| --- | --- |
| state_capture | *none* |

### prices

CBO expects interest rates to rise by about the increment to TFP growth. An AI boom could add investment in computing capacity and energy. <sub>[p. 8]</sub>

Share prices rise in anticipation of AI-driven growth, which helps many retirees. <sub>[p. 8; p. 9]</sub>

Health care costs have historically outpaced GDP, and the cost of public services rises with wages elsewhere. <sub>[p. 9; p. 10]</sub>

*The general price level of a household basket is unchanged. Labour-intensive services such as health and care become relatively dearer as wages rise.* <sub>[assumed, low confidence]</sub>
> Assumes monetary policy keeps inflation on its baseline path, which the source does not discuss; rising wages lift the relative cost of labour-intensive services (cost disease).

| Value | |
| --- | --- |
| general_prices | *unchanged* |
| scarce | computing capacity and energy; labour-intensive services such as health care |

### public finances

Revenue rises only slightly relative to GDP: 0.14% of GDP after three decades, through progressive brackets indexed to prices rather than incomes. <sub>[p. 5]</sub>

Noninterest spending falls relative to GDP. Benefits of those already retired are indexed to prices, so Social Security grows more slowly than GDP; this accounts for 30 of the 39 points of debt reduction. <sub>[p. 5; p. 7]</sub>

Debt ends 39 points of GDP below baseline, offsetting about half of the projected rise from 101% to 175% of GDP; debt still rises. <sub>[p. 6]</sub>

The improvement may be partly illusory, because policymakers have historically kept revenue and much spending stable relative to GDP. <sub>[p. 8]</sub>

If interest rates did not rise, debt would be lower still, by 12% of GDP after three decades. <sub>[p. 8]</sub>

| Value | |
| --- | --- |
| revenue | rises, slight · 0.14 % of GDP |
| spending_pressure | falls, moderate |
| fiscal_position | stronger |
| fiscal_response | unclear |

### finance

Households expecting faster income growth tend to consume more than their immediate gains. <sub>[p. 8]</sub>

*No correction or crisis features. Markets rise in step with a gradual, broadly shared boom.* <sub>[assumed, low confidence]</sub>
> The source describes rising share prices and higher rates but no instability; a gradual, broadly shared rise gives no evident trigger for a crisis. Adds a judgement the source does not make.

| Value | |
| --- | --- |
| stability | *stable* |

### international

The paper leaves out effects on other countries. Its one cross-border note is that faster US growth might attract foreign capital and hold down interest rates. <sub>[p. 8]</sub>

### to households

*Households feel this world mainly through rising pay and capital income. Secondary channels are taxes taking a rising share of income, and benefits and public services falling behind private incomes.* <sub>[derived, high confidence]</sub>
> The scenario's mechanisms are proportional income growth plus current-law fiscal drift; these are the routes by which it reaches households.

| Value | |
| --- | --- |
| main_channels | *wages and capital income; taxes; benefits and public services relative to incomes* |

## The social contract

### Effort is rewarded

**What.**

*Work pays more over time. Pay climbs to about 16% above what it would have been, nobody loses a job to AI, and skills keep their value.* <sub>[derived, high confidence]</sub>
> Follows from proportional income growth with labour input unchanged.

**Why.**

*Productivity gains raise output and are shared with labour in proportion, with no displacement, so the return to each hour of work rises.* <sub>[derived, high confidence]</sub>
> Proportional sharing of a TFP gain raises real earnings per worker.

**Who.**

***Young people entering work:** Gain most over their careers: they work through all three decades of faster pay growth.* <sub>[derived, medium confidence]</sub>
> The gain cumulates over time, so those with the longest working lives ahead capture most of it.

***Mid-career office, knowledge and professional workers:** Pay rises in line with the economy; experience and credentials keep their value.* <sub>[derived, high confidence]</sub>
> Proportional sharing applies to their earnings.

***Manual, trades, in-person service and care workers:** Pay rises by the same proportion as for other workers.* <sub>[derived, high confidence]</sub>
> Proportional sharing applies across the distribution.

***Low-income households and those who rely on benefits:** Earnings rise in proportion, small in dollars; some lift out of means-tested eligibility, so part of the gain is offset by lost benefits.* <sub>[derived, medium confidence]</sub>
> Means-tested eligibility falls as incomes rise, acting like an implicit tax on the gain.

***Older workers and retirees:** Older workers get only the early part of the boost before retiring.* <sub>[derived, medium confidence]</sub>
> The gain builds over decades, so those near retirement capture less of it.

***Owners of capital, firms and AI:** Capital income rises in proportion, like labour income.* <sub>[derived, high confidence]</sub>
> Proportional sharing applies to capital income.

**When.**

*The reward builds slowly: about a third of the final gain after one decade, the full gain after three.* <sub>[derived, high confidence]</sub>
> Pay tracks GDP, which is 5% above baseline after one decade and 16% after three.

| | |
| --- | --- |
| Typical household | *rises, moderate* |
| Worst off | *Older workers and retirees*: *rises, slight* |
| Best off | *Young people entering work* |
| Gap | *unchanged* |
| Young people entering work | *rises, moderate* |
| Mid-career office, knowledge and professional workers | *rises, moderate* |
| Manual, trades, in-person service and care workers | *rises, moderate* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | *rises, moderate* |

### Affordable essentials

**What.**

*Essentials become easier to afford as incomes rise and the general price level is unchanged. Health care and care services take a growing share of budgets, and Medicare premiums rise with health costs.* <sub>[assumed, medium confidence]</sub>
> Real incomes rise while basket prices hold; labour-intensive services get relatively dearer. Rests on the assumed price path.

**Why.**

*Higher real pay drives the gain; cost disease in health and care services works against it.* <sub>[derived, medium confidence]</sub>
> Wages rise everywhere, including where productivity does not, raising the relative cost of services.

**Who.**

***Young people entering work:** Higher pay makes housing and living costs easier to meet.* <sub>[derived, medium confidence]</sub>
> Real pay rises with prices unchanged.

***Mid-career office, knowledge and professional workers:** Essentials take a smaller share of rising pay.* <sub>[derived, medium confidence]</sub>
> Real pay rises with prices unchanged.

***Manual, trades, in-person service and care workers:** Pay rises with everyone else's, so essentials are easier to afford.* <sub>[derived, medium confidence]</sub>
> Proportional pay growth with prices unchanged.

***Low-income households and those who rely on benefits:** Higher earnings help, partly offset where rising income ends eligibility for programmes such as SNAP or health subsidies.* <sub>[derived, medium confidence]</sub>
> Means-tested support phases out as incomes rise.

***Older workers and retirees:** Retirees on price-indexed benefits see no gain while health costs and Medicare premiums rise; share-price gains help some.* <sub>[derived, medium confidence]</sub>
> Existing benefits are price-indexed and health costs outpace GDP; equity gains offset this for retirees who hold shares.

***Owners of capital, firms and AI:** Comfortably better off as capital income rises.* <sub>[derived, high confidence]</sub>
> Capital income rises in proportion.

**When.**

*Affordability improves gradually as pay compounds over the three decades.* <sub>[derived, medium confidence]</sub>
> Follows the GDP path.

| | |
| --- | --- |
| Typical household | *rises, moderate* |
| Worst off | *Older workers and retirees*: *unchanged* |
| Best off | *Young people entering work* |
| Gap | *unchanged* |
| Young people entering work | *rises, moderate* |
| Mid-career office, knowledge and professional workers | *rises, moderate* |
| Manual, trades, in-person service and care workers | *rises, moderate* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *rises, moderate* |

### Reliable safety net

**What.**

Under current law, retirees' benefits fall relative to workers' incomes, and rising incomes take some people out of eligibility for means-tested programmes such as SNAP. <sub>[p. 9; p. 6]</sub>

The authors ask whether this would feel like a continuation of the safety net or a breach of the generational social contract. <sub>[p. 8]</sub>

**Why.**

*Programme rules drive it: benefits of those already retired are price-indexed and programme spending does not keep pace with GDP. Stronger public finances leave room to restore relative generosity.* <sub>[derived, high confidence]</sub>
> Indexing rules and fixed thresholds make benefits lag incomes; lower debt creates fiscal space.

**Who.**

***Young people entering work:** Future pensions are indexed to wages at retirement, so they rise with productivity.* <sub>[derived, medium confidence]</sub>
> New retirees' Social Security benefits are wage-indexed.

***Mid-career office, knowledge and professional workers:** Little change in cover; future pensions rise with wages.* <sub>[derived, medium confidence]</sub>
> No displacement; wage-indexed benefits for future retirees.

***Manual, trades, in-person service and care workers:** Little change in cover; no AI job losses to insure against.* <sub>[derived, medium confidence]</sub>
> No displacement in this scenario.

***Low-income households and those who rely on benefits:** Need falls as incomes rise, so fewer qualify; support for those still eligible is unchanged in real terms.* <sub>[derived, medium confidence]</sub>
> Eligibility thresholds are fixed while incomes rise.

**Older workers and retirees:** Current retirees' benefits hold in real terms but fall behind workers' incomes. <sub>[p. 7]</sub>

***Owners of capital, firms and AI:** Little reliance on the safety net; unchanged.* <sub>[assumed, medium confidence]</sub>
> Owners rely little on public benefits.

**When.**

*The relative slippage of benefits widens each decade as incomes pull ahead of price-indexed payments.* <sub>[derived, medium confidence]</sub>
> The gap between price-indexed benefits and incomes grows with GDP.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Older workers and retirees*: *unchanged* |
| Best off | *Young people entering work* |
| Gap | *unchanged* |
| Young people entering work | *rises, slight* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### Time for what matters

**What.**

*Working time and work patterns stay as they are. The authors set aside the variant in which people take their gains as leisure, so higher pay does not buy more free time here.* <sub>[derived, medium confidence]</sub>
> Labour input follows the baseline and the leisure variant is explicitly excluded.

**Why.**

*No displacement and no change in hours: the scenario holds labour input at its baseline.* <sub>[derived, medium confidence]</sub>
> Hours are unchanged by construction.

**Who.**

***Young people entering work:** No change in working time.* <sub>[derived, medium confidence]</sub>
> Hours unchanged.

***Mid-career office, knowledge and professional workers:** No change in working time.* <sub>[derived, medium confidence]</sub>
> Hours unchanged.

***Manual, trades, in-person service and care workers:** No change in working time.* <sub>[derived, medium confidence]</sub>
> Hours unchanged.

***Low-income households and those who rely on benefits:** No change in working time.* <sub>[derived, medium confidence]</sub>
> Hours unchanged.

***Older workers and retirees:** Retirement ages and timing unchanged.* <sub>[derived, medium confidence]</sub>
> No policy change and no displacement.

***Owners of capital, firms and AI:** Unchanged.* <sub>[assumed, low confidence]</sub>
> Nothing in the scenario changes their time use.

**When.**

*No change across the three decades.* <sub>[derived, medium confidence]</sub>
> Labour input follows the baseline throughout.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Low-income households and those who rely on benefits*: *unchanged* |
| Best off | *Young people entering work* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### A say in our future

**What.**

Politics works much as before. Policymakers have long kept revenue and much spending stable relative to GDP, so the government is likely to respond to the drift the scenario creates. <sub>[p. 8]</sub>

**Why.**

*No group gains economic weight at others' expense, and public finances improve, so democratic choices stay open.* <sub>[derived, medium confidence]</sub>
> Unchanged income shares leave political influence where it was; fiscal room widens options.

**Who.**

***Young people entering work:** Voice unchanged.* <sub>[derived, medium confidence]</sub>
> No shift in economic power.

***Mid-career office, knowledge and professional workers:** Voice unchanged.* <sub>[derived, medium confidence]</sub>
> No shift in economic power.

***Manual, trades, in-person service and care workers:** Voice unchanged.* <sub>[derived, medium confidence]</sub>
> No shift in economic power.

***Low-income households and those who rely on benefits:** Voice unchanged.* <sub>[derived, medium confidence]</sub>
> No shift in economic power.

***Older workers and retirees:** Retirees' relative incomes become a live political question, but Social Security keeps its political protection.* <sub>[derived, medium confidence]</sub>
> The authors flag retirees' relative decline as a contested choice; established programmes are politically protected.

***Owners of capital, firms and AI:** Influence unchanged; their income share does not grow.* <sub>[derived, medium confidence]</sub>
> Capital's share is unchanged.

**When.**

*No change over the window; the fiscal choices sharpen as drift accumulates in later decades.* <sub>[derived, medium confidence]</sub>
> Benefit and spending drift compounds with GDP.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Older workers and retirees*: *unchanged* |
| Best off | *Young people entering work* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### A fair share of progress

**What.**

*AI's gains are shared by everyone in proportion to what they had. Outcomes do not converge, but no group is left out of the income gains; people on public benefits share least.* <sub>[derived, high confidence]</sub>
> Proportional sharing spreads gains without changing relative positions; benefit drift leaves beneficiaries behind.

**Why.**

*The scenario's defining assumption is that extra income goes to workers and owners in proportion to their incomes.* <sub>[derived, high confidence]</sub>
> The distribution rule fixes who shares.

**Who.**

***Young people entering work:** Share fully, and for longest.* <sub>[derived, medium confidence]</sub>
> Gains cumulate over their working lives.

***Mid-career office, knowledge and professional workers:** Share in proportion to their pay.* <sub>[derived, high confidence]</sub>
> Proportional sharing.

***Manual, trades, in-person service and care workers:** Share in proportion to their pay.* <sub>[derived, high confidence]</sub>
> Proportional sharing.

***Low-income households and those who rely on benefits:** Share in proportion, a small amount in dollars, partly offset by lost means-tested benefits.* <sub>[derived, medium confidence]</sub>
> Proportional sharing from a low base; eligibility falls as income rises.

***Older workers and retirees:** Retirees share mainly through rising share prices; price-indexed benefits do not grow.* <sub>[derived, medium confidence]</sub>
> Equity gains help retirees who hold shares; benefits stay flat in real terms.

***Owners of capital, firms and AI:** Share in proportion to capital income, no more.* <sub>[derived, high confidence]</sub>
> Proportional sharing.

**When.**

*Shares grow with GDP: small after a decade, about 16% after three.* <sub>[derived, high confidence]</sub>
> Follows the GDP path.

| | |
| --- | --- |
| Typical household | *rises, moderate* |
| Worst off | *Older workers and retirees*: *rises, slight* |
| Best off | *Young people entering work* |
| Gap | *unchanged* |
| Young people entering work | *rises, moderate* |
| Mid-career office, knowledge and professional workers | *rises, moderate* |
| Manual, trades, in-person service and care workers | *rises, moderate* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | *rises, moderate* |

## What it depends on

The outcome rests on gains being shared in proportion. If they went only to the top fifth, this would become the second scenario. <sub>[p. 2]</sub>

*The fiscal gain rests on policymakers letting benefits, taxes and public spending drift relative to GDP; restoring historical relations would erase much of it.* <sub>[derived, high confidence]</sub>
> 30 of the 39 points come from spending lagging GDP, which the authors say policymakers have historically resisted.

The authors also set aside a future in which AI raises productivity more for workers outside the top fifth, which would narrow inequality. <sub>[p. 4]</sub>

## Other dynamics

The paper leaves out AI's effects on the environment, social interactions and national security, and does not examine AI regulation. <sub>[p. 1]</sub>

Half of Americans were more concerned than excited about AI in 2025. <sub>[p. 3]</sub>

## Key figures

CBO's baseline already includes 0.1 percentage point a year of AI-driven TFP growth over the coming decade; the scenario's effects come on top. <sub>[p. 1]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| AI-driven TFP growth already in CBO baseline | 0.1 | percentage point a year | 2026-2036 | p. 1 |
| Added NFB TFP growth | 0.5 | percentage point a year (1.1% to 1.6%) | 2026-2056 | p. 1 |
| Direct boost to GDP growth | 0.38 | percentage point a year | 2026-2056 | p. 4 |
| GDP above baseline | 5 / 10 / 16 | % | after 10 / 20 / 30 years | p. 4 |
| Revenue change | 0.14 | % of GDP | after 30 years | p. 5 |
| Discretionary spending | 6.1 to 4.5 | % of GDP | 2025 to 2056 | p. 6 |
| Federal debt vs baseline | -39 | percentage points of GDP | after 30 years | p. 6 |
| CBO baseline federal debt | 101 to 175 | % of GDP | 2026 to 2056 | p. 6 |
| Debt reduction from lower noninterest spending | 30 | percentage points of GDP | after 30 years | p. 7 |
| Further debt reduction if interest rates unchanged | 12 | % of GDP | after 30 years | p. 8 |
