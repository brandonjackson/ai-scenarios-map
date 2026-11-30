# Recession-Level Disruption: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-29, methods: reasoning-v1). Do not edit.*

Changes are against: the US economy at the time of writing (June 2026). Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full text of Anthropic's Economic Policy Framework (June 2026, 14 printed pages). Tier 2 is described on p. 10, with its recommended interventions on pp. 10–11; the shared framing on pp. 1–7 was read in full. Locators are printed page numbers. The cited studies in the footnotes were not read.

| Value | |
| --- | --- |
| read | full |

### set

The framework anchors its US policy recommendations on three possible scenarios, tiered by the severity of AI-driven labour-market disruption, with the unemployment rate as the primary trigger. <sub>[p. 6]</sub>

The siblings are Tier 1, a baseline economy at about 5% unemployment with churn, and Tier 3, transformative disruption with unemployment above historical peaks. <sub>[p. 7; p. 12]</sub>

| Value | |
| --- | --- |
| siblings | anthropic-epf-tier1 (baseline, ~5% unemployment with churn); anthropic-epf-tier3 (transformative, unemployment above historical peaks) |

### framing

The tiers are presented as scenarios to prepare for, not forecasts: the authors cannot know which will unfold. <sub>[p. 6]</sub>

The document is a US policy framework organised by how severe the impact on jobs turns out to be; each scenario is a short sketch that organises a set of recommendations. <sub>[p. 3]</sub>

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
| window | *an undated state of the US labour market as today's AI diffuses* |
| precision | *undated* |

### events

The tiers are ordered: each buys time to adapt and to judge whether the next tier's interventions are needed. <sub>[p. 4]</sub>

Disruption may be a temporary shock after which the labour market re-stabilises, or an enduring restructuring with persistently lower demand for human labour. <sub>[p. 7]</sub>

## The premise

### summary

Unemployment reaches about 10%, a recession-level disruption that is a fact of life for tens of millions of American families. <sub>[p. 10]</sub>

Professions no longer need the expertise they once demanded; careers end earlier than planned and begin later than expected; job searches stretch from months into years. <sub>[p. 10]</sub>

Communities built on steady employment see that base erode faster than new work can replace it. <sub>[p. 10]</sub>

The question for government shifts from whether to intervene to how fast existing systems can scale. <sub>[p. 10]</sub>

### capabilities

*AI substitutes for much of the expertise in some professions, but not for most work: this is recession-scale disruption, not the general substitution the authors reserve for Tier 3.* <sub>[derived, medium confidence]</sub>
> Professions losing their need for expertise implies AI does skilled cognitive work; unemployment of 10% rather than above historical peaks implies it is not yet a general substitute.

*The source says nothing about robotics; we assume physical work is little affected at this tier.* <sub>[assumed, medium confidence]</sub>
> Adds the assumption that the AI driving this tier, calibrated to near-term capabilities, does little physical work.

| Value | |
| --- | --- |
| cognitive | *broad-assistance* |
| physical | *little* |

### adoption

At Tier 2 levels, disruption has outrun the economy's ability to adapt. <sub>[p. 4]</sub>

*Adoption is fast: displacement outpaces both new work and the systems meant to absorb it.* <sub>[derived, medium confidence]</sub>
> Disruption beyond the capacity to adapt, with communities' job base eroding faster than it is replaced, implies rapid diffusion.

| Value | |
| --- | --- |
| pace | *fast* |

### provision

Firms adopting AI choose whether to produce the same output with fewer people or more output with the same people. <sub>[p. 3]</sub>

Adopting firms compete: any firm that slows down alone cedes the market to those that do not. <sub>[p. 4]</sub>

*The source does not describe AI supply; we assume a few frontier labs, Anthropic among them, provide the models.* <sub>[assumed, low confidence]</sub>
> Adds an assumption about market structure; the source refers only to 'AI labs' and 'AI companies'.

| Value | |
| --- | --- |
| concentration | *few-providers* |

### policy

The authors' aim at this tier is to use the safety net as a launchpad to new vocations. <sub>[p. 10]</sub>

They recommend reforming the Extended Benefits trigger so that extending unemployment insurance is automatic and uniform across states. <sub>[p. 11]</sub>

They also recommend monthly basic-needs payments for displaced workers who exhaust unemployment insurance and for entrants who cannot find work. <sub>[p. 11]</sub>

At Tier 2 levels, the authors would support firm-level regulations and incentives to manage the pace of displacement, applied uniformly. <sub>[p. 4]</sub>

