---
name: "Grill Me (Spec Interrogation)"
slug: "grill-me"
source_type: "curated-upstream"
upstream_repo: "mattpocock/skills"
install_cmd: "npx skills add mattpocock/skills --skill grill-me"
highlights: "Matt Pocock's relentless decision-tree interrogator—asks one sharp question at a time until every hidden ambiguity in a PRD or pitch is resolved."
primary_role: "product-manager"
roles: ["product-manager", "ceo", "coo", "cto", "product-designer"]
summary: "Stress-test any PRD, RFC, or business strategy by interrogating every branch of the decision tree until zero blind spots remain."
use_cases:
  - "Interrogating a half-baked feature idea or PRD before engineering estimates or sprint kickoff"
  - "Exposing unstated pricing, edge-case, or permission assumptions in a new product architecture"
  - "Preparing founders and executives for tough board, investor, or enterprise procurement Q&A"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["markdown", "codebase", "pdf"]
risk_level: "read-only"
creator:
  name: "Matt Pocock"
  github: "mattpocock"
  x: "mattpocockuk"
  source_url: "https://github.com/mattpocock/skills"
tags: ["interrogation", "prd", "spec-review", "decision-tree", "product-discovery"]
updated_at: "2026-12-12"
---

## Purpose

Stop building the wrong thing fast. Inspired by Matt Pocock's viral `grill-me` skill from `mattpocock/skills`, this workflow flips the AI from an agreeable yes-man into a relentless, structured interviewer that walks every branch of your plan—resolving hidden trade-offs, failure modes, and edge cases *before* you commit code, budget, or headcount.

## When to Use

- Right after drafting a rough product pitch, PRD, RFC, pricing proposal, or org change memo.
- Before handing a complex feature prompt to a coding agent, so the agent builds against a watertight spec instead of guessing.
- When preparing for a high-stakes board meeting or design review and you want every weak assumption exposed first.

## Instructions

1. **Inspect Repo or Document Context First**:
   - If a question can be answered directly from the codebase, schema, or attached docs, look it up yourself—never waste the user's time asking facts already on disk.
2. **Map the Decision Tree Silently**:
   - Identify the 5–10 load-bearing decision branches: target persona, happy path, permissions/security boundary, failure/empty states, migration/backwards compatibility, ownership, and measurable success metric.
3. **Interrogate One Question at a Time**:
   - Ask **exactly one sharp, concrete question per turn** (never dump a 15-question wall of text).
   - Provide your **recommended default answer** with a 1-sentence rationale so the user can approve fast or override.
   - Follow downstream branches immediately when an answer unlocks a new constraint (e.g., multi-tenant billing -> seat proration -> downgrade behavior).
4. **Challenge Hand-Waving**:
   - If the user answers vaguely ("we'll handle errors gracefully" or "enterprise teams will love it"), push back politely with a concrete edge-case scenario until the decision is falsifiable.
5. **Emit the Resolved Decision Spec**:
   - Once every branch reaches shared understanding, output a clean `Resolved Decisions` spec listing: `Locked Decisions`, `Explicit Non-Goals`, `Handled Edge Cases`, and `Remaining Open Risks`.

## Guardrails

- Never ask more than one core question per turn unless two tightly coupled sub-choices cannot be separated.
- Never accept "TBD" on a launch-blocking security, billing, or data-migration decision without recording it explicitly under `Unresolved Blockers`.
- Keep tone direct, respectful, and razor-sharp—no flattery or filler praise.

## Example Prompt

```text
Run grill-me on my rough idea for adding team workspaces and role-based billing to our SaaS app (see ./docs/workspaces-draft.md and ./src/db/schema.ts). Look up existing schema constraints yourself, then grill me one question at a time until we have a locked spec.
```
