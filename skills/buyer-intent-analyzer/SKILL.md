---
name: "buyer-intent-analyzer"
description: "Use when account signals need prioritizing for sales outreach. Return ranked accounts with event dates and source links."
display_name: "Buyer Intent Analyzer & Account Prioritizer"
slug: "buyer-intent-analyzer"
source_type: "role-native"
primary_role: "sdr-bdr"
roles:
  - "sdr-bdr"
  - "sales-ae"
  - "revops-sales-ops"
  - "marketing-executive"
  - "performance-marketer"
summary: "Synthesize hiring signals, tech stack shifts, funding news, and engagement logs into ranked account intent scores and outreach angles."
highlights: "Scores target accounts across first-party product usage and third-party trigger events to surface high-intent buyers and exact entry hooks."
use_cases:
  - "Ranking 50 target accounts each Monday morning by composite buying intent and trigger freshness"
  - "Combining PQL product telemetry with job-posting and leadership-change signals to spot expansion timing"
  - "Generating a specific 'why now' outreach thesis and recommended persona entry point for every Tier-1 account"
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
  - "web"
risk_level: "read-only"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags:
  - "buyer-intent"
  - "account-scoring"
  - "abm"
  - "outbound"
  - "triggers"
updated_at: "2026-12-12"
---

## Purpose

Return ranked accounts with event dates and source links. Without a recent attributable event, mark intent unknown.

## When to Use

- Prioritizing weekly outbound territory lists so SDRs and AEs spend 80% of time on in-market accounts.
- Evaluating Product-Qualified Accounts (PQAs) that show multi-user signup spikes, pricing-page visits, or security-doc downloads.
- Auditing why an ABM campaign generated clicks without pipeline by separating vanity traffic from real buying-committee intent.

## Instructions

1. **Normalize Signal Inputs**:
   - Group signals per account into 4 weighted pillars (default weights, customizable per ICP):
     - **First-Party High-Intent Behavior (40 pts)**: Pricing/enterprise page revisits, docs/API-key activity, multi-seat freemium cluster, demo form abandonment, webinar Q&A engagement.
     - **Organizational & Budget Triggers (25 pts)**: Recent funding round, new VP/C-level hire in first 90 days, M&A/expansion, earnings-call strategic initiative.
     - **Hiring & Tech-Stack Shifts (20 pts)**: Open roles signaling workflow pain, competitor tech added/dropped, compliance certifications pursued.
     - **ICP Fit Multiplier (15 pts)**: Headcount band, industry match, geography, and known champion alumni from past customers.
2. **Apply Recency Decay**:
   - Weight signals strictly by age: `0–14 days = 1.0x`, `15–30 days = 0.7x`, `31–60 days = 0.4x`, `>60 days = 0.15x` (stale background context only).
   - Penalize single-signal noise (e.g., one student downloading a PDF) vs. multi-persona buying-committee convergence (2+ distinct senior personas active within 14 days).
3. **Classify Accounts Into Action Tiers**:
   - **Tier 1 — Act Today (80–100)**: Immediate AE/SDR tailored outreach + executive warm-intro check.
   - **Tier 2 — Warm Nurture (55–79)**: Persona-specific multi-touch sequence + targeted retargeting.
   - **Tier 3 — Monitor (30–54)**: Keep in automated trigger watch; do not burn manual rep hours.
   - **Disqualified / Low Fit (<30)**: Exclude from active outbound with explicit reason.
4. **Output Actionable Territory Table + Account Briefs**:
   - Produce a ranked summary table (`Account | Score | Tier | Top Trigger + Date | Buying Stage | Recommended Entry Persona | Exact Hook`).
   - For the top 5–10 Tier-1 accounts, include a 4-line "Why Now" thesis linking the observed signal directly to a business problem we solve, plus 2 tailored discovery openers.

## Guardrails

- Cite the exact source event and date for every point awarded; never invent intent signals or assume unverified tech stack usage.
- Clearly distinguish *intent* (timing/urgency) from *fit* (ICP alignment) so poor-fit companies with high blog traffic never clutter Tier 1.
- Never include scraped private contact details or suggest creepy surveillance language ("I saw you viewed our pricing page 4 times at 2pm") in outreach hooks—translate behavioral triggers into relevant value hypotheses.

## Example Prompt

> Use `buyer-intent-analyzer` on `data/q4-target-accounts.csv` and `data/product-usage-signals.csv` against our mid-market FinTech ICP (100–1,000 employees). Rank the top 15 accounts with decay-adjusted scores, highlight multi-threaded buying committees, and write a non-creepy "why now" outreach angle for each Tier-1 account.
