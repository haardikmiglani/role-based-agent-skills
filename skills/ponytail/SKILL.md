---
name: "Ponytail (Lazy Senior Dev)"
slug: "ponytail"
source_type: "curated-upstream"
upstream_repo: "DietrichGebert/ponytail"
install_cmd: "npx skills add DietrichGebert/ponytail --skill ponytail"
highlights: "Enforces a 4-step YAGNI ladder (Delete -> Reuse -> Simplify -> Add) to stop AI agents from bloating codebases with premature abstractions."
primary_role: "backend-engineer"
roles: ["backend-engineer", "frontend-engineer", "cto", "qa-engineer"]
summary: "Apply the Ponytail YAGNI decision ladder to cut over-engineered abstractions, dead layers, and speculative code before shipping."
use_cases:
  - "Reviewing an AI-generated feature PR before merge to strip unnecessary factories, wrappers, and speculative helpers"
  - "Running a codebase complexity audit to quantify dead code and abstraction debt across services"
  - "Constraining an agent to the smallest reversible diff when implementing a production bugfix or new endpoint"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["codebase", "git-diff", "markdown"]
risk_level: "file-write"
creator:
  name: "Dietrich Gebert"
  github: "DietrichGebert"
  source_url: "https://github.com/DietrichGebert/ponytail"
tags: ["yagni", "code-review", "refactoring", "simplicity", "complexity"]
updated_at: "2026-12-12"
---

## Purpose

Stop coding agents from solving a 15-line problem with 400 lines of strategy patterns, dependency injection containers, and single-use helper files. Adapted from `DietrichGebert/ponytail`, this skill injects a disciplined senior-engineer bias toward deletion, reuse, and minimal diffs across planning, PR review, and debt audits.

## When to Use

- Before merging large agent-authored pull requests that introduce new abstractions or configuration layers (`/ponytail-review`).
- When starting a feature implementation and you want strict scope restraint (`/ponytail` in `lite`, `full`, or `ultra` mode).
- During quarterly tech-debt triage to identify modules that should be deleted or collapsed rather than rewritten (`/ponytail-audit` or `/ponytail-debt`).

## Instructions

1. **Select the operating mode** based on blast radius:
   - `lite`: Fast guardrails on a single PR diff—flag speculative wrappers, unused options, and premature generalization.
   - `full` (default): Run the complete 4-Step Decision Ladder before writing or approving any code.
   - `ultra`: Zero-tolerance refactor audit—challenge every new file, interface, dependency, and indirection layer with a deletion proof.
2. **Execute the 4-Step Decision Ladder in strict order**:
   - **Step 1 — Delete**: Can the requirement be satisfied by removing a broken flag, dead fallback, or stale constraint instead of adding code?
   - **Step 2 — Reuse**: Does an existing utility, library primitive, SQL query, or framework hook already handle 90%+ of this case?
   - **Step 3 — Simplify**: Can inline logic, plain data structures, or a direct function replace a class hierarchy, event bus, or custom DSL?
   - **Step 4 — Add (Last Resort)**: Write only the minimum code required for the current verified requirement—no "just in case" extensibility hooks.
3. **Apply the Rule of Three**: Reject any shared abstraction or generic utility unless there are at least 3 concrete, current call sites in the repo.
4. **Emit a Ponytail Verdict Table** for code reviews:
   - Columns: `File / Symbol`, `Smell Category` (`Speculative Abstraction` | `Pass-Through Wrapper` | `Dead Branch` | `Config Bloat`), `Lines Saved`, and `Concrete Simplification`.
5. **Quantify Net Diff Impact**: Report `Added Lines`, `Deleted Lines`, `Net Complexity Delta`, and the 1–3 highest-leverage deletions to apply immediately.

## Guardrails

- Never sacrifice security checks, input validation, auth boundaries, or idempotency in the name of brevity.
- Never delete public API exports or persisted schema columns without verifying zero external callers or writing a deprecation path.
- Keep diffs strictly scoped to the task—do not rewrite unrelated files outside the requested module unless running an explicit `/ponytail-audit`.

## Example Prompt

```text
Use the ponytail skill in full mode on my current git diff (`git diff main...HEAD`). Run the 4-step decision ladder (Delete -> Reuse -> Simplify -> Add), flag every speculative wrapper or single-use abstraction, and propose the minimal diff that passes all existing tests.
```
