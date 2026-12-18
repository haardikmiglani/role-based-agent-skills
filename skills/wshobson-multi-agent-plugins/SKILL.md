---
name: "wshobson-multi-agent-plugins"
description: "Use when a workflow needs independent agent handoffs. Return a dependency graph with one writer per artifact and acceptance checks."
display_name: "Multi-Harness Agent Orchestrator"
slug: "wshobson-multi-agent-plugins"
source_type: "curated-upstream"
upstream_repo: "wshobson/agents"
install_cmd: "/plugin marketplace add wshobson/agents"
highlights: "43.5k+ star composable multi-harness plugin architecture for lean sub-agent delegation across Claude Code, Cursor, and Codex."
primary_role: "cto"
roles: ["cto", "backend-engineer", "devops-sre", "product-manager", "data-analyst"]
summary: "Compose granular, single-purpose agent plugins and sub-agent handoffs without bloating workspace context windows."
use_cases:
  - "Break a complex migration or platform initiative into modular, single-responsibility agent workflows"
  - "Design portable Markdown skills that work identically across Claude Code, Cursor, and Codex"
  - "Reduce context token consumption by decomposing monolithic system prompts into composable plugins"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["system architecture", "monolithic prompts or rules", "workflow requirements"]
risk_level: "read-only"
creator:
  name: "Seth Hobson"
  github: "wshobson"
  source_url: "https://github.com/wshobson/agents"
tags: ["multi-agent", "plugins", "orchestration", "architecture", "context-budget"]
updated_at: "2026-12-13"
---

# Multi-Harness Agent Orchestrator

## Purpose

Return a dependency graph with one writer per artifact and acceptance checks. Serialize steps that share mutable state.

## When to Use
- When a single mega-prompt or sprawling `.cursorrules` file starts causing instruction drift and high token costs.
- When engineering or data teams want one portable Markdown specification deployed across multiple AI coding harnesses.
- When coordinating multi-step workflows (architecture design, implementation, data validation, and review) across focused sub-agents.

## Instructions
1. **Decompose by Domain Boundary**: Split broad instructions into atomic, composable skill units (each targeting one clear workflow under 1,000 tokens).
2. **Define Explicit Trigger Conditions**: Write crisp activation criteria (`When to Use`) so harnesses load each plugin strictly via progressive disclosure instead of always-on injection.
3. **Establish Sub-Agent Handoff Contracts**: Specify exact input artifacts, read/write boundaries, and structured outputs passed between planning, execution, and verification stages.
4. **Audit Cross-Harness Portability**: Remove vendor-locked phrasing or proprietary tool assumptions where standard Markdown instructions suffice across Claude Code, Cursor, and Codex.
5. **Validate Token & Risk Budgets**: Tally aggregate context cost per role starter pack and verify least-privilege risk tiers for every module.

## Guardrails
- Never create circular delegation loops between sub-agents or open-ended autonomous retries without explicit exit criteria.
- Keep each plugin focused on one capability; reject "kitchen-sink" skills that bundle unrelated domains.
- Preserve clear human approval checkpoints before production deployments or external state mutations.

## Example Prompt
Use Multi-Harness Agent Orchestrator to refactor our 6,500-token monolithic engineering instructions into 4 modular, progressive-disclosure SKILL.md plugins with explicit handoff contracts for backend, data pipeline, and SRE workflows.
