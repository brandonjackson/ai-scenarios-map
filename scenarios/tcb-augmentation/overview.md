# Gradual Augmentation: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: the time of writing (United States, 2026). Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the publisher's HTML full text in full: summary, recommendations, introduction, current research, the four impact scenarios, public policy impacts and conclusion. Endnotes skipped; figure images are not in the text. The text is unpaginated, so locators are section headings. Each scenario exists in one version only; this overview follows the 'Gradual augmentation' section.

| Value | |
| --- | --- |
| read | full |

### set

This is one of four impact scenarios in a short policy report. <sub>[section: Impact Scenarios]</sub>

The four are defined by how much AI replaces workers and how widely its effects spread: gradual augmentation, concentrated gains, significant displacement and uneven disruption. <sub>[section: Impact Scenarios]</sub>

| Value | |
| --- | --- |
| siblings | Concentrated gains (tcb-concentrated), significant displacement (tcb-displacement), uneven disruption (tcb-uneven); set by scale and spread of labour-market effects |

### framing

The Conference Board presents the scenarios as possibilities for leaders to prepare for, not as forecasts. <sub>[section: report summary; section: Conclusion]</sub>

| Value | |
| --- | --- |
| framing | planning-scenario |

### authors likelihood

The authors call this 'one plausible scenario' but give no probability and say it is unclear which scenario will unfold. <sub>[section: Gradual augmentation; section: Public Policy Impacts]</sub>

| Value | |
| --- | --- |
| stated | not-stated |

### geography

The report is about the US labour market. <sub>[section: report summary]</sub>

| Value | |
| --- | --- |
| scope | country |
| place | United States |

## Timeline

### horizon

The only time marker is a Conference Board projection for the next three years. <sub>[section: Gradual augmentation]</sub>

*We read it as a path: AI spreads from some roles to most employees over roughly three years from 2026, with effects building slowly.* <sub>[derived, medium confidence]</sub>
> The scenario describes a sequence (novel tool, then standard capability) and anchors it to a three-year projection from the 2026 report date.

| Value | |
| --- | --- |
| kind | *path* |
| window | *about three years from 2026 (to around 2029)* |
| precision | *approximate* |

### events

AI starts as a tool limited to some roles and becomes a standard capability for most employees. <sub>[section: Gradual augmentation]</sub>

Within three years, 15–25% of cognitive-workforce jobs remain human-only and 60–70% involve human–AI collaboration. <sub>[section: Gradual augmentation]</sub>

Shifts in hiring away from early-career workers are already visible between 2022 and 2026. <sub>[section: Gradual augmentation]</sub>

## The premise

### summary

AI quickly becomes a common workplace tool, but productivity gains and changes to jobs arrive slowly. <sub>[section: Gradual augmentation]</sub>

*Workers use AI for routine cognitive tasks and supervise it; overall employment barely moves. The costs fall on people who struggle to use AI and on early-career workers whose tasks AI can do. Some jobs, notably in health care, become less burdensome. For households this is close to business as usual with a narrower entry ladder.* <sub>[derived, high confidence]</sub>
> Condenses the scenario's cited claims on tasks, employment, early-career hiring and burnout.

### capabilities

AI handles basic cognitive tasks: summarising, analysing data, writing code, answering routine questions. <sub>[section: Gradual augmentation]</sub>

The scenario can hold even if capabilities rise fast; what is slow is adoption, not the technology. <sub>[section: Gradual augmentation]</sub>

AI is unreliable outside its frontier: consultants using it on such tasks were 19% less likely to be correct. <sub>[section: Productivity]</sub>

*Physical work is barely touched: the scenario concerns the cognitive workforce and says nothing of robotics.* <sub>[assumed, medium confidence]</sub>
> The scenario's figures cover only knowledge-work jobs; we assume no meaningful robotics within the window, which the source does not state.

| Value | |
| --- | --- |
| cognitive | broad-assistance |
| physical | *little* |

### adoption

Adoption follows the pattern of the PC and the internet. <sub>[section: Gradual augmentation]</sub>

