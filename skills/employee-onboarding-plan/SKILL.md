---
name: "employee-onboarding-plan"
description: "Use when a new hire needs a 30/60/90-day plan. Return milestones with an owner, dependency and evidence of completion."
display_name: "Role-Specific 30-60-90 Day Onboarding Plan"
slug: "employee-onboarding-plan"
source_type: "role-native"
highlights: "Turns job scorecards and active OKRs into Day-0 IT provisioning checklists, stakeholder intro maps, and measurable 30-60-90 ramp gates."
primary_role: "hr-recruiter"
roles: ["hr-recruiter", "coo", "business-ops", "executive-assistant"]
summary: "Generate a tailored 30-60-90 day onboarding roadmap with day-one IT access, key stakeholder intros, and measurable ramp milestones."
use_cases:
  - "Building a structured 90-day ramp plan for a newly hired engineering, sales, or operations leader"
  - "Coordinating IT provisioning, buddy assignments, and Week 1 reading lists before a new hire's start date"
  - "Giving managers clear 30/60/90 check-in criteria to detect ramp friction early"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["markdown", "csv", "pdf"]
risk_level: "file-write"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags: ["onboarding", "people-ops", "hr", "30-60-90", "ramp-plan"]
updated_at: "2026-12-12"
---

## Purpose

Return milestones with an owner, dependency and evidence of completion. Put blocked access ahead of work that depends on it.

## When to Use

- 1–2 weeks before a new hire's start date so IT, HR, the onboarding buddy, and the hiring manager are synchronized.
- When onboarding remote or hybrid employees who lack informal desk-side osmosis.
- When scaling a role (e.g., hiring 5 AEs or 4 Engineers in a quarter) and standardizing repeatable ramp milestones.

## Instructions

1. **Synthesize Role Context**: Read the job scorecard, team docs/wiki index, and active quarterly OKRs to ground milestones in real company work.
2. **Build the Pre-Boarding & Week 1 Checklist**:
   - Required tools, repositories, Slack channels, and least-privilege access tiers (`Day 0` IT checklist).
   - Curated reading list (capped at 5 high-signal docs—never dump 50 links).
   - Key Stakeholder Intro Map (`Person / Role | Why You Work Together | Suggested Question to Ask`).
3. **Draft Concrete 30 / 60 / 90 Milestones**:
   - **Days 1–30 (Learn & Ship a Small Win)**: Context immersion, shadow workflows, and 1–2 scoped starter deliverables.
   - **Days 31–60 (Own Core Workflows)**: Independent execution on primary role responsibilities with structured feedback loops.
   - **Days 61–90 (Lead & Improve)**: End-to-end ownership of a meaningful outcome plus proposing 1–2 process or system improvements with fresh eyes.
4. **Add Manager Check-In Prompts**: Include 5 sharp questions for the Day 30, 60, and 90 two-way calibration conversations.

## Guardrails

- Keep Day 1–30 expectations realistic; avoid overloading new hires with full-quota or solo on-call duties before baseline context is established.
- Never include sensitive employee compensation, SSNs, or personal contact details inside shared onboarding plan templates.
- Assign a named onboarding buddy distinct from the hiring manager so the new hire has a safe space for tactical questions.

## Example Prompt

```text
Apply employee-onboarding-plan using ./hiring/senior-pm-scorecard.md and ./docs/q1-okrs.md.
Create a complete Pre-Boarding IT checklist, 5-doc reading list, stakeholder intro map, and measurable 30-60-90 milestones.
```
