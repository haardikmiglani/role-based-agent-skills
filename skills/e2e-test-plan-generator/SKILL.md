---
name: "e2e-test-plan-generator"
description: "Use when a feature spec needs prioritized end-to-end coverage. Return a matrix of preconditions, actions and observable assertions."
display_name: "Risk-Based QA Test Matrix & Edge-Case Generator"
slug: "e2e-test-plan-generator"
source_type: "role-native"
highlights: "Builds 5-category release test matrices targeting P0 auth/billing paths, IDOR isolation, boundary inputs, and failure recovery."
primary_role: "qa-engineer"
roles: ["qa-engineer", "frontend-engineer", "backend-engineer", "product-manager"]
summary: "Derive a prioritized E2E, integration, and boundary-value test matrix directly from a PRD or git diff before release sign-off."
use_cases:
  - "Generating a release QA test matrix covering auth roles, boundary inputs, and failure recovery from a PR diff"
  - "Translating a PRD into Playwright E2E test cases and unit test edge cases"
  - "Identifying high-risk regression zones before shipping billing, permissions, or data-import changes"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["codebase", "markdown", "api"]
risk_level: "file-write"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags: ["qa", "testing", "e2e", "playwright", "edge-cases"]
updated_at: "2026-12-10"
---

## Purpose

Return a matrix of preconditions, actions and observable assertions. Flag any ambiguous acceptance criterion before assigning pass or fail.

## When to Use

- Right after a PRD is approved (shift-left test design) or when reviewing a feature PR prior to staging sign-off.
- When building out Playwright E2E or API integration test suites for critical revenue/auth journeys.
- Before major dependency upgrades or database migrations to define smoke-test gates.

## Instructions

1. **Map Changed Surfaces & Blast Radius**: Read the PRD, diff, or target components/routes to list every user role, data entity, external integration, and state transition touched.
2. **Generate a 5-Category Test Matrix**:
   - **P0 Critical Revenue/Auth Paths**: Core end-to-end journeys that block release if broken.
   - **Boundary & Malformed Inputs**: Empty strings, max lengths, Unicode/RTL, zero/negative numbers, timezone midnight rollovers, duplicate submissions (double-click).
   - **Authorization & Multi-Tenant Isolation**: Unauthenticated access, wrong role, cross-workspace ID tampering (IDOR).
   - **Failure & Resilience**: Offline/500 API responses, timeout retries, partial uploads, browser refresh mid-flow.
   - **Responsive & Accessibility Spot Checks**: Mobile viewport (390px), keyboard-only completion, screen-reader labels.
3. **Map Each Case to the Right Test Pyramid Layer**: Label each row `Unit`, `API Integration`, `Playwright E2E`, or `Manual Exploratory` so teams avoid slow brittle E2E tests for pure logic.

## Guardrails

- Always include concrete test data fixtures and expected observable assertions—never write vague cases like "Test checkout works."
- Keep E2E scenarios focused on user-visible behavior and accessible locators rather than brittle CSS class selectors.
- Do not modify production application code when generating test plans or test files unless explicitly asked.

## Example Prompt

```text
Use e2e-test-plan-generator on ./docs/prds/team-invites.md and ./src/components/InviteModal.tsx.
Build a P0/P1/P2 test matrix covering RBAC isolation, expired tokens, duplicate clicks, and mobile layout, mapped to unit vs. Playwright E2E layers.
```
