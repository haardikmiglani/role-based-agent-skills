# Contributing to Business Agent Skills

Thank you for helping build the open-source, role-first directory of AI Agent Skills for modern companies. Every merged skill is indexed in `registry.json`, credited with a link to your GitHub profile, and published on <a href="https://www.haardik.in/tools/agent-skills" target="_blank" rel="noopener noreferrer"><code>https://www.haardik.in/tools/agent-skills</code></a>.

## Skill Quality Bar

Great skills are **concrete, token-efficient, and safe**:
- Solves a real recurring business workflow for one or more roles in [`roles.json`](./roles.json).
- Produces structured, auditable output (tables, checklists, diffs, matrices) rather than vague prose.
- Includes explicit guardrails (never fabricate numbers, never run destructive mutations without confirmation, protect PII/secrets).
- Lives in a single canonical folder: `skills/<skill-slug>/SKILL.md`. Do not duplicate a skill across multiple role folders. List every role it suits in `roles`.

## Required Frontmatter Schema

```yaml
---
name: your-skill-slug
description: "Use when a ledger export needs matching. Return matched IDs and unresolved entries."
metadata:
  display_name: "Readable Skill Display Name"
  primary_role: "accountant"
  roles: "accountant, cfo-fpa"
  summary: "Concrete 1-line outcome under 140 characters."
  use_cases: "First specific business scenario | Second specific business scenario"
  agents: "claude-code, cursor, gemini-cli, codex, windsurf"
  inputs: "csv, xlsx, markdown"
  risk_level: "read-only"
  tags: "keyword-1, keyword-2, keyword-3"
  creator_name: "Your Name"
  creator_github: "your-github-handle"
  source_url: "https://github.com/your-github-handle/your-repo"
  updated_at: "2026-12-12"
---
```

Only `name`, `description`, `license`, `compatibility`, `metadata` and `allowed-tools` may sit at the top level. Uploads to claude.ai reject anything else, so directory details go under `metadata` as quoted strings. Separate list items with commas, and use cases with ` | `.

### Field Rules Enforced by CI
- `name`: Lowercase kebab-case. It must match the directory `skills/<name>/SKILL.md` and be globally unique.
- `description`: When an agent should use the skill and what it returns.
- `primary_role`: Must exist in `roles.json` and also appear in `roles`.
- `roles`: One or more role slugs from `roles.json`.
- `summary`: Maximum 140 characters.
- `use_cases`: 2 to 3 concrete business scenarios.
- `agents`: One or more of `claude-code`, `cursor`, `gemini-cli`, `codex` and `windsurf`.
- `risk_level`: One of `read-only`, `file-write`, `shell-exec` or `external-api`.
- `creator_github` and the optional `creator_x`: No leading `@`.
- `source_url`: A valid `https://` URL.
- `tags`: 3 to 6 lowercase search keywords.
- `updated_at`: Valid ISO calendar date (`YYYY-MM-DD`).
- Adapted skills also need `source_type` (`curated-upstream` or `official-vendor`) and `upstream_repo` (`owner/repo`).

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
npm test
```

CI also runs [Skill Auditor Linter](https://github.com/haardikmiglani/skill-auditor-linter) on every skill and fails on warnings.

To preview regenerated `registry.json`, `sitemap-data.json`, `README.md` and `docs/SKILLS.md` locally:

```bash
npm run build:registry
```

Note: You do **not** need to hand-edit `registry.json`, `sitemap-data.json`, or the generated tables in `README.md` and `docs/SKILLS.md` in your PR—our GitHub Action rebuilds them automatically upon merge to `main`.
