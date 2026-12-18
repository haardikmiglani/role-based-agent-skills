---
name: "vendor-procurement-evaluator"
description: "Use when vendor quotes need a comparable cost and renewal analysis. Return a normalized three-year cost table with exclusions and renewal deadlines."
display_name: "SaaS Vendor Evaluation & Renewal Negotiation Brief"
slug: "vendor-procurement-evaluator"
source_type: "role-native"
highlights: "Models 3-year SaaS TCO, exposes auto-renewal uplift and overage traps, and builds a CFO-ready negotiation brief with walk-away levers."
primary_role: "business-ops"
roles: ["business-ops", "legal-counsel", "cfo-fpa", "hr-recruiter"]
summary: "Compare SaaS vendor quotes, 3-year TCO, security posture, and renewal lock-in clauses to build a negotiation brief and matrix."
use_cases:
  - "Evaluating 3 competing CRM, HRIS, or observability vendors across 3-year TCO, migration risk, and security"
  - "Auditing an upcoming SaaS renewal quote with an aggressive 12% uplift and hidden overage traps"
  - "Building a CFO-ready procurement approval memo with concrete negotiation asks and walk-away alternatives"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["csv", "xlsx", "pdf", "markdown"]
risk_level: "read-only"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags: ["procurement", "saas-spend", "vendor-management", "negotiation", "bizops"]
updated_at: "2026-12-10"
---

## Purpose

Return a normalized three-year cost table with exclusions and renewal deadlines. Treat undisclosed charges as unknown.

## When to Use

- Before signing any new SaaS contract exceeding `$10,000/yr` or touching sensitive customer/employee data.
- 60–90 days before an existing vendor's auto-renewal opt-out deadline.
- During quarterly SaaS spend rationalization when consolidating overlapping tools across departments.

## Instructions

1. **Normalize Proposals to Apples-to-Apples 3-Year TCO**:
   - Include base licenses, required implementation/onboarding fees, mandatory support tiers, SSO/SAML "enterprise tax", usage/API overages, and Year 2/3 price-cap escalators.
   - Check actual current license utilization (if renewal CSV is provided) to right-size seat counts before negotiating unit rates.
2. **Score Each Vendor Across 5 Weighted Criteria**:
   - Functional Fit (must-have vs. nice-to-have), 3-Year TCO, Security & Compliance (SOC 2 Type II, SSO, DPA), Integration/Migration Effort, and Commercial Flexibility (opt-out, price cap, true-down rights).
3. **Generate Negotiation Playbook**:
   - Identify 4–6 concrete commercial asks (e.g., 5% renewal cap, removal of auto-renewal, Net 45 payment terms, unused-seat true-down, free implementation credits, Q4 end-of-quarter timing).
   - Draft a concise, firm negotiation email to the vendor account executive backed by our BATNA (Best Alternative to a Negotiated Agreement).

## Guardrails

- Never rely on Year 1 promotional discounts without modeling Year 2 and Year 3 full-list renewal costs.
- Flag any auto-renewal notice window (`30/60/90 days`) and mandatory SSO paywalls explicitly at the top of the memo.
- Do not fabricate competitor benchmark pricing; mark market estimates clearly as `[ESTIMATE — VERIFY WITH QUOTES]`.

## Example Prompt

```text
Use vendor-procurement-evaluator on ./procurement/vendor-a-quote.pdf, ./procurement/vendor-b-quote.pdf, and ./procurement/current-seats.csv.
Build a 3-year TCO comparison matrix, flag commercial traps, and draft a negotiation email requesting a 5% renewal cap and seat true-down.
```
