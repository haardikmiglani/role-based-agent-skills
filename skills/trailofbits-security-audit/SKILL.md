---
name: "Trail of Bits Security Audit"
slug: "trailofbits-security-audit"
source_type: "official-vendor"
upstream_repo: "trailofbits/skills"
install_cmd: "npx skills add trailofbits/skills"
highlights: "Trail of Bits's official security engineering toolkit—maps untrusted entry points, hunts insecure defaults, and runs differential security PR reviews."
primary_role: "devops-sre"
roles: ["devops-sre", "cto", "backend-engineer", "qa-engineer", "legal-counsel"]
summary: "Run security-researcher entry-point mapping, insecure-defaults hunting, and differential PR security reviews before code deploys."
use_cases:
  - "Mapping all public API routes, webhooks, and auth boundaries into an attack-surface inventory before a penetration test"
  - "Running a differential security review on a high-risk PR touching authentication, billing, RBAC, or SQL queries"
  - "Detecting fail-open defaults, hardcoded secrets, SSRF vectors, and broken tenant isolation across backend services"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["codebase", "git-diff", "yaml", "json"]
risk_level: "read-only"
creator:
  name: "Trail of Bits"
  github: "trailofbits"
  x: "trailofbits"
  source_url: "https://github.com/trailofbits/skills"
tags: ["security-audit", "appsec", "threat-modeling", "code-review", "trailofbits"]
updated_at: "2026-12-12"
---

## Purpose

Catch real exploitable vulnerabilities instead of generating noisy, generic OWASP checklists. Grounded in Trail of Bits's official security skills (`trailofbits/skills`), this workflow applies professional audit methodology—attack-surface entry-point analysis, insecure-defaults detection, and git-diff security review—so engineering, SRE, and legal/compliance teams ship hardened code.

## When to Use

- Before merging any pull request touching authentication, session tokens, multi-tenant access control, cryptography, file uploads, or payment webhooks.
- Preparing a web app, API, or infrastructure repository for an external penetration test or SOC 2 security review.
- Auditing third-party SDKs, CI workflows, or newly scaffolded agent code for fail-open defaults.

## Instructions

1. **Map Untrusted Entry Points First**:
   - Enumerate every externally reachable handler (HTTP routes, GraphQL resolvers, webhooks, CLI inputs, queue consumers, file parsers).
   - For each entry point, record: `File:Line`, `Auth Mechanism`, `Authorization Check (Object-Level?)`, `Input Validation`, and `Trust Boundary Crossed`.
2. **Hunt Insecure Defaults & Fail-Open Patterns**:
   - Inspect auth middleware, CORS configs, JWT verification (`alg: none` / missing `aud`/`iss`), fallback secret values (`process.env.SECRET || 'dev-secret'`), SSRF sinks, raw SQL concatenation, and template/HTML injection sinks.
   - Flag any configuration that silently degrades security when an environment variable is unset.
3. **Run Differential Review on PR Changes**:
   - Inspect `git diff` specifically for: removed checks, broadened IAM/RBAC scopes, new unauthenticated endpoints, race conditions (TOCTOU in credits/coupons/withdrawals), and secrets committed in code or CI logs.
4. **Emit Evidence-Backed Findings Only**:
   - Report every confirmed issue with: `Severity` (`CRITICAL` | `HIGH` | `MEDIUM` | `LOW`), `Exact File & Line`, `Exploit Preconditions & Attack Path`, `Concrete Remediation Diff`, and `Verification Test Case`.
   - Explicitly exclude theoretical findings that cannot be triggered given the verified call graph.

## Guardrails

- Never run active exploit payloads against production hosts or third-party infrastructure—keep analysis strictly scoped to local repository inspection and isolated tests.
- Never paste live production secrets, private keys, or customer PII into reports or issue trackers; redact values immediately.
- Distinguish verified code-level findings from unverified assumptions (`[NEEDS RUNTIME CHECK]`).

## Example Prompt

```text
Use trailofbits-security-audit to run an entry-point map and differential security review on `git diff main...HEAD` plus ./src/server/auth/. Flag every fail-open default, missing tenant authorization check, or injection sink with exact file:line citations and minimal remediation diffs.
```
