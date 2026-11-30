# Moderate Displacement and Wage Compression: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: the time of writing (2026), before AI shows up in most economic data. Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read in full the DeepMind Institute essay 'Economic policy for AGI' (Jacobs and Imas, 16 September 2026), including its four rating tables. The longer SSRN paper it summarises could not be read: SSRN blocked access.

Only one version was available. The text is unpaginated, so locators name the section heading and count paragraphs within it ('Introduction' is the text before '11 policies we evaluated'); tables are named by their heading.

The essay gives this scenario four short paragraphs, mostly about policy. Most economic and household answers are therefore inferred.

| Value | |
| --- | --- |
| read | partial |

### set

The essay matches three 'least-regret' policy packages to three scenarios of rising disruption. <sub>[Introduction, para. 17]</sub>

Policies are rated for durability across mild disruption, broad displacement and complete economic transformation. <sub>[Introduction, para. 14]</sub>

Ratings come from literature reviews, surveys and a panel of 51 AI agents modelled on real economists. <sub>[Introduction, para. 15]</sub>

| Value | |
| --- | --- |
| siblings | dm-policy-mild (Scenario 1) and dm-policy-structural (Scenario 3): a ladder of rising disruption, each matched to policies triggered by empirical thresholds |

### framing

The authors present the scenarios as a basis for flexible policy tied to empirical triggers. <sub>[Introduction, para. 8]</sub>

Scenario 2's policy is turning the EITC into a negative income tax once data show long unemployment spells and falling median wages. <sub>[Introduction, para. 19]</sub>

| Value | |
| --- | --- |
| framing | prescription |

### authors likelihood

The authors say they cannot predict which scenario will occur or when. <sub>[Building positive AGI economic futures, para. 1]</sub>

They note economists see no definitive evidence yet of systemic employment or wage effects. <sub>[Introduction, para. 6]</sub>

| Value | |
| --- | --- |
| stated | not-stated |

### geography

The essay's policy discussion is about the US system, and its surveys are of Americans. <sub>[Scenario 1 section, para. 2]</sub>

*The instruments (EITC turned negative income tax, wage insurance) are US policies, so the scenario is read as set in the United States.* <sub>[derived, medium confidence]</sub>
> The policies evaluated are US institutions and public support is measured among Americans.

| Value | |
| --- | --- |
| scope | *country* |
| place | *United States* |

## Timeline

### horizon

*The scenario is undated: a state of the labour market that policy should respond to once data show it.* <sub>[derived, high confidence]</sub>
> The authors give no dates and describe the scenario as conditions to be detected by triggers, so it is a snapshot of one possible future.

| Value | |
| --- | --- |
| kind | *snapshot* |
| window | *once data show prolonged unemployment and falling median wages (undated)* |
| precision | undated |

### events

Expanded EITC and UI, designed for mild disruption, pave the way for a negative income tax if displacement deepens. <sub>[Building positive AGI economic futures, para. 2]</sub>

The authors suggest implementing UI and negative income taxes sooner, since they adjust automatically. <sub>[Building positive AGI economic futures, para. 5]</sub>

## The premise

### summary

AGI capabilities advance and displace workers moderately to broadly. <sub>[Scenario 2 section, para. 1]</sub>

Labour churn rises, unemployment spells lengthen, and some under- or unemployment may become permanent. <sub>[Scenario 2 section, para. 1]</sub>

Efficiency gains create new demand, especially where human involvement is part of the value or human expertise and oversight are needed. <sub>[Scenario 2 section, para. 1]</sub>

But new jobs arrive more slowly than automation removes old ones. <sub>[Scenario 2 section, para. 1; Durability table note]</sub>

Median wages fall. The safety net shifts from temporary to durable income support through a negative income tax. <sub>[Scenario 2 section, para. 2]</sub>

### capabilities

The essay defines AGI as systems that perform cognitive tasks at least as well as the average person. <sub>[Introduction, para. 2]</sub>

