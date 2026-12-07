# Service portfolio

> **Approved by the founder 2026-12-04 (decision D4 in `website-transformation-plan.md`).** Changes to lines, scope or order need approval again.
> Service lines, their scope and their order follow the brief, sections 10 to 12. There are no prices, staffing levels, service levels or guaranteed results, and none should be added without founder approval.

Phase 3 of the website transformation, 2026-12, branch `bayes-transformation`. Content lives in `src/content/portfolio.ts`; engagement packages are in `commercial-engagements.md`.

## 1. Structure

The brief asks for four emphasized offerings, not equal prominence for everything (brief section 12). The site therefore has:

- **Four service lines**, each with its own page at `/services/{slug}`, in priority order.
- **Supporting capabilities**, delivered inside the lines and listed on `/services` and on the Agentic AI Engineering page.
- **Training**, kept as its own section (`/training`). Its catalogue is rebuilt in Phase 5 (claim C14).

| Priority | Service line | URL | Replaces | Old anchor kept |
|---|---|---|---|---|
| 1 | Fractional AI Leadership | `/services/fractional-ai-leadership` | AI Enablement | `/services#enablement` |
| 2 | AI FinOps & Governance | `/services/ai-finops-governance` | AI Operations | `/services#ai-operations` |
| 3 | Agentic AI Engineering | `/services/agentic-ai-engineering` | Custom Development | `/services#custom-development` |
| 4 | Posterra Implementation & Support | `/services/posterra-implementation` | new | none |
| | Training: AI Education & Workforce Enablement | `/training` | Training section on `/services` | `/services#training` |

Supporting capabilities: applied data science and machine learning; AI and data platform engineering; LLMOps and MLOps.

The brief's other service families (AI strategy and transformation, applied data science, AI platform engineering, LLMOps) are folded into the four lines rather than marketed separately. AI strategy work sits in Fractional AI Leadership.

## 2. What each line page contains

Every line page follows the same order, matching the brief's per-service requirements (section 10):

1. Hero: eyebrow, title, the problem in one paragraph, **Book a consultation** and **Ways to engage**.
2. **What we hear:** the problem and who it is for.
3. **The work:** six capabilities.
4. **Deliverables and outcomes:** deliverables, outcomes, and situations where the line fits.
5. **Where Posterra fits** (or **About Posterra** on the Posterra line): how the product relates, and when it is not needed.
6. **How to start:** the engagements that deliver this line, with indicative durations.
7. Related services, then the closing consultation band.

## 3. The lines

### Fractional AI Leadership
- **For:** leadership teams that need senior AI judgment before they need a full-time AI executive.
- **The work:** readiness and opportunity assessment; use-case prioritization and business cases; roadmap and operating model; technology and vendor evaluation; governance guidance; delivery oversight.
- **Engagements:** Executive AI Workshop, AI Opportunity Assessment, AI Strategy Jumpstart, Fractional Chief AI Officer.
- **Posterra:** not required. Mentioned as one option when governance needs a control plane.
- **New offering**, priority 1 in the brief; approved 2026-12-04.

### AI FinOps & Governance
- **For:** organizations whose AI spend, tools and agents have grown without an owner.
- **The work:** AI inventory and ownership; spend tracking and chargeback; model cost benchmarking and routing; data-protection policies; risk and compliance readiness; setup or ongoing management.
- **Engagements:** AI Spend & Governance Assessment, Posterra Implementation, Managed AI Operations.
- **Posterra:** the natural platform, but the work also runs on the tools a client already has.
- **Guardrail in the copy:** compliance evidence "supports an audit; it is not legal advice or a certification."

### Agentic AI Engineering
- **For:** teams with a manual workflow worth automating, or a prototype that has not reached production.
- **The work:** AI agents and workflow automation; assistants and copilots over your knowledge; document processing; business system integration; human approval and oversight; evaluation and production readiness. Supporting capabilities are listed on this page.
- **Engagements:** Agentic AI Accelerator, Private AI Deployment, Managed AI Engineering.
- **Evidence:** links to the three past-work systems on Home (claim C16, confirmed 2026-12-04).
- **Posterra:** not required.

### Posterra Implementation & Support
- **For:** IT and platform teams adopting Posterra.
- **The work:** deployment; configuration; integration; dashboards and policies; customization; training and support.
- **Engagements:** Posterra Implementation, Managed AI Operations.
- **Guardrails in the copy:** Posterra is v0.6 and Apache-2.0. Support is "not a vendor service-level agreement". The connectors listed are the ones in the Posterra repository, all tested against real tenants (C15, confirmed 2026-12-04).

## 4. Navigation and conversion paths

- **Header:** Solutions (By problem, Industries), Services (All services, the four lines, Engagements, How we build), Posterra, Training, Insights, About, **Book a consultation**. Industries sits under Solutions so the desktop bar keeps six items.
- **Problem first:** `/solutions` lists eight problems. Each leads to a service, a first engagement and an article to read first.
- **Sector first:** `/industries` covers manufacturing, financial services, professional services, retail and distribution, and small and mid-sized businesses. It shows applications, the services that fit, and links to real past work. There are no client names, case studies or certifications, and no invented scenarios, so no "hypothetical" labels are needed.
- **Contact:** topics follow the lines (Fractional AI Leadership, AI FinOps & Governance, Agentic AI Engineering, Posterra Implementation, Training, Not sure yet). Phase 6 makes the topic follow the link that brought the visitor.

## 5. Decisions and open items

- **D4 approved 2026-12-04:** the four lines, their order and their scope.
- **C11 resolved 2026-12-04:** "he leads every engagement personally" (Home founder section, About) was reworded to "he sets the standard every engagement is held to", so the copy stays true as the team grows. No page promises that the founder personally delivers every engagement.
- **C14:** Training catalogue and durations (Phase 5).
- **C15 confirmed 2026-12-04:** every listed Posterra capability was tested against real tenants or clusters.
