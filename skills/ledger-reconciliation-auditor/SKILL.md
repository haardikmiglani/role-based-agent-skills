---
name: "ledger-reconciliation-auditor"
description: "Use when bank and ledger exports need matching. Return a reconciliation by currency with matched IDs, residual and exceptions."
display_name: "General Ledger & Bank Reconciliation Auditor"
slug: "ledger-reconciliation-auditor"
source_type: "role-native"
highlights: "Runs a 4-tier cent-level tie-out matching Stripe/Mercury/Brex payouts, processing fees, duplicates, and timing variances against GL exports."
primary_role: "accountant"
roles: ["accountant", "cfo-fpa", "business-ops"]
summary: "Cross-check bank statement exports against general ledger CSVs to isolate timing differences, duplicate entries, and uncoded transactions."
use_cases:
  - "Reconciling monthly Stripe, Mercury, or Brex CSV exports against QuickBooks/NetSuite ledger lines"
  - "Detecting duplicate vendor bills, missing invoice attachments, and misclassified SaaS spend"
  - "Generating an audit-ready reconciliation workpaper with exact cent-level tie-outs"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["csv", "xlsx", "pdf"]
risk_level: "read-only"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags: ["accounting", "reconciliation", "general-ledger", "audit", "bookkeeping"]
updated_at: "2026-12-10"
---

## Purpose

Return a reconciliation by currency with matched IDs, residual and exceptions. A bank line with two equal candidates stays unmatched.

## When to Use

- During monthly or weekly bank, payment processor (Stripe/PayPal), and corporate card reconciliations.
- Before external financial audits or tax filing prep when uncategorized balances need cleanup.
- When investigating why a clearing account (e.g., Stripe Clearing or Payroll Liability) does not zero out.

## Instructions

1. **Validate Input Integrity**: Verify date ranges, currency codes, opening/closing balances, and column signs (debits vs. credits) across both the Bank/Processor CSV and General Ledger export.
2. **Run 4-Tier Matching Pass**:
   - **Exact Match**: Same amount, matching date (+/- 3 business days), and normalized vendor name.
   - **Batch / Fee Split Match**: Group gross settlements minus processing fees (e.g., Stripe payouts) against ledger deposits and fee lines.
   - **Duplicate & Anomaly Detection**: Flag identical amounts to the same vendor within 7 days, round-number outliers, or entries posted to suspense/uncategorized accounts.
   - **Unmatched Items**: Split cleanly into `In Bank, Missing in GL` and `In GL, Missing in Bank (Outstanding Checks / Timing)`.
3. **Output the Reconciliation Tie-Out Schedule**:
   - Summary Rollforward (`Bank Ending Balance + Deposits in Transit - Outstanding Disbursements = Adjusted Bank Balance` vs. `GL Ending Balance`).
   - Prioritized Exception Table sorted by absolute dollar impact, with proposed GL account coding and adjusting journal entry drafts (`Debit / Credit / Memo`).

## Guardrails

- Never round away discrepancies; reconcile strictly to the exact cent (`$0.00` unexplained variance target).
- Do not directly post journal entries to accounting software; output draft entries for CPA/controller sign-off.
- Flag multi-currency FX gains/losses separately rather than forcing exact nominal matches.

## Example Prompt

```text
Apply ledger-reconciliation-auditor to ./nov-mercury-statement.csv and ./nov-gl-cash.csv.
Produce the tie-out rollforward, list all unmatched items over $25, and draft adjusting journal entries for bank fees and Stripe settlements.
```