*AI can do much cognitive work, enough to displace workers faster than new jobs appear. Work where human presence is valued survives; we assume physical automation stays limited.* <sub>[assumed, low confidence]</sub>
> Broad displacement under the AGI definition implies most cognitive work is automatable; new demand in human-involvement sectors suggests in-person work is not automated, which we add as an assumption.

| Value | |
| --- | --- |
| cognitive | *most-cognitive-work* |
| physical | *little* |

### adoption

*Adoption is fast: automation moves faster than the economy creates new work.* <sub>[derived, medium confidence]</sub>
> Reinstatement lagging the pace of automation implies diffusion faster than labour markets adjust.

| Value | |
| --- | --- |
| pace | *fast* |

### provision

**Undetermined:** The essay does not say who provides or controls AI. (No passage discusses AI providers, market structure or supply constraints.)

| Value | |
| --- | --- |
| concentration | undetermined (The source is silent on who supplies AI.) |

### policy

Under the negative income tax, people below an income threshold automatically get cash transfers that phase out as earnings rise. <sub>[Scenario 2 section, para. 3]</sub>

This guarantees a basic standard of living while keeping incentives to work. <sub>[Scenario 2 section, para. 3]</sub>

Support depends on income, not on whether AI caused the loss, which avoids the problem wage insurance has in identifying AI displacement. <sub>[Scenario 2 section, para. 4]</sub>

The authors reject UBI here as inflationary, expensive and blunt, and as giving no stake in the automated economy. <sub>[Scenario 2 section, para. 2]</sub>

*No government acts inside the story; all policy is the authors' recommendation. Because the scenario is defined by its policy, this overview reads it as the displacement world with a negative income tax enacted.* <sub>[derived, medium confidence]</sub>
> The essay names each scenario with its matched policy, so household outcomes are read with that policy in place.

| Value | |
| --- | --- |
| stance | *on* |

## How the economy works

### growth

*Productivity rises substantially as AI automates much cognitive work, and output rises with it, though weaker household demand from falling median wages tempers growth.* <sub>[assumed, low confidence]</sub>
> Efficiency gains are cited; their size and the demand drag from lower wages are our assumptions.

| Value | |
| --- | --- |
| gdp | *rises, moderate* |
| productivity | *rises, large* |

### labour

*Employment falls and unemployment rises as displacement outruns reinstatement; spells lengthen and some leave work for good. Under-employment cuts hours for some.* <sub>[derived, medium confidence]</sub>
> Direct consequence of the cited churn, long spells and lagging reinstatement; sizes are our judgement of 'moderate' displacement.

*New work grows in human-centred roles and in expertise and oversight of AI, but not fast enough to absorb the displaced; replacement dominates augmentation.* <sub>[derived, medium confidence]</sub>
> New demand exists but lags automation, so on net tasks are replaced more than augmented.

| Value | |
| --- | --- |
| employment | *falls, moderate* |
| unemployment | *rises, moderate* |
| hours | *falls, slight* |
| mode | *mostly-replacement* |

### wages

*With labour in surplus, the median wage falls (a cited trigger of this scenario) and labour's share drops as productivity gains go to capital. Inequality widens between displaced workers and those in expertise and oversight roles.* <sub>[assumed, medium confidence]</sub>
> Excess labour supply lowers pay; productivity outpacing pay lowers labour's share; we assume the surviving expert roles keep their premium.

| Value | |
| --- | --- |
| median_wage | falls, moderate |
| wage_inequality | *rises, moderate* |
| labour_share | *falls, moderate* |

### gains

*Gains are concentrated among firms deploying AI and owners of capital, with some reaching workers in expert and oversight roles and consumers through lower prices.* <sub>[derived, medium confidence]</sub>
> Rising productivity with falling median wages means gains go mainly to capital; we assume some pass to consumers.

| Value | |
| --- | --- |
| distribution | *concentrated* |
| main_winners | *AI-adopting firms and owners of capital; workers in expertise and oversight roles* |

### power

