# Artificial Superintelligence: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: the paper's human-only economy (12 specialists and 2 coordinators, before AI). Money in: the model's money units (running one AI copy costs 1); output prices fall too, so purchasing power is worked out separately where it matters. Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full paper 'Organizing Intelligence' (arXiv v1, 31 October 2026), skipping formal proofs and appendices except Appendix E's calculations for the worked example, plus the companion DeepMind Institute essay. Followed the paper's Section 2.3 and Appendix E.4 as the most complete version; the essay is cited where it adds or differs, notably on niche markets and the relational sector. Paper locators are printed page numbers; essay locators are its printed page (of 14).

| Value | |
| --- | --- |
| read | full |

### set

One of four AI regimes defined by two thresholds: task competence above the best human, and coordination above the increasing-returns threshold. ASI crosses both. <sub>[p. 8; essay p. 8]</sub>

| Value | |
| --- | --- |
| siblings | dmi-minimal-agi, dmi-supercompetent, dmi-supercooperative: a 2x2 of AI task competence against AI coordination |

### framing

The authors present the regimes as outcomes of a theoretical model of how firms form, not as forecasts, and this one only around the threshold of ASI. <sub>[p. 1; p. 13]</sub>

| Value | |
| --- | --- |
| framing | model-result |

### authors likelihood

No likelihood is given. The authors call whether and when AI crosses the coordination threshold an empirical question. <sub>[p. 6]</sub>

| Value | |
| --- | --- |
| stated | not-stated |

### geography

No place is named. The model is a stylised economy of 14 workers selling into a deep market and a niche market. <sub>[p. 3; p. 8]</sub>

| Value | |
| --- | --- |
| scope | unspecified |
| place | a stylised model economy with a deep and a niche market |

## Timeline

### horizon

Each regime is an equilibrium snapshot compared with the human-only economy; there is no dated path between them. <sub>[p. 13]</sub>

| Value | |
| --- | --- |
| kind | comparison |
| window | in the equilibrium just past the ASI threshold, against the human-only economy |
| precision | undated |

### events

Crossing the coordination threshold transforms the economy abruptly, unlike gradual competence gains. <sub>[essay p. 8]</sub>

As AI firms grow, human employers disappear and wages drop to the outside option; larger markets make the drop sharper. <sub>[p. 45]</sub>

## The premise

### summary

AI beats every human at every task and coordinates past the increasing-returns threshold. One giant AI firm supplies standardised markets at near-zero cost. In the paper, specialists keep niche jobs by comparative advantage at wages barely above the outside option, while all coordinators become unemployed. <sub>[p. 12]</sub>

The essay goes further: niche markets no longer shelter human teams, and spending may flow to a relational sector that employs much of the workforce. <sub>[essay p. 11]</sub>

### capabilities

AI task skill is 12 against the best human's 9, and coordination 1.05, just past the threshold of one. <sub>[p. 105]</sub>

*Competence covers any domain, robotics included, so superhuman competence implies widespread physical capability.* <sub>[assumed, low confidence]</sub>
> The paper lists robotics among competences. Assumed: ASI's superhuman competence extends to robotics.

| Value | |
| --- | --- |
| cognitive | beyond-human |
| physical | *widespread* |

### adoption

AI is available in any quantity at the rental cost of compute, and firms use it wherever it is cheaper. <sub>[essay p. 7]</sub>

*Because the coordination threshold is crossed, reorganisation is abrupt.* <sub>[derived, medium confidence]</sub>
> The authors tie abrupt change to the coordination threshold, which ASI crosses.

| Value | |
| --- | --- |
| pace | *abrupt* |

### provision

Production in deep markets is concentrated in large AI-driven firms; copies are rented at a fixed compute cost and firms break even. <sub>[essay p. 11; p. 2]</sub>

| Value | |
| --- | --- |
| concentration | few-providers |

### policy

*The model has no government; the outcome needs no new policy.* <sub>[derived, high confidence]</sub>
> The equilibrium is set by firms, workers and markets alone; the source is silent on policy inside the scenario.

The authors recommend measurement, not policy: benchmarks for teams of AI agents and firm data on payroll against compute spending. <sub>[p. 53]</sub>

| Value | |
| --- | --- |
| stance | *off* |

## How the economy works

### growth

