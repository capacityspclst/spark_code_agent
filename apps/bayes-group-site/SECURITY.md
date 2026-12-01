# Security assurance: bayes-group-site

Pipeline run `20261201-125057-0555`, 2026-12-01. Generated from the run's recorded results.

## Verdict

No critical or high security findings remain open, and every blocking scanner check passed.
The run was approved after 2 round(s).

## What was checked

- **Semgrep** (1.178.0, 1409 vendored rules: security-audit, OWASP Top 10, secrets, injection, XSS, JWT, insecure transport, language packs). Static analysis of the code.
- **Trivy** (Version: 0.74.0, vulnerability DB 2026-12-01). Known-vulnerable dependencies in lockfiles, committed secrets, and Terraform/Docker/Kubernetes misconfigurations.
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
  - `package-lock.json: react-router 6.30.6 CVE-2026-53666 MEDIUM fixed in 7.18.0: react-router: React Router: Information disclosure via client-side constructor execution [no fixed release fits its users `
  - `package-lock.json: react-router 6.30.6 CVE-2026-53669 MEDIUM fixed in 7.18.0: react-router: React Router: Open Redirect vulnerability via backslashes in navigation components [no fixed release fits it`

## Review findings

| ID | Severity | Fixed in | Status | Found in round | File | Issue |
|---|---|---|---|---|---|---|
| react-router-info-disclosure | medium | code | open | 2 | `package-lock.json` | react-router 6.30.6 is vulnerable to CVE-2026-53666 (information disclosure via client‑side constructor execution). This version is used by the app and cannot be upgraded without a compatible react-router-dom release. |
| react-router-open-redirect | medium | code | open | 2 | `package-lock.json` | react-router 6.30.6 is vulnerable to CVE-2026-53669 (open redirect via backslashes in navigation components). The vulnerable version is currently locked in the project. |
| missing-security-headers | low | deployment | open | 2 | `DEPLOYMENT.md` | The static hosting guidance does not enforce security response headers (CSP, X‑Content‑Type‑Options, Referrer‑Policy, Strict‑Transport‑Security) at the server level, which are required for a hardened deployment. |

## Required before go-live (hosting and infrastructure)

These can't be fixed in the app's code; configure them where the app is deployed. DEPLOYMENT.md shows how for the recommended hosts.

- [ ] **low** missing-security-headers: The static hosting guidance does not enforce security response headers (CSP, X‑Content‑Type‑Options, Referrer‑Policy, Strict‑Transport‑Security) at the server level, which are required for a hardened deployment. How: Configure the production host or CDN to send the security headers listed in DEPLOYMENT.md (Content‑Security‑Policy, X‑Content‑Type‑Options, Referrer‑Policy, Strict‑Transport‑Security).

## Residual risk in the code (accepted, open)

- **medium** react-router-info-disclosure: react-router 6.30.6 is vulnerable to CVE-2026-53666 (information disclosure via client‑side constructor execution). This version is used by the app and cannot be upgraded without a compatible react-router-dom release. Recommended fix: Upgrade react-router (and react-router-dom) to version >= 7.18.0 when available, or apply an upstream patch for the vulnerability.
- **medium** react-router-open-redirect: react-router 6.30.6 is vulnerable to CVE-2026-53669 (open redirect via backslashes in navigation components). The vulnerable version is currently locked in the project. Recommended fix: Upgrade react-router (and react-router-dom) to version >= 7.18.0 when available, or apply an upstream patch for the vulnerability.

## Limits of this assurance

Automated scanning and AI review find many common flaws but are not a penetration test or a formal audit. Nothing here tests the deployed environment (TLS, network exposure, secrets management, authentication provider setup), and business-logic flaws can be missed. Before handling real user data or money, have a person review the code and the deployment, and work through the Security checklist in DEPLOYMENT.md.

## App notes

**Contact email:** info@thebayesgroup.com

The contact form has no backend. On a valid submit it opens the visitor's own email app with a message to info@thebayesgroup.com ready to send (a `mailto:` link built by `buildContactMailto` in `src/lib/contactForm.ts`). Nothing is sent to or stored on a server, and nothing opens while the form is invalid.
