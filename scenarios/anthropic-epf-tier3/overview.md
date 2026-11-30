# Transformative Disruption: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-29, methods: reasoning-v1). Do not edit.*

Changes are against: the US economy at the time of writing (June 2026). Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full text of Anthropic's Economic Policy Framework (June 2026, 14 printed pages). Tier 3 is described on pp. 12–14, mixing scenario description with the authors' exploratory recommendations; the shared framing on pp. 1–7 was read in full. Locators are printed page numbers. The cited studies in the footnotes were not read.

| Value | |
| --- | --- |
| read | full |

### set

The framework anchors its US policy recommendations on three possible scenarios, tiered by the severity of AI-driven labour-market disruption, with the unemployment rate as the primary trigger. <sub>[p. 6]</sub>

The siblings are Tier 1, a baseline economy at about 5% unemployment with churn, and Tier 2, recession-level disruption at about 10% unemployment. <sub>[p. 7; p. 10]</sub>

| Value | |
| --- | --- |
| siblings | anthropic-epf-tier1 (baseline, ~5% unemployment with churn); anthropic-epf-tier2 (recession-level, ~10% unemployment) |

### framing

The tiers are presented as scenarios to prepare for, not forecasts: the authors cannot know which will unfold. <sub>[p. 6]</sub>

The document is a US policy framework organised by how severe the impact on jobs turns out to be; each scenario is a short sketch that organises a set of recommendations. <sub>[p. 3]</sub>

For Tier 3 the authors say they are past the edge of the maps policymakers and economists have used. <sub>[p. 12]</sub>

| Value | |
| --- | --- |
| framing | planning-scenario |

### authors likelihood

No likelihood is given for any tier; the authors say they cannot forecast AI capabilities even a few years ahead. <sub>[p. 3]</sub>

| Value | |
| --- | --- |
| stated | not-stated |

### geography

The framework is about the United States, though the authors intend its principles to be global. <sub>[p. 4]</sub>

| Value | |
| --- | --- |
| scope | country |
| place | United States |

## Timeline

### horizon

The recommendations are calibrated to the diffusion of AI capabilities that exist today or arrive within about a year; the tiers themselves carry no dates. <sub>[p. 3]</sub>

*Each tier is a picture of a labour-market state the US could be in, defined by its unemployment rate, not a dated path.* <sub>[derived, high confidence]</sub>
> The tiers are defined by unemployment levels and carry no dates or sequence of events within them.

| Value | |
| --- | --- |
| kind | *snapshot* |
| window | *an undated state of the US labour market under sustained AI displacement* |
| precision | *undated* |

### events

The tiers are ordered: each buys time to adapt and to judge whether the next tier's interventions are needed. <sub>[p. 4]</sub>

Disruption may be a temporary shock after which the labour market re-stabilises, or an enduring restructuring with persistently lower demand for human labour. <sub>[p. 7]</sub>

## The premise

### summary

Unemployment rises to levels never before sustained while the economy generates record output. <sub>[p. 12]</sub>

Job searches stretch past a year, then two, and for some stop; savings built over a working life are drawn down and rent goes unpaid. <sub>[p. 12]</sub>

The link between contributing to the economy and sharing in its rewards is strained or broken. <sub>[p. 12]</sub>

The policy challenge becomes sustained income replacement for a large share of the workforce. <sub>[p. 12]</sub>

### capabilities

AI may become a general substitute for human labour across most of the economy. <sub>[p. 4]</sub>

Tier 3 arises if AI capabilities advance rapidly and broadly, producing labour-market conditions without precedent. <sub>[p. 13]</sub>

Some human- and community-facing roles may prove more resistant to AI substitution, and these are where the US faces persistent shortages. <sub>[p. 13]</sub>

*AI does most cognitive work. The source does not mention robotics; general substitution across most of the economy implies some physical tasks too, while human-facing roles resist.* <sub>[assumed, low confidence]</sub>
> General substitution across most of the economy must reach beyond desk work; adds the assumption that this includes some physical tasks but not care and community roles.

