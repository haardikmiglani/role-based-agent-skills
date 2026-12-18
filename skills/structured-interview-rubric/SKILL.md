---
name: "structured-interview-rubric"
description: "Use when a job description needs a structured interview loop. Return a rubric with observable scoring anchors and one question per competency."
display_name: "Role Scorecard & Structured Interview Rubric Builder"
slug: "structured-interview-rubric"
source_type: "role-native"
highlights: "Converts vague job descriptions into non-overlapping interview loops with concrete 1–4 behavioral and work-sample grading anchors."
primary_role: "hr-recruiter"
roles: ["hr-recruiter", "cto", "coo", "product-manager"]
summary: "Build a competency-based hiring scorecard, interview loop plan, and anchored 1–4 grading rubric from a job description and team context."
use_cases:
  - "Designing a calibrated, bias-reduced interview loop for a senior engineering, PM, or finance hire"
  - "Aligning interviewers on non-overlapping focus areas so candidates are not asked the same questions four times"
  - "Creating behavioral and work-sample grading rubrics with concrete Strong Hire vs. No Hire signals"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["markdown", "pdf"]
risk_level: "file-write"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags: ["recruiting", "hiring", "interview-rubric", "hr", "scorecard"]
updated_at: "2026-12-10"
---

## Purpose

Return a rubric with observable scoring anchors and one question per competency. Mark missing evidence unassessed.

## When to Use

- Before opening a new requisition or kicking off sourcing with internal recruiters or agencies.
- When debrief meetings devolve into subjective "culture fit" debates with conflicting interviewer notes.
- When designing a realistic, respectful 45–60 minute work-sample or case-study interview.

## Instructions

1. **Define 12-Month Role Outcomes**: Read the job description, level expectations, and team context to extract 4–5 measurable outcomes the hire must achieve in their first year.
2. **Design the Non-Overlapping Interview Loop**:
   - Map each stage (`Recruiter Screen`, `Hiring Manager Deep Dive`, `Work Sample / Technical`, `Cross-Functional Collaboration`, `Executive Bar-Raiser`) to 2–3 dedicated competencies so zero questions are duplicated.
   - Specify exact duration, interviewer role, and candidate preparation brief.
3. **Create Anchored Questions & 1–4 Grading Rubric**:
   - For each competency, write 2 behavioral/situational questions plus 2 follow-up probes that test depth over rehearsed stories.
   - Define observable behavioral anchors for `1 (Strong No)`, `2 (Concern / Below Bar)`, `3 (Meets Bar / Hire)`, and `4 (Raises Bar / Strong Hire)`.
4. **Add Debrief & Calibration Guide**: Include a compact scorecard table and explicit "Must-Have vs. Coachable" tie-breaker rules.

## Guardrails

- Strictly exclude illegal, discriminatory, or non-job-related screening criteria (age, family status, protected classes, or pedigree proxies like specific universities).
- Keep take-home or work-sample exercises scoped realistically (<= 60–90 minutes) and clearly tied to day-to-day job tasks—never unpaid production consulting.
- Avoid trick brainteasers; anchor every question in past concrete behavior or realistic role scenarios.

## Example Prompt

```text
Use structured-interview-rubric on ./hiring/staff-backend-jd.md and ./hiring/eng-leveling.md.
Generate a 12-month outcome scorecard, a 4-stage non-overlapping interview loop, and anchored 1–4 grading rubrics for each stage.
```
