---
name: "Obsidian Vault & Knowledge Ops"
slug: "obsidian-vault-ops"
source_type: "official-vendor"
upstream_repo: "kepano/obsidian-skills"
install_cmd: "npx skills add kepano/obsidian-skills"
highlights: "Obsidian CEO Stephan Ango's official skills for operating company wikis with Wikilinks, Obsidian Bases (.base), JSON Canvas, and Obsidian CLI."
primary_role: "business-ops"
roles: ["business-ops", "executive-assistant", "coo", "product-manager", "hr-recruiter"]
summary: "Maintain company knowledge bases, SOPs, and meeting graphs using Obsidian Markdown, .base databases, JSON Canvas, and CLI workflows."
use_cases:
  - "Compiling cross-team SOPs, meeting notes, and decision logs into linked Obsidian Markdown notes with clean YAML properties"
  - "Building relational Obsidian Bases (.base) views to track company OKRs, vendor renewals, or onboarding checklists without SaaS lock-in"
  - "Generating JSON Canvas (.canvas) architecture or process maps directly from markdown playbooks"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["markdown", "json", "csv"]
risk_level: "file-write"
creator:
  name: "Stephan Ango"
  github: "kepano"
  x: "kepano"
  source_url: "https://github.com/kepano/obsidian-skills"
tags: ["obsidian", "knowledge-base", "sop", "json-canvas", "obsidian-bases"]
updated_at: "2026-12-12"
---

## Purpose

Turn scattered meeting notes, SOP drafts, and project trackers into a durable, local-first company operating system that both humans and AI agents can query cleanly. Built on Obsidian CEO Stephan Ango's official `kepano/obsidian-skills`, this skill enforces valid Obsidian Flavored Markdown, `.base` database schemas, and `.canvas` visual maps.

## When to Use

- Structuring executive meeting briefings, SOP playbooks, and onboarding wikis inside an Obsidian vault.
- Creating queryable `.base` views (filtering by `owner`, `status`, `review_date`, `department`) across markdown notes.
- Visualizing cross-functional workflows, quarterly initiatives, or org maps as native `.canvas` diagrams.

## Instructions

1. **Respect Vault Conventions & Frontmatter Properties**:
   - Inspect existing notes and templates in the target vault before creating files so property names (`type`, `owner`, `status`, `updated`, `tags`) stay consistent.
   - Use clean YAML frontmatter properties, `[[Wikilinks]]` (with aliases `[[Target|Label]]` where helpful), and Obsidian callouts (`> [!warning]`, `> [!decision]`) rather than broken relative paths.
2. **Author Valid Obsidian Bases (`.base`) for Structured Trackers**:
   - When asked for a tracker (SOP review cadence, hiring pipeline, vendor renewals, executive action items), generate a valid YAML `.base` file defining `filters`, `formulas`, and `views` (`table` or `cards`) over existing markdown properties.
3. **Generate Clean JSON Canvas (`.canvas`) Maps**:
   - When mapping workflows or system diagrams, emit spec-compliant JSON Canvas v1.0 (`nodes` with explicit non-overlapping `x`, `y`, `width`, `height`, plus `edges` with `fromNode`/`toNode`/`fromSide`/`toSide`).
4. **Prevent Orphan Notes & Broken Links**:
   - Link every new note back to its parent index/MOC (Map of Content), verify every `[[Wikilink]]` target exists or is intentionally stubbed, and report any broken links discovered during edits.

## Guardrails

- Never bulk-rename or move vault notes without checking inbound `[[Wikilinks]]`—use Obsidian CLI or update all inbound references atomically.
- Never overwrite daily notes or human-authored journals destructively; append under dated headings or write to a clearly named sibling note.
- Keep frontmatter property types strictly consistent (ISO `YYYY-MM-DD` dates, lowercase kebab-case tags, arrays for multi-value fields).

## Example Prompt

```text
Use obsidian-vault-ops on ./company-vault/SOPs/. Audit all 14 SOP notes for missing owner or review_date frontmatter, standardize their [[Wikilinks]] to the Operations MOC, and create an Obsidian Base file (SOP-Review-Tracker.base) highlighting every playbook overdue for quarterly review.
```
