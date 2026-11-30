# Substantial: workings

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
| siblings | anthropic-modest and anthropic-extreme: three settings of one task-based model of the US economy, spanning modest, substantial and extreme impact |

### framing

The authors present a model of how AI might affect US jobs, growth and unemployment. <sub>[section 'What will our economic future look like?']</sub>

They ask readers to treat it as a thinking tool, not a forecast. <sub>[section 'Disclaimer and thanks to reviewers']</sub>

| Value | |
| --- | --- |
| framing | model-result |

### authors likelihood

The typical respondent to the authors' survey of over 10,000 Americans expects outcomes close to this scenario: GDP 10% higher by 2030 and unemployment around 5%. <sub>[section 'People’s expectations']</sub>

*The authors themselves give no probability for any scenario.* <sub>[derived, high confidence]</sub>
> The text reports survey and reviewer views but nowhere states the authors' own odds.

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

## The premise

### summary

AI has a bigger impact than the internet or the railroad. <sub>[section 'There are many possible futures']</sub>

The economy grows at twice its normal rate. <sub>[section 'There are many possible futures']</sub>

Knowledge workers' wages do not rise, but other workers gain. <sub>[section 'There are many possible futures']</sub>

### capabilities

By 2030 AI can do half of all knowledge work, most of it autonomously. <sub>[section 'There are many possible futures']</sub>

No scenario includes hyper-capable robots. <sub>[section 'The future is not predetermined']</sub>

*Half of knowledge work is broad capability but short of most cognitive work.* <sub>[derived, medium confidence]</sub>
> Maps 'half of all knowledge work' onto the schema's scale.

| Value | |
| --- | --- |
| cognitive | *broad-assistance* |
| physical | little |

### adoption

AI is not adopted for all it can do: most knowledge-work tasks are still done without it. <sub>[section 'There are many possible futures']</sub>

*Adoption lags capability, so take-up is gradual rather than fast.* <sub>[derived, medium confidence]</sub>
> Capability for half of knowledge work but use in a minority of tasks implies adoption is the binding constraint.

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

US GDP in 2030 is $36.3 trillion, 8.3% above the no-AI path. <sub>[section 'Finding 1: GDP growth']</sub>

GDP is measured at 2025 prices. <sub>[section 'Finding 1: GDP growth']</sub>

*Productivity rises strongly in knowledge work, where AI does a growing share of tasks, and the extra output raises demand for complementary manual work.* <sub>[derived, medium confidence]</sub>
> With employment roughly steady, 8.3% more output is mostly productivity, sourced in automated and augmented knowledge tasks.

| Value | |
| --- | --- |
| gdp | rises, large · +8.3 % above no-AI GDP |
| productivity | *rises, large* |

### labour

From business as usual up to doubled growth, unemployment stays within its historical range. <sub>[section 'What will our economic future look like?']</sub>

Knowledge workers face substantial automation and displacement. <sub>[section 'Finding 2: Job reallocation']</sub>

Coders and call-centre agents may have to move to jobs like electrician and nurse. <sub>[section 'Finding 2: Job reallocation']</sub>

Changing occupation is hard and slow, so more switching means more people between jobs. <sub>[section 'Finding 2: Job reallocation']</sub>

*Unemployment rises slightly, within its historical range, and employment dips slightly as workers sit between occupations. AI both replaces and augments tasks.* <sub>[derived, medium confidence]</sub>
> Displacement plus slow switching raise frictional unemployment, bounded by the framing statement; half of knowledge work done mostly autonomously means both replacement and augmentation.

*The source says nothing about hours; we assume they are unchanged.* <sub>[assumed, low confidence]</sub>
> Adds an assumption: the model adjusts through occupations and unemployment, not hours per worker.

| Value | |
| --- | --- |
| employment | *falls, slight* |
| unemployment | *rises, slight* |
| hours | *unchanged* |
| mode | *mixed* |

### wages

In all three scenarios average wages rise, with the rise concentrated outside knowledge work. <sub>[section 'Finding 3: Wages']</sub>

More productive knowledge work raises demand for manual work, such as construction. <sub>[section 'Finding 3: Wages']</sub>

Knowledge workers' wages are essentially flat. <sub>[section 'Finding 3: Wages']</sub>

Labour takes 56.1% of GDP and capital 43.9%, up 3.9 points from today. <sub>[section 'Finding 4: Labor vs. capital share']</sub>

*Total labour income is about 1.3% above the no-AI path, while capital income is about 19% above it.* <sub>[derived, medium confidence]</sub>
> Arithmetic: no-AI GDP is about $33.5T with 60% to labour ($20.1T); here 56.1% of $36.3T is $20.4T, and capital gets $15.9T against $13.4T.

