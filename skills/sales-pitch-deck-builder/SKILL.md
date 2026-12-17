---
name: "Enterprise Sales Pitch Deck Builder"
slug: "sales-pitch-deck-builder"
source_type: "role-native"
highlights: "Builds prospect-tailored sales pitch decks from discovery notes—mapping their exact pain, cost of inaction, solution architecture, ROI math, and timeline."
primary_role: "sales-ae"
roles: ["sales-ae", "product-marketer", "sdr-bdr", "customer-success", "ceo"]
summary: "Generate account-specific enterprise sales pitch decks and ROI business cases from discovery transcripts, prospect intel, and case studies."
use_cases:
  - "Building a tailored 10-slide executive proposal deck for a VP/CFO champion after a discovery call"
  - "Converting raw discovery notes and pricing tiers into a clean ROI business-case slide deck ready to export to .pptx or Slidev"
  - "Customizing a master sales narrative for a specific vertical (FinTech, Healthcare, DevTools) with relevant proof and security slides"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["markdown", "csv", "pptx", "pdf"]
risk_level: "file-write"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags: ["sales-deck", "pitch-deck", "enterprise-sales", "roi-case", "sales-enablement"]
updated_at: "2026-12-12"
---

## Purpose

Kill the dreaded 35-slide generic "About Us / Our History / Our Awards" corporate deck that puts enterprise buyers to sleep in slide 2. This skill builds tight, buyer-centric sales pitch decks engineered to get forwarded internally to the Economic Buyer—grounding every slide in the prospect's own verbatim pain, quantified cost of inaction, tailored architecture, and transparent ROI payback math.

## When to Use

- Right after a strong discovery call when preparing a tailored executive demo or commercial proposal deck.
- Equipping an internal Champion with a 6–8 slide "leave-behind business case" they can present to their CFO or VP when you are not in the room.
- Creating verticalized sales master decks with Product Marketing for new ICP segments.

## Instructions

1. **Extract Buyer Ground Truth First**:
   - Read discovery transcripts, CRM notes, and prospect research to lock: `Prospect Name & Stakeholders`, `Top 3 Verbatim Pain Points`, `Current Stack / Workflow`, `Quantified Cost of Inaction`, `Target Go-Live Date`, and `Known Objections / Security Needs`.
2. **Architect a Tight 9-Slide Buyer-First Narrative**:
   - **Slide 1 — Executive Cover**: Prospect logo/name + crisp outcome headline (never just *"Product Overview"*).
   - **Slide 2 — What We Heard (Current State)**: Mirror their exact stated workflow bottlenecks using their own words—prove you listened.
   - **Slide 3 — The Cost of Waiting**: Quantify status-quo drag (hours wasted, churn, slow close, compliance exposure) using transparent formula inputs.
   - **Slide 4 — The Future State (3-Step Mechanism)**: Show how your product resolves their exact 3 bottlenecks—zero irrelevant feature dumps.
   - **Slide 5 — How It Fits Your Stack**: Simple left-to-right integration diagram naming *their* real tools (e.g., Snowflake, Okta, HubSpot, Slack).
   - **Slide 6 — Relevant Customer Proof**: 1 matched peer case study (`Before -> After -> Verified Metric` + quote).
   - **Slide 7 — Security, Compliance & Risk**: Direct answers to SOC 2, SSO/SAML, RBAC, data residency, and deployment model.
   - **Slide 8 — Quantified ROI & Commercial Options**: Clear 2-option investment table (Good vs. Recommended) + transparent payback-months calculation.
   - **Slide 9 — Mutual Implementation Plan (30-Day Go-Live)**: Concrete milestone timeline working backward from their target launch date.
3. **Enforce Scannable Slide Density & Action Titles**:
   - Every slide title must state the business conclusion (`<= 12 words`).
   - Limit slide body to `<= 45 words` + 1 clear visual/table specification; place talk-track coaching and objection pivots in `Speaker Notes`.
4. **Support Direct Export Formats**:
   - Output clean Markdown slide spec (Marp/Slidev compatible) AND optionally pair with `anthropic-pptx-boardroom` to compile a native `.pptx` file verified via LibreOffice.

## Guardrails

- Never put an "About Our Company" or founder bio slide in Slides 1–3; earn attention with the buyer's problem first.
- Never fabricate ROI multiples, customer logos, or security certifications—flag missing proof as `[INSERT VERIFIED CASE STUDY]` or `[CONFIRM WITH BUYER]`.
- Keep ROI calculations conservative and fully editable so the prospect's CFO can verify every assumption.

## Example Prompt

```text
Use sales-pitch-deck-builder with ./deals/acme/discovery-transcript.md, ./deals/acme/pricing-quote.md, and ./proof/fintech-case-studies.md. Build a tailored 9-slide executive proposal deck for Acme's VP of Engineering & CFO with action titles, transparent payback math, speaker notes, and Marp/PPTX-ready slide layouts.
```
