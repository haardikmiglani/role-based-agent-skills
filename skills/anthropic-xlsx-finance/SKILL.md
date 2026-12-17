---
name: "Anthropic XLSX Financial Modeler"
slug: "anthropic-xlsx-finance"
source_type: "official-vendor"
upstream_repo: "anthropics/skills"
install_cmd: "/plugin marketplace add anthropics/skills && /plugin install document-skills@anthropic-agent-skills"
highlights: "Anthropic's official spreadsheet skill—builds dynamic formula-driven .xlsx models, recalculates via LibreOffice, and verifies zero formula errors."
primary_role: "cfo-fpa"
roles: ["cfo-fpa", "accountant", "ceo", "data-analyst", "business-ops"]
summary: "Build, edit, and audit native .xlsx financial models with dynamic Excel formulas, institutional formatting, and zero formula errors."
use_cases:
  - "Constructing a 3-statement or SaaS ARR/runway .xlsx workbook with separated Inputs, Calculations, and Summary tabs"
  - "Auditing an inherited Excel budget model for hardcoded overrides, broken #REF!/#VALUE! formulas, and circular references"
  - "Converting messy CSV/ERP exports into board-ready formatted Excel workbooks verified via LibreOffice recalculation"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["xlsx", "csv", "markdown"]
risk_level: "shell-exec"
creator:
  name: "Anthropic"
  github: "anthropics"
  x: "AnthropicAI"
  source_url: "https://github.com/anthropics/skills/tree/main/skills/xlsx"
tags: ["excel", "xlsx", "financial-modeling", "fpa", "anthropic-official"]
updated_at: "2026-12-12"
---

## Purpose

Generate real, living Excel workbooks that CFOs and auditors actually trust—never static value dumps where changing one growth assumption fails to recalculate downstream tabs. Based on Anthropic's official `xlsx` skill in `anthropics/skills`, this workflow enforces formula-first workbook architecture, institutional color/number formatting, and mandatory LibreOffice formula verification.

## When to Use

- Building SaaS cohort models, 13-week cash flow forecasts, headcount budgets, or board financial packages as `.xlsx` files.
- Editing existing company spreadsheets while preserving all linked formulas, named ranges, and cell formatting (`openpyxl`).
- Auditing a workbook before board distribution or investor due diligence to guarantee zero formula errors.

## Instructions

1. **Enforce Formula-First Architecture**:
   - **Never hardcode calculated totals, ratios, or projections**—write real Excel formulas (`SUM`, `SUMIFS`, `INDEX/MATCH`, `IFERROR`, `XIRR`, `NPV`) referencing explicit assumption cells.
   - Separate tabs cleanly: `01_Assumptions` (drivers), `02_Revenue_Cohorts` / `03_OpEx_Headcount`, and `00_Executive_Summary`.
2. **Apply Institutional Financial Formatting Standards**:
   - Color-code font semantics consistently: **Blue (`#0000FF`)** for hardcoded user inputs, **Black (`#000000`)** for same-sheet formulas, **Green (`#008000`)** for cross-sheet links.
   - Standardize number formats: currency `#,##0;(#,##0);"-"`, percentages `0.0%`, multiples `0.0"x"`, explicit unit headers (`$ in thousands`).
   - Auto-size column widths with breathing room (`+4` chars) and freeze header/label panes so zero `###` truncation appears.
3. **Recalculate & Verify Zero Formula Errors**:
   - After writing/editing the `.xlsx` with Python (`openpyxl` / `pandas`), run headless LibreOffice conversion (`soffice --headless --convert-to xlsx` or PDF render) so every formula evaluates cleanly.
   - Scan every cell across every worksheet to assert **0 occurrences** of `#REF!`, `#DIV/0!`, `#VALUE!`, `#NAME?`, `#N/A`, or `#NUM!`.
4. **Deliver Model Audit Note**:
   - Summarize key outputs (ending cash, runway months, ARR/margin summary), list every explicit assumption cell, and confirm zero formula errors after recalculation.

## Guardrails

- Never overwrite formulas in an existing workbook with static values from `data_only=True` reads—always preserve formula strings when modifying existing `.xlsx` files.
- Wrap division formulas in explicit denominator checks (`IF(B12=0, 0, B10/B12)`) rather than masking structural bugs with blanket `IFERROR`.
- Explicitly document currency, fiscal year calendar, and accrual vs. cash basis on cell `A2` of the summary tab.

## Example Prompt

```text
Use anthropic-xlsx-finance on ./data/trailing-12m-actuals.csv to build ./models/fy2027-saas-operating-plan.xlsx with Assumptions, Cohort Revenue, Headcount OpEx, and Executive Summary tabs. Use dynamic Excel formulas only, apply Wall Street color coding, recalculate via LibreOffice, and confirm zero formula errors.
```
