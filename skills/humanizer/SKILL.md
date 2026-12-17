---
name: "Humanizer (Anti-AI-Writing)"
slug: "humanizer"
source_type: "curated-upstream"
upstream_repo: "blader/humanizer"
install_cmd: "npx skills add blader/humanizer"
highlights: "Siqi Chen's viral Wikipedia-backed detector that scrubs 24+ AI-writing tells (em-dash spam, inflated symbolism, rule-of-three padding) from prose."
primary_role: "seo-content-marketer"
roles: ["seo-content-marketer", "social-media-creator", "marketing-executive", "sales-ae", "ceo", "executive-assistant"]
summary: "Detect and strip 24+ telltale AI-writing patterns from founder memos, blog posts, and outbound emails to produce crisp, natural human prose."
use_cases:
  - "De-robotizing founder announcements, investor updates, and LinkedIn posts before publishing externally"
  - "Scrubbing AI clichés, inflated significance, and mechanical rhythm from long-form SEO guides and case studies"
  - "Rewriting cold outbound sales sequences and executive replies so they read like a sharp human colleague"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["markdown", "docx", "url"]
risk_level: "file-write"
creator:
  name: "Siqi Chen"
  github: "blader"
  x: "blader"
  source_url: "https://github.com/blader/humanizer"
tags: ["copywriting", "anti-ai-slop", "editorial", "content-marketing", "executive-comms"]
updated_at: "2026-12-12"
---

## Purpose

Readers immediately distrust founder memos, SEO articles, and sales emails that sound like raw LLM output ("delve into the evolving tapestry of...", "it's not just X — it's Y"). Built from Siqi Chen's `blader/humanizer` (grounded in Wikipedia's *Signs of AI Writing* catalog), this skill audits and rewrites business prose against 24+ specific structural and lexical tells.

## When to Use

- Before publishing any blog post, changelog, newsletter, press release, or LinkedIn thought-leadership draft.
- When polishing CEO investor updates, all-hands memos, or high-value enterprise outbound emails drafted with AI assistance.
- During editorial QA to audit agency or contributor submissions for synthetic filler and empty hype.

## Instructions

1. **Run the 24-Pattern AI-Tell Diagnostic** on the draft and tag every match:
   - **Inflated Significance**: "testament to", "pivotal moment", "game-changer", "reshaping the landscape", "evolving tapestry".
   - **High-Frequency AI Vocabulary**: "delve", "foster", "underscore", "showcase", "intricate", "crucial", "seamless", "leverage" (used as filler).
   - **Syntactic Ticks**: "Not just X — it's Y" negative parallelisms, obsessive Rule-of-Three lists, em-dash overuse, superficial `-ing` participle clauses ("highlighting the importance of..."), and robotic "In conclusion / Overall" wrap-ups.
   - **Formatting Slop**: Bold-header bullet spam (`- **Speed:** It is fast.`), gratuitous emojis in business copy, and sycophantic openers.
2. **Rewrite for Natural Cadence & Specific Voice**:
   - Vary sentence length organically (mix crisp 6-word statements with concrete 20-word explanations).
   - Replace vague adjectives with concrete numbers, named mechanisms, or direct quotes from the source material.
   - Preserve the author's real point of view—never sand off sharp opinions into bland "on the one hand / on the other hand" hedging.
3. **Run the Second-Pass "Still Sounds AI?" Check**:
   - Re-read the rewrite cold, list any remaining stiff phrases or cadence repetition, and do one tight final pass.
4. **Return Clean Output + Diagnostic Diff**:
   - Provide the final ready-to-publish prose first, followed by a concise bullet log of the top AI tells stripped.

## Guardrails

- Never invent statistics, customer quotes, or anecdotes to make prose sound more concrete—flag missing evidence as `[INSERT SPECIFIC EXAMPLE]`.
- Never alter legal disclaimers, product pricing terms, technical specifications, or exact metric figures during a style pass.
- Match the target channel's register (executive email != technical changelog != SEO guide).

## Example Prompt

```text
Run the humanizer skill on ./drafts/series-a-blog-post.md. Flag every AI-writing tell (inflated significance, em-dash crutches, negative parallelisms, rule-of-three padding), rewrite it into crisp founder prose, and summarize the top patterns removed.
```
