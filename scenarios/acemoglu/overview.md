# The Simple Macroeconomics of AI: workings

*Generated from `overview.json` (schema 0.4.0, written 2026-11-30, methods: reasoning-v1). Do not edit.*

Changes are against: the paper's counterfactual US economy without the current suite of AI advances, ten years on from 2024. Money in: real terms (purchasing power). Plain text is cited, with its locator. *Italic text is inferred*, with the reasoning beneath.

## The source

### reading

Read the full NBER Working Paper 32487 (May 2024), pages 1 to 45, skipping the reference list and appendix. Followed this version throughout. Locators are printed page numbers; the abstract is unpaginated and cited as 'abstract'.

Figures 1 to 3 survive only as axis labels in the text file, so their content is taken from the surrounding text and Table 1, which is legible.

| Value | |
| --- | --- |
| read | full |

### set

A single scenario. The paper lists four possible medium-run macro effects of AI and sets aside the revolutionary one, so there are no siblings. <sub>[p. 42]</sub>

| Value | |
| --- | --- |
| siblings | none |

### framing

A model result: a task-based model fed with published estimates of task exposure and cost savings, used to bound AI's ten-year effects. <sub>[p. 6]</sub>

The author repeatedly warns that the numbers are only suggestive. <sub>[p. 23]</sub>

| Value | |
| --- | --- |
| framing | model-result |

### authors likelihood

The estimates are presented as upper bounds: slow business adoption and J-curve adjustment costs would make the true gains smaller. <sub>[p. 30]</sub>

Of the two TFP estimates, the author judges the one that allows for hard-to-learn tasks the more reasonable. <sub>[p. 33]</sub>

| Value | |
| --- | --- |
| stated | stated |

### geography

The United States, because that is where the evidence is. <sub>[p. 1]</sub>

| Value | |
| --- | --- |
| scope | country |
| place | United States |

## Timeline

### horizon

The paper estimates medium-term effects over about ten years from 2024, comparing the economy with and without AI rather than tracing a path. <sub>[p. 2]</sub>

The capital stock is assumed to adjust fully within the ten years. <sub>[p. 40]</sub>

| Value | |
| --- | --- |
| kind | comparison |
| window | over the next 10 years (from 2024, to about 2034) |
| precision | approximate |

### events

The starting point is ChatGPT's release on 30 November 2022 and its rapid spread. <sub>[p. 1]</sub>

No events are dated inside the window. The paper only notes that gains may follow a J-curve, with a long flat start. <sub>[p. 30]</sub>

## The premise

### summary

Over ten years, AI takes over or speeds up a small share of US tasks, mostly easy-to-learn office work such as drafting, summarising and classifying. Total factor productivity rises by at most 0.53-0.66% and GDP by about 0.9-1.6%. Wages rise a little for every education group, but capital gains more than labour, and low-education women lose slightly. AI also creates new 'bad' tasks, such as manipulative social media and cyber attacks, that add to GDP while lowering welfare. <sub>[p. 5; p. 44]</sub>

### capabilities

AI performs easy-to-learn cognitive tasks: simple writing, translation, classification, customer service and image recognition. <sub>[p. 10]</sub>

In hard tasks with no clear measure of success, such as diagnosis, AI learns from humans and performs about as well as the average human, so savings are small (assumed 7% of labour costs, against 27% in easy tasks). <sub>[p. 16; p. 31]</sub>

About 20% of US labour tasks (by wage bill) are exposed, but only 23% of those can be profitably automated within ten years, so 4.6% of tasks are affected. Revolutionary effects such as AI-driven science are excluded as unlikely within the window. <sub>[p. 25; p. 3]</sub>

Physical work is barely touched: the AI considered is language models and computer vision, and its exposure is negatively associated with exposure to robots and manual routine tasks. <sub>[p. 3]</sub>

| Value | |
| --- | --- |
| cognitive | broad-assistance |
| physical | little |

### adoption

