---
name: "sales-call-analyzer"
description: "Use when a sales call transcript needs coaching. Return a coaching scorecard with timestamped quotes and follow-ups."
display_name: "Sales Call Analyzer (MEDDPICC & Coaching)"
slug: "sales-call-analyzer"
source_type: "role-native"
primary_role: "sales-ae"
roles:
  - "sales-ae"
  - "sdr-bdr"
  - "revops-sales-ops"
  - "customer-success"
  - "product-marketer"
summary: "Score sales discovery and demo transcripts on MEDDPICC, talk ratio, objections, and buying signals with CRM-ready next steps."
highlights: "Turns raw Gong, Zoom, or Meet transcripts into structured MEDDPICC scorecards, verbatim buyer objections, coaching notes, and follow-up emails."
use_cases:
  - "Scoring a 45-minute enterprise discovery call transcript against MEDDPICC gaps before a forecast review"
  - "Extracting verbatim buyer objections, competitor mentions, and product friction across 10 recent calls"
  - "Generating a crisp CRM call recap and tailored buyer follow-up email with Mutual Action Plan dates"
agents:
  - "claude-code"
  - "cursor"
  - "gemini-cli"
  - "codex"
  - "windsurf"
inputs:
  - "transcript"
  - "markdown"
  - "txt"
  - "json"
risk_level: "read-only"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags:
  - "sales-calls"
  - "meddpicc"
  - "call-coaching"
  - "objections"
  - "transcripts"
updated_at: "2026-12-12"
---

## Purpose

Return a coaching scorecard with timestamped quotes and follow-ups. Omit talk ratios if speaker labels or timestamps are unreliable.

## When to Use

- Immediately after a discovery, technical demo, or negotiation call to log crisp MEDDPICC notes without manual admin work.
- During weekly pipeline reviews to expose blind spots (missing Economic Buyer, unquantified pain, vague Paper Process).
- Across a batch of 5–20 transcripts to identify recurring objection patterns, competitor positioning, and top-rep talk tracks.

## Instructions

1. **Parse Call Metadata & Speaker Dynamics**:
   - Identify seller vs. buyer speakers, roles/titles mentioned, and compute approximate rep-to-prospect talk ratio (flag if rep talk share exceeds 55% on discovery or 65% on demo).
   - List the longest rep monologue and note whether open-ended follow-up questions followed buyer pain statements.
2. **MEDDPICC Qualification Scorecard** (score each 0–2: `0 = Missing`, `1 = Partial/Assumed`, `2 = Verified with Quote`):
   - **Metrics**: Quantified business impact or baseline KPIs stated by the buyer.
   - **Economic Buyer**: Named budget authority, whether they attended, or how access is planned.
   - **Decision Criteria**: Explicit technical, security, and commercial requirements.
   - **Decision Process**: Milestones, stakeholders, and target go-live date.
   - **Paper Process**: Legal, procurement, InfoSec, or MSA review steps and lead times.
   - **Identify Pain**: Root business problem + cost of inaction in the buyer's exact words.
   - **Champion**: Internal advocate with power, vested interest, and willingness to sell internally.
   - **Competition**: Named rivals, status quo, or in-house build alternatives.
   - Cite a verbatim quote (or timestamp if present) for every score >= 1, and list the exact next discovery question for every score < 2.
3. **Objection & Risk Extraction**:
   - Extract every explicit or veiled objection (budget, timing, security, switching cost, feature gap), quote the buyer verbatim, evaluate how well the rep handled it, and provide a sharper rebuttal for the next touchpoint.
   - Flag deal red flags (single-threaded contact, "send me pricing" brush-off, unconfirmed next meeting on calendar).
4. **Deliverables**:
   - **CRM Summary Block**: Concise 8-line paste-ready summary (Stage Recommendation, Confidence, Key Pain, Next Step + Owner + Date).
   - **Rep Coaching Card**: Top 2 strengths + Top 2 specific behavioral upgrades (with exact phrasing swaps).
   - **Buyer Follow-Up Email**: Under 160 words, mirroring the buyer's own language, confirming agreed takeaways and next-step dates.

## Guardrails

- Never fabricate quotes, metrics, or commitments that do not appear in the transcript; mark absent items as `Unverified — ask on next call`.
- Separate buyer-confirmed facts from rep assumptions so forecast reviews stay grounded in evidence.
- Strip personal phone numbers or sensitive customer PII before outputting shareable coaching summaries.

## Example Prompt

> Use `sales-call-analyzer` on `transcripts/acme-discovery-2026-12-10.txt`. Score all 8 MEDDPICC fields with verbatim quotes, flag our top 3 deal risks, give the AE two specific coaching upgrades, and draft a crisp follow-up email with a proposed Mutual Action Plan.
