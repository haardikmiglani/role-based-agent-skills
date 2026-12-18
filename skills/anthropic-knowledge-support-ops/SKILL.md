---
name: "anthropic-knowledge-support-ops"
description: "Use when a support case needs an engineering handoff or KB draft. Return reproduction steps, expected and observed behavior and a redacted reply."
display_name: "Anthropic Support & People Ops"
slug: "anthropic-knowledge-support-ops"
source_type: "official-vendor"
upstream_repo: "anthropics/knowledge-work-plugins"
install_cmd: "claude plugin marketplace add anthropics/knowledge-work-plugins && claude plugin install customer-support@knowledge-work-plugins"
highlights: "Official 37k+ star Anthropic knowledge-work plugin for support triage, escalation packaging, people-ops guides, and KB drafting."
primary_role: "customer-success"
roles: ["customer-success", "hr-recruiter", "executive-assistant", "business-ops", "sdr-bdr"]
summary: "Triage customer and internal ops tickets, package engineering escalations, and convert resolutions into KB articles."
use_cases:
  - "Package recurring customer escalations with reproduction steps, account ARR impact, and SLA urgency"
  - "Turn solved support or HR policy threads into clean, searchable Help Center or handbook articles"
  - "Draft empathetic, policy-accurate responses for complex customer or employee inquiries"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["support or HR ticket threads", "internal KB or handbook docs", "account context"]
risk_level: "read-only"
creator:
  name: "Anthropic"
  github: "anthropics"
  x: "AnthropicAI"
  source_url: "https://github.com/anthropics/knowledge-work-plugins"
tags: ["customer-support", "knowledge-base", "people-ops", "escalations", "official"]
updated_at: "2026-12-13"
---

# Anthropic Support & People Ops

## Purpose

Return reproduction steps, expected and observed behavior and a redacted reply. Keep an unverified cause out of the reply.

## When to Use
- When triaging high-priority customer escalations that need crisp handoff briefs for Engineering or Product.
- When HR, Executive Assistants, or Operations teams answer recurring employee policy or onboarding questions.
- After resolving a tricky bug or workflow issue that should be captured as a self-serve Knowledge Base article.

## Instructions
1. **Synthesize Account & Request Context**: Extract customer tier/stakeholder, core symptom, timeline, business impact, and what troubleshooting steps were already attempted.
2. **Classify Priority & Owner**: Assign P1–P4 urgency using documented SLA definitions and identify the exact resolving owner (Support, CSM, Engineering, Billing, or HR).
3. **Draft Policy-Grounded Reply**: Compose a clear, empathetic response with numbered next steps, explicit expectations on timing, and zero internal jargon—citing only verified handbook or product documentation.
4. **Package Engineering Escalation (If Needed)**: Output a compact reproduction card with expected vs. actual behavior, environment details, affected user count, and workaround status.
5. **Distill Into Knowledge Base Draft**: Convert verified resolutions into a structured FAQ or runbook entry (Title, Symptoms, Root Cause, Resolution Steps, Related Links).

## Guardrails
- Never promise unannounced roadmap dates, custom SLA credits, or HR policy exceptions without documented manager approval.
- Redact customer credentials, session tokens, SSNs, or private compensation details before generating KB articles or escalation summaries.
- Always flag uncertainty explicitly when existing documentation does not cover an edge case.

## Example Prompt
Use Anthropic Support & People Ops to analyze `tickets/enterprise-sso-escalation.md`, draft a calm customer update for the VP of IT, build a clean Engineering escalation card, and generate a Help Center article for SAML clock-skew errors.