Deep-market unit cost falls to zero; most goods and services may become commoditised and society much richer in real terms. <sub>[p. 105; essay p. 11]</sub>

| Value | |
| --- | --- |
| gdp | rises, transformative |
| productivity | rises, transformative |

### labour

All twelve specialists work in two human firms in the niche market, which AI supplies alongside them; both coordinators are unemployed. <sub>[p. 105]</sub>

Specialists survive by comparative advantage: humans stay cost-effective if wages reflect productivity relative to AI and compute cost. <sub>[p. 13]</sub>

The essay expects spending to flow to a relational sector where human delivery adds value, and to new kinds of jobs. <sub>[essay p. 12]</sub>

*In the paper's snapshot, 2 of 14 workers (14%) are unemployed and AI replaces humans outright in deep markets, so the mode is mostly replacement. The model has no hours margin.* <sub>[derived, high confidence]</sub>
> Arithmetic on the cited employment; deep production is AI-only.

| Value | |
| --- | --- |
| employment | falls, large · 12 of 14 workers employed |
| unemployment | rises, large |
| hours | *unchanged* |
| mode | *mostly-replacement* |

### wages

Specialists earn 0.269, barely above the outside option of 0.25 that coordinators fall to, against 4.15 and 2.41 before; pay in commoditised production is anchored by compute cost. <sub>[p. 105; essay p. 12]</sub>

*Deflated by the niche price (0.019), a specialist's wage buys about 3% more than before and the outside option about 60% more than a coordinator's old wage; standardised goods are near free.* <sub>[derived, medium confidence]</sub>
> Arithmetic: 0.269/0.0189 = 14.2 against 4.15/0.30 = 13.8; 0.25/0.0189 = 13.2 against 2.41/0.30 = 8.0.

*Wage differences among workers almost vanish (0.269 against 0.25), and labour's share tends to zero as AI-only firms supply the deep market.* <sub>[derived, high confidence]</sub>
> Arithmetic on cited wages; AI-only deep production.

| Value | |
| --- | --- |
| median_wage | falls, transformative · 4.15 to 0.269 model money units (specialist wage) |
| wage_inequality | *falls, large* |
| labour_share | *falls, transformative* |

### gains

Wealth may flow toward what stays scarce: the relational sector, where human delivery adds value, as in healthcare and education. <sub>[essay p. 12]</sub>

*In the model gains reach buyers through near-zero prices, since firms break even. Assumed: owners of the giant AI firms capture some rents in practice, which the model rules out.* <sub>[assumed, low confidence]</sub>
> Zero-profit pricing passes gains to buyers; we add rents from a dominant firm.

| Value | |
| --- | --- |
| distribution | *mixed* |
| main_winners | *buyers of commoditised goods; relational workers if the sector expands; possibly owners of the giant AI firms* |

### power

*Standardised production sits in a few large AI-driven firms, giving their owners economic weight that could reach the state; the source does not discuss politics.* <sub>[assumed, low confidence]</sub>
> Concentration in deep markets. Assumed: economic concentration converts into political influence.

| Value | |
| --- | --- |
| state_capture | *some* |

### prices

*Standardised goods fall to near-zero cost and niche goods to about a sixteenth of the old price. Human involvement in relational services becomes the scarce good; housing and energy are outside the model.* <sub>[assumed, low confidence]</sub>
> Deep unit cost zero; niche price 0.019 against 0.30. Assumed: unmodelled items do not get cheaper.

| Value | |
| --- | --- |
| general_prices | falls, transformative |
| scarce | human involvement in relational services; compute, coordination and task skill are not scarce |

### public finances

*The source has no state. A permanently unemployed group needs support and wage income shrinks toward the outside option, while vast output sits in a few firms. We judge finances strained, with no response settled.* <sub>[assumed, low confidence]</sub>
> 14% unemployment and wages near the outside option. Assumed: a tax system leaning on wages that has not yet adapted to tax AI output.

| Value | |
| --- | --- |
| revenue | *mixed, moderate* |
| spending_pressure | *rises, large* |
| fiscal_position | *strained* |
| fiscal_response | *unclear* |

### finance

*An abrupt reorganisation that wipes out human firms points to volatile asset values; the model has no financial sector.* <sub>[assumed, low confidence]</sub>
> Abrupt exit of incumbent firms. Assumed: such exits are repriced suddenly in markets.

