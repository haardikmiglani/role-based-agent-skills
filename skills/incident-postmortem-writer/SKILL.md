---
name: "incident-postmortem-writer"
description: "Use when incident logs need a blameless postmortem. Return a UTC timeline, customer impact and actions with owners."
display_name: "Blameless Incident Postmortem & Runbook Builder"
slug: "incident-postmortem-writer"
source_type: "role-native"
highlights: "Parses raw war-room logs into UTC timelines, exact TTD/TTM/TTR metrics, systemic root-cause trees, and customer-safe RCA memos."
primary_role: "devops-sre"
roles: ["devops-sre", "cto", "backend-engineer", "customer-success"]
summary: "Compile incident timelines, alert logs, and Slack war-room threads into a blameless postmortem, root-cause tree, and updated SRE runbook."
use_cases:
  - "Writing a thorough internal SEV-1/SEV-2 postmortem within 24 hours of recovery from raw war-room logs"
  - "Generating a transparent, jargon-free customer RCA memo for Enterprise Customer Success to share"
  - "Extracting durable preventative engineering tickets and alert-tuning updates with clear owners"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["markdown", "csv", "codebase"]
risk_level: "file-write"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags: ["sre", "incident-response", "postmortem", "runbook", "reliability"]
updated_at: "2026-12-10"
---

## Purpose

Return a UTC timeline, customer impact and actions with owners. Keep causal claims provisional until linked to an event or trace.

## When to Use

- Within 24–48 hours after resolving any SEV-1, SEV-2, or customer-impacting degradation.
- When an on-call engineer needs to convert ad-hoc recovery commands into a repeatable incident runbook.
- When Enterprise accounts request a formal Root Cause Analysis (RCA) letter after downtime.

## Instructions

1. **Reconstruct Ground-Truth Timeline (UTC)**: Parse incident channel logs, deploy timestamps, and monitoring alerts into a strict chronological table (`Timestamp UTC | Actor/System | Event`). Calculate exact **TTD** (Time to Detect), **TTM** (Time to Mitigate), and **TTR** (Time to Resolve).
2. **Draft the Blameless Postmortem**:
   - **Customer Impact**: Exact duration, affected endpoints/regions, error rate or affected percentage of requests/users.
   - **Contributing Factors (Systems View)**: Identify trigger, amplification factors, detection gaps, and recovery friction—never blame an individual human error.
   - **What Went Well vs. Where We Got Lucky**: Highlight effective mitigations alongside fragile near-misses.
   - **Action Items Table**: Categorize into `Detect Faster`, `Mitigate Faster`, and `Prevent Recurrence`, each with `Priority (P0/P1/P2)`, `Owner`, and `Target Date`.
3. **Generate Two Companion Outputs (When Requested)**:
   - **Updated Runbook Patch**: Exact diagnostic queries and rollback commands for future on-call responders.
   - **External Customer RCA**: Calm, accountable, non-defensive summary omitting internal hostnames, employee names, and sensitive security internals.

## Guardrails

- Strictly enforce blameless language: replace "Engineer X ran the wrong script" with "Production CLI lacked a confirmation guard and environment lock."
- Standardize every timestamp to ISO-8601 UTC (`YYYY-MM-DD HH:MM UTC`) so cross-timezone logs align cleanly.
- Never disclose internal infrastructure secrets, IP addresses, or unpatched vulnerabilities in customer-facing RCAs.

## Example Prompt

```text
Use incident-postmortem-writer on ./incidents/inc-204-slack.md and ./incidents/inc-204-alerts.csv.
Produce the full UTC timeline, calculate TTD/TTM/TTR, draft the blameless postmortem, and write a customer-safe RCA summary.
```
