---
name: "privacy-compliance-gap-audit"
description: "Use when data flows need comparison with privacy commitments. Return a data-flow register with purpose, retention and evidence gaps."
display_name: "GDPR & SOC 2 Compliance Gap Auditor"
slug: "privacy-compliance-gap-audit"
source_type: "role-native"
highlights: "Audits actual repo code, infra configs, and privacy policies side-by-side against SOC 2 Trust Services Criteria and GDPR deletion rules."
primary_role: "legal-counsel"
roles: ["legal-counsel", "cto", "devops-sre", "product-manager"]
summary: "Map repository architecture, subprocessor lists, and policy docs against SOC 2 Trust Services Criteria and GDPR obligations."
use_cases:
  - "Running a pre-audit SOC 2 Type I/II readiness check across infrastructure configs and written policies"
  - "Verifying GDPR data-subject deletion workflows, retention schedules, and PII logging hygiene in code"
  - "Answering enterprise security questionnaires accurately using verified repository evidence"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["codebase", "markdown", "pdf"]
risk_level: "read-only"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "thehaardik"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags: ["soc2", "gdpr", "compliance", "privacy", "security-audit"]
updated_at: "2026-12-12"
---

## Purpose

Return a data-flow register with purpose, retention and evidence gaps. Escalate undocumented transfers for legal review.

## When to Use

- 60–90 days before a SOC 2 Type I/II audit or ISO 27001 readiness assessment.
- Before launching in the EU/UK or introducing a new AI/analytics subprocessor that handles customer PII.
- When updating privacy policies, RoPA (Records of Processing Activities), or data retention controls.

## Instructions

1. **Inventory Data Flows & Policies**: Scan codebase auth middleware, logging utilities, database schemas, third-party SDKs, Terraform/CI configs, and policy docs under `docs/security/` or `docs/legal/`.
2. **Evaluate Core Control Domains**:
   - **Access Control (CC6)**: RBAC enforcement, MFA requirements, secret storage, least-privilege service accounts.
   - **Change Management (CC8)**: PR review requirements, CI checks, separation of dev/prod deployments.
   - **Privacy & GDPR (Art. 5, 17, 28, 30)**: PII in application logs, hard-delete/anonymization paths, consent capture, subprocessor disclosure parity.
   - **Availability & Incident Response (A1, CC7)**: Backup frequency, restore testing evidence, alerting, incident SLA policy.
3. **Output the Remediation Matrix**:
   - Table with `Control ID`, `Observed Evidence (file paths)`, `Status (Met | Partial | Gap)`, `Risk Impact`, `Remediation Owner (Legal vs. Eng)`, and `Target Artifact Needed for Auditor`.

## Guardrails

- Never mark a control as `Met` without citing concrete repository or policy file evidence.
- Flag any suspected plaintext PII logging, hardcoded secrets, or unauthenticated admin endpoints at the top under `CRITICAL FINDINGS`.
- Keep output strictly read-only; do not modify production security policies or IAM definitions directly.

## Example Prompt

```text
Run privacy-compliance-gap-audit across ./server, ./infra, and ./docs/policies/.
Identify SOC 2 CC6/CC8 gaps and check whether user deletion removes PII across all database tables and logs.
```
