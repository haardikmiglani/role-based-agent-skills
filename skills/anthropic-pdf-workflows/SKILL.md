---
name: "anthropic-pdf-workflows"
description: "Use when PDF tables, forms or packets need extraction or assembly. Return a page manifest and extracted fields with page references."
display_name: "Anthropic PDF Document Workflows"
slug: "anthropic-pdf-workflows"
source_type: "official-vendor"
upstream_repo: "anthropics/skills"
install_cmd: "npx skills add anthropics/skills --skill pdf"
highlights: "Official Anthropic PDF skill for structured table extraction, form filling, packet assembly, and invoice/contract PDF audits."
primary_role: "accountant"
roles: ["accountant", "cfo-fpa", "legal-counsel", "executive-assistant", "hr-recruiter", "business-ops"]
summary: "Extract tables from financial and legal PDFs, assemble executive packets, and audit multi-page document discrepancies."
use_cases:
  - "Extract line-item invoice, bank statement, or vendor PDF tables into clean CSV/JSON reconciliation sheets"
  - "Assemble, paginate, and verify board packets, signed contract bundles, or employee onboarding PDFs"
  - "Cross-check executed PDF order forms against billing terms and renewal clauses for discrepancies"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["PDF documents", "reconciliation or extraction schema", "packet assembly checklist"]
risk_level: "file-write"
creator:
  name: "Anthropic"
  github: "anthropics"
  x: "AnthropicAI"
  source_url: "https://github.com/anthropics/skills"
tags: ["pdf", "accounting", "legal-ops", "documents", "official"]
updated_at: "2026-12-13"
---

# Anthropic PDF Document Workflows

## Purpose

Return a page manifest and extracted fields with page references. Flag unreadable cells and reconcile totals before reuse.

## When to Use
- When Accountants or FP&A teams extract line items from vendor invoices, tax filings, or bank statement PDFs.
- When Legal, HR, or Executive Assistants merge signed exhibits, fill standard forms, or audit redlined PDF packets.
- When Business Ops needs repeatable structured JSON/CSV outputs from multi-page vendor quotes and SOWs.

## Instructions
1. **Inspect Document Structure First**: Verify page count, text-layer vs. scanned OCR quality, embedded form field names, and table layouts before extracting or modifying data.
2. **Extract with Schema & Checksum Verification**: Map extracted tables into strict typed columns (dates in ISO `YYYY-MM-DD`, currency as exact decimal strings) and reconcile column subtotals against printed PDF totals.
3. **Preserve Source Integrity**: Never overwrite original executed PDFs; write extracted CSV/JSON artifacts or newly merged/filled PDFs to clearly named output paths.
4. **Verify Form & Layout Fidelity**: When filling PDF forms or assembling packets, confirm no text overflows field bounds, pages are ordered correctly, and signature/exhibit references match the table of contents.
5. **Emit Audit Trail Summary**: Report total pages processed, extracted row counts, reconciled vs. mismatched totals, and any low-confidence OCR cells requiring human review.

## Guardrails
- Never guess illegible numbers or scanned tax/bank figures; flag every ambiguous cell explicitly for manual verification.
- Never alter or strip cryptographic digital signatures on executed legal contracts.
- Keep confidential payroll, tax ID, and legal PDFs local—never upload sensitive files to third-party web converters.

## Example Prompt
Use Anthropic PDF Document Workflows to extract all invoice line items from `docs/q4-vendor-invoices.pdf` into `out/q4-invoices.csv`, verify that extracted line totals equal each invoice grand total, and flag any tax or currency mismatches.