*With knowledge workers flat and others gaining, the gap between high and low earners narrows slightly.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that knowledge workers earn more on average than other workers.

| Value | |
| --- | --- |
| median_wage | *rises, slight* |
| wage_inequality | *falls, slight* |
| labour_share | falls, moderate · 56.1 % of GDP to labour (about 60% today) |

### gains

The labour share falls noticeably in this scenario and the capital share rises. <sub>[section 'Finding 4: Labor vs. capital share']</sub>

*Capital owners take most of the gain; workers outside knowledge work gain through pay; knowledge workers gain little.* <sub>[derived, medium confidence]</sub>
> Capital income rises about 19% against labour income's 1.3%, and within labour the gain goes to non-knowledge occupations.

| Value | |
| --- | --- |
| distribution | *mixed* |
| main_winners | *owners of capital; workers outside knowledge work* |

### power

*The source says nothing about power. A 3.9-point shift to capital is noticeable but not enough, on its own, for AI owners to reshape the state.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that political influence follows economic shares, and that a shift of this size does not amount to capture.

| Value | |
| --- | --- |
| state_capture | *none* |

### prices

Today about 60 cents of each dollar goes to workers and 40 to capital; when capital becomes more useful, its price rises. <sub>[section 'Finding 4: Labor vs. capital share']</sub>

*The source gives no consumer prices. We infer knowledge-intensive services get cheaper while labour-intensive in-person services (care, construction) get dearer as their wages rise; the typical basket gets slightly cheaper.* <sub>[assumed, low confidence]</sub>
> Productivity lowers costs where AI does the work; rising in-person wages raise costs where it cannot (Baumol). The net sign for the basket is our assumption.

| Value | |
| --- | --- |
| general_prices | *falls, slight* |
| scarce | *capital; in-person labour such as construction and care* |

### public finances

*The model has no public sector. With GDP 8.3% higher and capital income up sharply, revenue rises moderately; slightly higher unemployment adds a little spending pressure. Finances strengthen without new action.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that tax rates and programmes stay as they are, so revenue grows with a tax base that shifts toward capital income.

| Value | |
| --- | --- |
| revenue | *rises, moderate* |
| spending_pressure | *rises, slight* |
| fiscal_position | *stronger* |
| fiscal_response | *none-needed* |

### finance

*Financial disruptions are outside the model; we assume markets stay broadly stable as capital's rising return is priced in.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that a steady boom of this size does not destabilise finance.

| Value | |
| --- | --- |
| stability | *stable* |

### international

The authors aim for AI's benefits to be shared in the US and around the world. <sub>[section 'The future is not predetermined']</sub>

**Undetermined:** Trade, capital flows, migration and other countries are not modelled. (The model covers the US only and says nothing about other countries.)

### to households

*Households feel this economy through pay by occupation, forced occupational switching for knowledge workers, and capital income for those who own assets.* <sub>[derived, medium confidence]</sub>
> These are the model's moving parts: occupational wages, reallocation and the labour share.

| Value | |
| --- | --- |
| main_channels | *wages by occupation; occupational switching and spells between jobs; capital income* |

## The social contract

### Effort is rewarded

**What.**

Effort still pays, but where it pays shifts: knowledge workers' wages stall while other workers gain. <sub>[section 'Finding 3: Wages']</sub>

*Some knowledge workers must retrain for trades or care, which is slow and uncertain; credentials for knowledge work lose some of their payoff.* <sub>[derived, medium confidence]</sub>
> Displacement and slow switching reduce returns to knowledge-work credentials.

**Why.**

*Automation of knowledge tasks lowers demand for knowledge workers, while their productivity raises demand for complementary manual work.* <sub>[derived, high confidence]</sub>
> Points to the source's labour and wage mechanisms.

**Who.**

***Young people entering work:** Fewer knowledge-work openings, but rising pay in trades and care; with no sunk career, they can choose the growing occupations.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that new entrants face lower switching costs than mid-career workers.

***Mid-career office, knowledge and professional workers:** Pay flat; some displaced and forced into slow, costly switches.* <sub>[derived, medium confidence]</sub>
> Flat knowledge-work wages plus displacement.

***Manual, trades, in-person service and care workers:** Pay rises as demand grows for electricians, nurses and construction workers.* <sub>[derived, medium confidence]</sub>
> The source's complementarity mechanism.

***Low-income households and those who rely on benefits:** Working members gain slightly, since many work in in-person jobs.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that low-income workers are concentrated outside knowledge work.

***Older workers and retirees:** Older knowledge workers find switching hardest; retirees are unaffected.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that retraining is costlier late in a career.