Firms keep humans in the loop for risk, compliance, quality, trust and liability reasons, and many lack the data, systems and management capacity to use AI fully. <sub>[section: Gradual augmentation]</sub>

*Use spreads fast but the reorganisation of work that would change jobs is gradual; we classify the pace as gradual because that is what reaches households.* <sub>[derived, high confidence]</sub>
> The scenario separates quick tool use from slow embedding; job effects follow the latter.

| Value | |
| --- | --- |
| pace | *gradual* |

### provision

AI investment is projected to exceed $1 trillion in 2026. <sub>[section: Introduction]</sub>

*The source says nothing about who supplies AI. We assume today's market of a few large model providers persists.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that the current frontier-provider structure, implied by the scale of investment and the developers the report names, carries on.

| Value | |
| --- | --- |
| concentration | *few-providers* |

### policy

Public policy is one of the factors that could slow adoption, alongside workforce, firm and market factors. <sub>[section: Gradual augmentation]</sub>

Modest job effects would look like a mild recession and need no special policy response. <sub>[section: UI and public benefits]</sub>

The authors recommend, for every scenario, better data and early-warning indicators, more training, and modernising unemployment insurance before a shock. <sub>[section: Recommendations]</sub>

*The scenario does not depend on new policy; the brakes on AI are mostly inside firms.* <sub>[derived, high confidence]</sub>
> The scenario's causes are firm choices and capacity; the source says no specialised response is needed at this scale.

| Value | |
| --- | --- |
| stance | *off* |

## How the economy works

### growth

A projection the report cites puts AI's boost to productivity growth at up to 0.2 points a year in the 2030s, fading as adoption saturates. <sub>[section: Productivity]</sub>

AI may relieve capacity constraints in some sectors, such as hospital staffing. <sub>[section: Gradual augmentation]</sub>

*Output and productivity rise slightly above trend over the window, mainly in knowledge work and health care.* <sub>[derived, medium confidence]</sub>
> Broad use with slow embedding gives small, spread-out gains, consistent with the cited productivity projection.

| Value | |
| --- | --- |
| gdp | *rises, slight* |
| productivity | *rises, slight* |

### labour

Workers review AI output, design prompts and workflows, and handle exceptions. <sub>[section: Gradual augmentation]</sub>

Overall employment barely changes, or changes only slowly. <sub>[section: Gradual augmentation]</sub>

Workers who struggle to use AI do worse than their peers. <sub>[section: Gradual augmentation]</sub>

Early-career workers whose abilities AI can replace fare worse, while demand rises for longer-tenured staff who handle complex tasks. <sub>[section: Gradual augmentation]</sub>

*Unemployment and hours stay roughly where they are; some clinicians lose after-hours paperwork.* <sub>[assumed, medium confidence]</sub>
> Stable employment implies stable unemployment; the source notes less after-hours documentation but gives no economy-wide hours effect. We assume hours are unchanged overall.

| Value | |
| --- | --- |
| employment | unchanged |
| unemployment | *unchanged* |
| hours | *unchanged* |
| mode | mostly-augmentation |

### wages

Early studies find no significant negative wage effects in AI-exposed jobs, and possible gains for lower-skilled workers. <sub>[section: Employment Impacts]</sub>

In customer support, AI's productivity gains went mostly to novice and low-skilled workers. <sub>[section: Productivity]</sub>

*Typical real pay edges up with productivity. Two forces pull on inequality in opposite directions: AI lifts weaker performers, but employers pay more for experienced staff who can manage AI. Labour's share holds roughly steady.* <sub>[assumed, low confidence]</sub>
> Small productivity gains with stable employment pass slowly into pay; the novice-boost evidence compresses pay within jobs while the shift in demand toward tenure widens it between career stages. We assume no change in bargaining power.

| Value | |
| --- | --- |
| median_wage | *rises, slight* |
| wage_inequality | *mixed, slight* |
| labour_share | *unchanged* |

### gains

