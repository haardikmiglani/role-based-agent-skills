---
name: "competitive-battlecard-builder"
description: "Use when sales needs a competitor-specific objection guide. Return a claim, dated source, discovery question and response per objection."
display_name: "Competitive Battlecard Builder"
slug: "competitive-battlecard-builder"
source_type: "role-native"
primary_role: "product-marketer"
roles:
  - "product-marketer"
  - "sales-ae"
  - "sdr-bdr"
  - "marketing-executive"
  - "product-manager"
summary: "Build evidence-backed sales battlecards with objection landmines, pricing traps, feature matrices, and win-loss talk tracks."
highlights: "Converts competitor teardowns, G2 reviews, and win-loss transcripts into crisp 1-page rep battlecards and trap-setting discovery questions."
use_cases:
  - "Turning G2 negative reviews, competitor pricing pages, and 15 closed-won/lost notes into a 1-page battlecard"
  - "Drafting ethical landmine questions that expose a rival's hidden implementation fees or scaling limits"
  - "Updating an existing battlecard after a competitor launches a major new feature or pricing change"
agents:
  - "claude-code"
  - "cursor"
  - "gemini-cli"
  - "codex"
  - "windsurf"
inputs:
  - "markdown"
  - "csv"
  - "web"
  - "transcript"
risk_level: "file-write"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags:
  - "battlecards"
  - "competitive-intel"
  - "product-marketing"
  - "sales-enablement"
  - "win-loss"
updated_at: "2026-12-12"
---

## Purpose

Return a claim, dated source, discovery question and response per objection. Omit price comparisons across unlike plans.

## When to Use

- Launching a formal competitive enablement library for AEs, SDRs, and SEs.
- Seeing win rates dip against an emerging competitor and needing rapid, field-tested counter-positioning.
- Preparing for an enterprise competitive bake-off where the buyer is evaluating 2–3 named vendors side by side.

## Instructions

1. **Triangulate Evidence First**:
   - Separate verified facts (official docs, public pricing, release notes, verbatim G2/Gartner complaints, internal win-loss quotes) from unverified rumors.
   - Identify the competitor's **Core ICP & Sweet Spot**—be brutally honest about where they genuinely win so reps do not get blindsided mid-demo.
2. **Structure the 1-Page Rep Battlecard**:
   - **Quick-Dismissal Positioning (30-second talk track)**: Acknowledge their strength respectfully, then pivot cleanly to the architectural or workflow difference that matters to this buyer.
   - **Where We Win (Top 3–4 Differentiators)**: Tied to measurable customer outcomes + proof points (case studies, benchmarks).
   - **Where They Win & How to Neutralize**: Honest gaps + roadmap context or architectural workaround.
   - **Landmine Discovery Questions (3–5 questions)**: Neutral, buyer-centric questions that prompt the prospect to uncover the rival's weak spots themselves (e.g., hidden seat add-ons, rigid schemas, multi-month onboarding).
   - **Pricing & TCO Comparison**: Sticker price vs. 3-year Total Cost of Ownership (implementation, mandatory add-ons, overage fees).
   - **Top 5 Competitor FUD Claims & Crisp Rebuttals**: What their reps say about us + 2-sentence evidence-backed response.
3. **Create a Customer-Safe Comparison Summary**:
   - Include a clean, objective markdown comparison matrix safe to share externally (zero disparaging language, verifiable criteria only).

## Guardrails

- Never fabricate competitor pricing, SLA limits, or outages; attach a source date to every competitive claim and mark stale items (`>90 days`) for re-verification.
- Avoid defensive or derogatory language—credible reps validate why a buyer looked at the competitor before reframing the decision criteria.
- Flag claims that require legal/PMM sign-off before external use.

## Example Prompt

> Use `competitive-battlecard-builder` with `intel/competitor-x-pricing.md`, `intel/g2-reviews.csv`, and `win-loss/q4-notes.md`. Write a scannable 1-page internal battlecard to `enablement/battlecard-competitor-x.md` with 4 landmine discovery questions and a 3-year TCO breakdown.
