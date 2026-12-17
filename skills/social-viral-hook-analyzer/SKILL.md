---
name: "Social Viral Hook & Analytics Auditor"
slug: "social-viral-hook-analyzer"
source_type: "role-native"
highlights: "Audits X, LinkedIn, and Reels/Shorts analytics CSVs to isolate winning hook archetypes, 3-second hold-rate drop-offs, and dead content formats."
primary_role: "social-media-creator"
roles: ["social-media-creator", "marketing-executive", "performance-marketer"]
summary: "Audit social post analytics exports to reverse-engineer high-retention hooks, save/share multipliers, and dead formats to cut."
use_cases:
  - "Analyzing 90 days of LinkedIn, X, or Instagram Reels CSV exports to pinpoint which topics and hooks drive actual profile visits"
  - "Diagnosing why short-form videos lose viewers in the first 3 seconds vs. mid-video drop-off"
  - "Building a data-backed next-month content mix (Double Down / Iterate / Kill) with exact hook templates"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["csv", "xlsx", "markdown"]
risk_level: "read-only"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags: ["social-analytics", "viral-hooks", "retention", "content-strategy", "creator-ops"]
updated_at: "2026-12-12"
---

## Purpose

Stop guessing what your audience wants based on vanity likes. This skill audits real platform analytics exports (X, LinkedIn, YouTube Studio, Instagram/TikTok) to isolate the exact hook structures, formats, and topics that drive **saves, shares, completion rate, and qualified profile/link clicks**—and ruthlessly cuts low-signal formats burning creator hours.

## When to Use

- At the end of every month or sprint before planning the next 30-day social calendar.
- When impressions plateau or short-form video retention dips below 40% past the 3-second mark.
- Benchmarking founder personal profiles vs. company brand accounts to decide where to invest creative production time.

## Instructions

1. **Normalize & Compute True Signal Ratios**:
   - Parse attached analytics CSV/XLSX files (`post_text/title`, `format`, `date`, `impressions`, `likes`, `comments`, `shares/reposts`, `saves/bookmarks`, `profile_visits`, `link_clicks`, `3s_hold_rate`, `avg_watch_pct`).
   - Rank posts by **High-Intent Engagement Rate** (`(saves + shares + comments) / impressions`) and **Conversion Pull** (`(profile_visits + link_clicks) / impressions`), never raw likes alone.
2. **Cluster Winners vs. Flops by Hook & Format**:
   - Classify the top 20% and bottom 20% of posts across: `Hook Archetype` (Contrarian, Teardown, Numbered Proof, Personal Story, News Reaction), `Format` (Carousel, Talking-Head Video, Demo Clip, Text+Image, Thread), and `Topic Pillar`.
   - For short-form video, separate **Hook Failure** (`3s_hold_rate < 60%`) from **Pacing/Payoff Failure** (`3s_hold_rate >= 65%` but `completion_rate < 25%`).
3. **Emit the Double-Down / Iterate / Kill Matrix**:
   - **Double Down (60% of next month)**: Exact winning format + topic combinations with 5 ready-to-shoot follow-up hook prompts modeled on top outliers.
   - **Iterate (25%)**: High-save posts with weak opening hooks—rewrite their first 2 lines directly.
   - **Kill (15% -> 0%)**: Recurring formats consuming effort with bottom-quartile reach and zero profile clicks.
4. **Check Cadence & Timing Anomalies**:
   - Report performance variance by day-of-week and time slot only when `n >= 5` posts per bucket.

## Guardrails

- Never generalize from a single outlier viral post (`n = 1`) without labeling it `SINGLE_OUTLIER` and comparing against median performance.
- Flag missing columns cleanly (e.g., if `saves` or `3s_hold_rate` are absent from the export) rather than estimating them.
- Keep recommendations tied strictly to observable numbers in the provided dataset.

## Example Prompt

```text
Use social-viral-hook-analyzer on ./analytics/linkedin-90d.csv and ./analytics/reels-90d.csv. Rank our posts by save+share rate and profile visits, diagnose 3-second drop-off vs. pacing leaks, and build next month's Double-Down/Iterate/Kill matrix with 5 new hook scripts.
```
