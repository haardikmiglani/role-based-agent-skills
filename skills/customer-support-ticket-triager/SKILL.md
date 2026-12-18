---
name: "customer-support-ticket-triager"
description: "Use when a ticket backlog needs severity and duplicate triage. Return clusters with ticket IDs, impact, owner and next response."
display_name: "Customer Support Ticket Triager & VoC Digest"
slug: "customer-support-ticket-triager"
source_type: "role-native"
primary_role: "customer-success"
roles:
  - "customer-success"
  - "product-manager"
  - "qa-engineer"
  - "business-ops"
summary: "Cluster support tickets by root cause, severity, and ARR impact to produce engineering bug digests and churn risk alerts."
highlights: "Turns messy Zendesk, Intercom, or Linear exports into prioritized root-cause clusters, SLA breach warnings, and exec-ready VoC digests."
use_cases:
  - "Triaging 300 weekly Zendesk or Intercom tickets into ARR-weighted root-cause clusters for Product and Engineering"
  - "Detecting silent churn signals when key enterprise accounts open repeated severity-2 workflow friction tickets"
  - "Identifying the top 5 self-serve Help Center docs or product UX fixes that will deflect 30%+ of ticket volume"
agents:
  - "claude-code"
  - "cursor"
  - "gemini-cli"
  - "codex"
  - "windsurf"
inputs:
  - "csv"
  - "json"
  - "markdown"
risk_level: "read-only"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags:
  - "customer-support"
  - "ticket-triage"
  - "voice-of-customer"
  - "churn-risk"
  - "zendesk"
updated_at: "2026-12-12"
---

## Purpose

Return clusters with ticket IDs, impact, owner and next response. Keep separate incidents when symptoms match but onset differs.

## When to Use

- Preparing the weekly Voice of the Customer (VoC) digest for Product, Engineering, and CS leadership.
- Triaging a sudden post-release support spike to isolate regression bugs from configuration confusion.
- Auditing recurring "how-to" tickets to prioritize Help Center articles, onboarding tooltips, or automated macros.

## Instructions

1. **Classify Every Ticket Across 4 Dimensions**:
   - **Category**: `Bug / Regression`, `Feature Gap`, `Onboarding / How-To`, `Billing / Access`, `Integration / API`, or `Performance / Outage`.
   - **Severity**: `P0 Critical (outage/data loss)`, `P1 High (core workflow blocked)`, `P2 Medium (workaround exists)`, `P3 Low (minor UX/question)`.
   - **Sentiment & Escalation Risk**: `Calm`, `Frustrated`, or `Escalation / Churn Threat` (flag explicit mentions of renewal, competitors, exec escalation, or repeated unresolved issues).
   - **Revenue Weight**: Join account ARR/tier if provided (otherwise weight by ticket frequency and enterprise flags).
2. **Cluster by Root Cause (Not Surface Keywords)**:
   - Group related tickets into crisp root-cause themes (e.g., `"OAuth token refresh failing silently on SSO tenants"` rather than `"Login issue"`).
   - For each cluster, report: `Ticket Count`, `% of Total Volume`, `Impacted Accounts & Total ARR`, `Representative Ticket IDs`, and `Suspected Owner (Eng / Product / CS / Docs)`.
3. **Produce Three Actionable Outputs**:
   - **Immediate Escalation & SLA Alert List**: High-ARR or P0/P1 accounts needing same-day CSM/Engineering outreach.
   - **Engineering & Product Bug/Gap Backlog**: Top 5 root causes ranked by `Volume × Severity × ARR`, with crisp reproduction clues quoted from tickets.
   - **Ticket Deflection Plan**: Top 3 documentation, macro, or in-app UX fixes estimated to eliminate the highest share of repetitive Tier-1 tickets.

## Guardrails

- Redact customer emails, API keys, stack-trace tokens, and PII before outputting any shareable digest.
- Never guess root technical causes without quoting supporting ticket evidence; label hypotheses clearly as `Suspected — verify in logs`.
- Preserve exact ticket counts and percentages so trend lines remain auditable week over week.

## Example Prompt

> Use `customer-support-ticket-triager` on `support/zendesk-last-14-days.csv` joined with `crm/account-arr.csv`. Cluster all tickets by root cause, flag any enterprise account showing churn risk, and output a weekly VoC report with the top 5 engineering fixes and top 3 doc deflections.
