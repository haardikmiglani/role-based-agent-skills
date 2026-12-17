---
name: "Vercel React & Next.js Best Practices"
slug: "vercel-react-best-practices"
source_type: "official-vendor"
upstream_repo: "vercel-labs/agent-skills"
install_cmd: "npx skills add vercel-labs/agent-skills"
highlights: "Vercel Engineering's official performance & architecture skill—eliminates async waterfalls, cuts bundle bloat, and tunes Core Web Vitals."
primary_role: "frontend-engineer"
roles: ["frontend-engineer", "cto", "product-designer", "qa-engineer"]
summary: "Audit React and Next.js apps for async request waterfalls, client bundle bloat, unnecessary re-renders, and Core Web Vitals regressions."
use_cases:
  - "Eliminating sequential fetch waterfalls and bloated client-side barrel imports slowing down SaaS dashboards"
  - "Auditing React 19 / Next.js Server vs. Client component boundaries to shrink hydrated JavaScript payloads"
  - "Diagnosing LCP, INP, and CLS regressions before a high-traffic marketing launch or enterprise rollout"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["codebase", "git-diff", "markdown"]
risk_level: "file-write"
creator:
  name: "Vercel Labs"
  github: "vercel-labs"
  x: "vercel"
  source_url: "https://github.com/vercel-labs/agent-skills"
tags: ["react", "nextjs", "web-performance", "core-web-vitals", "vercel-official"]
updated_at: "2026-12-12"
---

## Purpose

Ship sub-second React and Next.js interfaces by eliminating the exact performance bottlenecks Vercel engineers audit on production apps. Built on `vercel-labs/agent-skills`, this skill prioritizes impact-ranked fixes—starting with request waterfalls and bundle size before micro-optimizations—so frontend teams measurably improve LCP, INP, and user responsiveness.

## When to Use

- Reviewing frontend PRs that add data fetching, heavy third-party libraries (charts, editors, icon packs), or complex dashboard state.
- Investigating sluggish route transitions, slow Time to Interactive, or high INP click latency in React/Vite/Next.js apps.
- Auditing marketing landing pages and directories for Core Web Vitals before SEO indexing or paid media campaigns.

## Instructions

1. **Audit Priority 1 — Eliminate Async Waterfalls (Highest Leverage)**:
   - Detect sequential `await` chains for independent queries/fetches and parallelize them with `Promise.all()` or Suspense streaming boundaries.
   - Move `await` calls after early-return guards so rejected/cached branches do zero wasted work.
2. **Audit Priority 2 — Cut Client Bundle Size**:
   - Flag barrel-file imports pulling entire icon or utility libraries into client chunks; replace with direct subpath imports or lazy `React.lazy()` / dynamic imports for modals, charts, and editors.
   - Keep heavy data transformation and formatting libraries server-side or build-time whenever possible.
3. **Audit Priority 3 — Eliminate Render & State Churn**:
   - Derive computed values during render instead of synchronizing state via `useEffect` + `setState` cascades.
   - Narrow context subscriptions, avoid creating fresh object/array literals in hot prop paths, and virtualize lists > 150 rows.
   - Ensure images declare explicit `width`/`height` or `aspect-*` containers (`priority` on above-the-fold LCP hero image) to enforce zero CLS.
4. **Emit Ranked Fix Table & Surgical Diff**:
   - Rank every finding as `CRITICAL (Waterfall/Bundle)` | `HIGH (Re-render/LCP)` | `MEDIUM (Polish)`, naming exact `file:line` and estimated payload/latency savings.

## Guardrails

- Never add premature `useMemo` / `useCallback` wrappers everywhere without identifying an actual expensive computation or memoized child boundary.
- Preserve accessibility, keyboard interactions, and error boundaries during any dynamic-import or streaming refactor.
- Verify TypeScript compilation and production build bundle output after applying optimizations.

## Example Prompt

```text
Use vercel-react-best-practices to audit ./src/pages/AnalyticsDashboard.tsx and ./src/hooks/. Identify sequential fetch waterfalls, bloated bundle imports, and useEffect state sync anti-patterns, rank them by impact, and apply the surgical fixes.
```
