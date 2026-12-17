---
name: "Paid Media & AI-Search Audit"
slug: "paid-media-mcp-audit"
source_type: "curated-upstream"
upstream_repo: "Ryze-AI-Adgent/marketing-engineering-skills"
install_cmd: "npx skills add Ryze-AI-Adgent/marketing-engineering-skills"
highlights: "Audits Google Ads, Meta Ads, and AI-search visibility with wasted-spend diagnostics, creative fatigue detection, and MCP ad-platform workflows."
primary_role: "performance-marketer"
roles: ["performance-marketer", "marketing-executive", "seo-content-marketer", "data-analyst", "cfo-fpa"]
summary: "Diagnose Google & Meta wasted ad spend, creative fatigue, ROAS/CAC drift, and AI-search citation gaps from ad exports or MCP connectors."
use_cases:
  - "Running a weekly Google Ads & Meta Ads wasted-spend audit to isolate non-converting search terms and fatigued creatives"
  - "Connecting campaign spend CSVs or ad MCP feeds to pipeline/LTV data to compute true blended CAC and payback period"
  - "Auditing brand citation visibility across ChatGPT, Perplexity, and Google AI Overviews alongside organic SEO gaps"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["csv", "xlsx", "api", "markdown"]
risk_level: "external-api"
creator:
  name: "Ryze AI"
  github: "Ryze-AI-Adgent"
  source_url: "https://github.com/Ryze-AI-Adgent/marketing-engineering-skills"
tags: ["paid-media", "google-ads", "meta-ads", "roas", "ai-search"]
updated_at: "2026-12-12"
---

## Purpose

Stop leaking 20–40% of paid acquisition budgets to broad-match bleed, audience overlap, stale ad creatives, and broken conversion attribution. Inspired by `Ryze-AI-Adgent/marketing-engineering-skills`, this skill gives growth teams, analysts, and CFOs a structured, data-backed audit engine across Google Ads, Meta Ads, and emerging AI-search citation channels.

## When to Use

- Weekly or monthly paid media performance reviews when CPA rises, ROAS drops, or spend scales into new geographies.
- Before approving a quarterly paid budget increase with Finance/FP&A.
- Auditing whether your product pages and docs earn citations in AI answer engines (GEO / AI Search visibility).

## Instructions

1. **Ingest & Validate Campaign Data**:
   - Parse attached Google Ads / Meta Ads CSV/XLSX exports (or live MCP read-only metrics).
   - Verify column integrity: `spend`, `impressions`, `clicks`, `conversions`, `conversion_value`, `frequency`, `date`, and `campaign/ad_set/search_term`. Flag missing attribution windows or double-counted micro-conversions immediately.
2. **Run the 4-Pillar Paid Efficiency Diagnostic**:
   - **Wasted Spend & Search-Term Bleed**: Isolate terms/placements with `spend >= 2x target CPA` and `0 conversions`; generate an exact negative-keyword / exclusion list ready to upload.
   - **Creative & Frequency Fatigue**: Flag Meta/social ad sets where `frequency > 3.5` AND `CTR` dropped `>= 20%` over the trailing 14 days while `CPM` climbed.
   - **Channel Marginal ROAS & Payback**: Compute `Blended CAC`, `Channel CPA`, `MER (Marketing Efficiency Ratio)`, and `Contribution Payback Months` if gross margin & ARPA are provided.
   - **Tracking & Funnel Leak Check**: Compare click-to-landing-page-view drop-off (`> 25%` signals page-speed/UTM leak) and conversion lag anomalies.
3. **Run AI-Search Visibility Check (when auditing web/content assets)**:
   - Inspect target pages for clear entity definitions, structured comparison tables, FAQ/Product schema, and authoritative verifiable claims that answer engines cite.
4. **Emit an Actionable Reallocation Plan**:
   - Output `Immediate Pause / Exclude List` (with exact `$` weekly savings), `Budget Reallocation Table`, `3 Creative/LP Test Briefs`, and `CFO Unit-Economics Summary`.

## Guardrails

- Never auto-mutate live ad budgets, bid strategies, or campaign pause states via MCP/API without explicit human confirmation on a printed diff.
- Distinguish platform-reported ROAS (view-through inflated) from CRM/Stripe-verified pipeline and revenue.
- Do not extrapolate statistically noisy conclusions from segments with `< 30` clicks or `< 5` conversions—label them `INSUFFICIENT_SAMPLE`.

## Example Prompt

```text
Use paid-media-mcp-audit on ./data/google-ads-search-terms.csv and ./data/meta-creatives-30d.csv (target CPA $140, gross margin 82%, ARPA $299/mo). Surface wasted spend, negative keyword lists, fatigued creatives, and a CFO-ready budget reallocation table.
```
