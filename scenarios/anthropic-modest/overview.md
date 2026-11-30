# Modest: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-29, methods: reasoning-v1). Do not edit.*

Changes are against: the same US economy in 2030 without AI (the model's no-AI counterfactual); labour shares are compared with today's 60/40 split. Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full captured text of the Anthropic Institute's web explorer 'Scenarios for our Economic Future' (v1.0, September 2026). The technical report it summarises (Korinek et al., 2026) is not in the captured text, so model details and chart values not printed as text could not be read.

The explorer is unpaginated. Locators are its section headings.

| Value | |
| --- | --- |
| read | partial |

### set

The authors present three scenarios chosen to capture distinct kinds of impact. <sub>[section 'There are many possible futures']</sub>

All three come from one model that treats jobs as bundles of tasks AI can augment, automate, leave alone or create. <sub>[section 'The economy is made out of tasks']</sub>

| Value | |
| --- | --- |
| siblings | anthropic-substantial and anthropic-extreme: three settings of one task-based model of the US economy, spanning modest, substantial and extreme impact |

### framing

The authors present a model of how AI might affect US jobs, growth and unemployment. <sub>[section 'What will our economic future look like?']</sub>

They ask readers to treat it as a thinking tool, not a forecast. <sub>[section 'Disclaimer and thanks to reviewers']</sub>

| Value | |
| --- | --- |
| framing | model-result |

### authors likelihood

Some external reviewers felt the modest scenario understates what is already visible in the data. <sub>[section 'Disclaimer and thanks to reviewers']</sub>

The typical respondent to the authors' survey of over 10,000 Americans expects outcomes close to the substantial scenario, not this one. <sub>[section 'People’s expectations']</sub>

*The authors themselves give no probability for any scenario.* <sub>[derived, high confidence]</sub>
> The text reports reviewer and survey views but nowhere states the authors' own odds.

| Value | |
| --- | --- |
| stated | *not-stated* |

### geography

The model covers the US economy. <sub>[section 'From tasks to the economy']</sub>

| Value | |
| --- | --- |
| scope | country |
| place | United States |

## Timeline

### horizon

Results describe the economy in 2030. <sub>[section 'What will our economic future look like?']</sub>

Outcomes are measured against the same economy without AI. <sub>[section 'Finding 3: Wages']</sub>

*We treat the scenario as a snapshot of 2030 against a no-AI counterfactual; the path from 2026 is mentioned but not described.* <sub>[derived, medium confidence]</sub>
> Every reported number is a 2030 level compared with the no-AI economy; only one sentence refers to change between 2026 and 2030.

| Value | |
| --- | --- |
| kind | *snapshot* |
| window | by 2030 |
| precision | dated |

### events

From 2026 to 2030, jobs in knowledge work decline and jobs elsewhere grow. <sub>[section 'Finding 2: Job reallocation']</sub>

In this scenario the gains arrive gradually. <sub>[section 'There are many possible futures']</sub>

## The premise

### summary

AI has roughly the impact the internet had. <sub>[section 'There are many possible futures']</sub>

Its effect is hard to see in macroeconomic data. <sub>[section 'There are many possible futures']</sub>

*By 2030 GDP is 1.6% above the no-AI path, and unemployment stays within its historical range while wages stay flat or rise by industry. Jobs change task by task rather than disappear.* <sub>[derived, high confidence]</sub>
> Combines the scenario's GDP figure with the framing statement that covers scenarios from business as usual up to doubled growth.

### capabilities

In the model AI can speed up a task, automate it, leave it alone, or create new tasks. <sub>[section 'The economy is made out of tasks']</sub>

No scenario includes hyper-capable robots. <sub>[section 'The future is not predetermined']</sub>

The substantial sibling has AI able to do half of all knowledge work by 2030; this scenario sits below that. <sub>[section 'There are many possible futures']</sub>

*AI here is a broad assistant for knowledge work, mostly augmenting people, with little physical capability.* <sub>[derived, medium confidence]</sub>
> Internet-scale impact and a capability level below the substantial sibling imply assistance rather than doing most cognitive work.

| Value | |
| --- | --- |
| cognitive | *broad-assistance* |
| physical | little |

### adoption

*Adoption is gradual, within the historical norm for new technologies.* <sub>[derived, high confidence]</sub>
> The source says gains arrive gradually and within historical norms; gradual gains imply gradual take-up.

| Value | |
| --- | --- |
| pace | *gradual* |

### provision

*The source does not say who supplies AI. We assume a few frontier providers, as at the time of writing.* <sub>[assumed, low confidence]</sub>
> Adds a fact about today's industry; the model itself has no AI-supplier sector.

| Value | |
| --- | --- |
| concentration | *few-providers* |

### policy

The model leaves out policy responses, business cycles, demand and financial disruptions, and catastrophic risks. <sub>[section 'Disclaimer and thanks to reviewers']</sub>

Outside the scenario, the authors say the model will inform research on interventions for labour market disruption. <sub>[section 'The future is not predetermined']</sub>

| Value | |
| --- | --- |
| stance | off |

## How the economy works

### growth

US GDP in 2030 is $34.1 trillion, 1.6% above the no-AI path. <sub>[section 'Finding 1: GDP growth']</sub>

GDP is measured at 2025 prices. <sub>[section 'Finding 1: GDP growth']</sub>

*Productivity rises slightly, mostly where AI augments knowledge tasks.* <sub>[derived, medium confidence]</sub>
> With labour inputs roughly unchanged, a 1.6% higher output is a productivity gain of similar size, coming from augmented tasks.

| Value | |
| --- | --- |
| gdp | rises, slight · +1.6 % above no-AI GDP |
| productivity | *rises, slight* |

### labour

From business as usual up to doubled growth, unemployment stays within its historical range. <sub>[section 'What will our economic future look like?']</sub>

Across scenarios, unemployment rises in knowledge work and falls elsewhere. <sub>[section 'Finding 2: Job reallocation']</sub>

*Here the shift is small: few workers need to change occupation, total employment and unemployment barely move, and AI mostly augments tasks.* <sub>[derived, medium confidence]</sub>
> The source ties unemployment to the amount of occupational switching; internet-scale impact implies little switching.

*The source says nothing about hours; we assume they are unchanged.* <sub>[assumed, low confidence]</sub>
> Adds an assumption: the model adjusts through occupations and unemployment, not hours per worker.

| Value | |
| --- | --- |
| employment | *unchanged* |
| unemployment | *unchanged* |
| hours | *unchanged* |
| mode | *mostly-augmentation* |

### wages

In all three scenarios average wages rise, with the rise concentrated outside knowledge work. <sub>[section 'Finding 3: Wages']</sub>

More productive knowledge work raises demand for manual work, such as construction. <sub>[section 'Finding 3: Wages']</sub>

Labour takes 59.4% of GDP and capital 40.6%, up 0.6 points from today. <sub>[section 'Finding 4: Labor vs. capital share']</sub>

*Total labour income is about 0.6% above the no-AI path and capital income about 3% above it.* <sub>[derived, medium confidence]</sub>
> Arithmetic: no-AI GDP is about $33.6T with 60% to labour ($20.1T); here 59.4% of $34.1T is $20.3T, and capital gets $13.8T against $13.4T.

*Because gains tilt toward occupations outside knowledge work, the gap between high and low earners narrows slightly.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that knowledge workers earn more on average than other workers.

| Value | |
| --- | --- |
| median_wage | *rises, slight* |
| wage_inequality | *falls, slight* |
| labour_share | falls, slight · 59.4 % of GDP to labour (about 60% today) |

### gains

The authors find that a larger share of prosperity may go to capital rather than workers. <sub>[section 'Finding 1: GDP growth']</sub>

*Here the tilt is small, so the modest gains are spread broadly: workers outside knowledge work and capital owners each gain a little.* <sub>[derived, medium confidence]</sub>
> Capital's share rises only 0.6 points, so labour and capital incomes both rise slightly.

| Value | |
| --- | --- |
| distribution | *broad* |
| main_winners | *workers outside knowledge work and owners of capital, both slightly* |

### power

*The source says nothing about power. With income shares nearly unchanged, we see no shift in who shapes the state.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that political influence follows economic shares, which barely move here.

| Value | |
| --- | --- |
| state_capture | *none* |

### prices

Today about 60 cents of each dollar goes to workers and 40 to capital; when capital becomes more useful, its price rises. <sub>[section 'Finding 4: Labor vs. capital share']</sub>

*The source gives no consumer prices. With internet-scale change we assume the household basket costs about the same.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that small productivity gains do not shift the basket's price noticeably.

| Value | |
| --- | --- |
| general_prices | *unchanged* |
| scarce | *little changes; capital slightly dearer* |

### public finances

*The model has no public sector. With GDP slightly higher, labour income up a little and unemployment steady, revenue rises slightly and no new pressures appear.* <sub>[assumed, medium confidence]</sub>
> Adds the assumption that tax rates and programmes stay as they are; revenue then tracks the slightly larger tax base.

| Value | |
| --- | --- |
| revenue | *rises, slight* |
| spending_pressure | *unchanged* |
| fiscal_position | *unchanged* |
| fiscal_response | *none-needed* |

### finance

*Financial disruptions are outside the model; with small gains we assume markets stay stable.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that an internet-scale change does not by itself destabilise finance.

| Value | |
| --- | --- |
| stability | *stable* |

### international

The authors aim for AI's benefits to be shared in the US and around the world. <sub>[section 'The future is not predetermined']</sub>

**Undetermined:** Trade, capital flows, migration and other countries are not modelled. (The model covers the US only and says nothing about other countries.)

### to households

*Households feel this economy mainly through pay by occupation and some job switching; capital income is a minor channel.* <sub>[derived, medium confidence]</sub>
> The model's outputs are wages by occupation, reallocation and the labour share; all move little here.

| Value | |
| --- | --- |
| main_channels | *wages by occupation; occupational switching; capital income (minor)* |

## The social contract

### Effort is rewarded

**What.**

Work keeps its place. Jobs change task by task, and AI lets workers accomplish more. <sub>[section 'The economy is made out of tasks']</sub>

*Pay rises a little, a little more outside knowledge work; skills and credentials keep most of their value.* <sub>[derived, medium confidence]</sub>
> Small augmentation-led change leaves existing skills useful while wage gains tilt to other occupations.

**Why.**

*Driven by augmentation, small productivity gains and rising demand for manual work that complements knowledge work.* <sub>[derived, medium confidence]</sub>
> Points to the labour and wage mechanisms.

**Who.**

***Young people entering work:** Entry routes barely change; knowledge-work openings grow a little more slowly.* <sub>[derived, low confidence]</sub>
> Small decline in knowledge-work jobs.

***Mid-career office, knowledge and professional workers:** Pay flat or slightly up; AI helps with tasks rather than replacing them.* <sub>[derived, medium confidence]</sub>
> Wage gains concentrate outside knowledge work.

***Manual, trades, in-person service and care workers:** Pay rises slightly as demand for manual work grows.* <sub>[derived, medium confidence]</sub>
> The source's complementarity mechanism, at modest scale.

***Low-income households and those who rely on benefits:** Working members gain slightly, since many work in in-person jobs.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that low-income workers are concentrated outside knowledge work.

***Older workers and retirees:** Little change; little switching is needed late in careers.* <sub>[derived, low confidence]</sub>
> Low reallocation means few forced mid-life switches.

***Owners of capital, firms and AI:** Their returns come from capital, not effort; see progress.* <sub>[derived, medium confidence]</sub>
> Effort concerns returns to work.

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Mid-career office, knowledge and professional workers*: *unchanged* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *narrows* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### Affordable essentials

**What.**

*The cost of housing, food, energy and care against incomes barely changes.* <sub>[assumed, low confidence]</sub>
> Prices roughly steady and wages slightly up.

**Why.**

*Small productivity gains move neither prices nor incomes much.* <sub>[assumed, low confidence]</sub>
> Points to growth and prices.

**Who.**

***Young people entering work:** No noticeable change.* <sub>[assumed, low confidence]</sub>
> Prices and pay steady.

***Mid-career office, knowledge and professional workers:** No noticeable change; pay roughly flat against steady prices.* <sub>[assumed, low confidence]</sub>
> Flat pay, steady prices.

***Manual, trades, in-person service and care workers:** Slightly easier, as pay rises against steady prices.* <sub>[assumed, low confidence]</sub>
> Wage gain against steady prices.

***Low-income households and those who rely on benefits:** No noticeable change for those on benefits.* <sub>[assumed, low confidence]</sub>
> Benefits unchanged, prices steady.

***Older workers and retirees:** No noticeable change.* <sub>[assumed, low confidence]</sub>
> Prices steady.

***Owners of capital, firms and AI:** No noticeable change.* <sub>[assumed, low confidence]</sub>
> Prices steady.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Mid-career office, knowledge and professional workers*: *unchanged* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### Reliable safety net

**What.**

*The safety net faces no new strain: job losses stay within normal churn and the state's finances are unchanged.* <sub>[derived, medium confidence]</sub>
> Unemployment in its historical range means existing support copes.

**Why.**

*Little occupational switching and steady public finances.* <sub>[derived, medium confidence]</sub>
> Points to labour and public finances.

**Who.**

***Young people entering work:** Unchanged.* <sub>[derived, low confidence]</sub>
> No new strain on support.

***Mid-career office, knowledge and professional workers:** Unchanged; a few more switch occupations and rely on short spells of support.* <sub>[derived, low confidence]</sub>
> Knowledge-work unemployment edges up.

***Manual, trades, in-person service and care workers:** Unchanged; unemployment in their occupations edges down.* <sub>[derived, low confidence]</sub>
> Unemployment falls outside knowledge work.

***Low-income households and those who rely on benefits:** Unchanged.* <sub>[assumed, low confidence]</sub>
> Programmes and finances steady.

***Older workers and retirees:** Unchanged.* <sub>[assumed, low confidence]</sub>
> Programmes and finances steady.

***Owners of capital, firms and AI:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism touches them.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Mid-career office, knowledge and professional workers*: *unchanged* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### Time for what matters

**What.**

In the authors' nurse example, AI frees time for talking with patients. <sub>[section 'The economy is made out of tasks']</sub>

*Hours stay as they are; some workers spend a little more of their working time on the human parts of their jobs.* <sub>[assumed, low confidence]</sub>
> Augmentation shifts time within jobs; hours are assumed unchanged.

**Why.**

*Augmentation automates routine tasks within jobs without changing hours.* <sub>[assumed, low confidence]</sub>
> Points to the labour mechanism.

**Who.**

***Young people entering work:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Mid-career office, knowledge and professional workers:** Unchanged; routine tasks shrink a little.* <sub>[assumed, low confidence]</sub>
> Augmentation of knowledge tasks.

***Manual, trades, in-person service and care workers:** Slightly better: care workers like the nurse spend more time with people.* <sub>[assumed, low confidence]</sub>
> Generalises the source's nurse example to care work.

***Low-income households and those who rely on benefits:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Older workers and retirees:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Owners of capital, firms and AI:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Young people entering work*: *unchanged* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### A say in our future

**What.**

*Nothing in this world changes who has a say. The source is silent, and income shares barely move.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that political voice tracks economic shares.

**Why.**

*No shift in economic power and no policy changes in the model.* <sub>[assumed, low confidence]</sub>
> Points to power and policy.

**Who.**

***Young people entering work:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Mid-career office, knowledge and professional workers:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Manual, trades, in-person service and care workers:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Low-income households and those who rely on benefits:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Older workers and retirees:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Owners of capital, firms and AI:** Unchanged; capital's share rises only 0.6 points.* <sub>[assumed, low confidence]</sub>
> Small shift in income shares.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Mid-career office, knowledge and professional workers*: *unchanged* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### A fair share of progress

**What.**

*AI's gains are small and shared roughly as income is shared today: labour income about 0.6% higher, capital income about 3% higher.* <sub>[derived, medium confidence]</sub>
> Arithmetic from the scenario's GDP and labour-share figures.

**Why.**

*Capital's share edges up as AI makes capital more useful, but only slightly at this scale.* <sub>[derived, medium confidence]</sub>
> Points to the source's capital-price mechanism and the scenario's shares.

**Who.**

***Young people entering work:** Slight gains as consumers and workers.* <sub>[derived, low confidence]</sub>
> Average wages and output rise slightly.

***Mid-career office, knowledge and professional workers:** Little share of the gain; pay roughly flat, though they use AI tools.* <sub>[derived, medium confidence]</sub>
> Gains concentrate outside knowledge work.

***Manual, trades, in-person service and care workers:** Slight gain through higher pay.* <sub>[derived, medium confidence]</sub>
> Wage gains concentrate in their occupations.

***Low-income households and those who rely on benefits:** Slight gain where they work in in-person jobs.* <sub>[assumed, low confidence]</sub>
> Assumes low-income workers are concentrated outside knowledge work.

***Older workers and retirees:** Slight gain through savings, as capital income rises about 3%.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that older households hold more of their wealth in assets.

***Owners of capital, firms and AI:** Slight gain, as capital income rises about 3%.* <sub>[derived, medium confidence]</sub>
> Arithmetic from shares.

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Mid-career office, knowledge and professional workers*: *unchanged* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *unchanged* |
| Young people entering work | *rises, slight* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | *rises, slight* |

## What it depends on

Outcomes depend on what AI can do and how firms and workers adopt it. <sub>[section 'The future is not predetermined']</sub>

Reviewers argue the model may underestimate how far AI could accelerate technological progress itself. <sub>[section 'Disclaimer and thanks to reviewers']</sub>

*This world needs AI capability and adoption to stay at internet scale. Stronger capabilities or wider adoption of knowledge-work automation would tip it toward the substantial scenario.* <sub>[derived, medium confidence]</sub>
> The siblings differ only in capability, autonomy and adoption settings of the same model.

## Other dynamics

The model omits the demand effects of the data centre buildout. <sub>[section 'Disclaimer and thanks to reviewers']</sub>

It does not follow individual workers, so it gives only a coarse picture of displacement costs. <sub>[section 'Disclaimer and thanks to reviewers']</sub>

## Key figures

The US economy produced over $30 trillion in the past year. <sub>[section 'From tasks to the economy']</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| US GDP, past year (today) | over 30 | trillion US$ | 2026 | section 'From tasks to the economy' |
| US GDP in 2030 | 34.1 | trillion US$ at 2025 prices | 2030 | section 'Finding 1: GDP growth' |
| GDP above no-AI path | 1.6 | % | 2030 | section 'Finding 1: GDP growth' |
| Labour share of GDP today | 60 | % | 2026 | section 'Finding 4: Labor vs. capital share' |
| Labour share of GDP | 59.4 | % | 2030 | section 'Finding 4: Labor vs. capital share' |
| Capital share of GDP | 40.6 | % (up 0.6 points) | 2030 | section 'Finding 4: Labor vs. capital share' |
