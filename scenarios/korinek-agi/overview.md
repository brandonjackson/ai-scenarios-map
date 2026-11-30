# Full AGI Scenario: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: the time of writing (2023). Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full text of the four-page IMF Finance & Development article (December 2023, pp. 30-33). This overview covers the article's two AGI scenarios together: Scenario II (AGI in 20 years, the author's baseline) and Scenario III (AGI in five years), which differ only in timing. Where timing matters, both are given. Charts 1 and 2 are images not in the text layer, so their curves were not read. Locators are printed page numbers; some quotes are single-line fragments because the text layer interleaves columns.

| Value | |
| --- | --- |
| read | full |

### set

The article sets out three technological scenarios for economic policymakers. <sub>[p. 32]</sub>

The set is built on two views of the brain plus AGI timing. Scenario I (sibling korinek-aug) assumes humans can always take on more complex tasks; Scenarios II and III assume finite brainpower. <sub>[p. 32]</sub>

| Value | |
| --- | --- |
| siblings | korinek-aug (Scenario I, business as usual); this overview merges Scenarios II and III; set built from unbounded vs finite human task complexity and AGI timing |

### framing

The author presents the scenarios as a planning portfolio to stress-test policy frameworks, not as predictions. <sub>[p. 32; p. 33]</sub>

| Value | |
| --- | --- |
| framing | planning-scenario |

### authors likelihood

The author puts each scenario at more than a 10 percent probability, and calls the 20-year AGI scenario the baseline. <sub>[p. 32]</sub>

| Value | |
| --- | --- |
| stated | stated |

### geography

*No country or region is named. The scenario is a generic macroeconomy addressed to policymakers in general.* <sub>[derived, high confidence]</sub>
> The article names no place and analyses one stylised economy, so the geography is unspecified.

| Value | |
| --- | --- |
| scope | *unspecified* |
| place | *Not specified; a stylised economy, read as a typical advanced economy* |

## Timeline

### horizon

In Scenario II, AI reaches AGI gradually over the next 20 years and can do all human work tasks by the end. Scenario III is the same on a five-year timeline. <sub>[p. 32]</sub>

A macro model (Korinek and Suh 2023) traces paths of output and wages over time for each scenario. <sub>[p. 32; p. 33]</sub>

| Value | |
| --- | --- |
| kind | path |
| window | from 2023 until AGI arrives: about 20 years (Scenario II) or five years (Scenario III) |
| precision | approximate |

### events

Early on, AI takes over more and more tasks; the most complex cognitive tasks become accessible to AI last, after 20 years in Scenario II. <sub>[p. 32]</sub>

Wages first rise while labour is still scarce, then plummet as the economy nears AGI. <sub>[p. 33]</sub>

Output takes off as labour scarcity stops constraining production. <sub>[p. 33]</sub>

*In Scenario II the wage turn comes late in the 20 years, after a long period of rising pay; in Scenario III the whole arc is compressed into about five years, leaving little time to adjust.* <sub>[derived, medium confidence]</sub>
> Wages fall only near AGI, which arrives at the end of each window; a five-year window shortens every phase.

## The premise

### summary

*AI advances step by step until it can perform every human work task, within 20 years or, in the fast variant, five. Output takes off while wages, after rising at first, collapse near AGI. Both are driven by machines substituting for scarce labour. The author argues institutions could compensate workers and share the gains, but the scenario itself contains no such policy.* <sub>[derived, high confidence]</sub>
> Condenses the cited timeline, model results and the author's commentary.

It rests on the view that there is an upper bound to the complexity of tasks the brain can perform, and that AI is catching up fast. <sub>[p. 31]</sub>

### capabilities

By the end of the window AI can perform all human work tasks. The article's subtitle says AI may surpass human intelligence. <sub>[p. 32; p. 30]</sub>

*"All human work tasks" includes physical work, so machines do manual work too by the end, though robotics is not discussed.* <sub>[derived, medium confidence]</sub>
> Follows from the scenario's definition; adds that the claim covers physical tasks, which the article's focus on cognition leaves implicit.

| Value | |
| --- | --- |
| cognitive | *beyond-human* |
| physical | *widespread* |

### adoption

The model assumes deployment as fast as technology allows. Organisational frictions, regulation, chip bottlenecks and societal choices could slow rollout. <sub>[p. 33]</sub>