| Value | |
| --- | --- |
| cognitive | *most-cognitive-work* |
| physical | *some-tasks* |

### adoption

The authors consider the case of a rapid and large rise in unemployment. <sub>[p. 12]</sub>

*Adoption is fast and wide: displacement is sustained and outruns every adaptive mechanism.* <sub>[derived, medium confidence]</sub>
> Rapid, broad capability advance with unemployment beyond historical peaks implies fast diffusion across the economy.

| Value | |
| --- | --- |
| pace | *fast* |

### provision

The authors say AI companies that generate transformative returns have an obligation to share them broadly. <sub>[p. 14]</sub>

*The source does not describe AI supply; we assume a few frontier labs earn the transformative returns.* <sub>[assumed, low confidence]</sub>
> Adds an assumption about market structure; the source speaks of 'AI companies' generating transformative returns.

| Value | |
| --- | --- |
| concentration | *few-providers* |

### policy

The authors suggest extending unemployment insurance automatically, with benefits converging towards a common floor rather than tracking prior wages. <sub>[p. 12]</sub>

Candidate revenue sources include higher capital gains taxes, consumption taxes and levies on AI use. <sub>[p. 13]</sub>

Candidate redistribution mechanisms include universal basic income and AI sovereign wealth funds. <sub>[p. 13]</sub>

They also propose substantially expanding public investment in human- and community-facing work. <sub>[p. 13]</sub>

The authors are not yet ready to advocate specific policies for this scenario. <sub>[p. 13]</sub>

Anthropic says it is ready and willing to pay its fair share. <sub>[p. 14]</sub>

*Tier 3's conditions arise without new policy; the mechanisms above are candidate responses, not part of the world described.* <sub>[derived, high confidence]</sub>
> The scenario is defined by displacement and record output; the authors present the mechanisms as directions to explore.

| Value | |
| --- | --- |
| stance | *off* |

## How the economy works

### growth

If AI delivers transformative productivity gains, the aggregate economy may grow substantially alongside sustained displacement. <sub>[p. 12]</sub>

AI could generate growth on a scale the modern world has not seen. <sub>[p. 1]</sub>

*Gains show up in AI-produced output and the profits of firms that own and deploy AI, not in wages.* <sub>[derived, medium confidence]</sub>
> Record output with a shrinking labour share means the extra output accrues as capital income.

| Value | |
| --- | --- |
| gdp | rises, large |
| productivity | rises, transformative |

### labour

Unemployment is more structural than cyclical. <sub>[p. 12]</sub>

The result is not merely high unemployment but a structural decoupling of productive contribution from income. <sub>[p. 13]</sub>

Over a longer horizon, AI may move society towards a world where people work far less. <sub>[p. 2]</sub>

*Replacement dominates; remaining paid work concentrates in human- and community-facing roles such as health, education and care, and some people stop looking altogether.* <sub>[derived, medium confidence]</sub>
> General substitution leaves the roles most resistant to AI; searches that eventually stop lower participation.

| Value | |
| --- | --- |
| employment | *falls, transformative* |
| unemployment | rises, transformative · above historical peaks % unemployment |
| hours | *falls, large* |
| mode | *mostly-replacement* |

### wages

National income shifts from labour to capital, so the current tax system captures a shrinking share of a growing economy. <sub>[p. 13]</sub>

*With labour demand collapsing, pay for substitutable work falls sharply, while pay in scarce human-facing roles holds up. We judge the median wage down sharply and the earnings ladder reshuffled rather than simply stretched.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that wages in AI-resistant shortage roles are supported by scarcity while substitutable work loses its value.

| Value | |
| --- | --- |
| median_wage | *falls, large* |
| wage_inequality | *mixed, large* |
| labour_share | falls, large |

### gains

The authors see the central challenge not as growth but as making sure the gains are widely shared. <sub>[p. 1]</sub>

*Gains concentrate with owners of capital, above all AI companies earning transformative returns; displaced workers lose the main channel through which they shared in output.* <sub>[derived, medium confidence]</sub>
> Follows from the cited shift of income to capital and the broken link between contribution and reward.

