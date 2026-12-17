---
name: "Social Media Content Creator Engine"
slug: "social-media-content-engine"
source_type: "role-native"
highlights: "Turns launches, customer wins, or founder memos into platform-native X threads, LinkedIn carousels, and Reels/Shorts scripts with hook scoring."
primary_role: "social-media-creator"
roles: ["social-media-creator", "marketing-executive", "seo-content-marketer", "ceo", "product-marketer"]
summary: "Turn product updates, transcripts, or memos into platform-native X threads, LinkedIn posts, and 60s Reels/Shorts scripts with hook scores."
use_cases:
  - "Turning a single product launch changelog or blog post into a 7-day multi-platform campaign across X, LinkedIn, and Shorts"
  - "Converting a 40-minute founder podcast or webinar transcript into 5 high-retention short-form video scripts and carousel outlines"
  - "Building a founder-led LinkedIn & X content calendar grounded in real shipping proof rather than generic motivational fluff"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["markdown", "url", "csv", "pdf"]
risk_level: "file-write"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags: ["social-media", "content-creator", "linkedin", "twitter-x", "short-form-video"]
updated_at: "2026-12-12"
---

## Purpose

Stop cross-posting the exact same robotic announcement paragraph across every social feed where it dies at 80 impressions. This skill transforms raw company signal (changelogs, customer stories, metrics, call transcripts, founder voice memos) into genuinely platform-native X/Twitter threads, LinkedIn carousels/text posts, and 30–60 second Reels/Shorts/TikTok scripts engineered for thumb-stop retention.

## When to Use

- Launching a new feature, open-source repo, case study, or funding/milestone announcement.
- Running a weekly founder-led or brand social engine from raw internal notes, demos, or podcast transcripts.
- Rewriting flat corporate social drafts into sharp, save-worthy, shareable posts.

## Instructions

1. **Extract 3 Concrete Proof Anchors First**:
   - Mine the source material for specific numbers, before/after screenshots, contrarian lessons, customer quotes, or code/workflow teardowns. Reject vague claims without proof.
2. **Draft 3 Competing Hook Variants per Asset (Score Each 1–10)**:
   - Write 3 distinct opening hooks using proven archetypes: **Contrarian Data Hook**, **Before/After Teardown Hook**, and **Specific Outcome + Timeframe Hook**.
   - Keep LinkedIn first 2 lines under `140 chars` (before the `...see more` fold) and X Post 1 under `220 chars` with zero external link in Post 1 (put links in reply).
3. **Adapt Natively to Each Platform Format**:
   - **X / Twitter**: Crisp 5–7 post thread (`1 idea per post`, concrete visual cue `[SCREENSHOT: ...]`, zero hashtag spam, closing reply with link + single CTA).
   - **LinkedIn**: Scannable story or 7-slide PDF carousel script (`Slide 1: Big Tension`, `Slides 2–5: Visual Step-by-Step`, `Slide 6: Proof/Result`, `Slide 7: Clean CTA`)—max 2 lines per paragraph.
   - **Instagram Reels / YouTube Shorts / TikTok**: 35–55s spoken script formatted as a 3-column table (`Timestamp | Spoken Script (130 wpm) | On-Screen Visual / B-Roll + Caption Hook`) with a visual pattern interrupt every `4–6 seconds`.
4. **Run the Anti-Slop Social Filter**:
   - Strip emojis-as-bullets, "Excited to announce!", "In today's fast-paced world...", "Game-changer", and hashtag walls (`<= 3` niche tags max on LinkedIn, `0` on X).
5. **Output a 7-Day Distribution & Reply Playbook**:
   - Provide posting sequence (`Day 1 Launch` -> `Day 3 Behind-the-Scenes` -> `Day 5 Customer Proof` -> `Day 7 Contrarian Takeaway`) plus 3 seeded discussion comments to spark replies in the first 30 minutes.

## Guardrails

- Never invent customer names, revenue stats, or viral metrics; mark missing visual or data proof as `[INSERT REAL SCREENSHOT / METRIC]`.
- Keep brand/founder voice authentic—never use fake hype, engagement bait ("Comment YES for the PDF!"), or fabricated controversy.
- Flag any claim requiring legal/PR approval (partner logos, benchmark comparisons, financial numbers).

## Example Prompt

```text
Use social-media-content-engine on ./docs/v2-launch-notes.md and ./notes/founder-voice-memo.md. Generate: (1) a 6-post X thread with 3 scored hook variants, (2) a 7-slide LinkedIn carousel script, (3) a 45-second Reels/Shorts script with B-roll cues, and (4) a 7-day rollout schedule.
```
