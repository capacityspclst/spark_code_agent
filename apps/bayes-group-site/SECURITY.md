# Security assurance: bayes-group-site

Pipeline run `20261202-184449-61a2`, 2026-12-02. Generated from the run's recorded results.

## Verdict

No critical or high security findings remain open, and every blocking scanner check passed.
The run was approved after 2 round(s).

## What was checked

- **Semgrep** (1.178.0, 1409 vendored rules: security-audit, OWASP Top 10, secrets, injection, XSS, JWT, insecure transport, language packs). Static analysis of the code.
- **Trivy** (Version: 0.74.0, vulnerability DB 2026-12-02). Known-vulnerable dependencies in lockfiles, committed secrets, and Terraform/Docker/Kubernetes misconfigurations.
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
| react-router-info-disclosure | medium | code | open | 2 | `package-lock.json` | react-router 6.30.6 (used by the app through react-router-dom) is vulnerable to CVE-2026-53666: information disclosure via client-side constructor execution. The vulnerable version is locked in the project and cannot cur |
| react-router-open-redirect | medium | code | open | 2 | `package-lock.json` | react-router 6.30.6 is vulnerable to CVE-2026-53669: open redirect via backslashes in navigation components (and related tab-character redirect issue CVE-2026-139997). An attacker could craft malicious links that cause c |
| missing-security-headers | low | deployment | open | 2 | `DEPLOYMENT.md` | The deployment documentation does not guarantee that the required security response headers (Content-Security-Policy, X-Content-Type-Options, Referrer-Policy, Strict-Transport-Security) are actually enforced on the produ |

## Required before go-live (hosting and infrastructure)

These can't be fixed in the app's code; configure them where the app is deployed. DEPLOYMENT.md shows how for the recommended hosts.

- [ ] **low** missing-security-headers: The deployment documentation does not guarantee that the required security response headers (Content-Security-Policy, X-Content-Type-Options, Referrer-Policy, Strict-Transport-Security) are actually enforced on the production host. While public/_headers defines them for Cloudflare Workers, the host configuration must be set accordingly. How: Configure the static hosting environment (e.g., Cloudflare Workers, CDN, or any web server) to serve the security headers as specified in public/_headers. Ensure the deployment process includes these headers for all responses, confirming they are active in production.

## Residual risk in the code (accepted, open)

- **medium** react-router-info-disclosure: react-router 6.30.6 (used by the app through react-router-dom) is vulnerable to CVE-2026-53666: information disclosure via client-side constructor execution. The vulnerable version is locked in the project and cannot currently be upgraded without a compatible react-router-dom release, leaving the client potentially exposed to data leakage. Recommended fix: Upgrade react-router and react-router-dom to a version >= 7.18.0 (or any version where the CVE is fixed) when it becomes compatible, or apply an upstream patch/backport that mitigates the information-disclosure flaw. Verify all navigation components still function after the upgrade.
- **medium** react-router-open-redirect: react-router 6.30.6 is vulnerable to CVE-2026-53669: open redirect via backslashes in navigation components (and related tab-character redirect issue CVE-2026-139997). An attacker could craft malicious links that cause client-side navigation to an external site, facilitating phishing attacks. Recommended fix: Upgrade react-router and react-router-dom to a version >= 7.18.0 (or a version where the open-redirect issue is fixed), or apply an upstream patch. Review any custom redirects or navigation logic to ensure they properly validate target URLs.

## Limits of this assurance

Automated scanning and AI review find many common flaws but are not a penetration test or a formal audit. Nothing here tests the deployed environment (TLS, network exposure, secrets management, authentication provider setup), and business-logic flaws can be missed. Before handling real user data or money, have a person review the code and the deployment, and work through the Security checklist in DEPLOYMENT.md.

## App notes

**Contact email:** info@thebayesgroup.com

The contact form has no backend. On a valid submit it opens the visitor's own email app with a message to info@thebayesgroup.com ready to send (a `mailto:` link built by `buildContactMailto` in `src/lib/contactForm.ts`). Nothing is sent to or stored on a server, and nothing opens while the form is invalid.
