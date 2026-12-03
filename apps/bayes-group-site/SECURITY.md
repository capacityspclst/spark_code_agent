# Security assurance: bayes-group-site

Pipeline run `20261203-133459-e358`, 2026-12-03. Generated from the run's recorded results.

## Verdict

No critical or high security findings remain open, and every blocking scanner check passed.
The run was approved after 5 round(s).

## What was checked

- **Semgrep** (1.178.0, 1409 vendored rules: security-audit, OWASP Top 10, secrets, injection, XSS, JWT, insecure transport, language packs). Static analysis of the code.
- **Trivy** (Version: 0.74.0, vulnerability DB 2026-12-03). Known-vulnerable dependencies in lockfiles, committed secrets, and Terraform/Docker/Kubernetes misconfigurations.
- **Suppression check.** `nosemgrep`, `trivy:ignore` and scanner ignore files are rejected.
- **Security review** by an AI reviewer each round once tests and scanners passed, against a fixed severity rubric, tracking every finding to fixed or open.
- **Isolation.** All generated code, tests and scanners ran in a sandbox container with no secrets.

Blocking rules: any secret; high/critical dependency vulnerabilities with a fix available; high/critical misconfigurations; Semgrep errors; critical/high review findings.

## Scanner results (final round)

- scanner suppressions: **pass**
- semgrep (security errors): **pass**
- trivy secrets: **pass**
- trivy dependency vulnerabilities (high/critical, fixable): **pass**
- trivy misconfigurations (high/critical): **pass**
- trivy dependency vulnerabilities (other): **warnings**
  - `package-lock.json: react-router 6.30.6 CVE-2026-139998 HIGH fixed in 7.18.3, 8.3.1: React Router: Polynomial-time ReDoS in matchPath and matchRoutes trailing-slash handling [no fixed release fits its `
  - `package-lock.json: react-router 6.30.6 CVE-2026-139997 MEDIUM fixed in 7.18.3, 8.3.1: React Router: Open redirect via tab character in redirect() paths — bypass of the CVE-2026-53669 / CVE-2026-40181 `
  - `package-lock.json: react-router 6.30.6 CVE-2026-53666 MEDIUM fixed in 7.18.0: react-router: React Router: Information disclosure via client-side constructor execution [no fixed release fits its users `
  - `package-lock.json: react-router 6.30.6 CVE-2026-53669 MEDIUM fixed in 7.18.0: react-router: React Router: Open Redirect vulnerability via backslashes in navigation components [no fixed release fits it`

## Review findings

| ID | Severity | Fixed in | Status | Found in round | File | Issue |
|---|---|---|---|---|---|---|
| js-dependency-vulnerability-react-router | medium | code | open | 5 | `package-lock.json` | react‑router 6.30.6 is vulnerable to CVE‑2026‑53666 (information disclosure) and CVE‑2026‑53669 (open redirect) as reported by the scanner. The site is a static SPA; a malicious link could cause an open redirect to an ex |
| hardcoded-image-paths | low | code | open | 5 | `src/pages/ServicesPage.tsx` | New image paths are hard‑coded to `/images/posterra‑ai‑ledger‑2026‑12.png`. These files are part of the static assets and cannot be overridden by user input, so no injection risk. However, hard‑coding paths can lead to b |
| mail-to-subject-injection | low | code | open | 5 | `src/lib/contactForm.ts` | The new topic "AI Operations" is added to HELP_OPTIONS. The mailto link is built by concatenating the selected topic into the subject line. If the topic string ever contains characters that are not URL‑encoded, it could  |
| missing-security-headers-deployment | low | deployment | open | 5 | `DEPLOYMENT.md` | DEPLOYMENT.md does not guarantee that the required security response headers (Content‑Security‑Policy, X‑Content‑Type‑Options, Referrer‑Policy, Strict‑Transport‑Security) are enforced on the production host. The static s |

## Required before go-live (hosting and infrastructure)

These can't be fixed in the app's code; configure them where the app is deployed. DEPLOYMENT.md shows how for the recommended hosts.

- [ ] **low** missing-security-headers-deployment: DEPLOYMENT.md does not guarantee that the required security response headers (Content‑Security‑Policy, X‑Content‑Type‑Options, Referrer‑Policy, Strict‑Transport‑Security) are enforced on the production host. The static site relies on the host to set these headers. How: Update DEPLOYMENT.md to explicitly state that the hosting environment must configure the listed security headers, and ensure the CI/CD pipeline verifies their presence.

## Residual risk in the code (accepted, open)

- **medium** js-dependency-vulnerability-react-router: react‑router 6.30.6 is vulnerable to CVE‑2026‑53666 (information disclosure) and CVE‑2026‑53669 (open redirect) as reported by the scanner. The site is a static SPA; a malicious link could cause an open redirect to an external site, enabling phishing. The information‑disclosure issue could leak internal navigation data. Recommended fix: Upgrade react‑router and react‑router‑dom to a version >=7.18.0 (or any version where the CVEs are fixed) when compatible with the codebase, or apply an upstream patch/backport. Until upgraded, limit any external redirects and validate navigation paths.
- **low** hardcoded-image-paths: New image paths are hard‑coded to `/images/posterra‑ai‑ledger‑2026‑12.png`. These files are part of the static assets and cannot be overridden by user input, so no injection risk. However, hard‑coding paths can lead to broken links if assets are moved; consider using a central asset map. Recommended fix: Store image paths in a constant or content file and reference that constant to keep image locations in one place.
- **low** mail-to-subject-injection: The new topic "AI Operations" is added to HELP_OPTIONS. The mailto link is built by concatenating the selected topic into the subject line. If the topic string ever contains characters that are not URL‑encoded, it could break the mailto URL or be used for header injection. Recommended fix: Ensure `buildContactMailto` uses `encodeURIComponent` for the subject and body fields (it already does in the existing code). Verify that the new option does not contain characters requiring special handling.

## Limits of this assurance

Automated scanning and AI review find many common flaws but are not a penetration test or a formal audit. Nothing here tests the deployed environment (TLS, network exposure, secrets management, authentication provider setup), and business-logic flaws can be missed. Before handling real user data or money, have a person review the code and the deployment, and work through the Security checklist in DEPLOYMENT.md.

## App notes

**Contact email:** info@thebayesgroup.com

The contact form has no backend. On a valid submit it opens the visitor's own email app with a message to info@thebayesgroup.com ready to send (a `mailto:` link built by `buildContactMailto` in `src/lib/contactForm.ts`). Nothing is sent to or stored on a server, and nothing opens while the form is invalid.
