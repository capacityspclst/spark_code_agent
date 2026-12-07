# Posterra product positioning

Phase 4 of the website transformation, 2026-12, branch `bayes-transformation`. Pages: `/posterra`, `/posterra/capabilities`, `/posterra/architecture`. Content: `src/content/posterra.ts`.

Everything the pages state was checked against the Posterra repository (`capacityspclst/posterra`, `main` @ `9f997ff`, version 0.6.0): the README, CHANGELOG, `docs/` and the Helm chart. Claim C15 (the founder confirmed on 2026-12-04 that the listed capabilities were tested against real tenants and clusters) covers the providers, the four business-system connectors, the compliance evidence packs and the three deployment targets.

**Beta labels (2026-12-07, founder):** Posterra marks AI estate, AI usage, AI ledger, Savings, Models and Connections as Beta (Posterra `docs/feature-validation.md`: checks against real provider accounts unfinished). The capabilities page shows "Beta" next to "Available in 0.6.0" for AI estate, AI usage, AI ledger, Savings, Model aliases and Connector Hub, and the maturity note says so. Keep `beta: true` in `src/content/posterra.ts` in step with `betaPages` in Posterra's `portal/src/App.tsx`.

## 1. Positioning

- **Line:** "One control plane for your AI ecosystem." (brief section 13)
- **Supporting statement:** "Build, connect, observe, govern and optimize AI across your organization."
- **One-sentence description:** a locked-down agent builder, one gateway for local and cloud models, and one place to see, price and govern AI, in a single Helm chart on your own infrastructure.
- **Relationship to The Bayes Group:** Posterra is the company's open-source product and its strongest evidence of engineering capability. The company sells services around it (Posterra Implementation & Support, Managed AI Operations), never the software itself. No service requires Posterra.

## 2. Pillars and capabilities

Five pillars in the brief's order. Each capability on `/posterra/capabilities` links to its page in the Posterra docs.

| Pillar | Capabilities shown |
|---|---|
| Build | Posterra Studio, model aliases, approval before publishing, coding tools |
| Connect | AI gateway (local models and 12 cloud providers), Connector Hub, agents from other platforms, only the gateway reaches the models |
| Observe | AI estate, AI usage, AI operations, tracing and alerts, Ask Posterra, My AI |
| Govern | Policies, agent inventory, key governance, access control, compliance evidence, legal discovery |
| Optimize | AI ledger, budgets and forecasts, savings, value, executive report |

## 3. Status labels

The brief asks to distinguish generally available, experimental, preview, roadmap and candidate commercial features.

| Brief label | On the site | Why |
|---|---|---|
| Generally available | **Available in 0.6.0** | Posterra is below 1.0, so "generally available" would overstate it. Every capability shipped in 0.6.0 and is tested. The pages say that a minor release can still change settings or APIs. |
| Experimental, Preview | not used | No shipped feature is marked experimental or preview in the Posterra docs. |
| Roadmap | **Roadmap** | Items from the "Not yet" sections of the Posterra docs that are still open, with no dates: output guardrails, policy bundles from Git, a kill switch reaching imported agents, scheduled estate scans, a browser extension (on hold), cloud billing APIs, cost centres from Workday or the ERP, other currencies, canary routing, a VS Code companion extension. Items those sections list that have since shipped (budgets, seat costs, platform agent sync) are left out. |
| Candidate commercial | **not published** | `docs/enterprise.md` lists candidate paid features under an open-core model that `docs/licensing.md` marks as *Proposed*. Publishing them would announce an unapproved commercial licensing model (brief: do not introduce one). Decision D11 below. |

## 4. Audiences

Business executives, CIOs and CTOs, AI engineering teams, developers, platform engineers, security and governance teams, finance and FinOps teams: one line each on `/posterra`, pointing to the pillar that matters to them.

## 5. Architecture and boundaries

The diagram on `/posterra/architecture` shows people and software that use AI, Posterra's parts (sign-in, Studio, gateway, Connector Hub, governance, observability, cost optimization), local models, cloud model providers, business systems and the customer's operations tools. **AI outside Posterra** (SaaS apps, other gateways, agents on other platforms, cards and expenses) is drawn dashed: it is seen only through connections and imports an administrator sets up.

A table states, for each area, what Posterra sees and what it needs. The page and the overview both say: Posterra does not see or govern AI it is not connected to, and compliance evidence does not make an organization compliant on its own. These sentences meet the brief's rule against implying automatic observation or guaranteed compliance.

## 6. Deployment, integrations, licensing, releases

- **Deployment:** a laptop (k3d), NVIDIA DGX Spark (alone or sharing a vLLM server), and Azure Kubernetes Service or any cluster. One Helm chart, amd64 and arm64.
- **Integrations:** models, business systems, agent platforms, usage and spend sources, observability and alert destinations, coding tools, as listed in the Posterra docs. The entries beyond the C15 list (for example Splunk, Datadog, Dynatrace, SAP Concur, Ramp, Brex, the agent platforms) are shown as "Supported in 0.6.0": claim C20.
- **Licensing:** Apache-2.0 with its patent grant. Third-party components keep their licences; Grafana, Loki and Tempo (AGPL-3.0) run as separate unmodified programs; the commercial parts of LiteLLM and Langfuse are not used; usage reporting of shipped components is turned off. Support from The Bayes Group is a professional service, not a vendor service-level agreement.
- **Releases:** current version 0.6.0 (2026-12-03) with a short history to 0.1.0, linked to the changelog. **The latest published GitHub release is still v0.4.0**; see D12.

## 7. Screenshots

Nine real screens from the Posterra repository (`docs/images`, release 0.6.0), resized to 1300 × 813: Home (hero), AI ledger, Policies, Agents, Savings, AI usage, Compliance, Ask Posterra, My AI. All use Posterra's built-in synthetic sample organization ("Acme"). The Health screen was left out because it shows an infrastructure host name. The gallery opens each image full size in a new tab.

## 8. Conversion paths

Try the live demo, view the source, read the documentation (installation guide), request a guided demo (`/contact`), discuss implementation (`/services/posterra-implementation`), explore ongoing support (`/engagements#managed-ai-operations`). The closing band's button is "Request a demonstration".

## 9. Address change

Posterra moved from `/products` to `/posterra`. `public/_redirects` answers `/products` with a 301; the app also redirects in the browser. Internal links, the sitemap, the structured data (`SoftwareApplication`, now with `softwareVersion`) and the navigation use `/posterra`. Search Console will need the new URLs after launch.

## 10. Decisions and claims for the founder

- **C20.** The wider integration list in section 6: confirm these were tested too, or the page marks the untested ones.
- **D11.** Publish candidate Posterra Enterprise features? Recommended: not until the open-core licensing proposal is decided.
- **D12.** Publish the v0.6.0 GitHub release (signed chart and images) before the website goes live, so the version on the site matches what a visitor can install. Posterra repo action.