*Adoption is fast over 20 years and abrupt over five.* <sub>[derived, medium confidence]</sub>
> Displacing all human labour within two decades is far faster than past technologies; five years is a near-shock.

| Value | |
| --- | --- |
| pace | *fast* |

### provision

The underlying model is an efficient, competitive economy. Who supplies AI is not discussed; chip supply is a named constraint. <sub>[p. 33]</sub>

*We read supply as competitive, following the model; gains accrue to owners of machines as a class rather than to one provider.* <sub>[assumed, low confidence]</sub>
> The model has machines earning competitive returns. Adds the assumption that no provider gains market power.

| Value | |
| --- | --- |
| concentration | *competitive* |

### policy

The model's outcomes assume no new policy. The author recommends stress-testing institutions, reforming taxation, expanding safety nets and small basic incomes that can be scaled up, and says institutions could compensate workers. <sub>[p. 33]</sub>

| Value | |
| --- | --- |
| stance | off |

## How the economy works

### growth

Output growth is much faster than in business as usual, because labour scarcity no longer constrains output. <sub>[p. 33]</sub>

*Gains show up as output produced by machines and the capital behind them, not as higher labour productivity in the usual sense.* <sub>[derived, medium confidence]</sub>
> Machines substitute for labour, so output per worker soars while work itself is displaced.

| Value | |
| --- | --- |
| gdp | rises, transformative |
| productivity | *rises, transformative* |

### labour

AGI devalues labour by performing all human work tasks; machines substitute for scarce labour. <sub>[p. 33]</sub>

Society may keep humans in some roles, such as priests, judges or lawmakers; these nostalgic jobs could sustain some demand for human labour. <sub>[p. 33]</sub>

*Employment and hours fall heavily near AGI as wages collapse and people withdraw. In the competitive model markets clear at low wages, so open unemployment depends on frictions in the transition.* <sub>[assumed, low confidence]</sub>
> When pay falls towards the cost of machines, many stop working; a market-clearing model need not show joblessness, but fast transitions create it. Adds the behavioural assumption about withdrawal.

| Value | |
| --- | --- |
| employment | *falls, large* |
| unemployment | *mixed, moderate* |
| hours | *falls, large* |
| mode | mostly-replacement |

### wages

Competitive wages rise at first but collapse as the economy nears AGI. <sub>[p. 33]</sub>

*Pay differences between workers compress as every task can be done by machines; only nostalgic roles keep a premium.* <sub>[assumed, low confidence]</sub>
> When machines can do any task, the wage for any task is capped by machine cost, squeezing skill premia. Adds the assumption that high earners lose most in absolute terms.

*Labour's share of income collapses: output soars while wages fall.* <sub>[derived, high confidence]</sub>
> Arithmetic of the two cited model results.

| Value | |
| --- | --- |
| median_wage | falls, transformative · as the economy nears AGI, after an initial rise |
| wage_inequality | *falls, moderate* |
| labour_share | *falls, transformative* |

### gains

Returns to capital are among the outcomes that differ across scenarios. <sub>[p. 32]</sub>

*Without new institutions, the gains go to owners of machines and capital; workers lose their main income source. Consumers gain from cheaper output only if they have income to spend.* <sub>[derived, high confidence]</sub>
> If output soars and wages collapse, the gains accrue to capital income.

| Value | |
| --- | --- |
| distribution | *concentrated* |
| main_winners | *owners of capital and machines (including AI and chips)* |

### power

The author lists inequality and political stability among the outcomes at stake. <sub>[p. 32]</sub>

*As income shifts to capital, capital owners gain influence and workers lose the leverage scarce labour gave them. We see some risk of capture; the state keeps capacity to act, as the author's proposals assume.* <sub>[assumed, low confidence]</sub>
> Economic power follows income shares. Adds the assumption that political influence tracks economic power.

| Value | |
| --- | --- |
| state_capture | *some* |

### prices

*Goods and services become far cheaper to produce as abundant machines replace scarce labour. Compute and chips, and other capital inputs, are what stay scarce.* <sub>[assumed, low confidence]</sub>
> Substituting abundant machines for scarce labour lowers costs; chip bottlenecks are named as the capital constraint. Adds the assumption that cost falls pass to prices.

