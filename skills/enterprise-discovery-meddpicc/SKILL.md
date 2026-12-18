---
name: "enterprise-discovery-meddpicc"
description: "Use when an enterprise opportunity needs MEDDPICC qualification. Return a scorecard with buyer quotes, gaps and next questions."
display_name: "Enterprise Deal Qualification & MEDDPICC Coach"
slug: "enterprise-discovery-meddpicc"
source_type: "role-native"
highlights: "Audits call transcripts against all 8 MEDDPICC pillars citing verbatim buyer quotes to kill happy-ears pipeline forecasting."
primary_role: "sales-ae"
roles: ["sales-ae", "customer-success", "marketing-executive"]
summary: "Score active enterprise deals from call transcripts and CRM notes against MEDDPICC to expose gaps and build mutual action plans."
use_cases:
  - "Auditing a $100K+ pipeline deal before forecast call to expose single-threaded champion or procurement risks"
  - "Generating tailored discovery questions and executive business-case memos from initial call transcripts"
  - "Drafting a crisp Mutual Action Plan (MAP) working backwards from the buyer's target go-live date"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["markdown", "csv", "pdf"]
risk_level: "read-only"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags: ["sales", "meddpicc", "enterprise-sales", "deal-review", "discovery"]
updated_at: "2026-12-10"
---

## Purpose

Return a scorecard with buyer quotes, gaps and next questions. Leave an economic buyer unconfirmed without evidence of budget authority.

## When to Use

- Before weekly pipeline reviews, deal desk escalations, or late-stage commit calls.
- Right after an enterprise discovery or technical demo call once the transcript is saved.
- When building a Mutual Action Plan (MAP) or Executive Champion Business Case.

## Instructions

1. **Audit Against All 8 MEDDPICC Pillars**: Read call notes, emails, and CRM history, then score each pillar (`Verified | Partial | Unknown / Risk`) citing exact buyer quotes or evidence:
   - **M**etrics (quantified cost of inaction / ROI target).
   - **E**conomic Buyer (who owns the budget and can say yes when everyone else says no).
   - **D**ecision Criteria (technical, security, commercial scoring rubric).
   - **D**ecision Process (exact sequence of sign-offs, InfoSec, Legal, Procurement).
   - **P**aper Process (MSA redlines, vendor onboarding portal, PO lead time).
   - **I**mplicated Pain (urgency tied to a hard business deadline, not mild annoyance).
   - **C**hampion (internal advocate with power, influence, and personal stake who sells when you aren't in the room).
   - **C**ompetition (status quo, build-in-house, and named rival vendors).
2. **Expose Top 3 Deal-Killers**: Identify the highest-probability reasons this deal could slip or go "No Decision."
3. **Produce Next-Call Battle Plan**:
   - 5 sharp, non-interrogative discovery questions to fill the missing MEDDPICC gaps.
   - Draft **Mutual Action Plan (MAP)** table (`Milestone | Owner (Buyer vs. Seller) | Target Date | Status`).
   - Draft 150-word **Champion Enablement Email** they can forward straight to their CFO/CTO.

## Guardrails

- Never grade a MEDDPICC element `Verified` based on an AE's assumption; require direct buyer confirmation in the source notes.
- Do not fabricate ROI multipliers or benchmark savings; use the buyer's own stated numbers or mark `[CONFIRM WITH BUYER]`.
- Keep all coaching outputs internal unless explicitly generating the external MAP or champion email section.

## Example Prompt

```text
Run enterprise-discovery-meddpicc on ./deals/globex-discovery-call-1.md and ./deals/globex-crm-notes.md.
Score all 8 MEDDPICC pillars with evidence, flag the top 3 slip risks, and draft a Mutual Action Plan for a March 31 close.
```