***Owners of capital, firms and AI:** Their returns come from capital, not effort; see progress.* <sub>[derived, medium confidence]</sub>
> Effort concerns returns to work.

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, slight* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *narrows* |
| Young people entering work | *mixed, slight* |
| Mid-career office, knowledge and professional workers | *falls, slight* |
| Manual, trades, in-person service and care workers | *rises, moderate* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *unchanged* |

### Affordable essentials

**What.**

*Essentials stay within reach for most: average pay rises and knowledge-intensive services get cheaper, but care and building costs rise with in-person wages.* <sub>[assumed, low confidence]</sub>
> Combines rising average wages with our price inference.

**Why.**

*AI cheapens what it can do; rising in-person wages raise the cost of what it cannot.* <sub>[assumed, low confidence]</sub>
> Points to prices and wages.

**Who.**

***Young people entering work:** Little net change.* <sub>[assumed, low confidence]</sub>
> Mixed pay prospects against slightly cheaper basket.

***Mid-career office, knowledge and professional workers:** Slightly harder for those displaced; flat pay meets rising care and housing costs.* <sub>[assumed, low confidence]</sub>
> Flat wages and spells between jobs against dearer labour-intensive essentials.

***Manual, trades, in-person service and care workers:** Slightly easier: their pay rises faster than the costs their wages push up.* <sub>[assumed, low confidence]</sub>
> Wage gains exceed their own effect on prices.

***Low-income households and those who rely on benefits:** Mixed: workers gain, but those on benefits face dearer care.* <sub>[assumed, low confidence]</sub>
> Benefits unchanged while labour-intensive services cost more.

***Older workers and retirees:** Slightly harder for retirees who buy care, whose cost tracks in-person wages.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that older households spend more on care.

***Owners of capital, firms and AI:** Slightly easier, as capital income rises.* <sub>[derived, medium confidence]</sub>
> Capital income up about 19%.

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, slight* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *falls, slight* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *mixed, slight* |
| Older workers and retirees | *falls, slight* |
| Owners of capital, firms and AI | *rises, slight* |

### Reliable safety net

**What.**

*More people are between jobs for longer, but unemployment stays within its historical range, so existing support copes with slightly more claims.* <sub>[derived, medium confidence]</sub>
> Frictional unemployment rises within normal bounds; finances are stronger.

Switching occupation means learning new skills, which retraining support would need to cover. <sub>[section 'Finding 2: Job reallocation']</sub>

**Why.**

*Displacement in knowledge work plus slow switching raise claims, while a growing tax base keeps support funded.* <sub>[assumed, low confidence]</sub>
> Points to labour and public finances.

**Who.**

***Young people entering work:** Unchanged; they have little claim history but also little to switch from.* <sub>[assumed, low confidence]</sub>
> Displacement falls on existing knowledge workers.

***Mid-career office, knowledge and professional workers:** Less secure: more spells of unemployment and costly retraining.* <sub>[derived, medium confidence]</sub>
> Displacement and slow switching.

***Manual, trades, in-person service and care workers:** Slightly more secure as unemployment in their occupations falls.* <sub>[derived, medium confidence]</sub>
> Rising demand for their work.

***Low-income households and those who rely on benefits:** Unchanged; programmes keep their funding.* <sub>[assumed, low confidence]</sub>
> Stronger public finances.

***Older workers and retirees:** Slightly less secure for older displaced knowledge workers, who take longest to re-employ.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that re-employment is slower late in a career.

***Owners of capital, firms and AI:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism touches them.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Mid-career office, knowledge and professional workers*: *falls, slight* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *falls, slight* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *falls, slight* |
| Owners of capital, firms and AI | *unchanged* |

### Time for what matters

**What.**

In the authors' nurse example, AI frees time for talking with patients. <sub>[section 'The economy is made out of tasks']</sub>

*Hours stay as they are for most; the change is more involuntary time between jobs for displaced knowledge workers.* <sub>[assumed, low confidence]</sub>
> Hours are assumed unchanged; displacement adds unemployment spells.

**Why.**

*Displacement and slow switching, not shorter hours, are how this economy changes time.* <sub>[assumed, low confidence]</sub>
> Points to labour.

**Who.**

***Young people entering work:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Mid-career office, knowledge and professional workers:** Mixed: routine tasks shrink, but some face anxious, unwanted time out of work and retraining.* <sub>[assumed, low confidence]</sub>
> Augmentation for some, displacement for others.

***Manual, trades, in-person service and care workers:** Unchanged hours; care workers like the nurse spend more time with people.* <sub>[assumed, low confidence]</sub>
> Generalises the nurse example.

***Low-income households and those who rely on benefits:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Older workers and retirees:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