Business adoption is slow: few firms had invested in AI by 2019, many exposed tasks sit in small and medium-sized firms, and monopolised AI tools could slow uptake further. <sub>[p. 30]</sub>

Users need little investment of their own, so the investment response is modest unless it matches earlier automation waves. <sub>[p. 4]</sub>

| Value | |
| --- | --- |
| pace | slow |

### provision

The tech industry steers AI towards automation and monetising personal data through search and social media advertising. <sub>[p. 45]</sub>

*Supply is likely held by a few large providers. The paper treats monopolisation as a possibility, and the five platforms it names earn 1.64% of US GDP.* <sub>[assumed, medium confidence]</sub>
> The paper's monopolisation warning and its focus on a handful of platform firms point to few providers; it never states market structure, so this is assumed.

| Value | |
| --- | --- |
| concentration | *few-providers* |

### policy

*The outcome happens without new policy; governments play no part in the model.* <sub>[derived, high confidence]</sub>
> The estimates take the industry's current direction as given and include no policy change, so the scenario is policy-off by construction.

The author recommends redirecting AI towards new tasks and reliable information for workers, which may need new institutions, policies and regulations. This lies outside the scenario. <sub>[p. 45]</sub>

| Value | |
| --- | --- |
| stance | *off* |

## How the economy works

### growth

TFP rises by at most 0.66% over ten years (about 0.064% a year), or 0.53% once hard tasks are allowed for. <sub>[p. 29; p. 33]</sub>

GDP rises 0.93-1.16% if investment grows in step with TFP, and up to 1.4-1.56% with a large investment boom. <sub>[p. 34; p. 40]</sub>

The extra GDP from investment adds nothing to welfare, because the investment comes out of consumption. <sub>[p. 4]</sub>

Gains show up in easy-to-learn office tasks, where AI brings weaker workers up to expert level and speeds work: 40% faster writing in one experiment. <sub>[p. 17; p. 26]</sub>

| Value | |
| --- | --- |
| gdp | rises, slight · 0.93-1.56 % over 10 years |
| productivity | rises, slight · 0.53-0.66 % TFP over 10 years |

### labour

AI takes over mid-level clerical work, text summary and data classification, and complements workers in other subtasks. For the wage estimates the paper treats all exposure as automation. <sub>[p. 2; p. 37]</sub>

Labour supply is fixed in the model, so total employment and hours do not change; displaced workers move to other tasks, pushing on other groups through 'ripple effects'. <sub>[p. 8; p. 41]</sub>

Exposure is spread evenly: workers without high school have the least, then postgraduates; college and some-college workers have the most. <sub>[p. 38]</sub>

Few new good tasks for workers appear, because the industry is not aiming at them. <sub>[p. 45]</sub>

*Unemployment is not modelled. With fixed labour supply, small displacement spread across groups and slow adoption, any rise is likely slight and temporary.* <sub>[assumed, medium confidence]</sub>
> Only 4.6% of tasks are affected over a decade and every education group's wage rises, which points to reallocation rather than lasting joblessness; assumes frictional unemployment stays small.

| Value | |
| --- | --- |
| employment | unchanged |
| unemployment | *unchanged* |
| hours | unchanged |
| mode | mixed |

### wages

Real wages rise slightly for every education group: 0.77% for the average worker over ten years against GDP's 1.4%. No group suffers substantial losses. <sub>[p. 43; p. 40]</sub>

Task complementarities do little for pay: with the estimated elasticity, they barely raise wages and still cut labour's share. <sub>[p. 13]</sub>

Workers without high school gain most (about 1.3%), but the gap between postgraduates and high school and college graduates widens, and between-group wage dispersion edges up from 0.35 to 0.36. <sub>[p. 38]</sub>

Low-education women see real earnings fall. <sub>[p. 42]</sub>

AI helping low performers does not guarantee less inequality: their tasks get cheaper, high-skill workers move elsewhere, and the skill premium can rise. <sub>[p. 23]</sub>

