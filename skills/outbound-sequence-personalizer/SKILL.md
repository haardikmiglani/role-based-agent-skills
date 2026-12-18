---
name: "outbound-sequence-personalizer"
description: "Use when prospect research needs a personalized outbound sequence. Return drafts by channel with a sourced opening and one ask."
display_name: "Outbound Sequence Personalizer"
slug: "outbound-sequence-personalizer"
source_type: "role-native"
primary_role: "sdr-bdr"
roles:
  - "sdr-bdr"
  - "sales-ae"
  - "marketing-executive"
summary: "Generate multi-channel outbound email, LinkedIn, and call-opener sequences anchored to real account triggers and persona pain."
highlights: "Builds 4-touch hyper-relevant outbound sequences using verified company triggers—zero generic fluff, AI clichés, or spammy filler."
use_cases:
  - "Crafting a 4-touch email + LinkedIn + cold-call opener sequence for 10 Tier-1 target accounts"
  - "Rewriting a low-reply (<1%) SDR cadence into trigger-led, under-90-word executive emails"
  - "Building a warm re-engagement sequence for closed-lost opportunities 6 months after an original evaluation"
agents:
  - "claude-code"
  - "cursor"
  - "gemini-cli"
  - "codex"
  - "windsurf"
inputs:
  - "csv"
  - "markdown"
  - "json"
risk_level: "file-write"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags:
  - "outbound"
  - "cold-email"
  - "sdr"
  - "sales-sequences"
  - "prospecting"
updated_at: "2026-12-12"
---

## Purpose

Return drafts by channel with a sourced opening and one ask. Exclude opted-out contacts and leave messages unsent.

## When to Use

- Launching outbound campaigns to newly scored Tier-1 accounts or event/webinar attendees.
- Auditing and rewriting underperforming Apollo, Outreach, or Salesloft sequences that suffer from low reply rates or spam complaints.
- Personalizing first-touch openers at scale from a structured CSV of account signals without sounding templated.

## Instructions

1. **Map the Relevance Spine Before Writing**:
   - For each account/persona, define: `Observed Trigger` -> `Likely Operational Friction` -> `Quantified Customer Proof` -> `Low-Friction CTA`.
   - Enforce persona framing: CFOs care about margin/cash predictability; VPs of Sales care about rep ramp/forecast accuracy; CTOs care about reliability/velocity.
2. **Apply Strict Copywriting Constraints**:
   - **Subject lines**: 2–4 lowercase internal-style words (e.g., `q4 revops handoff`, `stripe billing reconciliation`)—no clickbait, emojis, exclamation marks, or fake `Re:` prefixes.
   - **Word cap**: Touch 1 <= 85 words; Follow-ups <= 60 words; LinkedIn note <= 280 characters.
   - **Banned AI clichés**: Zero `"I hope this finds you well"`, `"In today's fast-paced world"`, `"Just bumping this to the top"`, `"Revolutionize"`, `"Unlock"`, `"Game-changer"`, or `"Let's hop on a quick 15-minute call"`.
   - **Interest-based CTAs**: Ask for permission or curiosity (`"Worth sending a 2-minute teardown?"` or `"Open to seeing how Acme cut this from 4 days to 20 minutes?"`) rather than demanding calendar time cold.
3. **Deliver a 4-Touch Multi-Channel Cadence**:
   - **Day 1 — Email 1 (Trigger + Hypothesis + Proof)**: Direct, single-problem focus.
   - **Day 2 — Cold-Call Opener & Pattern Interrupt**: Permission-based opener + 2 pivot questions + 1 objection defuser (`"We're happy with our current vendor"`).
   - **Day 4 — LinkedIn Touch**: Conversational peer note referencing a specific insight or resource (no pitch wall).
   - **Day 7 — Email 2 (Value-Add Thread Bump)**: Share a relevant benchmark, mini-audit, or teardown—never an empty `"just checking in"`.
   - **Day 12 — Email 3 (Clean Breakup / Referral Ask)**: Graceful exit or redirect to the right owner.
4. **Deliverability & Spam-Word Audit**:
   - Check every email for link/image bloat (keep plain text, 0 links in Touch 1), spam triggers, and reading grade level (target Grade 6–8).

## Guardrails

- Never invent mutual connections, fake podcast compliments, or unverified customer logos.
- Respect CAN-SPAM, GDPR, and opt-out etiquette; never recommend deceptive subject lines or spoofed reply threads.
- Keep personalization strictly business-relevant—avoid personal life details that feel intrusive.

## Example Prompt

> Use `outbound-sequence-personalizer` on `prospects/tier1-vp-finance.csv` using our case study in `proof/acme-close-time.md`. Output a clean 4-touch multi-channel sequence per account into `campaigns/q1-cfo-outbound.md` with plain-text deliverability checks.
