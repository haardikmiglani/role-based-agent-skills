---
name: "Graphify (AST Knowledge Graph)"
slug: "graphify"
source_type: "curated-upstream"
upstream_repo: "Graphify-Labs/graphify"
install_cmd: "uv tool install graphifyy && graphify install"
highlights: "Builds a local tree-sitter AST & doc knowledge graph in graphify-out/ so agents query exact call paths instead of burning tokens grepping raw files."
primary_role: "cto"
roles: ["cto", "backend-engineer", "frontend-engineer", "devops-sre", "data-analyst"]
summary: "Turn any codebase, SQL repo, or docs folder into a local tree-sitter AST knowledge graph to cut token waste and trace cross-file impact."
use_cases:
  - "Mapping an unfamiliar monorepo into graphify-out/GRAPH_REPORT.md and interactive graph.html before planning a migration"
  - "Tracing exact shortest paths between a frontend component, API handler, and SQL schema table without full-repo grep scans"
  - "Auditing god-nodes, tight coupling clusters, and orphaned modules across engineering and analytics repositories"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["codebase", "sql", "markdown", "pdf"]
risk_level: "shell-exec"
creator:
  name: "Graphify Labs"
  github: "Graphify-Labs"
  source_url: "https://github.com/Graphify-Labs/graphify"
tags: ["knowledge-graph", "tree-sitter", "ast", "codebase-mapping", "token-efficiency"]
updated_at: "2026-12-12"
---

## Purpose

Eliminate blind `grep`/`glob` loops that blow through 100k+ context tokens on medium-to-large repositories. Grounded in `Graphify-Labs/graphify`, this skill directs AI agents to build and query a structured local AST + documentation knowledge graph (`graphify-out/`) so architectural questions, blast-radius analysis, and onboarding run with deterministic structural precision.

## When to Use

- Onboarding onto a large polyglot codebase, dbt/SQL warehouse repo, or multi-service monorepo (`/graphify .`).
- Investigating blast radius before refactoring a core database table, auth middleware, or shared React context.
- Generating an executive or CTO architecture audit showing god-nodes, community clusters, and hidden cross-domain dependencies.

## Instructions

1. **Verify or Build the Graph Index**:
   - Check if `graphify-out/GRAPH_REPORT.md` and `graphify-out/graph.json` exist and are fresh relative to `git rev-parse HEAD`.
   - If missing or stale, run `/graphify .` (or `graphify update .` for incremental AST diffs) using tree-sitter parsing first before semantic extraction on docs/PDFs.
2. **Read `GRAPH_REPORT.md` Before Opening Raw Files**:
   - Start every architectural question by reading `graphify-out/GRAPH_REPORT.md` to inspect top god-nodes, Leiden community clusters, and bridge edges.
   - Do not greedily read entire source directories when the graph already names the exact 3–5 files involved.
3. **Run Structural Queries for Impact & Lineage**:
   - Use `graphify query "<question>"` for subsystem discovery across code, SQL models, and markdown specs.
   - Use `graphify path "<NodeA>" "<NodeB>"` to prove how data or control flows between two symbols (e.g., checkout UI to billing webhook).
   - Use `graphify explain "<Symbol>"` to inspect incoming callers, outgoing dependencies, and coupling risk before editing.
4. **Distinguish Edge Confidence Explicitly**:
   - Label every finding by graph edge provenance: `EXTRACTED` (deterministic AST call/import/reference), `INFERRED` (semantic doc-to-code link), or `AMBIGUOUS` (needs manual code verification).
5. **Deliver a Structural Impact Brief**:
   - Summarize affected communities, exact file paths, high-fan-in god-nodes that require extra test coverage, and whether `graphify-out/graph.html` should be inspected visually.

## Guardrails

- Never trust an `INFERRED` or `AMBIGUOUS` edge for a destructive deletion or schema drop without opening the underlying source lines to verify.
- Keep `graphify-out/` out of production git commits unless the team intentionally versions architecture snapshots; check `.gitignore` first.
- Require user confirmation before installing global Python/uv packages or enabling `PreToolUse` hooks in `.claude/settings.json`.

## Example Prompt

```text
Use the graphify skill on this repository. Check if graphify-out/GRAPH_REPORT.md is up to date, identify the top 5 god-nodes by degree, and trace the shortest dependency path from the checkout API route to the billing ledger table before we plan a refactor.
```
