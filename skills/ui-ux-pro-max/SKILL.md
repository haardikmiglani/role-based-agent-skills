---
name: "ui-ux-pro-max"
description: "Use when a product screen needs accessible component and layout specifications. Return a responsive spec covering focus, error and empty states."
display_name: "UI/UX Pro Max Design System"
slug: "ui-ux-pro-max"
source_type: "curated-upstream"
upstream_repo: "nextlevelbuilder/ui-ux-pro-max-skill"
install_cmd: "npx skills add nextlevelbuilder/ui-ux-pro-max-skill"
highlights: "158k+ star UI/UX design intelligence system with curated typography pairings, color systems, layout grids, and accessibility audits."
primary_role: "product-designer"
roles: ["product-designer", "frontend-engineer", "product-manager", "marketing-executive"]
summary: "Architect distinctive, WCAG-accessible interfaces with vetted typography pairings, color tokens, and layout hierarchy."
use_cases:
  - "Design a high-conversion SaaS landing page or dashboard without generic template aesthetics"
  - "Audit existing product flows for contrast ratios, responsive breakpoints, and visual hierarchy"
  - "Translate product PRDs into cohesive component specs and design tokens for frontend handoff"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["product brief or PRD", "brand guidelines", "UI component source files"]
risk_level: "file-write"
creator:
  name: "Next Level Builder"
  github: "nextlevelbuilder"
  source_url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill"
tags: ["ui-ux", "design-system", "accessibility", "frontend", "product-design"]
updated_at: "2026-12-13"
---

# UI/UX Pro Max Design System

## Purpose

Return a responsive spec covering focus, error and empty states. Mark contrast unverified until measured against the actual background.

## When to Use
- When designing a new product surface, SaaS dashboard, onboarding flow, or conversion landing page.
- When refactoring cluttered screens to improve visual hierarchy, scanability, and mobile responsiveness.
- When generating design tokens and component specs ready for frontend implementation.

## Instructions
1. **Establish Design Direction**: Select a single cohesive visual system aligned to the product domain (editorial, precision SaaS, tactile studio, or data workbench) with a clear 1-surface, 1-accent, 1-neutral palette.
2. **Define Typographic Hierarchy**: Pair display and body fonts with strict size, line-height, and tabular-number rules for metrics, tables, and headings.
3. **Verify Layout & Viewport Discipline**: Structure above-the-fold composition with a clear focal point, generous whitespace, consistent spacing tokens, and zero horizontal overflow from 375px mobile to 1440px desktop.
4. **Enforce Interaction & Accessibility States**: Specify hover, focus-visible, active, disabled, loading, empty, and error states while verifying >= 4.5:1 text contrast and >= 44px touch targets.
5. **Deliver Implementation-Ready Specs**: Write clean semantic HTML/Tailwind component updates or token definitions without unnecessary wrapper bloat.

## Guardrails
- Never sacrifice text contrast, keyboard navigation, or semantic landmarks for decorative gradients or glassmorphism.
- Avoid overcrowding cards with redundant badges, neon glows, or competing primary CTA buttons.
- Do not alter backend business logic or data contracts while refactoring presentation components.

## Example Prompt
Use UI/UX Pro Max Design System to audit `src/pages/PricingPage.tsx`, replace generic card styling with a crisp typographic hierarchy and high-contrast tier comparison table, and verify WCAG AA accessibility across desktop and mobile viewports.