***Owners of capital, firms and AI:** Unchanged.* <sub>[assumed, low confidence]</sub>
> No mechanism.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Mid-career office, knowledge and professional workers*: *mixed, slight* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *mixed, slight* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |

### A say in our future

**What.**

*The source is silent on voice. We see little change: institutions are untouched in the model, and owners' income share rises noticeably but not decisively.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that political voice tracks economic shares only weakly at this scale.

**Why.**

*A moderate shift of income to capital, with no policy or institutional change in the model.* <sub>[assumed, low confidence]</sub>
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

***Owners of capital, firms and AI:** Slightly more influence as their income share rises 3.9 points.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that income share brings political influence.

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
| Owners of capital, firms and AI | *rises, slight* |

### A fair share of progress

**What.**

In the more transformative scenarios, knowledge workers' wages stagnate or decline as unemployment worsens. <sub>[section 'Finding 4: Labor vs. capital share']</sub>

*Labour income rises about 1.3% against capital income's 19%, so households share in progress mainly in proportion to the assets they own.* <sub>[derived, medium confidence]</sub>
> Arithmetic from GDP and shares.

**Why.**

*AI makes capital more useful, raising its price and share, while knowledge workers' pay stalls.* <sub>[derived, high confidence]</sub>
> Points to the source's capital-price mechanism.

**Who.**

***Young people entering work:** Slight gains through rising pay in growing occupations and cheaper services; few assets.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that young people hold few assets.

***Mid-career office, knowledge and professional workers:** Little share: pay flat, though they benefit as consumers and through any savings.* <sub>[derived, medium confidence]</sub>
> Flat knowledge-work wages.

***Manual, trades, in-person service and care workers:** Clear gain through higher pay.* <sub>[derived, medium confidence]</sub>
> Wage gains concentrate outside knowledge work.

***Low-income households and those who rely on benefits:** Slight gain where they work in in-person jobs.* <sub>[assumed, low confidence]</sub>
> Assumes low-income workers are concentrated outside knowledge work.

***Older workers and retirees:** Gain through savings and pensions as capital income rises about 19%.* <sub>[assumed, low confidence]</sub>
> Adds the assumption that older households hold more of their wealth in assets.

***Owners of capital, firms and AI:** Largest gain: capital income about 19% above the no-AI path.* <sub>[derived, medium confidence]</sub>
> Arithmetic from shares.

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Mid-career office, knowledge and professional workers*: *unchanged* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *widens* |
| Young people entering work | *rises, slight* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *rises, moderate* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *rises, moderate* |
| Owners of capital, firms and AI | *rises, large* |

## What it depends on

Outcomes depend on what AI can do and how firms and workers adopt it. <sub>[section 'The future is not predetermined']</sub>

The extreme sibling would need recursively self-improving AI adopted quickly for knowledge work. <sub>[section 'There are many possible futures']</sub>

Some reviewers question whether AI-exposed occupations will shrink at all rather than grow. <sub>[section 'Disclaimer and thanks to reviewers']</sub>

*This world rests on adoption lagging capability. Faster adoption, or self-improving AI, tips it toward the extreme scenario; weaker capability toward the modest one.* <sub>[derived, medium confidence]</sub>
> The siblings differ in capability, autonomy and adoption settings of the same model.

## Other dynamics

The model omits the demand effects of the data centre buildout. <sub>[section 'Disclaimer and thanks to reviewers']</sub>

It does not follow individual workers, so it gives only a coarse picture of displacement costs. <sub>[section 'Disclaimer and thanks to reviewers']</sub>

## Key figures

The US economy produced over $30 trillion in the past year. <sub>[section 'From tasks to the economy']</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| US GDP, past year (today) | over 30 | trillion US$ | 2026 | section 'From tasks to the economy' |
| Share of knowledge work AI can do | 50 | % | 2030 | section 'There are many possible futures' |
| Growth rate relative to normal | 2 | times | 2030 | section 'There are many possible futures' |
| US GDP in 2030 | 36.3 | trillion US$ at 2025 prices | 2030 | section 'Finding 1: GDP growth' |
| GDP above no-AI path | 8.3 | % | 2030 | section 'Finding 1: GDP growth' |
| Labour share of GDP today | 60 | % | 2026 | section 'Finding 4: Labor vs. capital share' |
| Labour share of GDP | 56.1 | % | 2030 | section 'Finding 4: Labor vs. capital share' |
| Capital share of GDP | 43.9 | % (up 3.9 points) | 2030 | section 'Finding 4: Labor vs. capital share' |
| Survey: typical respondent's implied GDP above no-AI path | 10 | % | 2030 | section 'People’s expectations' |
| Survey: typical respondent's implied unemployment rate | around 5 | % | 2030 | section 'People’s expectations' |
