---
name: "supabase-postgres-skills"
description: "Use when a Supabase schema or RLS change needs review. Return a migration plan with allowed and denied cases per role."
display_name: "Supabase Postgres & RLS Skills"
slug: "supabase-postgres-skills"
source_type: "official-vendor"
upstream_repo: "supabase/agent-skills"
install_cmd: "npx skills add supabase/agent-skills"
highlights: "Official Supabase agent skills for Postgres schema modeling, Row-Level Security (RLS) policies, safe migrations, and SSR auth."
primary_role: "backend-engineer"
roles: ["backend-engineer", "data-analyst", "devops-sre", "frontend-engineer"]
summary: "Design production Postgres schemas, ironclad Row-Level Security policies, safe SQL migrations, and SSR auth."
use_cases:
  - "Audit Postgres tables for missing Row-Level Security (RLS) policies, unsafe service-role exposure, and missing indexes"
  - "Author zero-downtime SQL migrations and verify query plans before deploying schema changes"
  - "Implement clean `@supabase/ssr` authentication and Edge Function patterns across web apps"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["SQL migrations", "Postgres schema", "RLS policies & app auth code"]
risk_level: "file-write"
creator:
  name: "Supabase"
  github: "supabase"
  x: "supabase"
  source_url: "https://github.com/supabase/agent-skills"
tags: ["supabase", "postgres", "rls-security", "sql-migrations", "official"]
updated_at: "2026-12-13"
---

# Supabase Postgres & RLS Skills

## Purpose

Return a migration plan with allowed and denied cases per role. Withhold rollout until cross-tenant isolation has a test.

## When to Use
- When designing new multi-tenant Postgres schemas, SQL migrations, or Supabase Edge Functions.
- When auditing an existing Supabase project for RLS bypasses, slow sequential scans, or leaked service-role keys.
- When migrating legacy client auth to `@supabase/ssr` cookie-based sessions across Next.js, Vite, or SvelteKit.

## Instructions
1. **Enforce Row-Level Security Everywhere**: Verify `ALTER TABLE ... ENABLE ROW LEVEL SECURITY` on every public schema table and write explicit `SELECT`, `INSERT`, `UPDATE`, and `DELETE` policies scoped to `(SELECT auth.uid())` or verified tenant claims.
2. **Optimize Indexes & Query Plans**: Add B-tree or composite indexes for foreign keys, `tenant_id` filters, and columns referenced inside RLS predicates so policies stay fast under load.
3. **Write Safe, Idempotent Migrations**: Structure schema updates as backward-compatible expand-and-contract SQL migrations with clear rollback notes and explicit constraints (`NOT NULL`, `CHECK`, `FOREIGN KEY`).
4. **Verify Auth & Key Boundaries**: Confirm `service_role` keys are restricted strictly to trusted server/Edge environments and never bundled into browser code (`VITE_*` / `NEXT_PUBLIC_*`).
5. **Deliver Schema & Security Checklist**: Output clean SQL migration files alongside a policy verification matrix testing anonymous, authenticated, cross-tenant, and admin access paths.

## Guardrails
- Never disable RLS on public tables or write permissive `USING (true)` policies for write operations unless explicitly justified for public reference data.
- Never execute destructive `DROP TABLE` or `TRUNCATE` statements against live databases without explicit operator confirmation and backup verification.
- Never expose `SUPABASE_SERVICE_ROLE_KEY` in client bundles, logs, or committed `.env` files.

## Example Prompt
Use Supabase Postgres & RLS Skills to audit `supabase/migrations/` for multi-tenant isolation gaps, add missing composite indexes on RLS predicate columns, and write a backward-compatible migration adding organization-scoped billing tables.