*Tier 2's conditions arise without new policy; the recommendations are responses to them, not their cause.* <sub>[derived, high confidence]</sub>
> The tier is defined by labour-market conditions, and the recommended measures are framed as responses.

| Value | |
| --- | --- |
| stance | *off* |

## How the economy works

### growth

The authors treat income support as a stabiliser that cushions the shock and sustains demand. <sub>[p. 7]</sub>

*Output is pulled two ways: AI raises productivity in adopting firms, while lost earnings from 10% unemployment cut demand. We judge real GDP roughly flat against trend, a recession in jobs more than in output.* <sub>[assumed, low confidence]</sub>
> Adds a demand-shortfall mechanism: lost wages reduce spending, offsetting AI-driven supply gains. The source gives no output figure for this tier.

| Value | |
| --- | --- |
| gdp | *mixed, slight* |
| productivity | *rises, moderate* |

### labour

*Unemployment roughly doubles from Tier 1's 5% to 10%; with job searches stretching into years, long-term unemployment rises sharply.* <sub>[derived, high confidence]</sub>
> Arithmetic on the two tiers' cited rates, plus the cited lengthening of searches.

The authors say to watch participation, underemployment, wages and labour's share alongside unemployment. <sub>[p. 6]</sub>

*Displacement dominates: whole professions lose demand for their expertise, and late-career workers leave early, lowering participation and hours.* <sub>[derived, medium confidence]</sub>
> Professions no longer needing their expertise is replacement, not augmentation; careers ending early reduces participation.

| Value | |
| --- | --- |
| employment | *falls, large* |
| unemployment | rises, large · ~10 % unemployment |
| hours | *falls, moderate* |
| mode | *mostly-replacement* |

### wages

*Slack from 10% unemployment and devalued expertise push real wages down; displaced professionals who find work take large pay cuts.* <sub>[derived, medium confidence]</sub>
> High unemployment weakens bargaining power; expertise no longer needed loses its premium.

*Labour's share falls as AI replaces paid work. Inequality moves both ways: high-earning professions lose most, while in-person and shortage-sector work holds up better.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that in-person work is less exposed, so the hit concentrates in the upper-middle of the pay scale.

| Value | |
| --- | --- |
| median_wage | *falls, moderate* |
| wage_inequality | *mixed, moderate* |
| labour_share | *falls, moderate* |

### gains

The authors see the central challenge not as growth but as making sure the gains are widely shared. <sub>[p. 1]</sub>

*Gains concentrate in AI providers and the firms that replace labour with AI; workers in displaced professions and their communities lose.* <sub>[assumed, medium confidence]</sub>
> Adds the assumption that, absent redistribution, labour cost savings accrue to firm owners.

| Value | |
| --- | --- |
| distribution | *concentrated* |
| main_winners | *AI providers and labour-replacing adopting firms and their shareholders* |

### power

Government statistics do not yet track AI adoption or its labour-market effects fast enough. <sub>[p. 5]</sub>

*The state keeps its capacity to act, but its delivery systems are the bottleneck. The source gives no sign of AI owners shaping the state.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that political institutions are unchanged; the cited constraint is speed of existing systems.

| Value | |
| --- | --- |
| state_capture | *none* |

### prices

*The source does not discuss prices for this tier. Weak demand and AI cost savings point to a flat or slightly cheaper household basket.* <sub>[assumed, low confidence]</sub>
> Adds an assumption: recession-level unemployment restrains demand while AI lowers some costs.

| Value | |
| --- | --- |
| general_prices | *falls, slight* |
| scarce | *secure jobs and incomes; the source names no scarce goods* |

### public finances

The US may face AI disruption with elevated deficits and recent inflation, limiting fiscal headroom. <sub>[p. 13]</sub>

Many states run unemployment insurance on legacy systems that buckled under pandemic claims. <sub>[p. 6]</sub>

Extended Benefits triggers can fire late and unevenly, and Congress has repeatedly had to legislate emergency extensions. <sub>[p. 11]</sub>

*Revenue falls as income and payroll taxes shrink with employment, while claims surge; from elevated deficits, the position is strained and the gap is borrowed.* <sub>[derived, medium confidence]</sub>
> Standard automatic stabilisers in a recession-scale rise in unemployment, starting from limited headroom.

| Value | |
| --- | --- |
| revenue | *falls, moderate* |
| spending_pressure | *rises, large* |
| fiscal_position | *strained* |
| fiscal_response | *borrow* |