The author says the scenarios affect monetary policy and financial regulation. <sub>[p. 32]</sub>

| Value | |
| --- | --- |
| general_prices | *falls, large* |
| scarce | *compute and chips; capital* |

### public finances

The scenarios call for reforms to safety nets and taxation, and differ on fiscal sustainability. <sub>[p. 32]</sub>

*Tax systems built on labour income lose their base as wages collapse, while output and capital income soar. Spending needs rise sharply as people lose earnings. Without reform, finances are strained; the response is unclear.* <sub>[assumed, medium confidence]</sub>
> Labour taxes shrink with the wage bill while transfer needs grow. Adds the assumption that current tax systems rely mainly on labour.

| Value | |
| --- | --- |
| revenue | *mixed, large* |
| spending_pressure | *rises, large* |
| fiscal_position | *strained* |
| fiscal_response | *unclear* |

### finance

*Markets face a rapid revaluation: capital returns rise, labour-dependent borrowers struggle. We expect volatility, especially in the five-year variant.* <sub>[assumed, low confidence]</sub>
> A shift of income from wages to capital reprices assets and strains household credit. Adds the assumption that the shift is not smoothly anticipated.

| Value | |
| --- | --- |
| stability | *volatile* |

### international

The author says the scenarios affect industrial and development strategies, but gives no detail. <sub>[p. 32]</sub>

**Undetermined:** Trade, capital flows, migration and gaps between countries are not addressed. (The article models one stylised economy and says nothing on cross-country effects.)

### to households

*Households feel this economy first through rising then collapsing wages, then through whether they own capital and whether any transfers replace lost pay. Cheaper goods help only those with income.* <sub>[derived, high confidence]</sub>
> The scenario's mechanism moves income from labour to capital; transfers are the author's proposed bridge.

| Value | |
| --- | --- |
| main_channels | *wages and jobs; capital ownership; taxes and transfers* |

## The social contract

### Effort is rewarded

**What.**

Work pays more for a while, then stops being a route to a better life: labour is devalued and wages collapse near AGI. <sub>[p. 33]</sub>

Only nostalgic roles society keeps for humans continue to reward effort. <sub>[p. 33]</sub>

**Why.**

*Machines substitute for every task, so skill, credentials and experience lose their market value.* <sub>[derived, high confidence]</sub>
> When any task can be done by machines, the return to human effort is capped by machine cost.

**Who.**

***Young people entering work:** Enter a labour market losing value; careers they train for may not last. In Scenario III this hits within five years.* <sub>[derived, medium confidence]</sub>
> The wage collapse falls within their working lives.

***Mid-career office, knowledge and professional workers:** Their complex cognitive tasks are automated last, but their high pay and long-built skills have the most to lose when they are.* <sub>[assumed, low confidence]</sub>
> The most complex tasks fall last; compression hits high earners hardest. Adds that high earners lose most in absolute terms.

***Manual, trades, in-person service and care workers:** Physical work is also automated by the end; some care and ceremonial roles may be kept human.* <sub>[assumed, low confidence]</sub>
> AGI performs all work tasks; nostalgic jobs may survive. Adds that some in-person roles count as nostalgic.

***Low-income households and those who rely on benefits:** Routine jobs go early and pay collapses; less to lose in absolute terms than professionals.* <sub>[assumed, low confidence]</sub>
> Simpler tasks are automated first. Adds that low-paid work is mostly simpler tasks.

***Older workers and retirees:** Many retire before or during the wage collapse; less exposed than younger workers.* <sub>[assumed, low confidence]</sub>
> The collapse comes late in Scenario II's 20 years. Adds that older workers exit before it.

***Owners of capital, firms and AI:** Gain: returns shift from labour to capital.* <sub>[derived, high confidence]</sub>
> Labour share collapses as output soars.

**When.**

*Rising rewards for most of the window, then a collapse as AGI nears: late in 20 years, or within five in Scenario III.* <sub>[derived, high confidence]</sub>
> Follows the cited wage path.

