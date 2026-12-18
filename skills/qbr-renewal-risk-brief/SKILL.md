---
name: "qbr-renewal-risk-brief"
description: "Use when usage and contract data need a renewal review. Return an internal risk brief and separate customer deck outline."
display_name: "QBR Value Deck & Churn Risk Diagnoser"
slug: "qbr-renewal-risk-brief"
source_type: "role-native"
highlights: "Detects silent 90-day churn triggers (seat contraction, champion exit, ticket spikes) and turns usage CSVs into ROI-backed QBR briefs."
primary_role: "customer-success"
roles: ["customer-success", "sales-ae", "accountant", "business-ops"]
summary: "Synthesize account usage CSVs, support tickets, and contract terms into a renewal risk score, save play, and executive QBR value brief."
use_cases:
  - "Preparing an executive Quarterly Business Review deck showing realized ROI and adoption benchmarks"
  - "Diagnosing quiet churn signals (seat drop, champion departure, unresolved P1 tickets) 90 days before renewal"
  - "Identifying high-usage expansion accounts ready for multi-year or seat-tier upsell conversations"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["csv", "xlsx", "markdown"]
risk_level: "read-only"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags: ["customer-success", "qbr", "churn-prevention", "renewals", "expansion"]
updated_at: "2026-12-12"
---

## Purpose

Return an internal risk brief and separate customer deck outline. If baseline usage is absent, omit percentage change and request the prior period.

## When to Use

- 90–120 days ahead of an enterprise customer's annual renewal or opt-out notice window.
- Two weeks before an Executive QBR with the customer's VP or C-level sponsor.
- During monthly portfolio health reviews to triage Red and Yellow accounts.

## Instructions

1. **Correlate Account Health Signals**: Analyze supplied product usage CSVs (WAU/MAU, license utilization %, sticky feature adoption), support ticket history, NPS/CSAT comments, and billing/contract terms.
2. **Produce Internal Renewal Risk & Expansion Assessment**:
   - **Health Classification**: `Green (Expand)`, `Yellow (Stabilize)`, or `Red (Executive Save Required)` with concrete metric triggers.
   - **Top 3 Risk Signals** (e.g., <55% seat utilization, executive sponsor turnover, 3+ SLA breaches, declining workflow volume).
   - **Expansion Triggers** (e.g., >90% seat saturation, API quota hits, secondary department organic signups).
   - **30-Day Action Plan**: Specific owners across CS, Product, Support, and Sales AE.
3. **Draft the Executive QBR Value Brief (Client-Facing)**:
   - **Outcomes Delivered vs. Original Success Goals**: Quantified wins backed by usage metrics.
   - **Adoption Spotlight & Untapped Capabilities**: 2 concrete features the client already pays for but underuses.
   - **Next-Quarter Joint Success Plan**: 3 prioritized initiatives with client + vendor owners.

## Guardrails

- Clearly separate `INTERNAL RISK BRIEF` from `CLIENT-FACING QBR CONTENT` so internal risk ratings and pricing strategies never leak into shared slides.
- Never fabricate ROI dollar figures; tie value claims strictly to measured usage data or customer-confirmed baselines.
- Flag contract auto-renewal notice deadlines prominently (e.g., `60-day opt-out notice due Jan 15`).

## Example Prompt

```text
Use qbr-renewal-risk-brief on ./accounts/northstar-usage.csv, ./accounts/northstar-tickets.csv, and ./accounts/northstar-contract.md.
Classify renewal risk, outline a 30-day save/expansion plan, and draft the client-facing QBR executive summary.
```
