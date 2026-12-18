---
name: "gstack-ceo-office"
description: "Use when a product idea needs a founder review before committing resources. Return a decision memo with customer evidence, cheapest experiment and stop condition."
display_name: "gstack CEO & Startup Office"
slug: "gstack-ceo-office"
source_type: "curated-upstream"
upstream_repo: "garrytan/gstack"
install_cmd: "npx skills add garrytan/gstack"
highlights: "Garry Tan's YC startup operating stack—runs CEO product taste reviews, /autoplan execution pipelines, and /careful release safety checks."
primary_role: "ceo"
roles: ["ceo", "coo", "cto", "product-manager", "product-designer"]
summary: "Run YC-grade CEO product reviews, cross-functional /autoplan roadmaps, and pre-launch /careful safety audits across your startup."
use_cases:
  - "Stress-testing a founder product pitch or roadmap bet through an uncompromising CEO taste & wedge review"
  - "Chaining product strategy, UX critique, and engineering sequencing into a single /autoplan execution brief"
  - "Running a /careful pre-release operational sweep before launching a pricing change, migration, or flagship feature"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["markdown", "codebase", "url", "csv"]
risk_level: "read-only"
creator:
  name: "Garry Tan"
  github: "garrytan"
  x: "garrytan"
  source_url: "https://github.com/garrytan/gstack"
tags: ["yc", "ceo-review", "startup-ops", "product-strategy", "autoplan"]
updated_at: "2026-12-12"
---

## Purpose

Return a decision memo with customer evidence, cheapest experiment and stop condition. Separate stated interest from paid demand.

## When to Use

- Before committing engineering weeks to a new product bet, pivot, or pricing tier (`/plan-ceo-review`).
- When aligning CEO, PM, Design, and Engineering on one end-to-end execution sequence (`/autoplan`).
- Prior to high-stakes customer launches, billing changes, or infrastructure cutovers (`/careful`).

## Instructions

1. **Run the CEO Premise & Wedge Interrogation**:
   - State the exact user pain, the 10x wedge vs. incumbents, and what happens if you do *nothing* for 90 days.
   - Separate **must-ship wedge** (proves demand this week) from **ego scope** (premature dashboards, settings panels, and enterprise toggles).
   - Explicitly declare the single north-star metric that moves within 14 days of launch.
2. **Execute the Multi-Hat `/autoplan` Pass**:
   - **CEO Hat**: Does this increase distribution, retention, or willingness to pay—or is it busywork?
   - **Design / DX Hat**: Walk the exact first 60 seconds of a cold user landing on the flow; flag every friction click and dead end.
   - **Engineering Hat**: Identify the riskiest technical assumption to prototype first and name the rollback plan.
3. **Produce a 1-Page Founder Decision Brief**:
   - Include: `The Bet` (2 sentences), `Non-Goals` (explicit cut list), `14-Day Proof Metric`, `Sequenced Milestones` (owner + day), and `Kill Criteria` (when to stop).
4. **Apply `/careful` Pre-Launch Guardrails** when reviewing an imminent release:
   - Audit data loss vectors, billing/entitlement edge cases, auth leakage, and customer support readiness.
   - Classify blockers as `SHIP-STOPPER`, `FIX-IN-24H`, or `DEFER`.

## Guardrails

- Never rubber-stamp a vague roadmap—always cut at least 30% of proposed v1 scope into an explicit `Not Now` list.
- Ground every recommendation in the provided product artifacts, codebase reality, or customer data; mark unverified market assumptions as `[ASSUMPTION]`.
- Do not fabricate TAM numbers, competitor pricing, or conversion benchmarks.

## Example Prompt

```text
Run the gstack-ceo-office skill on ./docs/q3-self-serve-plan.md. Give me an uncompromising CEO wedge review, cut non-essential v1 scope, and output a sequenced /autoplan execution brief with a /careful pre-launch checklist.
```