| Value | |
| --- | --- |
| distribution | *concentrated* |
| main_winners | *owners of capital, especially AI companies earning transformative returns* |

### power

The authors expect society's responses to rely on help not yet available, including from increasingly capable AI systems. <sub>[p. 14]</sub>

*As income shifts to capital, so does economic leverage: workers lose the bargaining power of their labour. The source does not describe AI owners shaping the state; we judge some risk of it.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that economic power follows the income share; the source is silent on political capture.

*The state keeps formal capacity to act but its main revenue base is shrinking.* <sub>[derived, medium confidence]</sub>
> A tax system built on labour income captures a shrinking share.

| Value | |
| --- | --- |
| state_capture | *some* |

### prices

*Record output from AI points to cheaper AI-produced goods and services, while human-intensive services in short supply, such as care, health and education, grow dearer; for many tenants rent becomes unaffordable as incomes vanish.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that AI productivity lowers costs where it substitutes, while scarce human labour keeps its price.

| Value | |
| --- | --- |
| general_prices | *mixed, moderate* |
| scarce | *human care, health and education labour; household income* |

### public finances

Historically, rapid productivity growth has expanded the tax base and improved fiscal positions. <sub>[p. 12]</sub>

But the US may enter this period with elevated deficits and recent inflation, limiting fiscal headroom. <sub>[p. 13]</sub>

The cost of sustained income support rises, and new revenue sources will be needed. <sub>[p. 13]</sub>

*Revenue falls as a share of output while spending needs soar; from elevated deficits the position is strained, edging towards crisis, and the state must both borrow and find new taxes.* <sub>[derived, medium confidence]</sub>
> A labour-heavy tax base captures a shrinking share while income replacement for a large share of the workforce costs more.

| Value | |
| --- | --- |
| revenue | falls, large |
| spending_pressure | rises, transformative |
| fiscal_position | *strained* |
| fiscal_response | *mixed* |

### finance

The authors call deficit-financed income support textbook policy in a rapid rise in unemployment, but say this structural case needs fiscally sustainable policy. <sub>[p. 12]</sub>

*The source is silent on markets; we judge them volatile, with AI-firm valuations high and household credit failing as rent and debts go unpaid.* <sub>[assumed, low confidence]</sub>
> Adds an assumption: record profits lift capital values while mass income loss raises household defaults.

| Value | |
| --- | --- |
| stability | *volatile* |

### international

Only 52% of the world's population has any social protection, and many countries' delivery systems could not absorb a fast-moving labour shock. <sub>[p. 6]</sub>

The right policy mix in each country depends on its labour law, social contract and where models are developed. <sub>[p. 4]</sub>

**Undetermined:** The source says nothing about trade, capital flows, migration or gaps between countries. (The framework addresses US domestic policy only.)

### to households

*Loss of earnings is the dominant channel, then whatever income replacement the state can fund; savings and housing absorb the shock until they run out.* <sub>[derived, medium confidence]</sub>
> The cited picture runs through jobs, drawn-down savings and unpaid rent, with income replacement as the policy challenge.

| Value | |
| --- | --- |
| main_channels | *loss of earnings; income replacement and benefits; savings and housing* |

## The social contract

### Effort is rewarded

**What.**

*Effort no longer reliably leads to income: for a large share of the workforce there is no paid work to put effort into, and what remains concentrates in human-facing roles.* <sub>[derived, high confidence]</sub>
> Restates the broken link and structural unemployment as households experience them.

The authors argue public investment in human-facing work keeps paid work available for those who want it. <sub>[p. 14]</sub>

**Why.**

*General substitution decouples contribution from income, and the income that remains flows to capital.* <sub>[derived, high confidence]</sub>
> Points to the labour and wage passages.

**Who.**

***Young people entering work:** Many never find a first job; education no longer leads to a career.* <sub>[derived, medium confidence]</sub>
> Structural unemployment falls hard on those without a foothold.