| | |
| --- | --- |
| Typical household | falls, transformative · as the economy nears AGI |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, transformative* |
| Best off | *Older workers and retirees* |
| Gap | *narrows* |
| Young people entering work | *falls, transformative* |
| Mid-career office, knowledge and professional workers | *falls, transformative* |
| Manual, trades, in-person service and care workers | *falls, large* |
| Low-income households and those who rely on benefits | *falls, large* |
| Older workers and retirees | *falls, moderate* |
| Owners of capital, firms and AI | *rises, large* |

### Affordable essentials

**What.**

*Goods get much cheaper, but wage earners lose their income. Without transfers, essentials slip out of reach for those who depend on pay; with income from capital or transfers, they become easier to afford.* <sub>[assumed, low confidence]</sub>
> Prices fall with abundant machines while wages collapse; affordability depends on non-wage income. Adds that cheaper production reaches housing, food and energy, which the article does not discuss.

**Why.**

*Falling prices from machine production race falling wages; the outcome turns on who owns capital and whether transfers exist.* <sub>[derived, medium confidence]</sub>
> Combines the price and wage mechanisms with the concentration of gains.

**Who.**

***Young people entering work:** Most exposed: no savings or assets to replace collapsing pay.* <sub>[assumed, low confidence]</sub>
> Young workers rely on wages. Adds that they hold few assets.

***Mid-career office, knowledge and professional workers:** Savings cushion the fall, but large commitments such as mortgages rest on lost pay.* <sub>[assumed, low confidence]</sub>
> High earners have some assets but obligations sized to wages. Assumed.

***Manual, trades, in-person service and care workers:** Lose wage income; cheaper goods help only partly.* <sub>[derived, low confidence]</sub>
> Wage collapse with falling prices.

***Low-income households and those who rely on benefits:** Benefits, if maintained, buy more as prices fall; but strained finances put them at risk.* <sub>[assumed, low confidence]</sub>
> Fixed benefits gain from falling prices; fiscal strain threatens them.

***Older workers and retirees:** Retirees with savings and pensions gain from cheaper goods.* <sub>[assumed, low confidence]</sub>
> Non-wage income plus falling prices. Adds that pensions are kept up.

***Owners of capital, firms and AI:** Essentials become trivially affordable.* <sub>[derived, medium confidence]</sub>
> Rising capital income and falling prices.

**When.**

*Improves while wages rise, then splits sharply near AGI.* <sub>[derived, medium confidence]</sub>
> Follows the wage path.

| | |
| --- | --- |
| Typical household | *falls, large* |
| Worst off | *Young people entering work*: *falls, large* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *falls, large* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *falls, large* |
| Low-income households and those who rely on benefits | *mixed, moderate* |
| Older workers and retirees | *rises, moderate* |
| Owners of capital, firms and AI | *rises, large* |

### Reliable safety net

**What.**

The author argues safety nets and taxation need reform and proposes small basic incomes that can be scaled up. <sub>[p. 32; p. 33]</sub>

*Within the scenario, without reform, a net built for temporary job loss faces permanent loss of earnings for most people, on a shrinking wage tax base.* <sub>[derived, medium confidence]</sub>
> Wage collapse is permanent and labour taxes shrink while needs grow.

**Why.**

*The same substitution that collapses wages also erodes the labour taxes that fund support, though the soaring output could fund it if taxed.* <sub>[derived, medium confidence]</sub>
> The author says the takeoff and wage collapse share one cause, so compensation is possible in principle.

**Who.**

***Young people entering work:** Have few contribution records for insurance-based support.* <sub>[assumed, low confidence]</sub>
> Insurance systems pay on past contributions. Assumed.

***Mid-career office, knowledge and professional workers:** Earnings-linked support replaces only a fraction of lost high pay, and only for a while.* <sub>[assumed, low confidence]</sub>
> Benefits are capped and time-limited. Assumed.

***Manual, trades, in-person service and care workers:** Face permanent loss with support designed for short spells.* <sub>[derived, low confidence]</sub>
> As for most workers.

***Low-income households and those who rely on benefits:** Depend most on a net under the heaviest fiscal strain; a scaled-up basic income would help them most.* <sub>[derived, low confidence]</sub>
> Strained finances threaten benefits they rely on.

***Older workers and retirees:** Pensions compete with soaring working-age needs, but are politically protected.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that pension promises are defended.

***Owners of capital, firms and AI:** Face higher taxes on capital if the net is reformed.* <sub>[assumed, low confidence]</sub>
> Reformed taxation would shift to capital, where income goes.

