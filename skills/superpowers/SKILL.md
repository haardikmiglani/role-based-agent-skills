---
name: "Superpowers (Spec-Driven TDD)"
slug: "superpowers"
source_type: "curated-upstream"
upstream_repo: "obra/superpowers"
install_cmd: "npx skills add obra/superpowers"
highlights: "Battle-tested agent software workflow enforcing brainstorm -> spec -> failing-test-first TDD -> isolated subagent code review."
primary_role: "backend-engineer"
roles: ["backend-engineer", "frontend-engineer", "cto", "qa-engineer", "product-manager"]
summary: "Enforce disciplined brainstorm -> spec -> strict Red-Green-Refactor TDD -> independent review loops across complex engineering tasks."
use_cases:
  - "Turning an ambiguous multi-file feature request into an approved technical spec and micro-task checklist before coding"
  - "Enforcing strict failing-test-first TDD so agents cannot write untested production code or fake green tests"
  - "Running an isolated spec-compliance and code-quality review pass before opening a pull request"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["codebase", "markdown", "git-diff"]
risk_level: "shell-exec"
creator:
  name: "Jesse Vincent"
  github: "obra"
  source_url: "https://github.com/obra/superpowers"
tags: ["tdd", "spec-driven", "workflow", "code-review", "subagents"]
updated_at: "2026-12-12"
---

## Purpose

Prevent coding agents from charging straight into sprawling, untested edits that drift away from the actual requirement. Modeled on Jesse Vincent's `obra/superpowers` methodology, this skill imposes a strict four-phase engineering loop—Brainstorming, Spec & Plan, Red-Green-Refactor TDD, and Two-Stage Review—so multi-hour agent sessions ship reliable, maintainable code.

## When to Use

- Building any non-trivial feature spanning multiple modules, database layers, or API contracts.
- Fixing subtle production bugs where a failing regression test must prove the bug exists before touching implementation code.
- Supervising autonomous or parallel agent implementation branches that need deterministic verification gates.

## Instructions

1. **Phase 1 — Brainstorm & Design Lock**:
   - Inspect the relevant files first, then surface open architectural questions one at a time until acceptance criteria and edge cases are unambiguous.
   - Write a compact design spec (`Objective`, `In Scope`, `Out of Scope`, `Data Flow`, `Verification Matrix`) before writing any production code.
2. **Phase 2 — Bite-Sized Execution Plan**:
   - Break the spec into atomic 2–5 minute implementation tasks, each naming exact target files, test file paths, and the exact shell command that verifies completion.
3. **Phase 3 — Strict Red-Green-Refactor TDD**:
   - **RED**: Write the smallest failing unit/integration test for the current task and run it—verify it fails for the *expected reason*.
   - **GREEN**: Write only the minimum production code needed to make that test pass, then re-run the test suite.
   - **REFACTOR**: Clean up duplication or naming while keeping every test green; never bundle unrelated refactors.
4. **Phase 4 — Two-Stage Verification Review**:
   - **Stage A (Spec Compliance)**: Verify every requirement in the spec is satisfied with zero missing edge cases and zero unrequested extras.
   - **Stage B (Code Quality & Safety)**: Audit error handling, typing, boundary validation, and test isolation before marking complete.
5. **Evidence-Only Completion**:
   - Report the exact test commands executed and their observed pass/fail counts—never claim "tests should pass" without running them.

## Guardrails

- Never skip the RED step—if a new test passes before the fix or feature is written, the test is invalid and must be rewritten.
- Never weaken or delete an existing failing assertion to make a build green without explicit written user approval.
- Stop and re-plan if three consecutive attempts fail to resolve an error; do not loop blindly.

## Example Prompt

```text
Use the superpowers skill to implement idempotent Stripe webhook retries in src/billing/webhooks.ts. Start with a concise design spec and bite-sized task plan, then execute strict Red-Green-Refactor TDD and finish with a two-stage spec & quality review.
```
