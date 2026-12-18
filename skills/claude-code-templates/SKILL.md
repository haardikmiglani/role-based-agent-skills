---
name: "claude-code-templates"
description: "Use when a team needs a repeatable Claude Code setup. Return a minimal config diff with permission impact and undo steps."
display_name: "Claude Code Templates Registry"
slug: "claude-code-templates"
source_type: "curated-upstream"
upstream_repo: "davila7/claude-code-templates"
install_cmd: "npx claude-code-templates@latest"
highlights: "34.5k+ star open-source component registry of battle-tested agent templates, hooks, MCP presets, and slash commands across stacks."
primary_role: "devops-sre"
roles: ["devops-sre", "frontend-engineer", "backend-engineer", "data-analyst", "business-ops"]
summary: "Bootstrap standardized team agent setups with vetted commands, MCP presets, hooks, and workflow templates."
use_cases:
  - "Stand up consistent AI agent templates across frontend, backend, data, and DevOps repositories"
  - "Audit and cherry-pick verified slash commands and MCP server configs instead of writing from scratch"
  - "Package internal company workflows into repeatable, version-controlled starter templates"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["project stack details", "existing agent configs", "desired automation hooks"]
risk_level: "shell-exec"
creator:
  name: "Daniel Avila"
  github: "davila7"
  source_url: "https://github.com/davila7/claude-code-templates"
tags: ["templates", "mcp", "devops", "slash-commands", "developer-experience"]
updated_at: "2026-12-13"
---

# Claude Code Templates Registry

## Purpose

Return a minimal config diff with permission impact and undo steps. Leave unreviewed hooks disabled.

## When to Use
- When bootstrapping a new service, analytics repo, or operations workspace and wanting production-ready agent scaffolding in minutes.
- When Platform Engineering or BizOps wants to standardize MCP server declarations and slash commands across repositories.
- When migrating an existing project from ad-hoc prompts to structured, version-controlled agent configurations.

## Instructions
1. **Profile Repository Stack & Role**: Detect primary language, package manager, test runner, deployment target, and team persona (Frontend, Backend, DevOps, Data, or BizOps).
2. **Select Minimal Template Modules**: Pick only the specific slash commands, skill files, and MCP connectors needed for day-to-day tasks—avoid installing broad catch-all bundles.
3. **Configure Least-Privilege MCP & Hooks**: Scope every MCP connector to read-only credentials by default and verify all environment variable names are documented in `.env.example` without hardcoded secrets.
4. **Verify Cross-Team Usability**: Add a concise workspace quickstart section explaining available commands, expected inputs, and local validation steps.
5. **Audit Total Context Weight**: Confirm installed templates stay lean, deterministic, and conflict-free with existing CI workflows.

## Guardrails
- Never commit API keys, personal access tokens, or live database URLs into `.mcp.json` or template presets.
- Review third-party hooks and shell commands line by line before enabling them in shared team repositories.
- Avoid installing overlapping slash commands or redundant rule files that inflate baseline token usage.

## Example Prompt
Using Claude Code Templates Registry, design a minimal, least-privilege workspace configuration for our Postgres + Next.js analytics repository with scoped slash commands for PR review, SQL check, and release notes, keeping all secrets in `.env.example`.
