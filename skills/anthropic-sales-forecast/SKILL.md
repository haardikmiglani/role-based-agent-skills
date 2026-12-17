---
name: "Anthropic Weighted Sales Forecast"
slug: "anthropic-sales-forecast"
source_type: "official-vendor"
upstream_repo: "anthropics/knowledge-work-plugins"
install_cmd: "npx skills add anthropics/knowledge-work-plugins"
highlights: "Anthropic's official Knowledge Work sales forecasting skill—weights pipeline deals by evidence, flags slip risk, and outputs Commit/Best-Case/Upside calls."
primary_role: "revops-sales-ops"
roles: ["revops-sales-ops", "sales-ae", "cfo-fpa", "ceo"]
summary: "Audit CRM opportunity exports into weighted Commit, Best-Case, and Upside quarterly revenue forecasts with deal-by-deal slip risk."
use_cases:
  - "Generating a Monday morning CRO/CFO forecast rollup separating verified Commit from optimistic sandbag or hope-cast deals"
  - "Running deal-level slippage diagnostics across stage age, close-date pushes, and missing economic buyer sign-offs"
  - "Modeling quarterly pipeline coverage ratios (3x–4x) and pull-forward scenarios to hit board ARR targets"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["csv", "xlsx", "markdown"]
risk_level: "read-only"
creator:
  name: "Anthropic"
  github: "anthropics"
  x: "AnthropicAI"
  source_url: "https://github.com/anthropics/knowledge-work-plugins"
tags: ["sales-forecast", "revops", "pipeline", "arr", "anthropic-official"]
updated_at: "2026-12-12"
---

## Purpose

Stop walking into board and executive forecast calls with gut-feel spreadsheet guesses that miss the quarter by 35%. Grounded in Anthropic's official `sales/skills/forecast` workflow in `anthropics/knowledge-work-plugins`, this skill applies evidence-weighted pipeline math, historical stage conversion rates, and slip-risk penalties to produce an executive-grade quarterly forecast.

## When to Use

- Weekly Monday forecast lock meetings with Sales leadership, RevOps, CFO, and CEO.
- Mid-quarter pipeline coverage audits to quantify how much net-new pipeline or pull-forward is needed to hit quota.
- End-of-quarter deal desk reviews to stress-test every `Commit` deal closing in the final 14 days.

## Instructions

1. **Validate Pipeline Export Integrity**:
   - Inspect CRM CSV/XLSX columns: `opportunity_id`, `account`, `owner`, `arr_amount`, `stage`, `forecast_category`, `close_date`, `created_date`, `last_activity_date`, `close_date_push_count`, and `next_step`.
   - Flag missing amounts, past-due close dates still marked `Open`, and duplicate opportunities before summing totals.
2. **Compute 4-Tier Revenue Call**:
   - **Closed-Won**: Verified signed ARR to date in the quarter.
   - **Commit (High Confidence)**: Only deals with confirmed paper process, active mutual close plan, and economic buyer alignment—auto-downgrade any `Commit` deal with `last_activity > 14 days` or `close_date_push_count >= 2`.
   - **Most Likely / Weighted**: Apply stage-weighted probabilities adjusted by slip-risk penalty factors (`-20%` for single-threaded, `-25%` for legal/InfoSec not started with `< 21 days` left).
   - **Best Case / Upside**: Full reachable ceiling if late-stage pull-forwards land.
3. **Run Gap-to-Target & Coverage Diagnostics**:
   - Compare `Closed-Won + Adjusted Commit` against `Quarterly Quota` and report exact `Gap to Plan ($)`, `Open Pipeline Coverage Ratio`, and `Top 5 Swing Deals` that make or break the quarter.
4. **Emit Executive Forecast Brief**:
   - Include: `1-Line Forecast Call`, `Tier Summary Table` (`Rep Rollup` + `Segment Rollup`), `Auto-Downgraded Commit Deals (with Evidence)`, and `Week-over-Week Delta Waterfall` (if prior snapshot provided).

## Guardrails

- Never blindly accept rep-entered `forecast_category: Commit` when objective CRM hygiene signals contradict it—show both `Rep Call` and `Risk-Adjusted Call` side-by-side.
- Separate expansion ARR, net-new ARR, and services/one-time revenue so SaaS bookings metrics stay clean for Finance.
- Never fabricate historical win rates; use provided win-rate baselines or state standard stage assumptions explicitly as `[ASSUMED WEIGHT]`.

## Example Prompt

```text
Use anthropic-sales-forecast on ./crm/q4-open-pipeline.csv and ./crm/q4-closed-won.csv against our $1.8M net-new ARR target. Produce Rep Rollup and Segment Rollup tables, downgrade risky Commit deals based on push count and inactivity, and isolate the top 5 swing deals to inspect with AEs today.
```