Younger, more educated and higher-earning workers adopt AI fastest. <sub>[section: Adoption trends]</sub>

*Gains are spread fairly widely: most employees use AI, adopting firms gain modestly, experienced staff and health-care workers and patients benefit. No group captures a large share.* <sub>[assumed, medium confidence]</sub>
> With 60–70% of cognitive jobs collaborating with AI and employment stable, gains reach workers through their jobs rather than through displacement rents. We assume competitive product markets pass some gains to consumers.

| Value | |
| --- | --- |
| distribution | *broad* |
| main_winners | *experienced staff who manage AI; adopting firms; health-care workers and patients* |

### power

*The scenario says nothing about political power. With jobs stable and gains spread, nothing in it shifts power toward AI owners or weakens the state.* <sub>[assumed, medium confidence]</sub>
> No displacement or concentration mechanism operates here; we assume the existing balance of power holds.

| Value | |
| --- | --- |
| state_capture | *none* |

### prices

*The source says nothing on prices. Small productivity gains leave the household price level about where it is; experienced workers who can manage AI become the scarce input.* <sub>[assumed, low confidence]</sub>
> Slight productivity growth has little visible effect on the price level; the cited shift in demand toward tenured staff marks what becomes scarce. We assume no energy or housing shock.

| Value | |
| --- | --- |
| general_prices | *unchanged* |
| scarce | *experienced workers who can manage AI and complex tasks* |

### public finances

If AI mostly raises productivity and preserves jobs, tax revenue is neutral to positive. <sub>[section: Fiscal impacts]</sub>

*Revenue edges up, spending pressure is unchanged, and no fiscal response is needed.* <sub>[derived, medium confidence]</sub>
> Follows from the cited neutral-to-positive revenue and the absence of extra benefit claims when employment is stable.

| Value | |
| --- | --- |
| revenue | *rises, slight* |
| spending_pressure | *unchanged* |
| fiscal_position | *unchanged* |
| fiscal_response | *none-needed* |

### finance

*The source says nothing on financial markets. Slow, steady gains give no trigger for a crash or boom.* <sub>[assumed, low confidence]</sub>
> We assume large AI investment neither pays off dramatically nor collapses within the window, matching the scenario's slow gains.

| Value | |
| --- | --- |
| stability | *stable* |

### international

**Undetermined:** Not covered: the scenario concerns only the US labour market. (The source discusses no trade, capital or migration effects for this scenario, and nothing in it supports a defensible inference.)

### to households

*Households feel this world mainly through the content and quality of their jobs, through entry-level hiring, and through health services. Pay, prices and taxes barely move.* <sub>[derived, medium confidence]</sub>
> The scenario's mechanisms act on tasks, hiring and health-care capacity, not on employment levels or prices.

| Value | |
| --- | --- |
| main_channels | *job content and quality; entry-level hiring; health services* |

## The social contract

### Effort is rewarded

**What.**

*Work still pays and jobs are secure for most, but the return to effort now depends on using AI well, and the first rung of the ladder narrows for some entrants.* <sub>[derived, medium confidence]</sub>
> Combines stable employment with the cited penalties for weak AI users and replaceable early-career workers.

**Why.**

*AI takes over routine entry tasks while raising demand for staff who supervise it and handle exceptions.* <sub>[derived, medium confidence]</sub>
> Task substitution at the bottom of the career ladder and complementarity higher up.

**Who.**

***Young people entering work:** Fewer openings where AI can do their tasks, as hiring shifts to tenured staff; their faster AI adoption partly offsets this.* <sub>[derived, medium confidence]</sub>
> Direct application of the cited early-career effect, offset by younger workers' higher adoption.

***Mid-career office, knowledge and professional workers:** Experienced staff who manage AI gain; those who struggle with it fall behind.* <sub>[derived, medium confidence]</sub>
> Cited rising demand for tenured employees, and cited penalty for weak AI users.

***Manual, trades, in-person service and care workers:** Little change: the scenario concerns cognitive work.* <sub>[assumed, medium confidence]</sub>
> We assume manual and care work is largely outside AI's reach in this window.