UBI dominates public debate about AGI policy. <sub>[Scenario 2 section, para. 2]</sub>

*The state keeps the capacity to restructure the tax code into a negative income tax; no capture by AI owners is described, though the panel rates the NIT's political support low.* <sub>[assumed, low confidence]</sub>
> The scenario's policy requires an able state; absence of capture is our assumption from the source's silence.

| Value | |
| --- | --- |
| state_capture | *none* |

### prices

The authors expect AGI to reduce the costs of goods and services throughout the economy. <sub>[Building positive AGI economic futures, para. 3]</sub>

*AI-produced goods and services get cheaper, while work where human involvement is the value becomes relatively dear. Targeted transfers avoid the inflation risk the authors see in UBI.* <sub>[derived, low confidence]</sub>
> Cost falls in automated activities; relative scarcity of valued human input; the NIT's targeting limits demand pressure, per the authors' UBI critique.

| Value | |
| --- | --- |
| general_prices | *falls, slight* |
| scarce | *human involvement, expertise and oversight* |

### public finances

The negative income tax pays only those below a threshold, making it cheaper than UBI. <sub>[Scenario 2 section, para. 4]</sub>

The panel rates the NIT's economic feasibility high (78.9) but its political support low (22.9). <sub>[Feasibility table]</sub>

Funding mechanisms are assessed only in the unread full paper. <sub>[Introduction, para. 21]</sub>

*Lower wages and employment shrink the labour tax base while transfers grow; the budget is strained. How the gap is filled is not said here.* <sub>[derived, medium confidence]</sub>
> Falling wage income cuts payroll and income tax receipts; more people below the NIT threshold raises spending.

| Value | |
| --- | --- |
| revenue | *falls, slight* |
| spending_pressure | *rises, moderate* |
| fiscal_position | *strained* |
| fiscal_response | unclear |

### finance

**Undetermined:** Financial markets are not discussed. (The essay says nothing about valuations, credit or financial stability in this scenario.)

| Value | |
| --- | --- |
| stability | undetermined (The source is silent on financial markets.) |

### international

The authors say AGI's global development impacts still need research; the essay says nothing on trade, capital flows or migration. <sub>[Building positive AGI economic futures, para. 4]</sub>

### to households

*Households feel this economy mainly through jobs (long spells out of work) and wages (a falling median), with the negative income tax as the main offsetting channel and cheaper goods a lesser one.* <sub>[derived, high confidence]</sub>
> These are the channels the scenario and its policy act on.

| Value | |
| --- | --- |
| main_channels | *jobs and wages, offset by negative-income-tax transfers* |

## The social contract

### Effort is rewarded

**What.**

*Effort pays less reliably: finding work again takes longer, some never return, and pay falls. Because NIT transfers phase out gradually, taking work still raises income.* <sub>[derived, medium confidence]</sub>
> Long spells and falling median wages lower the return to effort; the NIT's phase-out preserves a work incentive, as the authors say.

**Why.**

*Automation outruns job creation, leaving surplus labour and lower pay; new openings concentrate in human-centred and oversight roles.* <sub>[derived, medium confidence]</sub>
> Follows from the labour and wage mechanisms.

**Who.**

***Young people entering work:** Fewer openings as reinstatement lags; first jobs take longer to find.* <sub>[assumed, low confidence]</sub>
> We assume firms cut hiring before laying off, so entrants face the slowdown first.

***Mid-career office, knowledge and professional workers:** Hit hardest: cognitive work is most automatable, and displaced office workers face long spells and lower pay; those in expertise and oversight roles do better.* <sub>[assumed, medium confidence]</sub>
> AGI is defined by cognitive capability; expertise and oversight are where new demand appears.

***Manual, trades, in-person service and care workers:** Least affected: demand grows where human involvement is the value, though displaced office workers compete for these jobs.* <sub>[assumed, low confidence]</sub>
> New demand in human-centred sectors, offset by crowding from displaced workers.

