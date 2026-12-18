---
name: "month-end-close-checklist"
description: "Use when a trial balance needs month-end close review. Return a close tracker with account variance, supporting schedule and owner."
display_name: "Month-End Close Variance & Journal Prep"
slug: "month-end-close-checklist"
source_type: "role-native"
highlights: "Runs P&L and balance-sheet flux analysis to catch missing SaaS/payroll accruals and prepaid amortization errors before Day 5 close."
primary_role: "accountant"
roles: ["accountant", "cfo-fpa"]
summary: "Review trial balance exports to spot month-over-month P&L anomalies, missing accruals, prepaid amortizations, and close blockers."
use_cases:
  - "Running a flux analysis comparing current month P&L accounts against prior month and budget"
  - "Checking recurring SaaS, payroll, and contractor accruals to ensure expenses land in the right period"
  - "Preparing a clean close sign-off binder for the controller or fractional CFO"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["csv", "xlsx", "markdown"]
risk_level: "read-only"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags: ["month-end-close", "flux-analysis", "accruals", "trial-balance", "accounting"]
updated_at: "2026-12-12"
---

## Purpose

Return a close tracker with account variance, supporting schedule and owner. Keep the period open for unreconciled control totals.

## When to Use

- Between Business Days 2 and 5 of month-end close after initial bank feeds and AP bills are booked.
- Before publishing monthly P&L, Balance Sheet, and Cash Flow statements to leadership or investors.
- When reviewing deferred revenue and prepaid expense rollforwards for GAAP/accrual compliance.

## Instructions

1. **Load Comparative Financials**: Inspect the current month Trial Balance, prior 3 months P&L, and active Prepaid/Deferred Revenue schedules.
2. **Execute Automated Flux Checks**:
   - Flag any P&L line with a month-over-month variance exceeding both `15%` and `$1,000` (or user-specified materiality threshold).
   - Detect recurring monthly vendors (rent, AWS, payroll, core SaaS) present in the prior 2 months but missing in the current period -> flag as `POTENTIAL MISSING ACCRUAL`.
   - Flag negative balances in normally positive asset/expense accounts (or vice versa).
3. **Verify Balance Sheet Hygiene**:
   - Confirm Prepaid Expense, Fixed Asset Depreciation, and Deferred Revenue amortization schedules tie to ending GL balances.
   - Check that Undeposited Funds, Payroll Clearing, and Suspense accounts equal `$0.00`.
4. **Produce Close Review Report**: Output a status table (`Pass | Review Needed | Blocker`), a Flux Commentary draft for CFO review, and recommended accrual/reclass journal entries.

## Guardrails

- Explicitly state the materiality threshold used for variance flags at the top of the report.
- Never alter historical closed-period numbers; recommend current-period true-ups or flag prior-period adjustments clearly for controller approval.
- Clearly distinguish cash-basis items from GAAP accrual adjustments.

## Example Prompt

```text
Run month-end-close-checklist on ./nov-trial-balance.csv, ./pnl-trailing-3m.csv, and ./prepaids-schedule.csv.
Flag variances over 15% or $1,500, identify missing recurring accruals, and draft the flux commentary for our CFO.
```
