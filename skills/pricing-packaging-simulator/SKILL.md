---
name: "pricing-packaging-simulator"
description: "Use when a SaaS pricing change needs margin and customer impact modeling. Return a cohort table of current bill, proposed bill and gross margin."
display_name: "SaaS Pricing & Packaging Simulator"
slug: "pricing-packaging-simulator"
source_type: "role-native"
primary_role: "product-manager"
roles:
  - "product-manager"
  - "product-marketer"
  - "cfo-fpa"
  - "ceo"
  - "revops-sales-ops"
summary: "Model SaaS pricing tiers, seat vs. usage hybrid packaging, margin sensitivity, and customer migration impact from cohort data."
highlights: "Simulates ARPU lift, expansion revenue, and downgrade risk across Good-Better-Best tiers before rolling out pricing changes."
use_cases:
  - "Modeling a move from flat per-seat pricing to a base platform fee plus usage-based AI credit tiers"
  - "Stress-testing a 15% price increase across existing customer cohorts for net revenue retention and churn risk"
  - "Designing a Good-Better-Best packaging fence matrix with clear upgrade triggers and gross-margin guardrails"
agents:
  - "claude-code"
  - "cursor"
  - "gemini-cli"
  - "codex"
  - "windsurf"
inputs:
  - "csv"
  - "xlsx"
  - "markdown"
risk_level: "file-write"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags:
  - "pricing"
  - "packaging"
  - "saas-monetization"
  - "arpu"
  - "financial-modeling"
updated_at: "2026-12-12"
---

## Purpose

Return a cohort table of current bill, proposed bill and gross margin. Show a range when usage distribution is missing.

## When to Use

- Launching a new product tier, enterprise plan, or AI usage-based add-on.
- Re-architecting legacy pricing that leaves money on the table with heavy users or blocks self-serve adoption.
- Preparing an executive/board pricing proposal that requires side-by-side Conservative, Base, and Aggressive ARR scenarios.

## Instructions

1. **Audit Current Usage & Unit Economics**:
   - Compute usage percentiles (`P25`, `P50`, `P75`, `P90`, `P99`) per current plan from cohort CSV/XLSX data (seats, API calls, storage, AI tokens, workspaces).
   - Calculate per-customer COGS and Gross Margin % across cohorts—flag heavy-usage accounts currently operating below target gross margin (`<70%` for pure SaaS or `<60%` for AI-heavy workloads).
2. **Design Packaging & Value Metric Architecture**:
   - Evaluate candidate **Value Metrics** (per seat, active user, usage credit, workspace, GMV %) against three tests: *scales with customer value*, *predictable for buyers*, and *protects gross margin*.
   - Build a clean **Good / Better / Best (+ Enterprise)** feature & limit fence table where each tier maps to a distinct buyer persona and natural expansion trigger (never gate basic security/SSO carelessly without checking enterprise norms).
3. **Run Cohort Migration & Revenue Sensitivity Simulation**:
   - Map every active account to its new best-fit tier and calculate `% Bill Change` (`winners` paying less, `neutral` within ±10%, `at-risk` facing >25% increase).
   - Model **Conservative / Base / Upside** 12-month ARR impact incorporating explicit churn elasticity assumptions (e.g., higher logo churn sensitivity on cohorts facing >30% increases) and expansion uplift.
4. **Deliver Rollout & Grandfathering Playbook**:
   - Recommend grandfathering vs. phased migration rules (e.g., 12-month price lock for annual renewals, 60-day notice for monthly accounts).
   - Draft the internal sales discount guardrails and a crisp, transparent customer announcement email framework.

## Guardrails

- Never hide assumptions inside black-box totals—show every formula, elasticity rate, COGS assumption, and cohort count explicitly.
- Separate **New-Logo Pricing Impact** from **Existing-Base Migration Impact** so leadership sees how much upside can be captured without risking installed-base churn.
- Flag legal/contractual review requirements (existing MSA price-cap clauses, auto-renewal notice windows) before any customer notice is sent.

## Example Prompt

> Use `pricing-packaging-simulator` on `data/customer-usage-cohorts.csv` and `finance/ai-unit-costs.csv`. Design a 3-tier hybrid (base seat + AI credit pack) pricing model targeting >=75% gross margin, simulate Conservative/Base/Upside 12-month ARR impact, and flag any existing accounts facing a >25% bill increase.