### finance

*The source is silent on financial markets; we judge them volatile, with defaults rising among households whose plans for homes collapse.* <sub>[assumed, low confidence]</sub>
> Adds an assumption: recession-level unemployment raises credit losses, especially on mortgages.

| Value | |
| --- | --- |
| stability | *volatile* |

### international

Only 52% of the world's population has any social protection, and many countries' delivery systems could not absorb a fast-moving labour shock. <sub>[p. 6]</sub>

**Undetermined:** The source says nothing about trade, capital flows, migration or gaps between countries. (The framework addresses US domestic policy only.)

### to households

*Jobs and lost earnings dominate, followed by the reach and duration of benefits; families revise plans for homes, education and retirement.* <sub>[derived, medium confidence]</sub>
> The cited changes run through unemployment and long searches; benefits are the main offset.

| Value | |
| --- | --- |
| main_channels | *jobs and lost earnings; unemployment benefits and their limits; household plans for homes, education and retirement* |

## The social contract

### Effort is rewarded

**What.**

Familiar pathways from education to career, effort to advancement and work to stability have become less reliable, and for many impassable. <sub>[p. 10]</sub>

**Why.**

*AI replaces expertise that professions once paid for, and recession-level slack means displaced workers wait years for work.* <sub>[derived, medium confidence]</sub>
> Points to the labour and wage mechanisms.

**Who.**

***Young people entering work:** Careers begin later than expected; the education-to-career path is less reliable.* <sub>[derived, medium confidence]</sub>
> Restates the cited later starts for entrants.

***Mid-career office, knowledge and professional workers:** Hit hardest: their professions no longer need the expertise they built, and re-employment comes at much lower pay.* <sub>[derived, medium confidence]</sub>
> The cited loss of demand for expertise falls on this group directly.

***Manual, trades, in-person service and care workers:** Least affected; their tasks are less exposed, though recession slack weighs on pay and hours.* <sub>[assumed, medium confidence]</sub>
> Adds the assumption that in-person tasks are little automated; general slack still bites.

***Low-income households and those who rely on benefits:** Lose ground as slack spreads to lower-paid work and displaced professionals compete for it.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that displaced higher earners move down the job ladder, crowding out lower earners.

***Older workers and retirees:** Careers end earlier than planned; experience is devalued and re-entry is hard.* <sub>[derived, medium confidence]</sub>
> Restates the cited early career ends.

***Owners of capital, firms and AI:** Not affected on this promise; labour-replacing firms gain.* <sub>[derived, medium confidence]</sub>
> Owners gain from labour cost savings.

| | |
| --- | --- |
| Typical household | falls, large |
| Worst off | *Mid-career office, knowledge and professional workers*: falls, large |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *narrows* |
| Young people entering work | falls, large |
| Mid-career office, knowledge and professional workers | falls, large |
| Manual, trades, in-person service and care workers | *falls, slight* |
| Low-income households and those who rely on benefits | *falls, moderate* |
| Older workers and retirees | falls, moderate |
| Owners of capital, firms and AI | *unchanged* |

### Affordable essentials

**What.**

Families revise or abandon plans for homes, children's education and retirement. <sub>[p. 10]</sub>

Consumption drops sharply when workers exhaust unemployment benefits. <sub>[p. 11]</sub>

**Why.**

*Incomes fall through job loss and lower pay, while prices barely ease; when benefits run out during multi-year searches, essentials fall out of reach.* <sub>[derived, medium confidence]</sub>
> Points to wages, prices and benefit duration.

**Who.**

***Young people entering work:** Hit hardest: no first income and no unemployment insurance without a work record, so housing and independence recede.* <sub>[assumed, medium confidence]</sub>
> Adds the assumption that entrants lack insurance eligibility; the authors' targeting of entrants for basic-needs relief implies a gap.

***Mid-career office, knowledge and professional workers:** Large income falls against fixed housing costs; home plans are revised or abandoned.* <sub>[derived, medium confidence]</sub>
> Displacement and pay cuts meet mortgage commitments.

***Manual, trades, in-person service and care workers:** A modest squeeze from slack on pay and hours.* <sub>[assumed, low confidence]</sub>
> Less exposed, but recession conditions bite.

***Low-income households and those who rely on benefits:** Squeezed as lower-paid work becomes scarcer and benefits run out.* <sub>[assumed, low confidence]</sub>
> Crowding-out plus exhausted benefits.

