# Research shortlist: findings that support the case for our services and Posterra

**Approved by the founder 2026-12-07:** R1 to R10 approved; R11 to R13 (Gartner) dropped; page title "What the research says"; citations on all four pages in section 3. Built on branch `bayes-phase5` (`src/content/research.ts`, `/insights/research`). Phase 5 (Insights), brief section 18: verify research claims against credible primary sources, make sure cited links work, and do not publish unsupported conclusions.

**Update 2026-12-07 (founder):** the research page was combined into `/insights`, with the findings at the top and the articles below; `/insights/research` now redirects (301) to `/insights`, and citations link to `/insights#rX`.

**How each finding was checked.** Every figure below was read on the publisher's own page or in the report itself, not in a blog quoting it. "Verified" means the figure and its wording were read at the source on 2026-12-07. "Confirm in browser" means the publisher blocks automated reading: the title and headline figure come from the publisher's own page as shown in search results, and the founder should open the link once before approving.

**How to approve.** For each row, mark Approve, Edit or Drop in the last column. Approved findings go on a new page, `/insights/research` ("What the research says"), and the ones marked for a page also appear there as a single short citation next to the pitch.

## 1. Shortlist

| ID | Source and date | Finding, in our words | Exact figure at the source | Status | Where it would support us | Decision |
|---|---|---|---|---|---|---|
| R1 | MIT NANDA, *The GenAI Divide: State of AI in Business 2025*, July 2025 | Most organizations investing in generative AI see no measurable return; the gap comes from approach (tools that don't learn or fit workflows), not from model quality. | "Despite $30–40 billion in enterprise investment into GenAI … 95% of organizations are getting zero return." Based on 300+ public initiatives, interviews at 52 organizations and 153 senior leaders. | Verified (report PDF). The report calls itself "preliminary findings" and its figures "directionally accurate"; we should say "found" and name the study. The PDF is hosted at mlq.ai, not on an MIT page. | Fractional AI Leadership; the article *How to measure the ROI of an AI project before you build it* || Approved |
| R2 | MIT NANDA, same report | Very few custom enterprise AI tools make it from pilot to production. | "only 5% of custom enterprise AI tools reach production" | Verified, same caveats as R1 | Agentic AI Engineering ("Move prototypes into production") || Approved |
| R3 | MIT NANDA, same report | Employees use AI far beyond what their company has bought: shadow AI is the norm. | "only 40% of companies say they purchased an official LLM subscription, workers from over 90% of the companies we surveyed reported regular use of personal AI tools" | Verified, same caveats as R1 | Why Posterra ("AI is already everywhere"); AI FinOps & Governance || Approved |
| R4 | Microsoft, *2024 Work Trend Index*, 8 May 2024 | Most people who use AI at work bring their own tools. | "78% of AI users are bringing their own AI tools to work (BYOAI)". Survey of 31,000 knowledge workers in 31 markets. | Verified. This is the 2024 report: the 2026 report does not repeat the figure, so we'd date it clearly. | AI FinOps & Governance; Posterra Observe (AI estate) || Approved |
| R5 | Microsoft, *2026 Work Trend Index*, 5 May 2026 | AI agents at work are multiplying fast, and IT now has to manage them like staff: identity, permissions, policy and lifecycle. | Active agents "has grown 15x year over year"; IT should treat "agents as managed entities with identities, permissions, policy enforcement, and lifecycle management". 20,000 AI users, 10 countries. | Verified (report page; the 2026 PDF was too large to read, the web version was read) | Posterra Govern (agent inventory, kill switch); Managed AI Operations || Approved |
| R6 | IBM and Ponemon Institute, *Cost of a Data Breach Report 2026*, 29 July 2026 | AI systems are now a breach target, and most organizations breached through them had no proper access controls on their AI. | "More than 20% of organizations reported a breach targeting AI models or applications"; of those, "92% lacked proper AI access controls"; average breach cost a record USD 4.99 million. 602 organizations, March 2025 to February 2026. | Verified (IBM report page, IBM X-Force article, IBM press release) | AI FinOps & Governance; Posterra Govern (access control, key governance) || Approved |
| R7 | FinOps Foundation, *State of FinOps 2026* | Managing AI spend has become nearly universal for FinOps teams in two years, and AI cost management is the skill teams most want. | "98% of respondents now manage AI spend (up from 63% in 2025 and 31% in 2024)"; "AI cost management is the #1 skillset that teams need to develop". 1,192 respondents, over $83bn in annual cloud spend. | Verified (report site). The report page gives no publication date, so we'd cite it as the 2026 edition. | AI FinOps & Governance; Posterra Optimize || Approved |
| R8 | Stanford HAI, *AI Index Report 2026* | Almost every organization now uses AI somewhere, but agents are still early. | "Organizational AI adoption continued to rise in 2025, up to 88% of surveyed organizations"; generative AI is used in at least one business function at 70%; agent deployment "in the single digits across nearly all business functions". | Verified (Stanford HAI report pages) | Home; Why Posterra; Agentic AI Engineering || Approved |
| R9 | European Commission, EU AI Act and the AI Omnibus (in force 27 July 2026) | The EU AI Act is already in force in stages; the Omnibus moved the high-risk rules back, but the dates are now fixed. | Prohibited practices and AI literacy apply since 2 February 2025; obligations for general-purpose AI models since 2 August 2025; high-risk systems in Annex III from 2 December 2027; high-risk AI in regulated products (Annex I) from 2 August 2028. | Verified (Commission pages). The amending regulation's number and Official Journal date were not readable on EUR-Lex; we don't need them on the site. Stated as facts with dates, not legal advice. | AI FinOps & Governance; Posterra compliance evidence || Approved |
| R10 | NIST, *AI Risk Management Framework* | The US reference framework for managing AI risk is voluntary, organized around Govern, Map, Measure and Manage, and has a profile for generative AI. | AI RMF 1.0 released 26 January 2023, "intended for voluntary use"; Generative AI Profile (NIST AI 600-1) released 26 July 2024; the framework "is being revised as part of the White House AI Action Plan". | Verified (NIST page) | AI FinOps & Governance; Posterra compliance evidence (NIST AI RMF evidence pack) || Approved |
| R11 | Gartner press release, 25 June 2025 | Many agentic AI projects will be cancelled because of cost, unclear value or weak risk controls; pursue agents only where the return is clear. | "Over 40% of agentic AI projects will be canceled by end of 2027" (title); reasons given: escalating costs, unclear business value or inadequate risk controls. | **Confirm in browser** (gartner.com blocks automated reading) | Agentic AI Engineering; Fractional AI Leadership || Dropped (founder) |
| R12 | Gartner press release, 16 September 2026 | AI spending is growing by about half in a single year, which is why its cost needs managing like any other major budget. | "Worldwide AI spending to grow 49.5% in 2026" (title); about USD 2.67 trillion in 2026 per its forecast table. | **Confirm in browser.** The 49.5% is in the title; the USD 2.67 trillion was seen only in a search excerpt. | AI FinOps & Governance; Posterra Optimize || Dropped (founder) |
| R13 | Gartner press release, 30 March 2026 | Observing what language models do is becoming standard for running generative AI safely. | "By 2028, explainable AI will drive LLM observability investments to 50% for secure GenAI deployment" (title), up from 15% today. | **Confirm in browser.** Whether the 50% is a share of deployments or of spending needs reading on the page. | Posterra Observe; Managed AI Operations || Dropped (founder) |

## 2. Checked and left out

| Claim seen in coverage | Why it is not on the list |
|---|---|
| "Shadow AI was involved in 43% of breaches" / "shadow AI adds $670,000 to a breach" (attributed to IBM) | Not on IBM's own 2026 report page, X-Force article or press release. Only in third-party write-ups. |
| McKinsey *The state of AI* 2026 (agent scaling, EBIT impact) | McKinsey's page did not respond on two attempts; I won't cite it from secondhand coverage. Can be added once read at the source. |
| "73% of organizations exceed their AI budgets" (attributed to State of FinOps 2026) | Not in the Foundation's report. |
| "Inference costs fell 280-fold" (attributed to the 2026 AI Index) | From the 2025 edition, which measured to late 2024; not repeated in 2026. |
| "78% bring their own AI" as a 2026 finding | It is from the 2024 Work Trend Index (R4, dated accordingly). |
| Gartner: "40% of organizations will have shadow-AI security incidents by 2030" | Gartner's own release could not be located or read; only press coverage. |

## 3. Proposed page and placements

- **`/insights/research`, "What the research says"**: grouped by theme. Each entry: source and date, one-sentence finding, the figure, why it matters to a business, and a link to the service or Posterra capability that addresses it. Every source link opens the publisher's page in a new tab. "Last reviewed" date at the top.
  1. AI value and getting to production: R1, R2, R8
  2. Shadow AI and agents: R3, R4, R5
  3. Security and regulation: R6, R9, R10
  4. The cost of AI: R7
- **One citation next to the pitch** (a short line with the source linked) on: Why Posterra (R3), AI FinOps & Governance (R7), Agentic AI Engineering (R2), Fractional AI Leadership (R1).
- **Wording rules:** our own words, the exact figure, the publisher and year named in the sentence; no "studies show"; never a figure without its source; no source presented as endorsing us.
- **Keeping it current:** monthly automated check that every cited link still answers (`.github/workflows/bayes-research-links.yml`, `scripts/check-research-links.mjs`); quarterly review of the list (new editions of IBM, FinOps, Stanford, Microsoft reports appear yearly); new findings go to a backlog for approval, never straight onto the site.

## 4. Questions for the founder

1. Approve, edit or drop R1 to R13 (last column).
2. For R11 to R13, open the three Gartner links in a browser and confirm the figure (or tell Claude to drop them).
3. Page title: "What the research says" (recommended), "Research", or another.
4. Placements in section 3: all four, some, or the research page only.

## Sources

- R1–R3: https://mlq.ai/media/quarterly_decks/v0.1_State_of_AI_in_Business_2025_Report.pdf
- R4: https://www.microsoft.com/en-us/worklab/work-trend-index/ai-at-work-is-here-now-comes-the-hard-part
- R5: https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization
- R6: https://www.ibm.com/reports/data-breach ; https://www.ibm.com/think/x-force/2026-cost-of-a-data-breach-ai-adversaries-enterprise-risk ; https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average
- R7: https://data.finops.org/
- R8: https://hai.stanford.edu/ai-index/2026-ai-index-report/economy
- R9: https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai ; https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force
- R10: https://www.nist.gov/itl/ai-risk-management-framework
- R11: https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027
- R12: https://www.gartner.com/en/newsroom/press-releases/2026-09-16-gartner-forecasts-worldwide-ai-spending-to-grow-49-point-5-percent-in-2026
- R13: https://www.gartner.com/en/newsroom/press-releases/2026-03-30-gartner-predicts-by-2028-explainable-ai-will-drive-llm-observability-investments-to-50-percent-for-secure-genai-deployment