***Low-income households and those who rely on benefits:** Little change; AI tools lift novice and low-skilled workers' output most, which may help those in office jobs.* <sub>[assumed, low confidence]</sub>
> Applies the novice-boost evidence to low-paid office workers; we assume some of it reaches pay.

***Older workers and retirees:** Mixed: tenure is valued, but older workers who find AI hard risk the poorer outcomes of weak adopters.* <sub>[assumed, low confidence]</sub>
> We assume older workers adopt AI less, given younger workers adopt more.

***Owners of capital, firms and AI:** Adopting firms gain modest productivity.* <sub>[derived, medium confidence]</sub>
> Follows from slight productivity gains.

**When.**

*The entry-level squeeze is already visible in 2022–2026 postings and continues as AI becomes standard over about three years.* <sub>[derived, medium confidence]</sub>
> Links the cited posting shift to the three-year diffusion path.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Young people entering work*: *falls, slight* |
| Best off | *Mid-career office, knowledge and professional workers* |
| Gap | *unchanged* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *rises, slight* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *rises, slight* |

### Affordable essentials

**What.**

AI tools help hospital systems allocate staff and monitor patients remotely. <sub>[section: Gradual augmentation]</sub>

*The cost of living against incomes barely changes; health care may get slightly easier to access.* <sub>[assumed, low confidence]</sub>
> Stable prices and slightly rising pay leave affordability about where it is; capacity relief in hospitals may ease access, though we assume no price effect.

**Why.**

*No large price or income shock: productivity gains are small and spread out.* <sub>[derived, medium confidence]</sub>
> Points to the growth and prices passages.

**Who.**

***Young people entering work:** Slightly squeezed if a weaker start lowers early earnings.* <sub>[derived, low confidence]</sub>
> Fewer entry openings feed through to income.

***Mid-career office, knowledge and professional workers:** Unchanged.* <sub>[derived, medium confidence]</sub>
> Stable jobs and prices.

***Manual, trades, in-person service and care workers:** Unchanged.* <sub>[derived, medium confidence]</sub>
> Stable jobs and prices.

***Low-income households and those who rely on benefits:** Unchanged.* <sub>[derived, medium confidence]</sub>
> Stable prices and benefits.

***Older workers and retirees:** May gain slightly as heavier users of health care that AI helps hospitals deliver.* <sub>[assumed, low confidence]</sub>
> We assume older people use more hospital care and so benefit most from capacity relief.

***Owners of capital, firms and AI:** Unchanged.* <sub>[derived, medium confidence]</sub>
> No change in essentials for the well-off.

**When.**

*Any easing in health care builds slowly as tools spread; there is no turning point.* <sub>[derived, low confidence]</sub>
> Follows the gradual diffusion path.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Young people entering work*: *falls, slight* |
| Best off | *Older workers and retirees* |
| Gap | *unchanged* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | *unchanged* |

### Reliable safety net

**What.**

*The safety net faces little extra demand and works as it does today.* <sub>[derived, medium confidence]</sub>
> Stable employment means few extra claims; the source says modest effects need no special response.

Today's unemployment insurance reaches only about 28% of laid-off workers and replaces about 40% of earnings. <sub>[section: UI and public benefits]</sub>

**Why.**

*Steady jobs and neutral-to-positive revenue keep the system funded and uncongested.* <sub>[derived, medium confidence]</sub>
> Points to labour and public finances.

**Who.**

***Young people entering work:** Slightly exposed: those who never land a first job have little claim on unemployment insurance.* <sub>[assumed, low confidence]</sub>
> We assume eligibility rules tied to work history; entrants squeezed out of hiring fall through.

***Mid-career office, knowledge and professional workers:** Unchanged; the few displaced weak AI users meet today's thin cover.* <sub>[derived, low confidence]</sub>
> Few displacements and an unchanged system.

***Manual, trades, in-person service and care workers:** Unchanged.* <sub>[derived, medium confidence]</sub>
> No new risk.