***Older workers and retirees:** Retirees on pensions are little affected; older workers pushed out early revise retirement plans.* <sub>[assumed, low confidence]</sub>
> Pensions are unaffected; early career ends cut lifetime earnings.

***Owners of capital, firms and AI:** Unaffected.* <sub>[derived, medium confidence]</sub>
> Capital income covers essentials.

| | |
| --- | --- |
| Typical household | falls, moderate |
| Worst off | *Young people entering work*: *falls, large* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *widens* |
| Young people entering work | *falls, large* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *falls, slight* |
| Low-income households and those who rely on benefits | *falls, moderate* |
| Older workers and retirees | *falls, slight* |
| Owners of capital, firms and AI | *unchanged* |

### Reliable safety net

**What.**

The unemployment insurance system is not prepared for a large shock. <sub>[p. 6]</sub>

*Without the recommended reforms, insurance reaches many of the newly unemployed but runs out as searches stretch into years, extensions arrive late and unevenly, and entrants with no work record get nothing.* <sub>[derived, medium confidence]</sub>
> Combines the cited lengthening searches and late-firing triggers with the duration limits of existing insurance.

**Why.**

*Claims surge on legacy systems while revenue falls; the net was built for shorter, cyclical spells.* <sub>[derived, medium confidence]</sub>
> Points to the public finance passages.

**Who.**

***Young people entering work:** Hit hardest: no insurance without a work record, and no programme yet for those who cannot find a first job.* <sub>[assumed, medium confidence]</sub>
> Insurance eligibility depends on prior work; the authors' proposed relief for entrants does not yet exist.

***Mid-career office, knowledge and professional workers:** Covered at first, but benefits run out during multi-year searches.* <sub>[derived, medium confidence]</sub>
> Benefit duration is shorter than the searches the scenario describes.

***Manual, trades, in-person service and care workers:** Less likely to need the net; those who do face slow systems.* <sub>[assumed, low confidence]</sub>
> Lower exposure; same strained delivery.

***Low-income households and those who rely on benefits:** Existing programmes only partly fill the gap when insurance runs out.* <sub>[derived, medium confidence]</sub>
> Follows from the cited consumption drop on benefit exhaustion.

***Older workers and retirees:** Pensions and health cover continue; older workers pushed out early may bridge to retirement on savings.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that old-age programmes are unaffected at this tier.

***Owners of capital, firms and AI:** Unaffected.* <sub>[derived, medium confidence]</sub>
> Owners do not rely on the net.

| | |
| --- | --- |
| Typical household | *falls, moderate* |
| Worst off | *Young people entering work*: *falls, large* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *falls, large* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *falls, slight* |
| Low-income households and those who rely on benefits | *falls, moderate* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### Time for what matters

**What.**

*Paid hours fall, but as unemployment and long job searches, not chosen leisure; insecurity crowds out time for family and community.* <sub>[assumed, medium confidence]</sub>
> Adds the assumption that involuntary non-work, without secure income, does not become time for what matters.

**Why.**

*Displacement cuts hours involuntarily, and benefits run out before searches end.* <sub>[derived, medium confidence]</sub>
> Points to labour and safety-net passages.

**Who.**

***Young people entering work:** Long idle stretches before a first job, without the structure work gives.* <sub>[derived, low confidence]</sub>
> Careers begin later.

***Mid-career office, knowledge and professional workers:** Hit hardest: searches stretching into years and retraining consume time under financial stress.* <sub>[derived, low confidence]</sub>
> They face the longest searches.

***Manual, trades, in-person service and care workers:** Little changed; some lose hours to slack.* <sub>[assumed, low confidence]</sub>
> Low exposure, general slack.

***Low-income households and those who rely on benefits:** More irregular hours as competition for lower-paid work grows.* <sub>[assumed, low confidence]</sub>
> Crowding-out from above.

***Older workers and retirees:** Early, unplanned retirement brings time but under financial strain.* <sub>[derived, low confidence]</sub>
> Careers end earlier than planned.

***Owners of capital, firms and AI:** Unchanged.* <sub>[assumed, low confidence]</sub>
> Nothing in the tier touches their time.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, moderate* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *unchanged* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *falls, moderate* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *unchanged* |

### A say in our future

**What.**

*Communities losing their employment base lose a pillar of civic life, and government, pressed to act, is held back by slow systems rather than by lack of will.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that eroding local employment weakens local institutions; the cited constraint on the state is speed.

**Why.**