The capital share of national income rises by about 0.31 percentage points, so labour's share falls. <sub>[p. 40]</sub>

| Value | |
| --- | --- |
| median_wage | rises, slight · 0.77 % real wage, average worker, over 10 years |
| wage_inequality | rises, slight · 0.35 to 0.36 between-group SD of log wages |
| labour_share | falls, slight · -0.31 percentage points (capital share +0.31) |

### gains

Capital gains more than labour; the gap between capital and labour income widens. <sub>[abstract]</sub>

*Workers share a little through small wage rises spread evenly across education groups, with the least-educated gaining most and low-education women losing.* <sub>[derived, medium confidence]</sub>
> Combines the cited wage results: gains are spread, but labour's share falls, so the split is mixed rather than broad or concentrated.

Platforms selling manipulative services gain revenue: social media and digital ad firms already earn about 1.64% of US GDP. <sub>[p. 35; p. 34]</sub>

Other rich countries should see similar effects; developing countries are uncertain. <sub>[p. 1]</sub>

| Value | |
| --- | --- |
| distribution | *mixed* |
| main_winners | Owners of capital; platforms monetising data and attention; workers without high school gain modestly |

### power

The tech industry sets the direction of AI, choosing automation and data monetisation over tools that would raise workers' productivity. <sub>[p. 6]</sub>

*The paper says nothing about AI owners shaping the state. With gains this small, no large shift in political power is implied, so state capture is taken as none.* <sub>[assumed, low confidence]</sub>
> A 1-1.5% GDP gain and a 0.31-point rise in the capital share are too small to remake political power; assumes the state's existing capacity is unchanged, which the paper does not discuss.

| Value | |
| --- | --- |
| state_capture | *none* |

### prices

*AI cuts overall costs by about 14.4% in the affected tasks, so goods using those tasks get slightly cheaper and the household basket falls slightly in price relative to incomes.* <sub>[derived, medium confidence]</sub>
> Cost savings in competitive markets pass to prices; 14.4% savings on 4.6% of tasks lowers average costs by roughly the TFP gain, about 0.5-0.7%.

Labour cost savings average 27%, or 14.4% of total costs once the labour share of 0.535 is applied. <sub>[p. 28]</sub>

