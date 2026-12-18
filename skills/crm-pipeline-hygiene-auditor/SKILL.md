---
name: "crm-pipeline-hygiene-auditor"
description: "Use when a pipeline export needs stale or duplicate deal cleanup. Return a queue by opportunity ID with reason and suggested owner action."
display_name: "CRM Pipeline Hygiene & Deal Risk Auditor"
slug: "crm-pipeline-hygiene-auditor"
source_type: "role-native"
primary_role: "revops-sales-ops"
roles:
  - "revops-sales-ops"
  - "sales-ae"
  - "cfo-fpa"
  - "business-ops"
summary: "Audit CRM opportunity exports for stale deals, slipped close dates, single-threaded risk, and inflated commit forecasts."
highlights: "Flags zombie pipeline, missing champion contacts, stage-duration anomalies, and push-rate red flags across HubSpot or Salesforce exports."
use_cases:
  - "Running a pre-forecast hygiene audit on a Salesforce or HubSpot opportunities CSV before Monday's CRO review"
  - "Quantifying real weighted pipeline coverage after stripping out ghosted or slipped-3x deals"
  - "Generating per-rep action checklists to clean up missing close plans, next steps, and buying-committee gaps"
agents:
  - "claude-code"
  - "cursor"
  - "gemini-cli"
  - "codex"
  - "windsurf"
inputs:
  - "csv"
  - "xlsx"
  - "json"
risk_level: "read-only"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags:
  - "revops"
  - "crm-hygiene"
  - "pipeline-audit"
  - "salesforce"
  - "hubspot"
updated_at: "2026-12-12"
---

## Purpose

Return a queue by opportunity ID with reason and suggested owner action. Keep suspected duplicates separate until IDs and account match.

## When to Use

- Weekly or mid-quarter prior to executive forecast calls and board pack preparation.
- When headline pipeline coverage looks healthy (`4x` quota) yet win rates and quarterly attainment keep missing plan.
- Onboarding a new RevOps team to establish objective stage exit criteria and data-hygiene scorecards.

## Instructions

1. **Ingest & Validate CRM Schema**:
   - Inspect columns (`opportunity_id`, `account`, `owner`, `stage`, `amount`, `close_date`, `created_date`, `last_activity_date`, `stage_entered_date`, `push_count`, `contact_count`, `forecast_category`, `next_step`).
   - State explicitly which fields are missing so missing-data gaps are distinguished from confirmed deal risk.
2. **Run 7 Deterministic Hygiene Checks**:
   - **Past-Due Close Dates**: Open opportunities with `close_date < today`.
   - **Zombie / Stale Deals**: No logged buyer activity in `>14 days` (SMB/Mid-Market) or `>21 days` (Enterprise), or time-in-stage exceeding `2x` median won cycle time.
   - **Chronic Pushers**: `push_count >= 2` or close date shifted across quarter boundaries while remaining in `Commit`.
   - **Single-Threaded Late-Stage Risk**: Deals above mid-market ACV in Proposal/Negotiation with `< 2` engaged buyer contacts.
   - **Missing / Stale Next Steps**: Blank `next_step`, vague filler (`"following up"`, `"waiting on client"`), or undated actions.
   - **Commit Category Inflation**: Deals tagged `Commit` that fail basic exit criteria (no mutual close plan, no legal/procurement step, or close date within 7 days with zero recent activity).
   - **Coverage & Concentration Risk**: Compute raw vs. **Hygiene-Adjusted Pipeline Coverage** per segment/rep and flag if `>35%` of quarterly commit rests on a single mega-deal.
3. **Output Executive & Rep-Level Reports**:
   - **Executive Summary Table**: Raw Pipeline vs. Clean Pipeline, At-Risk Commit $, Top 10 Deals Needing Inspection.
   - **Rep Hygiene Scorecard**: Ranked table of hygiene score (0–100), overdue deals, stale deals, and exact cleanup actions due before Friday.
   - **Root-Cause Recommendations**: Specific CRM validation rules or stage exit gates to prevent recurring drift.

## Guardrails

- Never auto-close or mutate live CRM records; output a read-only audit report and suggested cleanup CSV for rep/manager review.
- Account for deal-size tiers before flagging cycle duration (an enterprise 9-month deal should not be judged by SMB 30-day thresholds).
- Keep all currency totals reconciled to the exact penny/dollar from the source export.

## Example Prompt

> Use `crm-pipeline-hygiene-auditor` on `exports/q4-open-opportunities.csv` (today is 2026-12-12, quarterly quota is $1.8M). Calculate clean vs. raw pipeline coverage, flag every Commit deal with push-count or single-threaded risk, and generate a rep-by-rep cleanup checklist.
