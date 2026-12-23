# Contributing to Business Agent Skills

Thank you for helping build the open-source, role-first directory of AI Agent Skills for modern companies. Every merged skill is indexed in `registry.json`, credited with your GitHub/X links, and published on <a href="https://www.haardik.in/tools/agent-skills" target="_blank" rel="noopener noreferrer"><code>https://www.haardik.in/tools/agent-skills</code></a>.

## Skill Quality Bar

Great skills are **concrete, token-efficient, and safe**:
- Solves a real recurring business workflow for one or more roles in [`roles.json`](./roles.json).
- Produces structured, auditable output (tables, checklists, diffs, matrices) rather than vague prose.
- Includes explicit guardrails (never fabricate numbers, never run destructive mutations without confirmation, protect PII/secrets).
- Lives in a single canonical folder: `skills/<skill-slug>/SKILL.md`. Do not duplicate a skill across multiple role folders—use `roles: [...]` for many-to-many mapping.

## Required Frontmatter Schema

```yaml
---
name: "your-skill-slug"
description: "Use when a ledger export needs matching. Return matched IDs and unresolved entries."
display_name: "Readable Skill Display Name"
slug: "your-skill-slug"
primary_role: "accountant"
roles: ["accountant", "cfo-fpa"]
summary: "Concrete 1-line outcome under 140 characters."
use_cases:
  - "First specific business scenario"
  - "Second specific business scenario"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["csv", "xlsx", "markdown"]
risk_level: "read-only"
creator:
  name: "Your Name"
  github: "your-github-handle"
  x: "your-x-handle"
  source_url: "https://github.com/your-github-handle/your-repo"
tags: ["keyword-1", "keyword-2", "keyword-3"]
updated_at: "2026-12-12"
---
```

### Field Rules Enforced by CI
- `slug`: Lowercase kebab-case; must match the directory name `skills/<slug>/SKILL.md` and be globally unique.
- `primary_role`: Must exist in `roles.json` and also appear inside `roles`.
- `roles`: Non-empty array of valid role slugs from `roles.json`.
- `summary`: Maximum 140 characters.
- `use_cases`: 2 to 3 concrete business scenarios.
- `agents`: Non-empty subset of `["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]`.
- `risk_level`: One of `"read-only"`, `"file-write"`, `"shell-exec"`, or `"external-api"`.
- `creator`: `github` and optional `x` handles must NOT include a leading `@`. `source_url` must be a valid `https://` URL.
- `tags`: 3 to 6 lowercase search keywords.
- `updated_at`: Valid ISO calendar date (`YYYY-MM-DD`).

## Required Markdown Body Sections

Every `SKILL.md` body must contain these five H2 headings:
1. `## Purpose`
2. `## When to Use`
3. `## Instructions`
4. `## Guardrails`
5. `## Example Prompt`

## Local Validation

Before opening a Pull Request, run:

```bash
npm run validate
```

To preview regenerated `registry.json`, `sitemap-data.json`, `README.md` and `docs/SKILLS.md` locally:

```bash
npm run build:registry
```

Note: You do **not** need to hand-edit `registry.json`, `sitemap-data.json`, or the generated tables in `README.md` and `docs/SKILLS.md` in your PR—our GitHub Action rebuilds them automatically upon merge to `main`.