***Low-income households and those who rely on benefits:** Unchanged.* <sub>[derived, medium confidence]</sub>
> Benefits are neither cut nor expanded.

***Older workers and retirees:** Unchanged.* <sub>[derived, medium confidence]</sub>
> No fiscal pressure on pensions.

***Owners of capital, firms and AI:** Unchanged.* <sub>[derived, medium confidence]</sub>
> No tax change needed.

**When.**

*No change over the window.* <sub>[derived, medium confidence]</sub>
> No shock occurs on this path.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Young people entering work*: *falls, slight* |
| Best off | *Older workers and retirees* |
| Gap | *unchanged* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### Time for what matters

**What.**

AI can take over low-value, repetitive or onerous tasks, which may raise job satisfaction and retention. <sub>[section: Gradual augmentation]</sub>

After 30 days with an AI scribe, clinician burnout fell from 52% to 39%, with less after-hours documentation. <sub>[section: Gradual augmentation]</sub>

**Why.**

*AI absorbs drudge work while people keep the job, so the gain shows up as less strain rather than fewer jobs.* <sub>[derived, medium confidence]</sub>
> Augmentation with stable employment turns time savings into job quality.

**Who.**

***Young people entering work:** Unchanged.* <sub>[derived, low confidence]</sub>
> No mechanism acts on their time.

***Mid-career office, knowledge and professional workers:** Less paperwork and burnout, as with clinicians using AI scribes.* <sub>[assumed, medium confidence]</sub>
> Extends the cited clinician result to other documentation-heavy professional work.

***Manual, trades, in-person service and care workers:** Care staff may gain slightly from better hospital staffing allocation.* <sub>[assumed, low confidence]</sub>
> We assume optimised staffing eases workloads for nurses and care staff.

***Low-income households and those who rely on benefits:** Unchanged.* <sub>[derived, low confidence]</sub>
> No mechanism acts on their time.

***Older workers and retirees:** Unchanged.* <sub>[derived, low confidence]</sub>
> No mechanism acts on their time.

***Owners of capital, firms and AI:** Unchanged.* <sub>[derived, low confidence]</sub>
> No mechanism acts on their time.

**When.**

*Relief builds as AI tools become standard over about three years.* <sub>[derived, medium confidence]</sub>
> Follows the diffusion path.

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Low-income households and those who rely on benefits*: *unchanged* |
| Best off | *Mid-career office, knowledge and professional workers* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *rises, slight* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### A say in our future

**What.**

In the displacement scenario, by contrast, the source links job disruption to political polarisation. <sub>[section: Significant displacement]</sub>

*Here, with little displacement, there is no such pressure; people's political voice is unchanged.* <sub>[assumed, medium confidence]</sub>
> The polarising mechanism the source names needs job loss, which this scenario lacks; we assume nothing else shifts voice.

**Why.**

*Stable employment and spread-out gains leave political power where it is.* <sub>[derived, medium confidence]</sub>
> Points to labour, gains and power.

**Who.**

***Young people entering work:** Unchanged.* <sub>[derived, medium confidence]</sub>
> No mechanism.

***Mid-career office, knowledge and professional workers:** Unchanged.* <sub>[derived, medium confidence]</sub>
> No mechanism.

***Manual, trades, in-person service and care workers:** Unchanged.* <sub>[derived, medium confidence]</sub>
> No mechanism.

***Low-income households and those who rely on benefits:** Unchanged.* <sub>[derived, medium confidence]</sub>
> No mechanism.

***Older workers and retirees:** Unchanged.* <sub>[derived, medium confidence]</sub>
> No mechanism.

***Owners of capital, firms and AI:** Unchanged.* <sub>[derived, medium confidence]</sub>
> No concentration of power in this scenario.

**When.**

*No change over the window.* <sub>[derived, medium confidence]</sub>
> No shock on this path.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Young people entering work*: *unchanged* |
| Best off | *Mid-career office, knowledge and professional workers* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### A fair share of progress

