---
name: "anthropic-knowledge-legal-ops"
description: "Use when an NDA or contract needs routing against a legal playbook. Return a clause routing table with policy citations."
display_name: "Anthropic Legal & Compliance Ops"
slug: "anthropic-knowledge-legal-ops"
source_type: "official-vendor"
upstream_repo: "anthropics/knowledge-work-plugins"
install_cmd: "claude plugin marketplace add anthropics/knowledge-work-plugins && claude plugin install legal@knowledge-work-plugins"
highlights: "Official 37k+ star Anthropic knowledge-work plugin for NDA triage, vendor contract risk classification, and legal playbook responses."
primary_role: "legal-counsel"
roles: ["legal-counsel", "coo", "cfo-fpa", "business-ops", "sales-ae"]
summary: "Triage NDAs, classify commercial contract risks against company playbooks, and draft templated legal responses."
use_cases:
  - "Rapidly triage inbound customer NDAs into auto-approve, standard fallback, or counsel-escalation tiers"
  - "Summarize non-standard indemnity, liability cap, and data-residency deviations for CFO and Deal Desk review"
  - "Draft crisp, business-friendly legal response emails explaining fallback positions to counterparty counsel"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["NDA or commercial contract text", "company legal fallback playbook", "deal metadata"]
risk_level: "read-only"
creator:
  name: "Anthropic"
  github: "anthropics"
  x: "AnthropicAI"
  source_url: "https://github.com/anthropics/knowledge-work-plugins"
tags: ["legal", "nda-triage", "compliance", "contracts", "official"]
updated_at: "2026-12-13"
---

# Anthropic Legal & Compliance Ops

## Purpose

Return a clause routing table with policy citations. Escalate unmapped language to counsel and leave approval pending.

## When to Use
- When Sales or Procurement submits an inbound mutual/one-way NDA, DPA, or vendor order form for first-pass triage.
- When Legal Counsel needs a structured deviation table comparing counterparty terms to company fallback thresholds.
- When Operations or Finance needs a plain-English risk summary before approving a renewal or enterprise agreement.

## Instructions
1. **Classify Agreement & Triage Tier**: Identify agreement type (NDA, MSA, DPA, Order Form), governing law, term/auto-renewal, and assign Green (standard), Yellow (playbook fallback needed), or Red (counsel escalation required).
2. **Audit High-Risk Clauses**: Inspect limitation of liability caps, super-caps, indemnification scope, IP ownership/residuals, non-solicit/exclusivity, and data security/breach notification SLAs.
3. **Map Deviations to Fallback Positions**: For every Yellow/Red clause, cite the exact section number, quote the problematic language, explain commercial exposure, and propose approved fallback wording.
4. **Check Cross-Functional Dependencies**: Flag operational commitments (e.g., custom uptime SLAs, 24-hour breach notices, on-prem hosting, or custom payment terms) that require Engineering, Security, or CFO approval.
5. **Draft Counterparty Cover Note**: Produce a concise, collaborative summary email ready for counsel review explaining each requested revision and its business rationale.

## Guardrails
- Always label output as an operational triage draft for attorney review—never present AI analysis as binding legal advice.
- Never approve uncapped liability, broad IP assignment, or non-compete clauses without explicit General Counsel sign-off.
- Do not fabricate statutory citations, case law, or regulatory clauses not verified in the provided documents.

## Example Prompt
Use Anthropic Legal & Compliance Ops to triage `docs/acme-mutual-nda.txt` against our standard NDA fallback rules, classify it as Green/Yellow/Red, flag any residuals or non-solicit traps, and draft a concise cover note for counsel review.
