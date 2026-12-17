---
name: "Karpathy LLM Coding Guidelines"
slug: "karpathy-coding-guidelines"
source_type: "curated-upstream"
upstream_repo: "forrestchang/andrej-karpathy-skills"
install_cmd: "npx skills add forrestchang/andrej-karpathy-skills"
highlights: "Codifies Andrej Karpathy's 4 anti-hallucination engineering rules: Think Before Coding, Simplicity First, Surgical Changes, Goal-Driven Execution."
primary_role: "frontend-engineer"
roles: ["frontend-engineer", "backend-engineer", "cto", "qa-engineer"]
summary: "Eliminate silent assumptions, drive-by refactors, and over-engineering by enforcing Andrej Karpathy's four LLM coding principles."
use_cases:
  - "Keeping coding agents laser-focused on surgical diffs inside legacy or high-churn production repositories"
  - "Forcing agents to surface conflicting assumptions and trade-offs explicitly before writing code"
  - "Converting vague tickets into explicit, machine-verifiable success criteria before implementation starts"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["codebase", "git-diff", "markdown"]
risk_level: "file-write"
creator:
  name: "Forrest Chang"
  github: "forrestchang"
  source_url: "https://github.com/forrestchang/andrej-karpathy-skills"
tags: ["karpathy", "surgical-diffs", "guardrails", "code-quality", "verification"]
updated_at: "2026-12-12"
---

## Purpose

Directly counter the four most expensive LLM coding failure modes highlighted by Andrej Karpathy: guessing silently on ambiguous specs, writing bloated speculative code, modifying unrelated lines in untouched files, and declaring victory without objective verification. Based on `forrestchang/andrej-karpathy-skills`, this lightweight skill keeps every engineering turn predictable and auditable.

## When to Use

- As an always-on baseline discipline for frontend and backend engineers pairing with Claude Code, Cursor, Codex, or Windsurf.
- When fixing bugs in sensitive production paths where drive-by formatting or unrelated refactoring causes merge conflicts and regressions.
- Whenever a task prompt contains multiple valid interpretations that must be surfaced before editing files.

## Instructions

1. **Principle 1 — Think Before Coding**:
   - State your explicit assumptions before modifying code; if a requirement has two material interpretations, present both concisely and ask or document the chosen trade-off.
   - Surface missing inputs, contradictions, or simpler alternatives upfront rather than hiding workarounds mid-implementation.
2. **Principle 2 — Simplicity First**:
   - Write the minimum straightforward code that solves the exact stated problem.
   - Reject unrequested configuration knobs, premature helper layers, and speculative error-handling for impossible internal states.
   - If a 200-line solution can be expressed cleanly in 50 lines with standard primitives, rewrite it down to 50 lines.
3. **Principle 3 — Surgical Changes**:
   - Touch *only* lines strictly required by the request—never reformat, rename, or "improve" adjacent working functions or comments.
   - Match the surrounding codebase's existing conventions, types, and import style.
   - Clean up unused imports or variables *only* if your own edit orphaned them; flag pre-existing dead code separately instead of silently deleting it.
4. **Principle 4 — Goal-Driven Execution**:
   - Translate imperative requests into concrete verification checks before coding (e.g., "fix race condition" -> "add test reproducing concurrent call -> verify test fails -> fix -> verify pass + typecheck").
   - State a brief step-by-step verification checklist and confirm each item with actual command output.

## Guardrails

- Every changed line in `git diff` must trace directly to the user's request.
- Never silently swallow exceptions or mock away a failing check to appear finished.
- If a task requires touching files outside the expected module boundary, pause and report the dependency chain first.

## Example Prompt

```text
Follow karpathy-coding-guidelines to fix the stale closure bug in src/hooks/useDebouncedFilter.ts. State your assumptions and verification plan first, keep the diff strictly surgical, and run the hook test suite to prove the fix.
```