**When.**

*Little strain while wages rise; acute strain near AGI, with almost no warning in the five-year variant.* <sub>[derived, medium confidence]</sub>
> Follows the wage path and the compressed timeline.

| | |
| --- | --- |
| Typical household | *falls, large* |
| Worst off | *Low-income households and those who rely on benefits*: *falls, large* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *falls, large* |
| Mid-career office, knowledge and professional workers | *falls, large* |
| Manual, trades, in-person service and care workers | *falls, large* |
| Low-income households and those who rely on benefits | *falls, large* |
| Older workers and retirees | *falls, slight* |
| Owners of capital, firms and AI | *unchanged* |

### Time for what matters

**What.**

*Paid work shrinks, freeing time, but much of it is enforced idleness without income. Meaning tied to work is lost, except in roles kept human.* <sub>[assumed, low confidence]</sub>
> Falling hours and wages; nostalgic jobs survive. Adds the assumption that people value work for meaning as well as pay.

**Why.**

*Machines take over work tasks; whether freed time is a gain depends on replacement income.* <sub>[derived, medium confidence]</sub>
> Combines labour displacement with the absence of transfers in the scenario.

**Who.**

***Young people entering work:** More time, but fewer paths to purpose through work.* <sub>[assumed, low confidence]</sub>
> Work is devalued as they start out. Assumed.

***Mid-career office, knowledge and professional workers:** Lose work that anchored identity and status.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that professional identity is tied to work.

***Manual, trades, in-person service and care workers:** Fewer hours; some roles kept human.* <sub>[assumed, low confidence]</sub>
> Nostalgic jobs may survive.

***Low-income households and those who rely on benefits:** More time but less income to use it.* <sub>[assumed, low confidence]</sub>
> Wage loss without transfers.

***Older workers and retirees:** Little change: already largely out of paid work.* <sub>[assumed, low confidence]</sub>
> Retirees are not exposed to hours changes.

***Owners of capital, firms and AI:** More leisure, funded by capital income.* <sub>[derived, low confidence]</sub>
> Income does not depend on work.

**When.**

*Little change until AGI nears, then a sharp fall in hours.* <sub>[derived, low confidence]</sub>
> Follows the wage path.

| | |
| --- | --- |
| Typical household | *mixed, large* |
| Worst off | *Mid-career office, knowledge and professional workers*: *mixed, large* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *mixed, large* |
| Mid-career office, knowledge and professional workers | *mixed, large* |
| Manual, trades, in-person service and care workers | *mixed, moderate* |
| Low-income households and those who rely on benefits | *mixed, moderate* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *rises, moderate* |

### A say in our future

**What.**

*Political stability is at stake. Citizens keep their votes, but most lose the economic leverage scarce labour gave them, while capital owners gain influence.* <sub>[assumed, low confidence]</sub>
> Built on the author's listing of political stability and our reading of power shifting with income.

The author urges adaptive policy frameworks and expert scenario teams, implying the state can still act collectively. <sub>[p. 33]</sub>

**Why.**

*Income moves from labour to capital, and with it bargaining power.* <sub>[assumed, low confidence]</sub>
> Labour share collapses. Adds that influence follows income.

**Who.**

***Young people entering work:** Little stake or leverage in a labour market losing value.* <sub>[assumed, low confidence]</sub>
> Leverage comes through work. Assumed.

***Mid-career office, knowledge and professional workers:** Lose professional influence; some keep roles as judges or lawmakers.* <sub>[assumed, low confidence]</sub>
> Nostalgic roles include lawmakers.

***Manual, trades, in-person service and care workers:** Organised labour loses its strike leverage when machines can replace workers.* <sub>[assumed, low confidence]</sub>
> Bargaining power depends on being hard to replace. Assumed.

***Low-income households and those who rely on benefits:** Votes count, but dependence on transfers they do not control grows.* <sub>[assumed, low confidence]</sub>
> Income shifts to transfers.

***Older workers and retirees:** A large voting bloc whose income rests less on work; least affected.* <sub>[assumed, low confidence]</sub>
> Retirees' income does not rest on labour leverage. Assumed.

***Owners of capital, firms and AI:** Gain influence with their income share.* <sub>[assumed, low confidence]</sub>
> Capital income soars.

