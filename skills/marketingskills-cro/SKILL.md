---
name: "MarketingSkills (SaaS CRO & Growth)"
slug: "marketingskills-cro"
source_type: "curated-upstream"
upstream_repo: "coreyhaines31/marketingskills"
install_cmd: "npx skills add coreyhaines31/marketingskills"
highlights: "Corey Haines's production SaaS growth playbook covering landing-page CRO, pricing psychology, programmatic SEO, onboarding activation, and lifecycle copy."
primary_role: "marketing-executive"
roles: ["marketing-executive", "product-marketer", "seo-content-marketer", "performance-marketer", "product-manager", "sales-ae"]
summary: "Audit landing-page conversion, pricing tiers, programmatic SEO architecture, and signup funnels using proven SaaS CRO frameworks."
use_cases:
  - "Running a conversion rate optimization (CRO) teardown on a SaaS homepage, pricing page, or signup flow"
  - "Designing a programmatic SEO template matrix (comparison pages, integration hubs, role directories) without thin-content penalties"
  - "Auditing trial-to-paid onboarding email sequences and pricing-tier anchoring to lift self-serve expansion"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["codebase", "url", "markdown", "csv"]
risk_level: "read-only"
creator:
  name: "Corey Haines"
  github: "coreyhaines31"
  x: "coreyhainesco"
  source_url: "https://github.com/coreyhaines31/marketingskills"
tags: ["cro", "saas-marketing", "pricing", "programmatic-seo", "copywriting"]
updated_at: "2026-12-12"
---

## Purpose

Replace vague "add a stronger CTA and social proof" marketing advice with concrete, high-leverage SaaS growth mechanics. Grounded in Corey Haines's `coreyhaines31/marketingskills`, this skill equips marketers, PMs, and AEs to diagnose conversion leaks, engineer defensible programmatic SEO pages, sharpen positioning copy, and optimize pricing pages directly against live code or page exports.

## When to Use

- Before shipping a new homepage, pricing page, comparison page (`/vs-competitor`), or self-serve onboarding flow.
- When paid or organic traffic converts below target and you need a prioritized, testable CRO experiment backlog.
- Planning a scalable programmatic SEO or lifecycle email architecture with concrete page/trigger specs.

## Instructions

1. **Lock Product Marketing Context First**:
   - Extract or confirm: `ICP & Job-to-be-Done`, `Primary Alternative / Competitor`, `Aha Moment`, `Pricing Metric`, and `Proof Assets` (real metrics, logos, case studies).
2. **Execute the Requested Growth Module**:
   - **Page CRO Audit**: Inspect above-the-fold clarity (5-second test: What is it? Who is it for? Why switch?), friction in the signup/demo form, objection-handling gaps near CTAs, and proof placement. Rewrite headline + subhead + primary CTA directly.
   - **Pricing Strategy Review**: Audit tier count (3-tier anchor), value metric alignment (seat vs. usage vs. outcome), feature gating that drives natural upgrade triggers, and annual-discount framing.
   - **Programmatic SEO Architecture**: Define URL taxonomy, unique per-page data sources (never swap-one-keyword doorway pages), internal-linking hub/spoke graph, and Schema.org structured data.
   - **Onboarding & Lifecycle Sequences**: Map trigger-based emails/in-app nudges tied to actual product events (`signed_up`, `no_first_action_24h`, `hit_usage_cap`) rather than calendar-only drip spam.
3. **Prioritize Experiments with ICE + Effort**:
   - Rank every recommendation in a table: `Hypothesis`, `Target Page / File`, `Exact Copy or UX Change`, `Primary Metric`, `Impact / Confidence / Effort`.
4. **Ship Concrete Rewrite Snippets**:
   - Always supply drop-in headline/section rewrites or TSX/HTML diffs—never leave the team with abstract principles.

## Guardrails

- Never fabricate customer counts, G2 ratings, revenue numbers, or compliance badges in suggested copy—use `[VERIFIED PROOF NEEDED]`.
- Never recommend dark patterns (hidden cancel flows, fake countdown timers, deceptive pre-checked add-ons).
- Ensure programmatic SEO plans include genuinely distinct structured data per page so Google treats them as useful reference pages, not spam.

## Example Prompt

```text
Use marketingskills-cro to audit ./src/pages/Pricing.tsx and ./src/pages/Landing.tsx. Run a 5-second positioning teardown, identify the top 5 conversion leaks, rewrite the hero + pricing tier value framing, and output a ranked CRO test backlog.
```
