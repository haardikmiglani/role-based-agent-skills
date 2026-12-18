---
name: "everything-claude-code"
description: "Use when a Claude Code project needs smaller context or safer hooks. Return a before-and-after context budget and proposed hook changes."
display_name: "Everything Claude Code (ECC)"
slug: "everything-claude-code"
source_type: "curated-upstream"
upstream_repo: "affaan-m/everything-claude-code"
install_cmd: "/plugin marketplace add https://github.com/affaan-m/everything-claude-code && /plugin install ecc@ecc"
highlights: "Viral 320k+ star agent harness optimization system with memory persistence, hooks, context budgets, and research-first workflows."
primary_role: "cto"
roles: ["cto", "backend-engineer", "frontend-engineer", "devops-sre", "qa-engineer"]
summary: "Optimize agent harness context windows, persistent memory, hooks, and verification gates across engineering teams."
use_cases:
  - "Standardize team-wide coding agent hooks, context compaction rules, and verification checkpoints"
  - "Audit slow or bloated multi-agent sessions to eliminate redundant tool calls and token waste"
  - "Roll out research-first architecture and security guardrails across Claude Code, Cursor, and Codex"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["repository layout", "agent config files", "team engineering standards"]
risk_level: "shell-exec"
creator:
  name: "Affaan Mustafa"
  github: "affaan-m"
  x: "affaan_m"
  source_url: "https://github.com/affaan-m/everything-claude-code"
tags: ["harness-optimization", "context-budget", "hooks", "memory", "engineering"]
updated_at: "2026-12-13"
---

# Everything Claude Code (ECC)

## Purpose

Return a before-and-after context budget and proposed hook changes. Disable automation without a bounded trigger and clear rollback.

## When to Use
- When onboarding an engineering organization onto Claude Code, Cursor, or Codex with shared guardrails.
- When long coding sessions degrade due to context rot, repeated file reads, or unverified edits.
- When platform engineering wants deterministic pre-commit lint, typecheck, and test hooks around agent edits.

## Instructions
1. **Audit Active Harness Overhead**: Inventory loaded `SKILL.md` playbooks, MCP servers, and system rules in the workspace; flag redundant or always-on context exceeding 4,000 tokens.
2. **Enforce Research-First Execution**: Before modifying files across more than two modules, require a concise architecture brief listing affected files, invariants, and rollback boundaries.
3. **Configure Deterministic Verification Gates**: Attach fast post-edit checks (typecheck, targeted unit tests, and lint) so the agent proves correctness before declaring completion.
4. **Persist Session Learnings**: Capture durable architectural decisions, gotchas, and recurring commands in compact project memory rather than re-discovering them each session.
5. **Isolate Sub-Tasks**: Delegate narrow read-only exploration or security scans to focused sub-tasks so the primary coding thread stays uncluttered.

## Guardrails
- Never auto-run destructive git history rewrites, force pushes, or unreviewed schema drops inside hooks.
- Keep hook timeouts strict so verification checks fail fast instead of hanging developer terminals.
- Never persist secrets, API tokens, or customer PII into memory files or shared prompt templates.

## Example Prompt
Use Everything Claude Code (ECC) to audit our current `.claude/` and `.cursor/` setup, trim our baseline context budget under 3,500 tokens, and propose deterministic test and lint verification hooks for our TypeScript monorepo.