*Hard-to-learn services such as diagnosis, care and teaching see little cost saving, so they become relatively dearer.* <sub>[derived, medium confidence]</sub>
> Baumol-style relative price shift: easy tasks get much cheaper while hard ones (the paper's examples include diagnosing, caring and educating) save only about 7% of labour costs.

AI's rising energy needs would add to measured GDP but not to welfare. <sub>[p. 4]</sub>

| Value | |
| --- | --- |
| general_prices | *falls, slight* |
| scarce | *Human judgement in hard-to-learn tasks (care, diagnosis, teaching); attention; energy for AI* |

### public finances

*The paper does not discuss public finances. GDP about 1-1.5% higher lifts revenue slightly; with no mass unemployment and small wage rises, spending pressure does not change and no fiscal response is needed.* <sub>[assumed, medium confidence]</sub>
> Tax receipts move roughly with GDP; benefits demand moves with unemployment and wage losses, which are small here. Assumes current tax and benefit rules are unchanged.

| Value | |
| --- | --- |
| revenue | *rises, slight* |
| spending_pressure | *unchanged* |
| fiscal_position | *unchanged* |
| fiscal_response | *none-needed* |

### finance

*Financial markets are not discussed. A modest investment response and small productivity gains give no reason for a boom or crash, so markets are taken as stable.* <sub>[assumed, low confidence]</sub>
> The model has investment rising roughly in step with modest TFP gains; assumes the gap between hype and these modest gains does not trigger a correction, which the paper does not address.

| Value | |
| --- | --- |
| stability | *stable* |

### international

Trade, capital flows and migration are not discussed. Other industrialised countries see similar small effects; effects on developing countries are left open. <sub>[p. 1]</sub>

### to households

*Households feel this world mainly through small real wage changes that differ by education and gender, slightly cheaper goods, a larger share of income going to owners, and the welfare cost of manipulative AI services.* <sub>[derived, medium confidence]</sub>
> Draws together the cited wage, capital-share and bad-task channels and the inferred price channel; jobs and public services barely move.

| Value | |
| --- | --- |
| main_channels | *Wages (small, uneven rises); capital income; prices of goods; welfare loss from manipulative AI services* |

## The social contract

### Effort is rewarded

**What.**

*Work still pays and jobs remain, but the return to effort barely rises: about 0.8% more in real pay over a decade for the average worker. Some office tasks are taken over and workers shift to others.* <sub>[derived, high confidence]</sub>
> Restates the cited wage and employment results as households would feel them.

Within exposed jobs, AI brings weaker performers up towards experts, and the top performers gain nothing, so experience counts for a little less in easy tasks. <sub>[p. 27]</sub>

**Why.**

*Small productivity gains, an elasticity that limits how much complementarities raise pay, and few new tasks for workers keep wage rises small; even spread of exposure stops them turning sharply unequal.* <sub>[derived, high confidence]</sub>
> Links the cited mechanisms to the return on work.

**Who.**

***Young people entering work:** No age results. Novices are the less expert workers AI helps most in easy tasks, but many starter office tasks are exposed. Probably a slight net gain.* <sub>[assumed, low confidence]</sub>
> Within-task gains go to low performers, often the inexperienced; exposed clerical and drafting tasks are typical first jobs. Assumes these offset.

**Mid-career office, knowledge and professional workers:** College graduates are the most exposed group and gain least in pay, about 0.4%; postgraduates gain about 0.8%. <sub>[p. 38]</sub>

***Manual, trades, in-person service and care workers:** Mostly workers with high school or less, who have low exposure; they gain about 0.8-1.3% in real pay, the most of any group.* <sub>[assumed, medium confidence]</sub>
> Maps Table 1's high-school and less-than-high-school rows to manual and service workers; assumes that mapping.

**Low-income households and those who rely on benefits:** Workers without high school gain about 1.3%, but the low-education women among them lose. <sub>[p. 38]</sub>

***Older workers and retirees:** No age results; older workers likely share the average small rise, with expertise in easy tasks counting for a little less.* <sub>[assumed, low confidence]</sub>
> Exposure is spread across groups and the paper gives no age split; assumes older workers sit near the average.

**Owners of capital, firms and AI:** Gain more than workers as the capital share rises 0.31 points. <sub>[p. 40]</sub>

**Low-education women (high school or less), especially native-born white women:** Real earnings fall slightly; the paper's clearest losers. <sub>[p. 6]</sub>

| | |
| --- | --- |
| Typical household | rises, slight · 0.77 % real wage, average worker |
| Worst off | Low-education women (high school or less), especially native-born white women: falls, slight |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | widens |
| Young people entering work | *rises, slight* |
| Mid-career office, knowledge and professional workers | rises, slight · 0.40 % real wage, bachelor's degree |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | rises, slight · 1.32 % real wage, less than high school |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | rises, slight |
| Low-education women (high school or less), especially native-born white women | falls, slight |

### Affordable essentials

**What.**

*Essentials stay about as affordable as before, a touch more so: goods and office-based services get slightly cheaper while wages rise slightly. Care, health and education, which rest on hard-to-learn tasks, get relatively dearer.* <sub>[derived, medium confidence]</sub>
> Combines the slight fall in the price of AI-touched goods with small real wage gains, and the relative price shift towards hard-task services.

**Why.**

*Cost savings of 14.4% in 4.6% of tasks pass slightly into prices; hard tasks save only 7% of labour costs, so labour-heavy essentials gain least. Housing and energy are not discussed.* <sub>[derived, medium confidence]</sub>
> Points to the price mechanism in the economy section.

**Who.**

***Young people entering work:** Small wage gains and slightly cheaper goods; little change in affordability.* <sub>[assumed, low confidence]</sub>
> Average price and wage effects; no group-specific price effects in the source.

***Mid-career office, knowledge and professional workers:** Smallest wage rise of any education group, so the least improvement in affordability.* <sub>[derived, low confidence]</sub>
> A 0.4% wage gain against a similar price fall for all.

***Manual, trades, in-person service and care workers:** Larger wage gains than average make essentials slightly easier to afford.* <sub>[derived, low confidence]</sub>
> Wage gains of 0.8-1.3% plus slightly cheaper goods.

***Low-income households and those who rely on benefits:** Workers gain slightly; those on benefits gain only from slightly cheaper goods. Care costs, which they rely on, rise relatively.* <sub>[assumed, low confidence]</sub>
> Assumes benefits are unchanged in real terms and that low-income households spend more of their budget on care-type services.

***Older workers and retirees:** Retirees gain from slightly cheaper goods but face relatively dearer health and care.* <sub>[assumed, low confidence]</sub>
> Older households spend more on health and care, the hard-task services that save least; an assumption about spending patterns.

***Owners of capital, firms and AI:** Essentials remain well within reach; higher capital income.* <sub>[derived, medium confidence]</sub>
> Rising capital share.

***Low-education women (high school or less), especially native-born white women:** Falling real earnings make essentials slightly harder to afford.* <sub>[derived, medium confidence]</sub>
> The cited real earnings decline already nets out prices.

| | |
| --- | --- |
| Typical household | *rises, slight* |
| Worst off | *Low-education women (high school or less), especially native-born white women*: *falls, slight* |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | *unchanged* |
| Young people entering work | *rises, slight* |
| Mid-career office, knowledge and professional workers | *rises, slight* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *mixed, slight* |
| Older workers and retirees | *mixed, slight* |
| Owners of capital, firms and AI | *rises, slight* |
| Low-education women (high school or less), especially native-born white women | *falls, slight* |

### Reliable safety net

**What.**

*The safety net is not discussed and barely tested: there is no wave of job loss, and slightly higher revenue keeps it as it is.* <sub>[derived, medium confidence]</sub>
> Follows from unchanged employment and unchanged spending pressure.

**Why.**

*Displacement is small and spread across groups, so claims do not rise, while GDP growth gives slightly more revenue.* <sub>[derived, medium confidence]</sub>
> Points to the labour and public-finance mechanisms.

**Who.**

***Young people entering work:** No change.* <sub>[derived, low confidence]</sub>
> No change in support or in need.

***Mid-career office, knowledge and professional workers:** Most exposed, so most likely to need help moving between tasks, but no new support appears.* <sub>[derived, low confidence]</sub>
> Highest exposure among college groups; no policy change in the scenario.

***Manual, trades, in-person service and care workers:** Little exposure, so little extra need; support unchanged.* <sub>[derived, low confidence]</sub>
> Low exposure among less-educated workers.

***Low-income households and those who rely on benefits:** Benefits unchanged; no new pressure on them.* <sub>[assumed, low confidence]</sub>
> Unchanged fiscal position; assumes no policy change.

***Older workers and retirees:** Pensions unchanged; slightly higher revenue gives a little room.* <sub>[assumed, low confidence]</sub>
> Revenue rises slightly with GDP; assumes pension rules unchanged.

***Owners of capital, firms and AI:** Do not rely on it.* <sub>[derived, medium confidence]</sub>
> Rising capital income.

***Low-education women (high school or less), especially native-born white women:** Falling earnings may push some towards support that has not grown to meet them.* <sub>[assumed, low confidence]</sub>
> Their real earnings fall while the safety net is unchanged; assumes some drop into eligibility.

| | |
| --- | --- |
| Typical household | *unchanged* |
| Worst off | *Low-education women (high school or less), especially native-born white women*: *unchanged* |
| Best off | *Older workers and retirees* |
| Gap | *unchanged* |
| Young people entering work | *unchanged* |
| Mid-career office, knowledge and professional workers | *unchanged* |
| Manual, trades, in-person service and care workers | *unchanged* |
| Low-income households and those who rely on benefits | *unchanged* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |
| Low-education women (high school or less), especially native-born white women | *unchanged* |

### Time for what matters

**What.**

Working hours do not change: time saved on tasks goes into output, not leisure. <sub>[p. 8]</sub>

Free time is partly captured by addictive AI-powered social media that users would rather nobody used. <sub>[p. 5; p. 34]</sub>

**Why.**

*Fixed labour supply keeps hours flat; new 'bad' tasks earn revenue by capturing attention, lowering the value of leisure time.* <sub>[derived, medium confidence]</sub>
> Points to the labour assumption and the bad-task mechanism; treats the welfare loss from social media as a loss in the quality of free time.

**Who.**

**Young people entering work:** The young are most engaged with social media and most affected by others' use, so they lose most free-time quality. <sub>[p. 34]</sub>

***Mid-career office, knowledge and professional workers:** Hours unchanged; faster drafting is absorbed into more output.* <sub>[derived, low confidence]</sub>
> Fixed labour supply.

***Manual, trades, in-person service and care workers:** Hours unchanged; little exposure.* <sub>[derived, low confidence]</sub>
> Fixed labour supply and low exposure.

***Low-income households and those who rely on benefits:** Hours unchanged; exposed to manipulative ads and media like others.* <sub>[assumed, low confidence]</sub>
> No group-specific evidence; assumes average exposure to bad tasks.

***Older workers and retirees:** Less engaged with social media than students, so least affected.* <sub>[assumed, low confidence]</sub>
> The cited study finds students most engaged; assumes older adults use these platforms less.

***Owners of capital, firms and AI:** Unaffected in hours; platform owners profit from captured attention.* <sub>[derived, medium confidence]</sub>
> Bad-task revenue accrues to platforms.

***Low-education women (high school or less), especially native-born white women:** Hours unchanged; no specific evidence.* <sub>[derived, low confidence]</sub>
> Fixed labour supply.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | Young people entering work: *falls, slight* |
| Best off | *Older workers and retirees* |
| Gap | *unchanged* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *falls, slight* |
| Manual, trades, in-person service and care workers | *falls, slight* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *unchanged* |
| Owners of capital, firms and AI | *unchanged* |
| Low-education women (high school or less), especially native-born white women | *falls, slight* |

### A say in our future

**What.**

The information environment worsens: AI powers deepfakes, misleading ads and manipulation, and these could spread further. <sub>[p. 5; p. 35]</sub>

*The direction of AI is set by the industry, not by workers or voters; without new institutions it stays on automation and data monetisation.* <sub>[derived, medium confidence]</sub>
> The paper says the industry's priorities shape AI and that better outcomes may need new institutions; in a policy-off world, households have little say over the technology.

**Why.**

*Manipulative tasks are profitable even when they lower welfare, and the industry prioritises them; nothing in the scenario redirects it.* <sub>[derived, medium confidence]</sub>
> Points to the bad-task and power mechanisms.

**Who.**

***Young people entering work:** Most exposed to AI-powered social media, so most affected by manipulation.* <sub>[assumed, low confidence]</sub>
> Extends the cited finding on students' engagement to the information environment.

***Mid-career office, knowledge and professional workers:** Affected like others; no specific evidence.* <sub>[assumed, low confidence]</sub>
> No group-specific evidence.

***Manual, trades, in-person service and care workers:** Affected like others; the paper's hoped-for tools for electricians and plumbers do not arrive.* <sub>[derived, low confidence]</sub>
> The author's recommended reorientation towards such workers is outside the scenario.

***Low-income households and those who rely on benefits:** Affected like others; no specific evidence.* <sub>[assumed, low confidence]</sub>
> No group-specific evidence.

***Older workers and retirees:** Less engaged with social media, so slightly less affected.* <sub>[assumed, low confidence]</sub>
> Assumes lower platform use by older adults.

***Owners of capital, firms and AI:** Tech firms set AI's direction and profit from manipulation.* <sub>[derived, medium confidence]</sub>
> Industry priorities set the direction of AI.

***Low-education women (high school or less), especially native-born white women:** Affected like others; no specific evidence.* <sub>[assumed, low confidence]</sub>
> No group-specific evidence.

| | |
| --- | --- |
| Typical household | *falls, slight* |
| Worst off | *Young people entering work*: *falls, slight* |
| Best off | *Older workers and retirees* |
| Gap | *unchanged* |
| Young people entering work | *falls, slight* |
| Mid-career office, knowledge and professional workers | *falls, slight* |
| Manual, trades, in-person service and care workers | *falls, slight* |
| Low-income households and those who rely on benefits | *falls, slight* |
| Older workers and retirees | *falls, slight* |
| Owners of capital, firms and AI | *rises, slight* |
| Low-education women (high school or less), especially native-born white women | *falls, slight* |

### A fair share of progress

**What.**

Progress is real but small and tilted to capital: GDP rises more than wages, and welfare gains are smaller than GDP suggests. <sub>[p. 40; p. 35]</sub>

AI does not narrow inequality, contrary to some forecasts. <sub>[p. 42]</sub>

**Why.**

*Automation and complementarities with a low task elasticity shift income to capital; investment raises GDP but not consumption; bad tasks add revenue but cut welfare; and good new tasks that would share gains with workers are not being built.* <sub>[derived, high confidence]</sub>
> Points to the wage, growth and gains mechanisms.

**Who.**

***Young people entering work:** Share in the small average gain and the welfare loss from social media.* <sub>[assumed, low confidence]</sub>
> Average wage gain combined with the bad-task loss concentrated on the young.

***Mid-career office, knowledge and professional workers:** College graduates gain least among workers, about 0.4%.* <sub>[assumed, medium confidence]</sub>
> Table 1's bachelor's row, mapped to professionals.

***Manual, trades, in-person service and care workers:** Gain more than average, about 0.8-1.3%.* <sub>[assumed, medium confidence]</sub>
> Table 1's lower-education rows, mapped to in-person workers.

***Low-income households and those who rely on benefits:** Workers without high school gain about 1.3%; those outside work share only through slightly cheaper goods.* <sub>[derived, medium confidence]</sub>
> Cited wage gain plus the inferred price effect.

***Older workers and retirees:** Retirees with savings gain from the higher capital share; others share only through prices.* <sub>[assumed, low confidence]</sub>
> Assumes older households hold more capital assets.

**Owners of capital, firms and AI:** Capture the largest share as the capital share rises. <sub>[p. 6]</sub>

**Low-education women (high school or less), especially native-born white women:** Left out: real earnings fall. <sub>[p. 42]</sub>

| | |
| --- | --- |
| Typical household | rises, slight |
| Worst off | Low-education women (high school or less), especially native-born white women: falls, slight |
| Best off | *Manual, trades, in-person service and care workers* |
| Gap | widens |
| Young people entering work | *rises, slight* |
| Mid-career office, knowledge and professional workers | *rises, slight* |
| Manual, trades, in-person service and care workers | *rises, slight* |
| Low-income households and those who rely on benefits | *rises, slight* |
| Older workers and retirees | *rises, slight* |
| Owners of capital, firms and AI | *rises, moderate* |
| Low-education women (high school or less), especially native-born white women | falls, slight |

## What it depends on

The result rests on AI's effects working through task-level cost savings; then Hulten's theorem caps the gains at the share of tasks affected times the average saving. <sub>[abstract; p. 3]</sub>

Only a larger share of affected tasks would change the numbers much; even fast falls in compute costs lift TFP only to about 0.9%. <sub>[p. 29]</sub>

Better wage, inequality and productivity outcomes would need AI to create new tasks for middle- and low-pay workers. <sub>[p. 6]</sub>

Much larger gains would require a fundamental reorientation of the industry, perhaps a change in model architecture. <sub>[p. 45]</sub>

A revolutionary AI that transforms science or approaches AGI is excluded; if it came, this scenario would not hold. <sub>[p. 42]</sub>

The wage results borrow ripple effects estimated for earlier automation, which may not carry over to AI. <sub>[p. 36]</sub>

## Other dynamics

New bad tasks (social media, digital ads, IT attack and defence) could add 2% to GDP while cutting welfare by 0.72%. <sub>[p. 5]</sub>

*The source contradicts itself on size: p. 35 gives the welfare loss as 0.072% of GDP, while the abstract, p. 5 and p. 44 give 0.72%. The arithmetic shown (2% times 0.36) gives 0.72%, so p. 35 looks like a typo.* <sub>[derived, high confidence]</sub>
> Checks the paper's own calculation against its two stated results.

The author sees much bigger gains from AI that gives reliable information to electricians, plumbers, nurses, teachers and clerical workers, but this is not where the industry is heading. <sub>[p. 44]</sub>

Rising energy use by AI would count in GDP without adding to welfare. <sub>[p. 4]</sub>

## Key figures

The paper's headline estimates, all over ten years against a no-AI baseline. <sub>[p. 4]</sub>

| Figure | Value | Unit | Year | Locator |
| --- | --- | --- | --- | --- |
| Share of US labour tasks (wage-bill weighted) exposed to AI | 20 | % | 2019-2022 | p. 4 |
| Share of exposed tasks profitably automatable within 10 years | 23 | % | 2034 | p. 25 |
| GDP share of tasks impacted by AI within 10 years | 4.6 | % | 2034 | p. 25 |
| Average labour cost savings in affected tasks | 27 | % | 2023 | p. 28 |
| Average overall cost savings in affected tasks | 14.4 | % | 2023 | p. 28 |
| Labour cost savings assumed for hard tasks | 7 | % | 2034 | p. 31 |
| Share of exposed tasks that are easy to learn | 72.6 | % | 2024 | p. 33 |
| TFP gain over 10 years, upper bound | 0.66 | % | 2034 | p. 29 |
| Annual TFP growth increase | 0.064 | percentage points a year | 2024-2034 | p. 29 |
| TFP gain over 10 years, allowing for hard tasks | 0.53 | % | 2034 | p. 33 |
| TFP gain including Peng et al. estimates | 0.89 | % | 2034 | p. 29 |
| GDP gain over 10 years, modest investment | 0.93-1.16 | % | 2034 | p. 34 |
| GDP gain over 10 years, large investment boom | 1.4-1.56 | % | 2034 | p. 40 |
| Rise in capital share of national income | 0.31 | percentage points | 2034 | p. 40 |
| Real wage change, average worker (easy/hard exposure) | 0.77 | % | 2034 | p. 39, Table 1 |
| Real wage change, less than high school | 1.32 | % | 2034 | p. 39, Table 1 |
| Real wage change, high school | 0.79 | % | 2034 | p. 39, Table 1 |
| Real wage change, some college | 1.12 | % | 2034 | p. 39, Table 1 |
| Real wage change, bachelor's degree | 0.4 | % | 2034 | p. 39, Table 1 |
| Real wage change, postgraduate | 0.81 | % | 2034 | p. 39, Table 1 |
| Between-group SD of log wages | 0.35 to 0.36 | log points | 2034 | p. 38 |
| Apparent GDP from new bad tasks | 2 | % of US GDP | 2022 | p. 35 |
| Welfare loss from new bad tasks | -0.72 (p. 35 says 0.072) | % consumption-equivalent | 2022 | p. 5; p. 35; p. 44 |
| US businesses with any AI investment | <1.5 | % | 2019 | p. 30 |