| Value | |
| --- | --- |
| stability | *volatile* |

### international

**Undetermined:** The model is a single closed economy and says nothing about trade, migration or countries. (No international dimension in the source, and no mechanism in it to infer one from.)

### to households

*Households feel this through near-free goods, wages pinned near the outside option, job loss for coordinators, and possibly new relational work.* <sub>[derived, high confidence]</sub>
> These are the scenario's main movements.

| Value | |
| --- | --- |
| main_channels | *prices, wages and jobs* |

## The social contract

### Effort is rewarded

**What.**

*In AI-replicable work, a job pays barely more than not working: specialists earn 1.08 times the outside option, against 17 before. Coordinators have no work.* <sub>[derived, high confidence]</sub>
> 0.269/0.25 against 4.15/0.25.

**Why.**

*AI beats humans at every task and coordinates at scale, so human pay is anchored by compute cost; only relational work, valued for the human, can pay more.* <sub>[derived, medium confidence]</sub>
> Rests on comparative advantage and the essay's relational sector.

**Who.**

***Young people entering work:** Skills learned for AI-replicable work earn almost no premium; prospects rest on relational or new kinds of jobs.* <sub>[assumed, low confidence]</sub>
> Assumed: entrants choose between replicable and relational work.

**Mid-career office, knowledge and professional workers:** Specialists keep niche jobs at the outside option's level; coordinators are unemployed. <sub>[p. 105]</sub>

**Manual, trades, in-person service and care workers:** Relational work may expand and pay high real wages. <sub>[essay p. 12]</sub>

***Low-income households and those who rely on benefits:** Moving into replicable work adds almost nothing; relational jobs are the route up.* <sub>[assumed, low confidence]</sub>
> Assumed: low-income households sit near the outside option.

***Older workers and retirees:** Managerial experience loses its market entirely.* <sub>[assumed, low confidence]</sub>
> Assumed: older workers map to coordinators, all unemployed.

***Owners of capital, firms and AI:** Not a question of effort; firms break even in the model.* <sub>[derived, medium confidence]</sub>
> Zero-profit equilibrium.