***Mid-career office, knowledge and professional workers:** Hit hardest: cognitive work is what AI substitutes most, so skills and status that took decades to build lose their market value.* <sub>[derived, medium confidence]</sub>
> AI doing most cognitive work removes demand for professional skill.

***Manual, trades, in-person service and care workers:** Fare best: care, health, education and community roles resist substitution and face shortages, though other manual work is exposed.* <sub>[assumed, medium confidence]</sub>
> Follows from the cited resistance and shortages in human-facing roles; adds that other physical work is partly substituted.

***Low-income households and those who rely on benefits:** Lose low-paid jobs that AI can do and face crowding from displaced workers in the roles that remain.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that displaced higher earners compete for remaining human-facing work.

***Older workers and retirees:** Searches stretch past two years and for some stop, ending careers early.* <sub>[derived, medium confidence]</sub>
> Long searches that stop amount to forced retirement for older workers.

***Owners of capital, firms and AI:** Not affected on this promise; their income comes from capital.* <sub>[derived, high confidence]</sub>
> Income shifts toward capital.

| | |
| --- | --- |
| Typical household | falls, transformative |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, transformative* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *reorders* |
| Young people entering work | *falls, large* |
| Mid-career office, knowledge and professional workers | *falls, transformative* |
| Manual, trades, in-person service and care workers | *falls, moderate* |
| Low-income households and those who rely on benefits | *falls, large* |
| Older workers and retirees | *falls, large* |
| Owners of capital, firms and AI | *unchanged* |

### Affordable essentials

**What.**

*For households without work, rent and essentials fall out of reach once savings run out, even if AI-made goods get cheaper.* <sub>[derived, medium confidence]</sub>
> Combines the cited drawn-down savings and unpaid rent with our price judgement.

**Why.**

*Earnings disappear faster than prices fall, and the state's capacity to replace income is limited by a shrinking tax share.* <sub>[derived, medium confidence]</sub>
> Points to wages, prices and public finances.

**Who.**

***Young people entering work:** Hit hardest: no savings to draw on, often no insurance eligibility, and rent they cannot pay.* <sub>[assumed, medium confidence]</sub>
> The authors' call to cover those who never qualified for insurance implies a gap; entrants have least savings.

***Mid-career office, knowledge and professional workers:** Savings built over a working life are drawn down against high housing commitments.* <sub>[derived, medium confidence]</sub>
> Applies the cited savings drawdown to the hardest-hit earners.

***Manual, trades, in-person service and care workers:** Those in resistant roles keep incomes, but care and health services they also use grow dearer.* <sub>[assumed, low confidence]</sub>
> Scarce human services rise in price.

***Low-income households and those who rely on benefits:** Lose jobs and rely on stretched benefits; rent goes unpaid.* <sub>[assumed, low confidence]</sub>
> Job loss plus strained public finances.

***Older workers and retirees:** Retirees on pensions benefit from cheaper goods but pay more for care; older workers pushed out early draw down savings.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that pensions are maintained in this tier.

***Owners of capital, firms and AI:** Unaffected.* <sub>[derived, high confidence]</sub>
> Rising capital income.

| | |
| --- | --- |
| Typical household | *falls, large* |
| Worst off | *Young people entering work*: *falls, large* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *falls, large* |
| Mid-career office, knowledge and professional workers | *falls, large* |
| Manual, trades, in-person service and care workers | *falls, slight* |
| Low-income households and those who rely on benefits | *falls, large* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *unchanged* |

### Reliable safety net

**What.**

*Existing insurance, built for temporary shocks, runs out for people whose searches last years, while the state faces rising costs on a shrinking tax share.* <sub>[derived, medium confidence]</sub>
> Duration-limited insurance meets multi-year searches; fiscal pressure follows from the cited tax mechanism.

The authors warn that measures suited to a transitory shock could make an enduring restructuring worse. <sub>[p. 7]</sub>

**Why.**

*The tax system leans on labour income that is disappearing, and the starting fiscal position is weak.* <sub>[derived, medium confidence]</sub>
> Points to the public finance passages.

**Who.**

