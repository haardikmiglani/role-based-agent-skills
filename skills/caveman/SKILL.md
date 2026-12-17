---
name: "Caveman (Ultra-Concise Token Mode)"
slug: "caveman"
source_type: "curated-upstream"
upstream_repo: "JuliusBrussee/caveman"
install_cmd: "npx skills add JuliusBrussee/caveman"
highlights: "Cuts AI output tokens by 60–75% while preserving 100% of technical facts, numbers, commands, and action items—built for dense ops briefings."
primary_role: "executive-assistant"
roles: ["executive-assistant", "ceo", "coo", "backend-engineer", "devops-sre"]
summary: "Strip filler, preamble, and verbosity to slash agent output tokens by 60–75% while keeping every fact, number, and command intact."
use_cases:
  - "Compressing noisy daily Slack, email, and calendar threads into a 20-second scannable executive briefing"
  - "Cutting token burn and latency during long debugging, log-triage, and incident-response terminal sessions"
  - "Turning sprawling operational status updates into ultra-dense bullet summaries with zero corporate fluff"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["markdown", "logs", "csv", "codebase"]
risk_level: "read-only"
creator:
  name: "Julius Brussee"
  github: "JuliusBrussee"
  source_url: "https://github.com/JuliusBrussee/caveman"
tags: ["token-compression", "concise", "briefings", "latency", "productivity"]
updated_at: "2026-12-12"
---

## Purpose

Eliminate the 60–75% of LLM output tokens wasted on pleasantries, restated prompts, hedging, and padded transitions. Adapted from `JuliusBrussee/caveman`, this skill enforces ultra-dense, signal-only communication so executives scan daily briefings in seconds and engineers debug faster at a fraction of the token cost.

## When to Use

- Generating morning executive inbox/calendar digests, Slack channel rollups, or incident war-room updates.
- Running high-iteration CLI debugging or log-triage loops where verbose explanations slow down every turn.
- Auditing long documents where you want pure extracted facts, owners, dates, and risks—zero essay prose.

## Instructions

1. **Select Compression Intensity** (`lite` | `full` | `ultra`):
   - `lite`: Crisp telegraphic English—no greetings, no transitions, no summaries of what you just read; full technical clarity.
   - `full` (default): Fragment-first bullet syntax—drop articles (`a`, `an`, `the`) and filler verbs wherever meaning stays unambiguous.
   - `ultra`: Pure symbol-and-fact density (`->` for causality, `|` for tables, `P0/P1` tags, max 8 words per bullet).
2. **Apply Signal Preservation Rules**:
   - **NEVER compress or alter**: exact numbers, dollar figures, dates, file paths, symbol names, CLI commands, error strings, SQL queries, or legal obligations.
   - **ALWAYS delete**: "Sure! Here is...", "It is important to note that...", "In conclusion...", rhetorical questions, and restating the user's question.
3. **Structure Every Output for 5-Second Scanning**:
   - Lead immediately with the verdict, decision needed, or root cause on Line 1.
   - Follow with grouped bullets: `DECISIONS`, `BLOCKERS`, `NUMBERS`, `NEXT` (owner + deadline).
4. **Auto-Deactivate for High-Risk / External Prose**:
   - Immediately drop back to standard clear English when stating irreversible destructive warnings, security advisories, or drafting customer-facing copy.

## Guardrails

- Never drop negations (`not`, `never`, `except`), units (`ms` vs `s`, `$K` vs `$M`), or conditional thresholds (`>=`, `<`).
- Never sacrifice factual accuracy or omit a caveat just to hit a shorter word count.
- Support instant toggle back to normal prose whenever the user says `normal mode` or `stop caveman`.

## Example Prompt

```text
Activate caveman skill (lite mode). Compress these 18 unread leadership Slack threads and calendar conflicts in ./inbox-dump.md into a 1-screen morning brief: decisions needed before noon, owners, dollar impact, and exact links.
```
