---
name: "Playwright Flake-Free E2E Automation"
slug: "playwright-e2e-automation"
source_type: "curated-upstream"
upstream_repo: "testdino-hq/playwright-skill"
install_cmd: "npx skills add testdino-hq/playwright-skill"
highlights: "Teaches agents production Playwright engineering—user-facing role locators, web-first auto-waiting, trace-report debugging, and CI sharding."
primary_role: "qa-engineer"
roles: ["qa-engineer", "frontend-engineer", "backend-engineer", "devops-sre"]
summary: "Write resilient, flake-free Playwright E2E and visual regression suites using role locators, web-first assertions, and trace debugging."
use_cases:
  - "Converting a critical checkout, auth, or onboarding user flow into deterministic Playwright E2E specs"
  - "Debugging and fixing flaky CI Playwright tests caused by brittle CSS selectors or hardcoded waitForTimeout sleeps"
  - "Setting up authenticated storageState reuse, API network mocking, and parallel CI sharding in playwright.config.ts"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["codebase", "url", "logs"]
risk_level: "shell-exec"
creator:
  name: "TestDino"
  github: "testdino-hq"
  source_url: "https://github.com/testdino-hq/playwright-skill"
tags: ["playwright", "e2e-testing", "qa-automation", "flake-prevention", "browser-testing"]
updated_at: "2026-12-12"
---

## Purpose

Eliminate brittle, slow E2E suites that engineers mute or skip because tests flake every second CI run. Grounded in `testdino-hq/playwright-skill`, this skill enforces production Playwright patterns—accessible locators, auto-retrying web-first assertions, isolated browser contexts, and structured trace triage—so QA and engineering teams trust every green build.

## When to Use

- Writing new Playwright specs for revenue-critical paths (login, checkout, billing upgrades, RBAC permissions, multi-step wizards).
- Refactoring flaky legacy tests filled with fragile XPath/CSS chains or arbitrary `page.waitForTimeout()` hacks.
- Optimizing slow CI E2E pipelines with auth `storageState`, parallel workers, and failure-only trace/video capture.

## Instructions

1. **Enforce Resilient Locator Hierarchy**:
   - Prefer user-facing accessible locators in strict order: `getByRole()` -> `getByLabel()` -> `getByPlaceholder()` -> `getByText()` -> `getByTestId()`.
   - Reject brittle CSS class chains (`.btn-primary > div:nth-child(3)`) and fragile XPath selectors.
2. **Use Web-First Auto-Waiting Assertions Only**:
   - Always assert with Playwright's async retrying matchers (`await expect(locator).toBeVisible()`, `toHaveText()`, `toHaveURL()`).
   - **Ban `page.waitForTimeout()`**—wait on deterministic network responses (`waitForResponse`), visible UI state, or disabled-to-enabled transitions instead.
3. **Guarantee Test Isolation & Fast Auth Setup**:
   - Ensure every test owns its own fresh data or seeded fixture and passes cleanly when run in any order or in parallel (`fullyParallel: true`).
   - Reuse authenticated sessions via setup projects + `storageState` rather than clicking through the login form in every single test.
4. **Configure CI Diagnostics & Trace Triage**:
   - Enable `trace: 'on-first-retry'`, `screenshot: 'only-on-failure'`, and console/pageerror listeners so every failure yields a complete forensic trace.
   - When fixing a flaky test, identify the exact race condition (hydration lag, unawaited mutation, shared DB row) before editing assertions.

## Guardrails

- Never silence a failing test with `test.skip`, inflated 60s timeouts, or loosened assertions without documenting the root defect.
- Never point destructive E2E mutations at production databases or live payment gateways—verify staging/local baseURLs and test-mode keys.
- Clean up browser processes and temporary test records on exit.

## Example Prompt

```text
Use playwright-e2e-automation to write ./tests/e2e/billing-upgrade.spec.ts covering free-to-pro workspace upgrades, failed card handling, and seat limit enforcement. Use getByRole/getByLabel locators only, zero waitForTimeout calls, assert zero console errors, and run the suite locally to verify green.
```