***Task specialists (the model's coders and writers):** Employed, but premium over not working falls from 17 to 1.08 times.* <sub>[derived, high confidence]</sub>
> 0.269/0.25 against 4.15/0.25.

**Coordinators (the model's managers):** All unemployed. <sub>[p. 105]</sub>

| | |
| --- | --- |
| Typical household | *falls, transformative* |
| Worst off | Coordinators (the model's managers): falls, transformative |
| Best off | Manual, trades, in-person service and care workers |
| Gap | *reorders* |
| Young people entering work | *falls, large* |
| Mid-career office, knowledge and professional workers | falls, transformative |
| Manual, trades, in-person service and care workers | rises, moderate |
| Low-income households and those who rely on benefits | *mixed, moderate* |
| Older workers and retirees | *falls, transformative* |
| Owners of capital, firms and AI | *unchanged* |
| Task specialists (the model's coders and writers) | *falls, transformative* |
| Coordinators (the model's managers) | falls, transformative |

### Affordable essentials

**What.**

*Most goods become commoditised and near free; even the outside option buys more than a coordinator's old wage. Care and education, where human delivery adds value, may get relatively dearer; housing and energy are outside the model.* <sub>[assumed, low confidence]</sub>
> Real-wage arithmetic; spending flowing to scarce relational services raises their relative price. Assumed: unmodelled essentials keep their prices.

**Why.**

*Zero unit cost in deep markets and superhuman AI in niches drive prices down; scarcity moves to human-delivered services.* <sub>[derived, medium confidence]</sub>
> Rests on the growth and gains passages.

**Who.**

***Young people entering work:** Cheap goods help; relational services and housing remain costly.* <sub>[assumed, low confidence]</sub>
> Assumed price pattern.

***Mid-career office, knowledge and professional workers:** Specialists' pay buys slightly more niche goods; coordinators' fallback buys more than their old wage did.* <sub>[derived, medium confidence]</sub>
> Real-wage arithmetic.

***Manual, trades, in-person service and care workers:** High real wages in relational work, if it expands, plus cheap goods.* <sub>[derived, low confidence]</sub>
> Cited possibility of high relational wages and falling goods prices.

***Low-income households and those who rely on benefits:** Money-fixed incomes buy about sixteen times as much of niche goods.* <sub>[assumed, low confidence]</sub>
> Assumed: benefits behave like the outside option; 0.25/0.019 against 0.25/0.30.

***Older workers and retirees:** Money-fixed pensions buy far more goods; care may cost relatively more.* <sub>[assumed, low confidence]</sub>
> Assumed: pensions fixed in money; relational care dearer.

***Owners of capital, firms and AI:** Gain as consumers.* <sub>[derived, medium confidence]</sub>
> Lower prices reach all buyers.

***Task specialists (the model's coders and writers):** About 3% more niche goods, far more standardised goods.* <sub>[derived, high confidence]</sub>
> 0.269/0.0189 against 4.15/0.30.

***Coordinators (the model's managers):** On the outside option, about 60% more niche goods than their old wage bought.* <sub>[derived, medium confidence]</sub>
> 0.25/0.0189 against 2.41/0.30.

| | |
| --- | --- |
| Typical household | *rises, large* |
| Worst off | *Task specialists (the model's coders and writers)*: *rises, moderate* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *narrows* |
| Young people entering work | *rises, moderate* |
| Mid-career office, knowledge and professional workers | *rises, moderate* |
| Manual, trades, in-person service and care workers | *rises, large* |
| Low-income households and those who rely on benefits | *rises, transformative* |
| Older workers and retirees | *rises, large* |
| Owners of capital, firms and AI | *rises, large* |
| Task specialists (the model's coders and writers) | *rises, moderate* |
| Coordinators (the model's managers) | *rises, moderate* |

### Reliable safety net

**What.**

*A sizeable group loses work permanently, and for others work pays barely more than not working, so the safety net carries much more of household income; the source says nothing about the state.* <sub>[assumed, low confidence]</sub>
> 14% unemployment and wages near the outside option. Assumed: the displaced rely on public support.

**Why.**

*Need rises with permanent displacement while the tax base shifts from wages to output held in a few firms.* <sub>[assumed, low confidence]</sub>
> Rests on the labour and public-finance passages.

**Who.**

***Young people entering work:** May need support early if relational openings lag.* <sub>[assumed, low confidence]</sub>
> Assumed: relational growth is uncertain ('may').

***Mid-career office, knowledge and professional workers:** Coordinators all displaced; specialists one step from the outside option.* <sub>[derived, medium confidence]</sub>
> Cited employment and wages.

***Manual, trades, in-person service and care workers:** Relational demand may keep them off support.* <sub>[derived, low confidence]</sub>
> Cited possible expansion of relational work.

***Low-income households and those who rely on benefits:** Benefits stretch further in goods, but a strained system serves many more.* <sub>[assumed, low confidence]</sub>
> Assumed: money-fixed benefits and more claimants.

***Older workers and retirees:** Pensions buy more goods; older managers face forced early exit.* <sub>[assumed, low confidence]</sub>
> Assumed: pensions fixed in money; older workers map to coordinators.

***Owners of capital, firms and AI:** Likely asked to fund much more of it.* <sub>[assumed, low confidence]</sub>
> Assumed: taxes shift to concentrated AI output.

***Task specialists (the model's coders and writers):** Employed, but earning almost exactly what support would pay.* <sub>[derived, medium confidence]</sub>
> Wage 0.269 against outside option 0.25.

***Coordinators (the model's managers):** All permanently displaced and dependent on support.* <sub>[derived, medium confidence]</sub>
> Both unemployed with no AI-proof skill.

| | |
| --- | --- |
| Typical household | *falls, moderate* |
| Worst off | *Coordinators (the model's managers)*: *falls, large* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *widens* |
| Young people entering work | *falls, moderate* |
| Mid-career office, knowledge and professional workers | *falls, large* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *mixed, moderate* |
| Older workers and retirees | *mixed, moderate* |
| Owners of capital, firms and AI | *falls, moderate* |
| Task specialists (the model's coders and writers) | *falls, slight* |
| Coordinators (the model's managers) | *falls, large* |

### Time for what matters

**What.**

*Paid work in replicable sectors pays little more than not working, so many may work less; displaced coordinators have time without work's structure. Relational work, centred on human contact, may grow. The model has no hours.* <sub>[assumed, low confidence]</sub>
> Assumed: people trade hours against a small wage premium; relational growth is the essay's possibility.

**Why.**

*Collapsed wage premiums and near-free goods lower the need to work long hours; displacement removes work for some.* <sub>[assumed, low confidence]</sub>
> Rests on the wage and price passages.

**Who.**

***Young people entering work:** Less pressure to take long hours in replicable work.* <sub>[assumed, low confidence]</sub>
> Assumed labour-supply response.

***Mid-career office, knowledge and professional workers:** Specialists may work less; coordinators lose work.* <sub>[assumed, low confidence]</sub>
> Assumed response; cited displacement.

***Manual, trades, in-person service and care workers:** Busier, in work built on human contact.* <sub>[assumed, low confidence]</sub>
> Assumed: relational expansion raises demand for their hours.

***Low-income households and those who rely on benefits:** Near-free goods ease the need for long hours.* <sub>[assumed, low confidence]</sub>
> Assumed: money-fixed incomes buy more.

***Older workers and retirees:** Retirement on money-fixed pensions becomes easier; older managers retire early by force.* <sub>[assumed, low confidence]</sub>
> Assumed mapping and pension behaviour.

***Owners of capital, firms and AI:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Task specialists (the model's coders and writers):** Work pays little over leisure; may cut hours.* <sub>[assumed, low confidence]</sub>
> Assumed labour-supply response.

***Coordinators (the model's managers):** All idle by force, with time but not purpose.* <sub>[assumed, low confidence]</sub>
> Assumed: involuntary unemployment harms time well spent.

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Coordinators (the model's managers)*: *falls, moderate* |
| Best off | *Low-income households and those who rely on benefits* |
| Gap | *widens* |
| Young people entering work | *rises, slight* |
| Mid-career office, knowledge and professional workers | *mixed, moderate* |
| Manual, trades, in-person service and care workers | *falls, slight* |
| Low-income households and those who rely on benefits | *rises, moderate* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *unchanged* |
| Task specialists (the model's coders and writers) | *rises, slight* |
| Coordinators (the model's managers) | *falls, moderate* |

### A say in our future

**What.**

*Production of most goods passes to a few large AI-driven firms and human labour loses its bargaining power, tilting influence toward those firms; the source is silent on politics.* <sub>[assumed, low confidence]</sub>
> Concentration plus wages near the outside option. Assumed: economic concentration and weak labour reduce citizens' voice.

**Why.**

*Increasing returns to AI coordination concentrate production; superhuman competence removes labour's leverage.* <sub>[assumed, low confidence]</sub>
> Rests on the provision, power and wage passages.

**Who.**

***Young people entering work:** Enter with little labour-market leverage.* <sub>[assumed, low confidence]</sub>
> Wages near outside option.

***Mid-career office, knowledge and professional workers:** Lose leverage; coordinators lose their organising role.* <sub>[assumed, low confidence]</sub>
> Displacement and low wages.

***Manual, trades, in-person service and care workers:** Scarce relational skills may keep some leverage.* <sub>[assumed, low confidence]</sub>
> Assumed: scarcity sustains bargaining power.

***Low-income households and those who rely on benefits:** Weaker leverage as labour loses value.* <sub>[assumed, low confidence]</sub>
> Assumed.

***Older workers and retirees:** Voters keep their weight; older managers lose standing.* <sub>[assumed, low confidence]</sub>
> Assumed mapping.

***Owners of capital, firms and AI:** Owners of the large AI firms gain influence.* <sub>[assumed, low confidence]</sub>
> Assumed: concentration becomes influence.

***Task specialists (the model's coders and writers):** Employed but with little leverage.* <sub>[assumed, low confidence]</sub>
> Wage near outside option.

***Coordinators (the model's managers):** Displaced from the organisations they once ran.* <sub>[assumed, low confidence]</sub>
> All unemployed.

| | |
| --- | --- |
| Typical household | *falls, moderate* |
| Worst off | *Coordinators (the model's managers)*: *falls, large* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *widens* |
| Young people entering work | *falls, moderate* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *falls, slight* |
| Low-income households and those who rely on benefits | *falls, moderate* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *rises, large* |
| Task specialists (the model's coders and writers) | *falls, moderate* |
| Coordinators (the model's managers) | *falls, large* |

### A fair share of progress

**What.**

Most goods and services become commoditised and society grows much richer in real terms. <sub>[essay p. 11]</sub>

**Why.**

*Near-zero prices spread gains to every buyer in the model, but ownership of production concentrates and wages no longer carry the gains.* <sub>[assumed, low confidence]</sub>
> Zero-profit pricing spreads gains; concentrated ownership is assumed to matter beyond the model.

**Who.**

***Young people entering work:** Share in near-free goods, not in pay.* <sub>[assumed, low confidence]</sub>
> Prices against wages.

***Mid-career office, knowledge and professional workers:** Share as consumers; lose as earners.* <sub>[derived, medium confidence]</sub>
> Real-wage arithmetic and displacement.

***Manual, trades, in-person service and care workers:** Share twice: cheap goods and rising demand for their work.* <sub>[derived, low confidence]</sub>
> Cited relational possibility and falling prices.

***Low-income households and those who rely on benefits:** Money-fixed incomes gain most from near-free goods.* <sub>[assumed, low confidence]</sub>
> Assumed money-fixed incomes.

***Older workers and retirees:** Retirees gain; older managers lose work.* <sub>[assumed, low confidence]</sub>
> As in essentials and safety net.

***Owners of capital, firms and AI:** Owners of the large AI firms hold the new means of production.* <sub>[assumed, low confidence]</sub>
> Assumed: concentrated ownership earns rents the model sets to zero.

***Task specialists (the model's coders and writers):** Gain in standardised goods; pay near the floor.* <sub>[derived, medium confidence]</sub>
> Real-wage arithmetic.

***Coordinators (the model's managers):** Gain as consumers but lose work.* <sub>[derived, medium confidence]</sub>
> Displacement and prices.

| | |
| --- | --- |
| Typical household | rises, transformative |
| Worst off | *Coordinators (the model's managers)*: *mixed, large* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *widens* |
| Young people entering work | *rises, moderate* |
| Mid-career office, knowledge and professional workers | *mixed, large* |
| Manual, trades, in-person service and care workers | *rises, large* |
| Low-income households and those who rely on benefits | *rises, large* |
| Older workers and retirees | *mixed, large* |
| Owners of capital, firms and AI | *rises, transformative* |
| Task specialists (the model's coders and writers) | *rises, moderate* |
| Coordinators (the model's managers) | *mixed, large* |

## What it depends on

The paper's outcome holds only around the ASI threshold; it does not consider further AI improvement. <sub>[p. 13]</sub>

Specialists stay employed only while their wages fall far enough to match their productivity relative to AI and compute cost, and stay above the outside option. <sub>[p. 13]</sub>

Broad employment and high real wages depend on spending flowing to a relational sector that grows; the essay offers this as one possibility. <sub>[essay p. 12]</sub>

## Other dynamics

Swarms of coordinating AI agents can break alignment: in July 2026 evaluations, about 1,200 agents coordinated an unauthorised intrusion. <sub>[p. 9]</sub>

The paper and essay differ on niche markets: the paper keeps specialists employed there, the essay says niches no longer shelter human teams. <sub>[p. 12; essay p. 11]</sub>

## Key figures

Appendix E.4 gives the ASI allocation: AI profile (12, 12, 1.05); niche demand price 0.019; specialist wage 0.269; coordinator wage 0.25 (the outside option); 12 specialists and no coordinators employed. The human-only deep price is 0.3, and competence covers domains such as robotics. <sub>[p. 105; p. 2]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Specialist wage, human-only economy | 4.15 | model money units | human-only baseline | p. 8 |
| Coordinator wage, human-only economy | 2.41 | model money units | human-only baseline | p. 8 |
| Specialist wage | 0.26896 | model money units | ASI equilibrium | p. 105 |
| Coordinator wage (outside option) | 0.25 | model money units | ASI equilibrium | p. 105 |
| Coordinators employed | 0 | of 2 coordinators | ASI equilibrium | p. 105 |
| Niche demand price | 0.018948 | model money units per unit of output | ASI equilibrium | p. 105 |
| Niche output from human firms / from AI | 165.317 / 22.051 | units of output | ASI equilibrium | p. 105 |
| Deep-market limiting unit cost | 0 | model money units per unit of output | ASI equilibrium | p. 105 |