***Young people entering work:** Hit hardest: many never qualify for insurance at all.* <sub>[assumed, medium confidence]</sub>
> The authors' call to cover those who never qualified implies they are left out today.

***Mid-career office, knowledge and professional workers:** Covered at first, at wage-linked rates, then exhausted as displacement stretches into years.* <sub>[derived, medium confidence]</sub>
> Benefits track prior wages but run out.

***Manual, trades, in-person service and care workers:** Less likely to need the net while resistant roles last.* <sub>[assumed, low confidence]</sub>
> Lower exposure.

***Low-income households and those who rely on benefits:** Existing programmes are overwhelmed and only partly fill the gap.* <sub>[assumed, low confidence]</sub>
> Demand surges on a strained fiscal base.

***Older workers and retirees:** Pensions continue but face fiscal pressure; those pushed out before pension age fall through.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that old-age programmes are protected but squeezed.

***Owners of capital, firms and AI:** Unaffected, though likely to face new taxes.* <sub>[derived, low confidence]</sub>
> New revenue sources fall on capital and AI.

| | |
| --- | --- |
| Typical household | *falls, large* |
| Worst off | *Young people entering work*: *falls, large* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *falls, large* |
| Mid-career office, knowledge and professional workers | *falls, large* |
| Manual, trades, in-person service and care workers | *falls, moderate* |
| Low-income households and those who rely on benefits | *falls, large* |
| Older workers and retirees | *falls, slight* |
| Owners of capital, firms and AI | *unchanged* |

### Time for what matters

**What.**

*Paid work falls sharply, but as joblessness rather than secure leisure: with savings gone, freed time goes on searching or on stress.* <sub>[assumed, medium confidence]</sub>
> Adds the assumption that time without secure income does not become time for what matters.

The authors say people are more than their jobs. <sub>[p. 2]</sub>

**Why.**

*Hours fall through displacement, not through shorter weeks shared across workers, and income does not follow.* <sub>[derived, medium confidence]</sub>
> Points to labour and the broken link.

**Who.**

***Young people entering work:** Hit hardest: long idleness without the structure or community work brings.* <sub>[assumed, low confidence]</sub>
> Many never start a career.

***Mid-career office, knowledge and professional workers:** Time freed under financial stress and loss of identity.* <sub>[assumed, low confidence]</sub>
> Largest loss of status and income.

***Manual, trades, in-person service and care workers:** Workers in short-staffed care and community roles may face heavier workloads.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that shortages raise workloads for those who remain.

***Low-income households and those who rely on benefits:** More time, little security.* <sub>[assumed, low confidence]</sub>
> Job loss on stretched benefits.

***Older workers and retirees:** Retirees are little affected; early leavers gain time, under strain.* <sub>[assumed, low confidence]</sub>
> Pensions continue; early exits cut income.

***Owners of capital, firms and AI:** Gain time and freedom from work.* <sub>[assumed, low confidence]</sub>
> Income from capital, not hours.

| | |
| --- | --- |
| Typical household | *mixed, large* |
| Worst off | *Young people entering work*: *falls, moderate* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *falls, moderate* |
| Mid-career office, knowledge and professional workers | *mixed, moderate* |
| Manual, trades, in-person service and care workers | *falls, slight* |
| Low-income households and those who rely on benefits | *mixed, moderate* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *rises, slight* |

### A say in our future

**What.**

*Workers lose the economic leverage their labour gave them as income shifts to capital, and the government's response waits on mechanisms the authors are not yet ready to specify.* <sub>[assumed, low confidence]</sub>
> Combines the leverage shift with the cited absence of settled policy.

**Why.**

*Economic power follows the income share to capital, and the state's revenue base narrows.* <sub>[assumed, low confidence]</sub>
> Points to the power passages.

**Who.**

***Young people entering work:** Little foothold in work-based institutions such as unions or professions.* <sub>[assumed, low confidence]</sub>
> Never enter work.

***Mid-career office, knowledge and professional workers:** Hit hardest: professional bodies and the leverage of scarce expertise lose their force.* <sub>[assumed, low confidence]</sub>
> Their leverage rested on skills AI now supplies.

