---
name: "Firecrawl Live Web & Prospect Intel"
slug: "firecrawl-web-intel"
source_type: "official-vendor"
upstream_repo: "firecrawl/skills"
install_cmd: "npx skills add firecrawl/skills"
highlights: "Firecrawl's official web-scraping & extraction skill—turns live pricing pages, careers boards, and prospect sites into clean structured Markdown/JSON."
primary_role: "sdr-bdr"
roles: ["sdr-bdr", "sales-ae", "product-marketer", "seo-content-marketer", "business-ops"]
summary: "Crawl, scrape, and extract structured prospect news, competitor pricing, hiring spikes, and docs into clean Markdown or JSON via Firecrawl."
use_cases:
  - "Scraping a prospect's careers page, changelog, and press room to extract live outbound personalization triggers"
  - "Mapping and extracting competitor pricing tiers, feature matrices, and docs into a structured JSON comparison feed"
  - "Auditing live landing pages and competitor blog hubs for SERP structure, H2 hierarchy, and positioning gaps"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["url", "json", "csv", "markdown"]
risk_level: "external-api"
creator:
  name: "Firecrawl"
  github: "firecrawl"
  x: "firecrawl_dev"
  source_url: "https://github.com/firecrawl/skills"
tags: ["firecrawl", "web-scraping", "prospect-research", "competitive-intel", "lead-enrichment"]
updated_at: "2026-12-12"
---

## Purpose

Give sales, marketing, and operations agents reliable live web intelligence instead of hallucinated company facts or stale training-cutoff assumptions. Based on Firecrawl's official `firecrawl/skills`, this workflow picks the lowest-cost Firecrawl primitive (`search`, `map`, `scrape`, `crawl`, or structured JSON `extract`) to turn live JS-rendered websites into clean, citation-backed Markdown and JSON.

## When to Use

- Researching a target enterprise account's recent launches, open roles, tech stack clues, and leadership quotes before an outbound sequence or discovery call.
- Building or refreshing competitive pricing matrices and feature battlecards directly from live competitor URLs.
- Extracting structured directory, documentation, or SERP content for programmatic SEO and market sizing.

## Instructions

1. **Select the Cheapest Exact Firecrawl Primitive**:
   - `map`: First discover exact URLs on a target domain (e.g., `/pricing`, `/careers`, `/changelog`, `/security`) before scraping blindly.
   - `scrape`: Fetch 1–5 known high-value pages with `onlyMainContent: true` and `formats: ["markdown"]` to strip nav/footer token noise.
   - `search`: Run targeted web discovery queries when URLs are unknown (`"Acme Corp" ("SOC 2" OR "Series B" OR "migrating")`).
   - `extract`: Supply an explicit JSON schema when pulling repeatable fields (pricing tiers, job titles, integration lists) across multiple pages.
2. **Enforce Strict Provenance & Freshness**:
   - Tag every extracted fact with its exact source URL and retrieval timestamp (`YYYY-MM-DD`).
   - Never blend scraped live data with unverified memory—if a pricing figure is behind a "Contact Sales" wall, record `"Custom / Contact Sales"` explicitly.
3. **Transform Raw Scrapes into Decision Artifacts**:
   - For **SDR/AE**: Output `Account Trigger Card` (`Top 3 Verified Signals`, `Hiring & Stack Clues`, `Executive Quote`, `Suggested Cold Opener`).
   - For **PMM/SEO**: Output `Normalized Diff Table` comparing target domain vs. our product across pricing, positioning, and page structure.
4. **Minimize Credit & Token Waste**:
   - Cap `crawl` depth (`maxDepth: 2`, explicit `includePaths`) so agents never spider thousands of irrelevant pagination or tag URLs.

## Guardrails

- Respect robots rules, terms of service, and rate limits; never attempt to bypass authentication paywalls or scrape private personal data (PII).
- Never expose `FIRECRAWL_API_KEY` in client bundles, logs, or committed files—read only from server/local environment variables.
- Cap batch runs and confirm scope before crawling > 25 pages on a single domain.

## Example Prompt

```text
Use firecrawl-web-intel to map and scrape https://example-prospect.com (/pricing, /careers, /changelog). Extract open engineering/GTM roles, recent product launches, and stated enterprise compliance claims into a structured JSON brief with source URLs so our AE can prepare tomorrow's discovery call.
```
