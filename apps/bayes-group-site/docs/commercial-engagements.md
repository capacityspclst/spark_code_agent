# Commercial engagements

> **Approved by the founder 2026-12-04 (decisions D4 and C13 in `website-transformation-plan.md`).** Any change to offerings, durations, deliverables or responsibilities needs approval again.
> The durations, deliverables and customer responsibilities below are commercial commitments (brief section 11). They are shown on `/engagements` as indicative, with "every engagement is scoped with you before it begins". There are no prices, staffing levels, service levels or guaranteed results.

Phase 3 of the website transformation, 2026-12, branch `bayes-transformation`. Content lives in `src/content/engagements.ts`; the service lines are in `service-portfolio.md`.

## 1. Approval table

Ten offerings in three stages. Each card on `/engagements` shows the ideal customer, the problem, deliverables, scope, customer responsibilities, outcome and recommended next step.

| Stage | Offering | Indicative duration | Service line | Next step | Source |
|---|---|---|---|---|---|
| Start | Executive AI Workshop | Half day or full day | Fractional AI Leadership | AI Opportunity Assessment | Brief |
| Start | AI Opportunity Assessment | 1 to 2 weeks | Fractional AI Leadership | AI Strategy Jumpstart | Brief |
| Start | AI Spend & Governance Assessment | 2 to 4 weeks | AI FinOps & Governance | Posterra Implementation | Brief, two merged (see 2) |
| Build | AI Strategy Jumpstart | 2 to 4 weeks | Fractional AI Leadership | Agentic AI Accelerator | Brief + old Jumpstart |
| Build | Agentic AI Accelerator | 4 to 8 weeks | Agentic AI Engineering | Managed AI Engineering | Brief + old Build |
| Build | Private AI Deployment | Scoped with you | Agentic AI Engineering | Managed AI Engineering | Brief |
| Build | Posterra Implementation | Typically 2 to 4 weeks for a first deployment | Posterra Implementation & Support | Managed AI Operations | Brief |
| Run | Fractional Chief AI Officer | Monthly, for an agreed term | Fractional AI Leadership | Talk about fit | Brief |
| Run | Managed AI Operations | Monthly, after setup | AI FinOps & Governance | Talk about fit | Old AI Operations monthly option |
| Run | Managed AI Engineering | Monthly, for an agreed term | Agentic AI Engineering | Talk about fit | Brief + old Partner |
| | Enterprise programs | Scoped and phased with you | All | Talk to us about enterprise | Old Enterprise |

## 2. How the old tiers and the brief were reconciled

| Old (live site) | Old timeline | Now | Change |
|---|---|---|---|
| Jumpstart | 2 to 4 weeks | AI Strategy Jumpstart | Same duration. Readiness work moved to the Opportunity Assessment; the "one quick-win prototype" is now "a first prototype, where it helps the decision". The "90-day roadmap" became "prioritized roadmap". |
| Build | 6 to 12 weeks | Agentic AI Accelerator | **Shortened to 4 to 8 weeks** for one workflow, as the brief proposes; larger multi-system builds are "scoped individually". Please confirm. |
| Partner | Ongoing, monthly | Managed AI Engineering | **Removed "A senior data scientist on call"** (claim C12): a staffing and availability promise. Kept monthly improvements, monitoring, evaluation and quarterly roadmap reviews. |
| Enterprise | Custom scope | Enterprise programs band | **Removed "Priority support"** (C12, an implied service level) and **"Senior, founder-led delivery"** (C11). No "Premium" label. |
| Services: "Typical engagement 2 to 6 weeks" on AI Enablement, Training and Custom Development | | Removed | Durations now live only on engagements, so there is one set of numbers (C13). |
| AI Operations: "2 to 4 weeks to set up, then optional monthly management" | | AI Spend & Governance Assessment (2 to 4 weeks), then Posterra Implementation or Managed AI Operations | Same shape, split into named offerings. |

**Brief offerings merged:** the AI Cost Optimization Assessment and the AI Governance Accelerator became one **AI Spend & Governance Assessment**. The inventory, spend baseline and risk review are the same discovery work, and the brief's AI FinOps & Governance priority treats them as one line. That freed one place for **Managed AI Operations**, the monthly run service the old AI Operations section already offered. The total is still ten.

## 3. What we deliberately do not say

- No prices, day rates or "from" figures.
- No response times, on-call cover, priority queues or service-level agreements. Posterra support is explicitly "not a vendor service-level agreement".
- No guaranteed savings or percentages. Cost work says "we switch only when the answers hold up".
- No certifications or legal outcomes. Compliance evidence "supports an audit; it is not legal advice or a certification".
- No named clients or testimonials.

The acceptance suite `__tests__/acceptance/commercial-pages-2026.test.ts` fails if prices, percentages, guarantees, on-call or priority-support language appear in the commercial content.

## 4. Links that must keep working

`/engagements#jumpstart`, `#build`, `#partner` and `#enterprise` land on their successors through hidden anchors. Every offering also has its own anchor (`/engagements#{id}`), used by the service-line pages, `/services` and `/solutions`.

## 5. Founder decisions (2026-12-04)

1. The ten offerings and the Enterprise band: **approved**.
2. Indicative durations, including the Accelerator at 4 to 8 weeks (was Build, 6 to 12): **approved**.
3. The merged AI Spend & Governance Assessment: **approved**.
4. Removing "senior data scientist on call", "Priority support" and "Senior, founder-led delivery": **approved**.
5. C11: "he leads every engagement personally" **reworded** on Home and About to "he sets the standard every engagement is held to", in case staffing grows.
