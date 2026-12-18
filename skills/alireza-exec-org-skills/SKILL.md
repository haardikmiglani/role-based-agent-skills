---
name: "alireza-exec-org-skills"
description: "Use when quarterly OKRs compete for the same budget. Return a ranked decision memo with cost, accountable executive and displaced goal."
display_name: "C-Level & Org Strategy Suite"
slug: "alireza-exec-org-skills"
source_type: "curated-upstream"
upstream_repo: "alirezarezvani/claude-skills"
install_cmd: "npx skills add alirezarezvani/claude-skills"
highlights: "31k+ star cross-company skill suite spanning C-level advisory, OKR alignment, financial planning, product strategy, SEO, and RevOps."
primary_role: "ceo"
roles: ["ceo", "cfo-fpa", "accountant", "product-manager", "seo-content-marketer", "performance-marketer", "revops-sales-ops"]
summary: "Run structured C-suite advisory, quarterly OKR alignment, GTM unit economics, and cross-functional operating reviews."
use_cases:
  - "Prepare quarterly executive operating reviews aligning Finance, Product, Growth, and RevOps KPIs"
  - "Pressure-test expansion bets, hiring plans, and channel CAC payback before committing annual budget"
  - "Translate company-level strategic priorities into measurable departmental OKRs and weekly scorecards"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["quarterly KPIs", "financial actuals", "roadmap & GTM goals"]
risk_level: "read-only"
creator:
  name: "Alireza Rezvani"
  github: "alirezarezvani"
  source_url: "https://github.com/alirezarezvani/claude-skills"
tags: ["executive-strategy", "okrs", "finance", "revops", "growth"]
updated_at: "2026-12-13"
---

# C-Level & Org Strategy Suite

## Purpose

Return a ranked decision memo with cost, accountable executive and displaced goal. Mark unfunded priorities as proposals.

## When to Use
- During quarterly OKR planning, annual budgeting, or monthly executive business reviews (EBRs).
- When evaluating a new acquisition channel, pricing change, or headcount request against runway and payback targets.
- When diagnosing why top-of-funnel growth, product activation, or net dollar retention is lagging behind plan.

## Instructions
1. **Anchor on North-Star Economics**: Summarize baseline ARR/revenue, gross margin, burn multiple, CAC payback, and net retention using the provided numbers; flag any missing inputs explicitly.
2. **Decompose Strategic Bets**: Frame each proposal across 4 lenses: Market Wedge, Financial Impact (upside/downside sensitivity), Execution Bottleneck, and 90-Day Leading Indicators.
3. **Align Departmental OKRs**: Cascade 3 company objectives into crisp, non-overlapping department key results across Finance, Product, SEO/Growth, and RevOps with clear single-threaded owners.
4. **Surface Cross-Team Tradeoffs**: Highlight resource contention (e.g., engineering debt vs. enterprise features, brand content vs. paid CAC efficiency) and recommend explicit stop-doing decisions.
5. **Output Decision Memo & Scorecard**: Deliver a scannable executive memo with a Ready/Watch/At-Risk RAG scorecard and specific next-week commitments.

## Guardrails
- Never invent historical revenue, conversion benchmarks, or headcount costs; mark every assumption clearly as `[ASSUMPTION]`.
- Reject vanity metrics (raw impressions, unverified MQLs) unless tied to pipeline, retention, or cash-flow impact.
- Preserve clear separation between board-verified GAAP/accounting actuals and forward-looking scenarios.

## Example Prompt
Use C-Level & Org Strategy Suite to turn `docs/q3-actuals.md` and `docs/q4-proposals.md` into a Q4 executive operating memo with department OKRs across Finance, Product, Performance Marketing, and RevOps plus explicit stop-doing tradeoffs.