***Low-income households and those who rely on benefits:** Pay falls a little, but the NIT tops up low earnings while keeping a reason to work.* <sub>[derived, medium confidence]</sub>
> Transfers phase out as wages rise, preserving incentives.

***Older workers and retirees:** Displaced older workers are most likely to face permanent under- or unemployment.* <sub>[assumed, low confidence]</sub>
> We assume older workers find it hardest to switch careers after displacement.

***Owners of capital, firms and AI:** Gain as productivity rises and labour costs fall.* <sub>[derived, medium confidence]</sub>
> Gains are concentrated among owners of capital.

| | |
| --- | --- |
| Typical household | *falls, moderate* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, large* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *widens* |
| Young people entering work | *falls, moderate* |
| Mid-career office, knowledge and professional workers | *falls, large* |
| Manual, trades, in-person service and care workers | *mixed, slight* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *falls, moderate* |
| Owners of capital, firms and AI | *rises, moderate* |

### Affordable essentials

**What.**

*A guaranteed basic standard of living keeps essentials within reach at the bottom, but middle earners whose pay falls feel squeezed, only partly offset by cheaper goods. Housing and care are not discussed.* <sub>[derived, medium confidence]</sub>
> The NIT floor protects those below the threshold; falling median wages cut purchasing power above it.

**Why.**

*Falling median wages cut purchasing power; the NIT floor and modest price falls offset this for the lowest incomes.* <sub>[derived, medium confidence]</sub>
> Combines the wage, transfer and price channels.

**Who.**

***Young people entering work:** Squeezed by slow hiring, though the NIT covers those with little income.* <sub>[derived, low confidence]</sub>
> Low or no earnings fall below the NIT threshold.

***Mid-career office, knowledge and professional workers:** Lose most: large pay falls leave them above the NIT threshold yet with commitments set by former incomes.* <sub>[assumed, low confidence]</sub>
> The NIT only pays below a threshold; we assume fixed costs like housing reflect past earnings.

***Manual, trades, in-person service and care workers:** Little changed; human-centred services hold their value.* <sub>[derived, low confidence]</sub>
> Their work and pay are least affected.

***Low-income households and those who rely on benefits:** Gain slightly: an automatic income floor replaces patchier support.* <sub>[derived, medium confidence]</sub>
> The NIT guarantees a basic standard of living to those below the threshold.

***Older workers and retirees:** Retirees little affected; displaced older workers fall back on the floor.* <sub>[assumed, low confidence]</sub>
> Retirees are outside the labour channel; pensions are not discussed.

***Owners of capital, firms and AI:** Unaffected.* <sub>[derived, medium confidence]</sub>
> Their incomes rise.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, moderate* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *unchanged* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### Reliable safety net

**What.**

*The safety net becomes durable rather than temporary: anyone whose income falls below the threshold is covered automatically, whatever caused the fall, so it copes with permanent as well as short job losses.* <sub>[derived, high confidence]</sub>
> Restates the NIT's design against the scenario's long and permanent unemployment.

**Why.**

*Long and permanent spells outlast temporary unemployment insurance, so support shifts to an income-tested floor; growing claims strain the budget.* <sub>[derived, medium confidence]</sub>
> Follows from the labour mechanism, the policy and public finances.

**Who.**

***Young people entering work:** Gain: covered by income, without needing a work record.* <sub>[derived, medium confidence]</sub>
> The NIT tests income, not past contributions.

***Mid-career office, knowledge and professional workers:** Gain least: the floor replaces only a small share of former pay.* <sub>[derived, medium confidence]</sub>
> A basic floor is far below professional earnings.

***Manual, trades, in-person service and care workers:** Gain: low-paid and irregular workers are covered whatever caused the income drop.* <sub>[derived, medium confidence]</sub>
> Support depends on income, not cause.

***Low-income households and those who rely on benefits:** Gain most: a permanent, automatic floor replaces time-limited support.* <sub>[derived, high confidence]</sub>
> The NIT targets those below the threshold.