**When.**

*The shift comes with the wage collapse near AGI.* <sub>[derived, low confidence]</sub>
> Follows the wage path.

| | |
| --- | --- |
| Typical household | *falls, moderate* |
| Worst off | *Manual, trades, in-person service and care workers*: *falls, large* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *falls, moderate* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *falls, large* |
| Low-income households and those who rely on benefits | *falls, moderate* |
| Older workers and retirees | *falls, slight* |
| Owners of capital, firms and AI | *rises, large* |

### A fair share of progress

**What.**

The author argues institutions could compensate workers and make AGI's gains lead to shared prosperity, because the output takeoff and wage collapse have one cause. <sub>[p. 33]</sub>

*Without such institutions, the vast new output belongs mostly to capital owners; others share in it only as consumers with shrinking incomes.* <sub>[derived, high confidence]</sub>
> Gains concentrate in capital income as labour share collapses.

**Why.**

*Substitution of machines for labour moves the returns to progress from workers to owners.* <sub>[derived, high confidence]</sub>
> The cited single force behind both takeoff and wage collapse.

**Who.**

***Young people entering work:** Share least: no capital, and labour devalued before they can save.* <sub>[assumed, low confidence]</sub>
> Gains go to capital. Adds that young people hold little.

***Mid-career office, knowledge and professional workers:** Gain early from rising pay; later share through savings only.* <sub>[assumed, low confidence]</sub>
> Wages rise then collapse; some hold assets.

***Manual, trades, in-person service and care workers:** Share as consumers of cheaper goods, with little capital.* <sub>[assumed, low confidence]</sub>
> Falling prices, falling wages.

***Low-income households and those who rely on benefits:** Share only through transfers, which the scenario does not provide.* <sub>[derived, low confidence]</sub>
> No policy in the scenario.

***Older workers and retirees:** Share through pension funds and savings invested in capital.* <sub>[assumed, low confidence]</sub>
> Capital returns rise. Adds that retirees hold capital through pensions.

***Owners of capital, firms and AI:** Capture most of the gains.* <sub>[derived, high confidence]</sub>
> Labour share collapses.

**When.**

*Shared while wages rise; concentrated once they collapse near AGI.* <sub>[derived, medium confidence]</sub>
> Follows the wage path.

| | |
| --- | --- |
| Typical household | *falls, moderate* |
| Worst off | *Young people entering work*: *falls, large* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *falls, large* |
| Mid-career office, knowledge and professional workers | *mixed, moderate* |
| Manual, trades, in-person service and care workers | *falls, moderate* |
| Low-income households and those who rely on benefits | *falls, moderate* |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | *rises, transformative* |

## What it depends on

The scenario requires that brainpower is finite and that AI reaches it. If human task complexity is unbounded, the world stays in business as usual (korinek-aug). <sub>[p. 32]</sub>

Frictions, regulation, chip bottlenecks and societal choices could slow rollout; nostalgic jobs could keep some demand for human labour in perpetuity. <sub>[p. 33]</sub>

*The household outcomes depend most on policy: compensation and reformed taxation could turn the same takeoff into shared prosperity.* <sub>[derived, medium confidence]</sub>
> The author's claim that one force drives both takeoff and wage collapse implies the distribution is a policy choice.

Leading indicators include benchmarks, investment in R&D, talent and chips, adoption, and productivity and labour data. <sub>[p. 33]</sub>

## Other dynamics

The author notes deep uncertainty about AI's ratio of benefit to harm; safety, geopolitics and information are not developed. AI exchanges information far faster than humans. <sub>[p. 31]</sub>

## Key figures

AGI in 20 years (Scenario II) or five years (Scenario III); each scenario over 10 percent likely; frontier training compute doubled every six months; Hinton conjectured AGI in 5 to 20 years. <sub>[p. 32; p. 31]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Time to AGI, Scenario II | 20 | years | 2023 | p. 32 |
| Time to AGI, Scenario III | 5 | years | 2023 | p. 32 |
| Author's probability for each scenario | >10 | percent | 2023 | p. 32 |
| Doubling time of frontier AI training compute | 6 | months | 2023 | p. 31 |
| Hinton's conjectured time to AGI | 5-20 | years | 2023 | p. 31 |
