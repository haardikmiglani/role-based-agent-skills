---
name: "agency-agents-org"
description: "Use when a project needs work split across business teams. Return a handoff table with one accountable role, input and acceptance check per deliverable."
display_name: "Agency Agents (Org Personas)"
slug: "agency-agents-org"
source_type: "curated-upstream"
upstream_repo: "msitarzewski/agency-agents"
install_cmd: "git clone https://github.com/msitarzewski/agency-agents"
highlights: "174k+ star library of specialized cross-functional AI agent personas covering Executive, Marketing, Sales, Product, and Ops."
primary_role: "coo"
roles: ["coo", "ceo", "marketing-executive", "social-media-creator", "product-marketer", "sales-ae"]
summary: "Deploy specialized department agent personas with clear deliverables, handoff contracts, and domain review checklists."
use_cases:
  - "Coordinate a cross-functional product launch across PMM, Social, Sales Enablement, and Ops"
  - "Run structured red-team reviews of GTM campaigns from distinct functional viewpoints"
  - "Standardize department handoff artifacts between Marketing, Sales, and Operations"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["campaign or launch brief", "target audience ICP", "team org goals"]
risk_level: "read-only"
creator:
  name: "Michael Sitarzewski"
  github: "msitarzewski"
  source_url: "https://github.com/msitarzewski/agency-agents"
tags: ["org-personas", "cross-functional", "gtm", "operations", "marketing"]
updated_at: "2026-12-13"
---

# Agency Agents (Org Personas)

## Purpose

Return a handoff table with one accountable role, input and acceptance check per deliverable. Merge overlapping mandates before assigning work.

## When to Use
- When planning a launch that requires coordinated positioning, social distribution, sales enablement, and operational readiness.
- When a single founder or lean team needs specialist feedback across CMO, PMM, Sales AE, and COO lenses.
- When standardizing repeatable agency-grade deliverables across multiple client or internal workstreams.

## Instructions
1. **Select Functional Specialists**: Pick only the 2–4 department personas relevant to the brief (e.g., Product Marketer, Social Creator, Sales AE, COO) to avoid diluted generic advice.
2. **Define Deliverable Contracts**: For each active persona, specify the exact artifact required (messaging matrix, 7-day social distribution plan, objection sheet, or launch runbook) and measurable exit criteria.
3. **Execute Sequential Handoffs**: Pass validated upstream outputs (positioning and ICP proof points) into downstream personas (outbound messaging, social hooks, and sales decks) so claims stay consistent.
4. **Run Cross-Functional Conflict Check**: Surface contradictions between promises made in marketing copy, sales commitments, and operational delivery capacity before sign-off.
5. **Emit Unified Executive Summary**: Consolidate owners, launch dates, dependencies, and open risks into a single table for leadership approval.

## Guardrails
- Never invent customer testimonials, revenue numbers, or unverified product capabilities when drafting GTM collateral.
- Do not activate every persona simultaneously; cap active viewpoints to keep context sharp and actionable.
- Require human sign-off before publishing external campaigns or sending prospect communications.

## Example Prompt
Using Agency Agents (Org Personas), run a coordinated launch review for our Q2 Enterprise SSO release across Product Marketer, Social Media Creator, Sales AE, and COO personas, outputting a unified messaging matrix, handoff checklist, and risk register.
