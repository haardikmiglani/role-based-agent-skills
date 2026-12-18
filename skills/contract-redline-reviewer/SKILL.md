---
name: "contract-redline-reviewer"
description: "Use when a vendor MSA or DPA needs proposed fallback language. Return a clause-by-clause issue log with exact text, exposure and fallback."
display_name: "Commercial MSA & DPA Redline Reviewer"
slug: "contract-redline-reviewer"
source_type: "role-native"
highlights: "Scores incoming MSAs and DPAs against 10 high-risk clauses (uncapped liability, AI training rights, auto-renewal) with fallback wording."
primary_role: "legal-counsel"
roles: ["legal-counsel", "sales-ae", "cfo-fpa", "coo"]
summary: "Analyze incoming customer or vendor MSAs and DPAs against your fallback playbook to flag uncapped liability, IP traps, and renewal risks."
use_cases:
  - "First-pass redlining of an enterprise customer's 35-page procurement MSA before outside counsel review"
  - "Comparing vendor Data Processing Addendums (DPAs) against standard GDPR subprocessor and breach-notice SLAs"
  - "Giving Sales AEs clear fallback clause language for indemnity, liability caps, and termination for convenience"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["pdf", "markdown"]
risk_level: "read-only"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags: ["legal", "msa", "dpa", "contract-review", "redlines"]
updated_at: "2026-12-10"
---

## Purpose

Return a clause-by-clause issue log with exact text, exposure and fallback. Flag missing negotiation authority for counsel.

## When to Use

- Whenever a prospect sends back redlines on your standard Master Services Agreement or sends their own procurement paper.
- Before signing a high-value SaaS vendor contract with auto-renewal, data usage, or AI-training clauses.
- When reviewing Data Processing Addendums for breach notification windows, SCCs, and subprocessor notice rights.

## Instructions

1. **Inspect Both Contract & Playbook**: Read the incoming agreement (and the company's legal fallback playbook, if supplied). Identify governing law, term, renewal mechanics, and party roles (Vendor vs. Customer).
2. **Audit 10 High-Risk Clauses**:
   - Limitation of Liability (super-caps, uncapped carve-outs, consequential damages waiver).
   - Indemnification (IP, data breach, mutual vs. one-sided).
   - Intellectual Property & AI/ML Data Training Rights.
   - Termination for Convenience & Refund Obligations.
   - Auto-Renewal Notice Windows & Price Increase Caps.
   - SLA Credits & Chronic Failure Termination Triggers.
   - Data Breach Notification SLA (e.g., 24h vs. 72h) & Subprocessor Objection Rights.
   - Assignment / Change-of-Control Restrictions.
   - Payment Terms (`Net 30` vs. `Net 90`), Audit Rights, and Insurance Minimums.
   - Publicity / Logo Rights and Non-Solicitation Covenants.
3. **Produce a Structured Issue Matrix**: For each flagged clause, output `Section #`, `Risk Severity (Blocker | Negotiate | Accept)`, `Plain-English Exposure`, `Proposed Redline Wording`, and `Fallback Position`.

## Guardrails

- Explicitly note at the top of every review that output is an AI-assisted issue-spotting brief and NOT formal legal advice; licensed counsel must approve final execution text.
- Never silently omit ambiguous defined terms (e.g., overly broad definitions of "Confidential Information" or "Deliverables").
- Quote exact section numbers and verbatim language when flagging risky terms.

## Example Prompt

```text
Use contract-redline-reviewer on ./acme-enterprise-msa.md against ./our-legal-playbook.md.
Classify every non-standard clause by severity and draft clean redline counter-language for liability caps and AI data usage.
```
