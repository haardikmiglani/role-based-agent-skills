---
name: "api-contract-migration-guard"
description: "Use when an OpenAPI or database change may break existing clients. Return a compatibility matrix by consumer with a failing example and migration order."
display_name: "API Schema & Zero-Downtime Migration Reviewer"
slug: "api-contract-migration-guard"
source_type: "role-native"
highlights: "Catches ACCESS EXCLUSIVE table locks, non-null migration traps, and breaking REST/GraphQL payload changes before production deploy."
primary_role: "backend-engineer"
roles: ["backend-engineer", "frontend-engineer", "cto", "qa-engineer"]
summary: "Review OpenAPI specs, SQL migrations, and backend diffs to catch breaking API changes, table locks, and unsafe rollouts before deploy."
use_cases:
  - "Reviewing a PR that alters REST/GraphQL payloads to guarantee backwards compatibility with mobile and web clients"
  - "Auditing PostgreSQL or MySQL migrations for full-table locks, non-null column traps, and missing concurrent indexes"
  - "Generating an expand-and-contract rollout sequence for zero-downtime column renames or type changes"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["codebase", "api", "markdown"]
risk_level: "read-only"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags: ["api-design", "database-migrations", "zero-downtime", "backend", "postgres"]
updated_at: "2026-12-10"
---

## Purpose

Return a compatibility matrix by consumer with a failing example and migration order. Block a new required field until old writes still succeed.

## When to Use

- On every PR modifying SQL migrations, ORM schemas (Drizzle/Prisma), OpenAPI specs, or webhook payloads.
- Before deploying a schema change against tables with >1M rows or strict zero-downtime SLAs.
- When deprecating legacy API endpoints or renaming enum/response fields.

## Instructions

1. **Inspect Schema & Contract Diffs**: Read modified migration files, route handlers, validators, and client consumer types across the repo.
2. **Check Database Migration Safety**:
   - Flag operations that acquire `ACCESS EXCLUSIVE` locks for extended periods: `ADD COLUMN ... NOT NULL` without safe defaults (on older engines), `ALTER COLUMN TYPE`, `CREATE INDEX` without `CONCURRENTLY`, or unbatched `UPDATE` backfills.
   - Flag destructive drops (`DROP COLUMN`, `DROP TABLE`) deployed in the same release as application code still reading them.
3. **Check API Backwards Compatibility**:
   - Flag removed response fields, renamed JSON keys, narrowed enum values, newly required request parameters, or changed HTTP status codes.
   - Verify pagination, idempotency keys (for mutating endpoints), rate-limit headers, and input validation boundaries.
4. **Output Verdict & Safe Rollout Plan**: Return `SAFE TO DEPLOY`, `NEEDS EXPAND-CONTRACT`, or `BREAKING CHANGE`, along with step-by-step zero-downtime migration phases (Expand -> Backfill -> Switch Reads -> Contract).

## Guardrails

- Never approve dropping or renaming a live column in a single deployment step; always prescribe a two-phase expand-and-contract rollout.
- Distinguish between safe additive changes (optional response field) and breaking changes (new required request body field).
- Cite exact SQL lines and route handler paths in every warning.

## Example Prompt

```text
Run api-contract-migration-guard on ./migrations/0042_rename_org_plan.sql and ./server/routes/billing.ts.
Identify lock risks or breaking payload changes and write a zero-downtime expand-and-contract deployment plan.
```
