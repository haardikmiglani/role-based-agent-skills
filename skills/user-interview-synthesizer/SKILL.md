---
name: "user-interview-synthesizer"
description: "Use when research transcripts need a theme and evidence matrix. Return themes with anonymized quotes, participant counts and counterexamples."
display_name: "User Interview & Usability Insight Synthesizer"
slug: "user-interview-synthesizer"
source_type: "role-native"
highlights: "Separates observed user friction from polite hypothetical feature wishes across discovery transcripts with verbatim quote provenance."
primary_role: "product-designer"
roles: ["product-designer", "product-manager", "customer-success", "marketing-executive"]
summary: "Synthesize user interview transcripts and usability notes into themed friction clusters, verbatim quotes, and prioritized UX fixes."
use_cases:
  - "Analyzing 8–15 customer discovery transcripts to isolate recurring workflow pain points"
  - "Turning moderated usability test notes into severity-ranked UX fixes before engineering build"
  - "Extracting exact customer vocabulary for landing page headlines and sales objection handling"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["markdown", "csv", "pdf"]
risk_level: "read-only"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags: ["ux-research", "user-interviews", "usability", "product-discovery", "synthesis"]
updated_at: "2026-12-10"
---

## Purpose

Return themes with anonymized quotes, participant counts and counterexamples. Count repeated mentions by one speaker once per theme.

## When to Use

- After completing a batch of 5+ discovery calls, churn interviews, or Figma prototype usability sessions.
- When preparing a quarterly product discovery readout for Engineering and Leadership.
- When gathering Voice-of-Customer (VoC) language for messaging refreshes.

## Instructions

1. **Tag Every Transcript Systematically**: Read all provided transcripts and label each participant (`P1`, `P2`, ...) along with segment/role.
2. **Distinguish Behavior from Opinion**:
   - Prioritize **observed actions, workarounds, and past spend** over hypothetical "would you use X?" compliments.
   - Track exact frequency (`Mentioned by 7/10 participants`).
3. **Output Four Research Artifacts**:
   - **Top Pain & Opportunity Clusters**: Ranked by `Frequency x Severity`, each backed by 2–3 exact verbatim quotes with participant IDs.
   - **Usability Friction Table** (if usability test): `Task`, `Completion Rate`, `Failure Point`, `Severity (Critical | Major | Minor)`, and `Recommended UX Change`.
   - **Customer Workarounds & Switching Triggers**: Tools/spreadsheets users currently hack together and what pushed them to look for a better solution.
   - **Voice-of-Customer Copy Bank**: Raw high-signal phrases customers used to describe their problem and desired outcome.

## Guardrails

- Never invent or paraphrase quotes inside quotation marks; every quoted string must appear verbatim in the source transcripts.
- Explicitly flag small-sample bias or single-participant outliers so leadership does not over-index on one loud user.
- Strip personal participant names or emails if generating a broadly shared summary; use anonymized IDs (`P1 — Enterprise Admin`).

## Example Prompt

```text
Run user-interview-synthesizer across ./research/onboarding-interviews/*.md.
Cluster the top 5 onboarding friction points with frequency counts, verbatim quotes, and severity-ranked UX recommendations.
```
