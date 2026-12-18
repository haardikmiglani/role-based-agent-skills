---
name: "sql-metric-definition-auditor"
description: "Use when a SQL metric disagrees across reports. Return a metric contract with grain, filters, timezone and a tie-out query."
display_name: "SQL Metric Logic & Funnel Query Auditor"
slug: "sql-metric-definition-auditor"
source_type: "role-native"
highlights: "Catches many-to-many join fan-outs, UTC timezone drift, survivorship bias, and denominator leaks across dbt and BI SQL models."
primary_role: "data-analyst"
roles: ["data-analyst", "cfo-fpa", "performance-marketer", "business-ops"]
summary: "Audit warehouse SQL and dbt models to catch join fan-outs, timezone mismatches, survivorship bias, and inconsistent KPI definitions."
use_cases:
  - "Debugging why Looker/Metabase revenue totals diverge from Stripe or Finance's P&L"
  - "Reviewing dbt model PRs for accidental many-to-many join duplication and broken null handling"
  - "Standardizing conversion funnel and retention cohort SQL across Product and Marketing dashboards"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["codebase", "csv", "markdown"]
risk_level: "read-only"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags: ["sql", "dbt", "analytics", "data-quality", "metrics"]
updated_at: "2026-12-10"
---

## Purpose

Return a metric contract with grain, filters, timezone and a tie-out query. Compare distinct keys before and after joins to isolate fan-out.

## When to Use

- Whenever two dashboards report different numbers for ARR, active users, conversion rate, or CAC.
- During code review of new dbt models, LookML explores, or ad-hoc board-meeting SQL queries.
- Before migrating warehouse tables or deprecating legacy event tracking schemas.

## Instructions

1. **Map Grain & Joins**: For every CTE and `JOIN`, explicitly state the expected primary key grain (e.g., `1 row per invoice_id`). Flag any join where the right-hand table is not demonstrably unique on the join key (`FAN-OUT RISK`).
2. **Run the 6-Point Analytics Integrity Audit**:
   - **Join & Aggregation Safety**: Check `SUM()`/`COUNT()` over joined tables without pre-aggregation or `COUNT(DISTINCT ...)`.
   - **Filter & Null Leaks**: Check `LEFT JOIN` conditions mistakenly placed in the `WHERE` clause (turning it into an `INNER JOIN`), and `!=` filters dropping `NULL` rows unintentionally.
   - **Timezones & Partial Periods**: Verify UTC vs. billing timezone consistency, inclusive/exclusive end-date boundaries (`<` vs. `BETWEEN`), and exclusion of incomplete current days/months from trend comparisons.
   - **Identity & Deduping**: Verify webhook retries, test accounts, internal employee emails, and refunded/voided invoices are handled explicitly.
   - **Denominator Alignment**: Confirm funnel conversion rates use matched cohort windows rather than mismatched period totals.
   - **Query Performance**: Flag full-table scans on partitioned event tables missing partition predicates.
3. **Deliver Audit Report + Corrected SQL**: List every defect by severity (`Silent Data Corruption | Edge Case | Performance`), show a minimal failing toy example, and provide the corrected CTE structure plus recommended dbt schema tests (`unique`, `not_null`, `relationships`).

## Guardrails

- Never execute `DROP`, `DELETE`, `TRUNCATE`, or `UPDATE` statements; keep all warehouse inspection strictly read-only.
- State the SQL dialect assumed (Postgres, BigQuery, Snowflake, DuckDB) if not obvious from project files.
- Never guess business definitions (e.g., whether churn counts on cancel date vs. period end); surface the ambiguity explicitly for stakeholder confirmation.

## Example Prompt

```text
Apply sql-metric-definition-auditor to ./analytics/models/marts/fct_monthly_arr.sql and ./analytics/models/staging/stg_invoices.sql.
Find why April ARR is 8% higher than Stripe, explain the root cause, and provide corrected SQL plus dbt tests.
```