**What.**

AI scribes and documentation tools can cut administrative burden in health care, freeing clinicians for patient care. <sub>[section: Gradual augmentation]</sub>

*AI's benefits reach most people modestly, through their jobs and through health care. Ownership of the gains is not discussed.* <sub>[assumed, medium confidence]</sub>
> Broad workplace use and health-care relief spread benefits; we assume no shift in who owns capital.

**Why.**

*Augmentation spreads use across most employees, and gains are small and broad rather than captured.* <sub>[derived, medium confidence]</sub>
> Points to labour and gains.

**Who.**

***Young people entering work:** Mixed: younger people use AI most, but some lose the entry jobs where they would learn.* <sub>[derived, low confidence]</sub>
> Higher adoption against the early-career hiring squeeze.

***Mid-career office, knowledge and professional workers:** Gain most, as the main users of AI at work.* <sub>[derived, medium confidence]</sub>
> More educated and higher earners adopt fastest.

***Manual, trades, in-person service and care workers:** Gain slightly as patients and from eased care workloads.* <sub>[assumed, low confidence]</sub>
> Health-care relief reaches them as users and staff.

***Low-income households and those who rely on benefits:** Gain slightly as patients and, in office jobs, from AI's boost to less experienced workers.* <sub>[assumed, low confidence]</sub>
> Novice-boost evidence plus health access.

***Older workers and retirees:** Gain slightly as heavy users of health care.* <sub>[assumed, low confidence]</sub>
> We assume older people use more health care.

***Owners of capital, firms and AI:** Gain modestly from productivity.* <sub>[derived, medium confidence]</sub>
> Slight productivity gains.

**When.**

*Benefits accumulate slowly over the window as tools become standard.* <sub>[derived, medium confidence]</sub>
> Follows the diffusion path.

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Young people entering work*: *mixed, slight* |
| Best off | *Mid-career office, knowledge and professional workers* |
| Gap | *unchanged* |
| Young people entering work | *mixed, slight* |
| Mid-career office, knowledge and professional workers | *rises, slight* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | *rises, slight* |

## What it depends on

The authors say whether AI augments or displaces depends on choices by businesses, educators and policymakers, not only on technology. <sub>[section: Conclusion]</sub>

Use of AI for automation, rather than augmentation, has recently increased, and effects may grow as firms' AI abilities mature. <sub>[section: Adoption trends; section: Employment Impacts]</sub>

*The scenario holds while firms keep humans in the loop and lack the capacity to automate. If those brakes lift and automation use keeps growing, it tips toward uneven disruption or significant displacement.* <sub>[derived, medium confidence]</sub>
> The brakes are the scenario's stated cause; the cited automation trend and maturing firm capacity are what would remove them.

## Other dynamics

The report notes AI developers' claims of existential risk and that many experts dispute them; the scenario itself is silent on safety. <sub>[section: Introduction]</sub>

One in three US metro areas is in the top tier of AI preparedness, so take-up varies by place. <sub>[section: Adoption trends]</sub>

## Key figures

Figures given for this scenario and the shared framing are listed below. <sub>[section: Adoption trends]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Cognitive-workforce jobs that remain human-only within three years | 15–25 | % of jobs | 2029 | section: Gradual augmentation |
| Cognitive-workforce jobs involving human–AI collaboration within three years | 60–70 | % of jobs | 2029 | section: Gradual augmentation |
| Clinicians reporting burnout before an AI scribe | 52 | % | 2025 | section: Gradual augmentation |
| Clinicians reporting burnout after 30 days with an AI scribe | 39 | % | 2025 | section: Gradual augmentation |
| US firms using AI | 18 | % of firms | 2025 | section: Adoption trends |
| US workers using AI | 41 | % of workers | 2025 | section: Adoption trends |
| Peak projected AI boost to annual productivity growth | 0.2 | percentage points a year | 2030s | section: Productivity |
| Total factor productivity growth | 0.8 | % | 2025 | section: Productivity |