*The state keeps its capacity, but delivery bottlenecks and lagging data slow its response.* <sub>[derived, low confidence]</sub>
> Points to the power passages.

**Who.**

***Young people entering work:** Without work or a programme aimed at them, they have little institutional foothold.* <sub>[assumed, low confidence]</sub>
> No existing programme targets entrants.

***Mid-career office, knowledge and professional workers:** Large and vocal, they push for a response; slow systems blunt it.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that a displaced middle class is politically active.

***Manual, trades, in-person service and care workers:** Little changed.* <sub>[assumed, low confidence]</sub>
> Less exposed.

***Low-income households and those who rely on benefits:** Communities losing their job base lose local institutions they rely on.* <sub>[assumed, low confidence]</sub>
> Eroding local employment weakens local civic and fiscal bases.

***Older workers and retirees:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No change in their institutions.

***Owners of capital, firms and AI:** Firms shape the pace of displacement; uniform pace rules would constrain them only if enacted.* <sub>[derived, low confidence]</sub>
> The authors' pace regulation is a recommendation, not in force.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | *Low-income households and those who rely on benefits*: *falls, slight* |
| Best off | *Older workers and retirees* |
| Gap | *unchanged* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### A fair share of progress

**What.**

*AI's gains go to the firms that adopt it and their owners while tens of millions of families lose earnings; most households share in progress only as consumers, if at all.* <sub>[derived, medium confidence]</sub>
> Concentrated gains alongside recession-level unemployment.

**Why.**

*Labour cost savings accrue to owners, and labour's share falls.* <sub>[derived, medium confidence]</sub>
> Points to gains and wages.

**Who.**

***Young people entering work:** Shut out of both the jobs and the ownership AI creates.* <sub>[derived, low confidence]</sub>
> Late career starts; no capital stake.

***Mid-career office, knowledge and professional workers:** Hit hardest: AI's progress is what devalues their expertise.* <sub>[derived, medium confidence]</sub>
> They bear the displacement that produces the gains.

***Manual, trades, in-person service and care workers:** Small consumer gains, largely offset by slack.* <sub>[assumed, low confidence]</sub>
> Consumer channel only.

***Low-income households and those who rely on benefits:** Little share; small consumer gains offset by job competition.* <sub>[assumed, low confidence]</sub>
> Consumer channel only, plus crowding-out.

***Older workers and retirees:** Retirees holding equities share in AI-firm gains; older workers pushed out do not.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that many retirees hold equities through pensions.

***Owners of capital, firms and AI:** Gain most from labour cost savings.* <sub>[derived, medium confidence]</sub>
> Gains accrue to capital.

| | |
| --- | --- |
| Typical household | *falls, moderate* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, large* |
| Best off | *Older workers and retirees* |
| Gap | *widens* |
| Young people entering work | *falls, moderate* |
| Mid-career office, knowledge and professional workers | *falls, large* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *rises, large* |

## What it depends on

A temporary shock calls for temporary supports withdrawn as the labour market recovers; an enduring restructuring calls for permanent responses. <sub>[p. 7]</sub>

If AI becomes a general substitute for labour across most of the economy, retraining, matching and mobility may fail to restore full employment. <sub>[p. 4]</sub>

That would tip the world into Tier 3: unemployment never before sustained, alongside record output. <sub>[p. 12]</sub>

The authors expect to phase out some Tier 1 and Tier 2 tools if conditions move towards Tier 3. <sub>[p. 7]</sub>

*Tier 2 is a way-station: it recovers towards Tier 1 if new industries absorb displaced workers, and slides to Tier 3 if AI keeps substituting faster than work is created.* <sub>[derived, medium confidence]</sub>
> Whether the shock is temporary or enduring depends on whether new work outpaces displacement.

## Other dynamics

Anthropic says it is not seeking job displacement and is working to prevent or minimise it. <sub>[p. 2]</sub>

The authors see dignity in work and want society to keep searching for ways to stay at full employment. <sub>[p. 2]</sub>

**Undetermined:** The source does not discuss AI safety, loss of control, geopolitics, the information ecosystem, health or the environment. (The framework is confined to labour-market and fiscal policy.)

## Key figures

Tier 2 is defined by unemployment of about 10%. <sub>[p. 10]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Unemployment rate in Tier 2 | ~10 | % |  | p. 10 |
| Unemployment rate in Tier 1 (sibling, for comparison) | ~5 | % |  | p. 7 |
| Share of world population covered by any social protection scheme | 52 | % |  | p. 6 |