***Older workers and retirees:** Gain: those pushed out for good have lasting support until retirement.* <sub>[derived, medium confidence]</sub>
> Durable support suits permanent displacement.

***Owners of capital, firms and AI:** Unaffected, though they may bear more tax to fund it.* <sub>[assumed, low confidence]</sub>
> We assume funding falls partly on capital; the source does not say.

| | |
| --- | --- |
| Typical household | *rises, moderate* |
| Worst off | *Mid-career office, knowledge and professional workers*: *rises, slight* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *narrows* |
| Young people entering work | *rises, moderate* |
| Mid-career office, knowledge and professional workers | *rises, slight* |
| Manual, trades, in-person service and care workers | *rises, moderate* |
| Low-income households and those who rely on benefits | *rises, large* |
| Older workers and retirees | *rises, moderate* |
| Owners of capital, firms and AI | *unchanged* |

### Time for what matters

**What.**

The authors stress that people value work for more than money, across the income distribution. <sub>[Welfare and agency, para. 2]</sub>

*Many people have more time but less of the purpose and status work gave them; time out of work is involuntary, not chosen leisure.* <sub>[derived, medium confidence]</sub>
> Long spells and under-employment free time but remove work's non-monetary value.

**Why.**

*Displacement and under-employment cut hours; because work carries meaning, the extra time is felt as loss.* <sub>[derived, medium confidence]</sub>
> Follows from the labour mechanism and the authors' view of work's value.

**Who.**

***Young people entering work:** Waiting longer to start work delays the identity and networks work brings.* <sub>[derived, low confidence]</sub>
> Slower hiring of entrants.

***Mid-career office, knowledge and professional workers:** Lose most: long spells strip the status and purpose of established careers.* <sub>[assumed, low confidence]</sub>
> Most displaced; we assume their identity is closely tied to career.

***Manual, trades, in-person service and care workers:** Little changed.* <sub>[derived, low confidence]</sub>
> Least displaced.

***Low-income households and those who rely on benefits:** Little changed; the NIT keeps a reason to work.* <sub>[derived, low confidence]</sub>
> Phase-out preserves work incentives.

***Older workers and retirees:** Mixed: some gain time through early exit, at the cost of purpose.* <sub>[assumed, low confidence]</sub>
> Permanent displacement near retirement becomes de facto retirement.

***Owners of capital, firms and AI:** Unchanged.* <sub>[derived, low confidence]</sub>
> Nothing changes their time.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, moderate* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *unchanged* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *unchanged* |

### A say in our future

**What.**

Anxiety about AI and jobs is already a top political concern, especially for the young. <sub>[Introduction, para. 1]</sub>

The authors warn that growth concentrated in a small segment of society is socially and politically fraught. <sub>[Building positive AGI economic futures, para. 6]</sub>

*Political pressure rises as displacement spreads. Government can respond with an NIT, but the policy has weak political support, so voice is tested and some feel unheard.* <sub>[derived, low confidence]</sub>
> Concentrated gains and visible job loss raise discontent; low political support for the NIT suggests a hard fight to enact it.

**Why.**

*Concentrated gains and falling median wages shift economic weight toward capital owners, while the state keeps its capacity to act.* <sub>[derived, low confidence]</sub>
> Follows from gains and power passages.

**Who.**

***Young people entering work:** Most anxious and least established; feel least heard.* <sub>[assumed, low confidence]</sub>
> Younger generations are named as concerned; we assume weak hiring compounds it.

***Mid-career office, knowledge and professional workers:** Lose some economic standing and with it influence.* <sub>[assumed, low confidence]</sub>
> Displacement weakens their bargaining position.

***Manual, trades, in-person service and care workers:** Unchanged.* <sub>[derived, low confidence]</sub>
> Least affected economically.

***Low-income households and those who rely on benefits:** Unchanged; policy is designed around their needs.* <sub>[derived, low confidence]</sub>
> The NIT targets them.

***Older workers and retirees:** Unchanged.* <sub>[derived, low confidence]</sub>
> No change in political position is described.