***Manual, trades, in-person service and care workers:** Scarcity of care and community workers gives them some leverage.* <sub>[assumed, low confidence]</sub>
> Shortages in resistant roles.

***Low-income households and those who rely on benefits:** More dependent on state transfers whose design is unsettled.* <sub>[assumed, low confidence]</sub>
> Reliance on transfers without settled mechanisms.

***Older workers and retirees:** Retirees keep their political weight.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that pension-age voters are least affected.

***Owners of capital, firms and AI:** Gain economic leverage as income shifts to capital.* <sub>[assumed, low confidence]</sub>
> Power follows income.

| | |
| --- | --- |
| Typical household | *falls, moderate* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, moderate* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *rises, moderate* |

### A fair share of progress

**What.**

*AI generates record output, but households without work share in it only through transfers and cheaper AI-made goods; ownership of the gains sits with capital.* <sub>[derived, medium confidence]</sub>
> Record output with income shifting to capital and the link to reward broken.

**Why.**

*Gains flow as capital income to AI companies and other owners, not as wages.* <sub>[derived, medium confidence]</sub>
> Points to growth and gains passages.

**Who.**

***Young people entering work:** Access to cheaper AI services, but no wages and no ownership stake.* <sub>[assumed, low confidence]</sub>
> Consumer channel only.

***Mid-career office, knowledge and professional workers:** Hit hardest: the progress that drives record output is what removes their earnings.* <sub>[derived, medium confidence]</sub>
> They bear the substitution.

***Manual, trades, in-person service and care workers:** Keep jobs in resistant roles and gain from cheaper AI-made goods.* <sub>[assumed, low confidence]</sub>
> Wages plus consumer gains.

***Low-income households and those who rely on benefits:** Little share beyond consumer gains and stretched transfers.* <sub>[assumed, low confidence]</sub>
> Consumer channel and transfers only.

***Older workers and retirees:** Retirees holding equities share in AI-firm returns.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that many retirees hold equities through pensions.

***Owners of capital, firms and AI:** Capture most of the gains.* <sub>[derived, high confidence]</sub>
> Income shifts to capital.

| | |
| --- | --- |
| Typical household | *mixed, large* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, large* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *falls, moderate* |
| Mid-career office, knowledge and professional workers | *falls, large* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *falls, moderate* |
| Older workers and retirees | *rises, moderate* |
| Owners of capital, firms and AI | *rises, transformative* |

## What it depends on

Tier 3 requires AI to become a general substitute, so that retraining, matching and mobility fail to restore full employment. <sub>[p. 4]</sub>

If displacement instead coincides with continued inflation or fiscal crisis, the toolkit would need to differ. <sub>[p. 13]</sub>

*Record output depends on AI delivering transformative productivity gains; without them, Tier 3 would be mass unemployment without the growth to fund support.* <sub>[derived, medium confidence]</sub>
> The authors' growth case is conditional on transformative gains.

*If the shock proves temporary and new work emerges, conditions ease back towards Tier 2.* <sub>[derived, low confidence]</sub>
> The framework distinguishes temporary shocks from enduring restructuring.

The authors stress significant agency to shape how the future unfolds. <sub>[p. 14]</sub>

## Other dynamics

The case for public human-facing work partly rests on a value judgement, that work confers something income alone does not, which the authors say not everyone shares. <sub>[p. 14]</sub>

The authors foresee changes reaching beyond labour policy into how society is organised and relates to work. <sub>[p. 2]</sub>

**Undetermined:** The source does not discuss AI safety, loss of control, geopolitics, the information ecosystem, health or the environment. (The framework is confined to labour-market and fiscal policy.)

## Key figures

Tier 3 is defined by unemployment exceeding historical peaks. <sub>[p. 12]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Unemployment rate in Tier 3 | above historical peaks | % |  | p. 12 |
| Unemployment rate in Tier 2 (sibling, for comparison) | ~10 | % |  | p. 10 |
| Share of world population covered by any social protection scheme | 52 | % |  | p. 6 |
