---
name: "cloudflare-security-audit"
description: "Use when a team needs a defensive review of its Cloudflare configuration. Return a control checklist with configuration evidence, owner and remediation."
display_name: "Cloudflare Security Audit"
slug: "cloudflare-security-audit"
source_type: "official-vendor"
upstream_repo: "cloudflare/security-audit-skill"
install_cmd: "npx skills add cloudflare/security-audit-skill"
highlights: "Official 84k+ star Cloudflare multi-phase AppSec harness with codebase mapping, isolated threat analysis, and false-positive filtering."
primary_role: "devops-sre"
roles: ["devops-sre", "cto", "backend-engineer", "legal-counsel", "qa-engineer"]
summary: "Run multi-phase security audits with architecture mapping, isolated vulnerability hunting, and verified severity triage."
use_cases:
  - "Perform pre-release security reviews on authentication, API gateways, and edge workers"
  - "Produce machine-readable vulnerability reports for SOC 2 and enterprise security questionnaires"
  - "Eliminate noisy static-analysis false positives with independent proof-of-exploit verification"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["application codebase", "auth and IAM policies", "deployment architecture"]
risk_level: "read-only"
creator:
  name: "Cloudflare"
  github: "cloudflare"
  x: "CloudflareDev"
  source_url: "https://github.com/cloudflare/security-audit-skill"
tags: ["security", "appsec", "cloudflare", "vulnerability-audit", "compliance"]
updated_at: "2026-12-13"
---

# Cloudflare Security Audit

## Purpose

Return a control checklist with configuration evidence, owner and remediation. Mark inaccessible settings unverified.

## When to Use
- Before shipping public APIs, authentication changes, payment flows, or multi-tenant authorization rules.
- During quarterly AppSec reviews, incident readiness drills, or enterprise customer security audits.
- When legal and security teams need evidence-backed severity classifications with exact file and line references.

## Instructions
1. **Map Trust Boundaries & Entry Points**: Inventory all HTTP routes, webhooks, background jobs, auth middlewares, secrets sinks, and external data stores before hunting bugs.
2. **Hunt by Vulnerability Class**: Inspect isolated security domains sequentially: authentication/session handling, authorization/IDOR, injection (SQL/XSS/SSRF/command), cryptographic misuse, and fail-open defaults.
3. **Run Independent Verification**: Challenge every candidate finding against actual middleware chains, input sanitization, and runtime guards; discard unexploitable theoretical alerts.
4. **Classify & Prioritize Findings**: Assign Critical/High/Medium/Low severity with exact `file:line` citations, attack preconditions, concrete blast radius, and minimal remediation diffs.
5. **Output Structured Audit Report**: Present an executive summary table followed by reproducible remediation steps ready for engineering ticketing and compliance records.

## Guardrails
- Stay strictly read-only during audit analysis; never execute live exploits against production infrastructure or third-party endpoints.
- Never print, log, or exfiltrate discovered secrets, private keys, or sensitive customer records—redact values and cite file paths only.
- Distinguish confirmed exploitable bugs from defense-in-depth hardening recommendations.

## Example Prompt
Run Cloudflare Security Audit across `server/` and `src/auth/` to map all unauthenticated entry points, check for IDOR and SSRF paths, verify each finding against our middleware chain, and output a severity-ranked remediation report.
