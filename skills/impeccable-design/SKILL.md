---
name: "Impeccable (Anti-AI-Slop Design)"
slug: "impeccable-design"
source_type: "curated-upstream"
upstream_repo: "pbakaus/impeccable"
install_cmd: "npx skills add pbakaus/impeccable"
highlights: "Paul Bakaus's senior design-director toolkit (/critique, /polish, /bolder, /quieter, /audit) that systematically eliminates generic AI-slop UIs."
primary_role: "product-designer"
roles: ["product-designer", "frontend-engineer", "marketing-executive"]
summary: "Eradicate generic AI-slop interfaces using senior design-director commands for typography, spacing rhythm, WCAG contrast, and polish."
use_cases:
  - "Running a ruthless /critique and /audit on an AI-generated SaaS dashboard or landing page before launch"
  - "Executing /polish and /quieter passes to strip nested card clutter, badge spam, and jarring gradients"
  - "Establishing a crisp typographic hierarchy, color-token system, and responsive rhythm across React/Tailwind UIs"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["codebase", "url", "markdown"]
risk_level: "file-write"
creator:
  name: "Paul Bakaus"
  github: "pbakaus"
  x: "pbakaus"
  source_url: "https://github.com/pbakaus/impeccable"
tags: ["ui-design", "design-systems", "anti-slop", "wcag", "frontend-polish"]
updated_at: "2026-12-12"
---

## Purpose

Stop shipping unmistakable "AI-generated" interfaces plagued by purple-gradient hero boxes, generic Inter defaults, card-inside-card nesting, emoji bullet lists, and 5-badge pill soups. Adapted from Paul Bakaus's `pbakaus/impeccable`, this skill gives product designers, frontend engineers, and marketers a concrete design-director command vocabulary to turn rough screens into calm, intentional, production-grade software.

## When to Use

- Auditing a prototype, landing page, or SaaS workspace that feels cluttered, generic, or visually noisy (`/critique` or `/audit`).
- Directing targeted visual refinement passes (`/polish`, `/quieter`, `/bolder`, `/clarify`) without rewriting application logic.
- Standardizing design tokens, typographic scale, focus rings, and WCAG AA contrast before handing UI to production.

## Instructions

1. **Run the Anti-AI-Slop Diagnostic (`/audit`)** across the target components and CSS:
   - Flag **Card Nesting** (cards inside cards), **Pill Soup** (more than 1–2 pill badges per row/card), **Accent Overload** (competing saturated colors), **Weak Hierarchy** (title, body, and metadata sharing near-identical weight/size), and **Fake Telemetry** (pulsing green dots or decorative sparklines).
   - Verify WCAG AA contrast (`>= 4.5:1` for body text, `>= 3:1` for large text/UI icons), `44x44px` minimum mobile touch targets, and `tabular-nums` on every metric or table column.
2. **Execute Targeted Design-Director Commands**:
   - `/critique`: Deliver a blunt UX hierarchy & visual craft review ranked by impact (`P0 Visual Defect` -> `P2 Micro-Polish`), naming exact JSX/CSS lines.
   - `/quieter`: Remove redundant borders, shadows, decorative icons, and background fills—use spacing, hairline rules, and typography to create structure instead.
   - `/bolder`: Strengthen focal hierarchy—tighten display tracking (`-0.02em`), raise primary CTA contrast, and remove competing secondary chrome.
   - `/polish`: Fix micro-alignment, optical padding, hover/focus-visible states, empty/loading skeletons, and responsive wrapping at `390px` and `1440px`.
3. **Enforce Domain-Appropriate Restraint**:
   - Cap palette to 1 grounded neutral canvas, 1 ink scale, 1 restrained primary accent, and semantic status tones only where real state exists.
   - Preserve layout simplicity: 1 primary job per view, generous whitespace, and clear 3-tier typography (display, body, mono metadata).
4. **Verify Visually After Edits**:
   - Summarize every visual defect removed, exact token/class changes made, and verify zero horizontal overflow across desktop and mobile viewports.

## Guardrails

- Never break accessible labels (`aria-label`, `<label>`, keyboard navigation, `focus-visible`) while simplifying visual chrome.
- Never alter business logic, API payloads, or state invariants during a pure visual `/polish` pass.
- Do not introduce heavy third-party animation or UI libraries when clean CSS and Tailwind utilities solve the defect.

## Example Prompt

```text
Run the impeccable-design skill (/critique followed by /quieter and /polish) on src/components/PricingGrid.tsx and src/components/DashboardHeader.tsx. Eliminate pill badge clutter, tighten typographic hierarchy, verify WCAG AA contrast, and apply the fixes directly.
```