***Owners of capital, firms and AI:** Gain economic weight as gains concentrate.* <sub>[derived, low confidence]</sub>
> Gains flow to capital.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | *Young people entering work*: *falls, slight* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *widens* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *falls, slight* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *rises, slight* |

### A fair share of progress

**What.**

The panel rates the NIT middling on ownership of AI gains (39.8 of 100). <sub>[Agency table]</sub>

*AI's gains flow mainly to capital. Households share through transfers and cheaper goods rather than ownership, and the typical household sees little net gain.* <sub>[derived, medium confidence]</sub>
> Concentrated gains and a falling median wage, partly offset by the NIT and lower prices.

**Why.**

*Productivity outpaces pay, so the gains accrue to owners; redistribution is through income-tested cash, not a stake.* <sub>[derived, medium confidence]</sub>
> Follows from the wage and gains mechanisms and the policy design.

**Who.**

***Young people entering work:** Share mainly as consumers while waiting for work.* <sub>[derived, low confidence]</sub>
> Cheaper goods without stable earnings.

***Mid-career office, knowledge and professional workers:** Lose most: their pay falls as AI does their work, except in expert and oversight roles.* <sub>[derived, low confidence]</sub>
> Most displaced group.

***Manual, trades, in-person service and care workers:** Gain slightly as consumers with steady work.* <sub>[derived, low confidence]</sub>
> Cheaper goods, little displacement.

***Low-income households and those who rely on benefits:** Gain slightly through the NIT and cheaper goods.* <sub>[derived, low confidence]</sub>
> Two channels reach this group.

***Older workers and retirees:** Retirees with savings in equities share in rising returns; displaced older workers do not.* <sub>[assumed, low confidence]</sub>
> We assume retirement savings are partly in equities.

***Owners of capital, firms and AI:** Capture most of the gains.* <sub>[derived, medium confidence]</sub>
> Gains are concentrated in capital.

| | |
| --- | --- |
| Typical household | *mixed, slight* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, moderate* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *widens* |
| Young people entering work | *mixed, slight* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *rises, large* |

## What it depends on

The scenario is reached from Scenario 1 when displacement deepens; expanded EITC and UI pave the way for the NIT. <sub>[Building positive AGI economic futures, para. 2]</sub>

It tips into Scenario 3 if labour's share of GDP declines in a sustained way while capital returns rise. <sub>[Introduction, para. 20]</sub>

*The outcome for households depends on new human-centred work eventually catching up, on the NIT overcoming weak political support, and on data good enough to trigger it in time.* <sub>[derived, medium confidence]</sub>
> Reinstatement lag defines the scenario; the NIT is rated low on political support; the authors tie policy to data triggers.

## Other dynamics

The authors call for better, timelier labour-market data, since platform metrics and lagging official data cannot show AI's net effect on employment. <sub>[Introduction, para. 9]</sub>

## Key figures

Figures are the simulated panel's broad-displacement durability scores and the NIT's ratings (0-100). <sub>[Durability table]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Durability in broad displacement: Negative Income Tax | 69.8 | panel score 0-100 | 2026 | Durability table |
| Durability in broad displacement: Unemployment Insurance | 65.9 | panel score 0-100 | 2026 | Durability table |
| Durability in broad displacement: Universal Basic Income | 57 | panel score 0-100 | 2026 | Durability table |
| Durability in broad displacement: EITC | 52.3 | panel score 0-100 | 2026 | Durability table |
| Durability in broad displacement: Wage insurance | 38.9 | panel score 0-100 | 2026 | Durability table |
| Welfare composite: Negative Income Tax (highest of 11) | 69.8 | panel score 0-100 | 2026 | Welfare table |
| NIT economic feasibility | 78.9 | panel score 0-100 | 2026 | Feasibility table |
| NIT political support | 22.9 | panel score 0-100 | 2026 | Feasibility table |
| NIT ownership of gains | 39.8 | panel score 0-100 | 2026 | Agency table |
