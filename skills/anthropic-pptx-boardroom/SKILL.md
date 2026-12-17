---
name: "Anthropic PPTX Boardroom Decks"
slug: "anthropic-pptx-boardroom"
source_type: "official-vendor"
upstream_repo: "anthropics/skills"
install_cmd: "/plugin marketplace add anthropics/skills && /plugin install document-skills@anthropic-agent-skills"
highlights: "Anthropic's official .pptx presentation skill—generates and edits native PowerPoint decks with OOXML validation and rendered slide visual QA."
primary_role: "ceo"
roles: ["ceo", "coo", "cfo-fpa", "executive-assistant", "customer-success", "marketing-executive", "sales-ae"]
summary: "Create and edit native .pptx board decks, QBRs, and pitches with clean visual hierarchy, OOXML integrity, and rendered slide QA."
use_cases:
  - "Turning quarterly KPI exports and financial summaries into a clean 10-slide native .pptx board deck"
  - "Updating an existing branded PowerPoint QBR template with fresh customer usage metrics while preserving master slides"
  - "Converting a dense strategy memo into an executive visual presentation inspected slide-by-slide as rendered images"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["pptx", "csv", "xlsx", "markdown"]
risk_level: "shell-exec"
creator:
  name: "Anthropic"
  github: "anthropics"
  x: "AnthropicAI"
  source_url: "https://github.com/anthropics/skills/tree/main/skills/pptx"
tags: ["powerpoint", "pptx", "board-deck", "qbr", "anthropic-official"]
updated_at: "2026-12-12"
---

## Purpose

Deliver presentation-ready `.pptx` files that open cleanly in PowerPoint, Keynote, and Google Slides without overlapping text boxes, wall-of-text bullets, or broken slide masters. Grounded in Anthropic's official `pptx` skill from `anthropics/skills`, this workflow pairs programmatic deck generation (`pptxgenjs` / `python-pptx` / OOXML) with mandatory rendered-slide visual QA.

## When to Use

- Preparing quarterly board meetings, investor updates, executive QBRs, or enterprise pitch decks directly from source data.
- Editing an existing company `.pptx` template without corrupting brand fonts, master layouts, or speaker notes.
- Replacing hours of manual slide formatting with reproducible, data-verified slide generation.

## Instructions

1. **Plan a Headline-First Narrative Arc (Before Writing Code)**:
   - Draft the slide outline using **action titles** (every slide title states the takeaway, e.g., *"Net Dollar Retention rose to 118% driven by Enterprise expansion"*, never *"Q3 Metrics"*).
   - Limit each slide to **1 core visual or table + <= 45 words of supporting copy**; move granular detail into structured speaker notes.
2. **Choose the Right Build Path**:
   - **New Deck**: Build 16:9 widescreen slides via `pptxgenjs` (or `python-pptx`) using a restrained 2-color executive palette, generous margins (`>= 0.6"`), crisp KPI callouts, and native charts/tables rather than rasterized screenshots.
   - **Existing Template Edit**: Unpack OOXML or modify via `python-pptx` preserving existing slide masters, theme XML, and placeholder geometry.
3. **Enforce Mandatory Rendered-Slide Visual Inspection**:
   - Convert the generated `.pptx` to PDF via LibreOffice (`soffice --headless --convert-to pdf`) and rasterize slides to PNGs (`pdftoppm -png -r 150`).
   - Inspect every rendered slide image for text overflow, overlapping shapes, clipped axis labels, low contrast, or awkward whitespace—fix and re-render until every slide passes cleanly.
4. **Verify Data Traceability**:
   - Cross-check every KPI figure and chart series on the slides against the source CSV/XLSX/markdown inputs and include a `Data Sources` footnote on metric slides.

## Guardrails

- Never ship a `.pptx` without running LibreOffice conversion and visually checking rendered slide images for layout overlap.
- Never place more than 6 rows x 5 columns in a single slide table—split or summarize into an executive takeaway + appendix slide.
- Never fabricate pipeline, retention, or customer logo proof; insert `[INSERT VERIFIED METRIC]` placeholders if data is missing.

## Example Prompt

```text
Use anthropic-pptx-boardroom with ./data/q4-kpis.csv and ./notes/ceo-highlights.md to generate ./decks/q4-board-deck.pptx (10 slides, 16:9). Use action titles, native charts for ARR and NRR, speaker notes for each slide, and inspect every rendered slide PNG via LibreOffice to verify zero text overlap.
```
