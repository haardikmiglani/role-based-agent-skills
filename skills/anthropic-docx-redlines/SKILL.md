---
name: "Anthropic DOCX Legal Redlines"
slug: "anthropic-docx-redlines"
source_type: "official-vendor"
upstream_repo: "anthropics/skills"
install_cmd: "/plugin marketplace add anthropics/skills && /plugin install document-skills@anthropic-agent-skills"
highlights: "Anthropic's official .docx workflow—applies native Word Tracked Changes (<w:ins>/<w:del>) and margin comments via OOXML instead of raw rewrites."
primary_role: "legal-counsel"
roles: ["legal-counsel", "sales-ae", "cfo-fpa", "coo", "hr-recruiter"]
summary: "Edit and redline native .docx MSAs, DPAs, and offer letters using real Word Tracked Changes (<w:ins>/<w:del>) and margin comments."
use_cases:
  - "Inserting native Word Tracked Changes and fallback rationale comments into a counterparty MSA or DPA .docx file"
  - "Generating clean, properly styled .docx vendor agreements, SOWs, or executive employment letters from templates"
  - "Extracting existing tracked changes and unresolved legal comment threads from a multi-round contract negotiation"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["docx", "markdown", "pdf"]
risk_level: "shell-exec"
creator:
  name: "Anthropic"
  github: "anthropics"
  x: "AnthropicAI"
  source_url: "https://github.com/anthropics/skills/tree/main/skills/docx"
tags: ["docx", "redlining", "tracked-changes", "legal", "anthropic-official"]
updated_at: "2026-12-12"
---

## Purpose

Counterparty counsel will immediately reject a contract returned as a pasted markdown summary or a silently overwritten Word file without Tracked Changes. Based on Anthropic's official `docx` skill in `anthropics/skills`, this workflow manipulates Word OpenXML (`word/document.xml`, `word/comments.xml`) directly so every clause edit appears as genuine Microsoft Word Tracked Changes (`<w:ins>` / `<w:del>`) with attributed margin comments.

## When to Use

- Redlining an incoming customer or vendor `.docx` MSA, SaaS Order Form, NDA, or Data Processing Addendum.
- Auditing all prior counterparty redlines and comment threads inside a negotiated `.docx` file before legal sign-off.
- Producing clean, formatting-preserved `.docx` SOWs, HR offer letters, or procurement policies.

## Instructions

1. **Inspect Existing Markup Before Editing**:
   - Unpack the `.docx` archive (or extract via `pandoc --track-changes=all`) to read existing `<w:ins>`, `<w:del>`, and `word/comments.xml` threads so zero prior edits are lost.
2. **Apply Minimal, Surgical OOXML Tracked Changes**:
   - Wrap deleted spans strictly inside `<w:del w:id="..." w:author="..." w:date="...">` using `<w:delText>` and new spans inside `<w:ins ...>` using `<w:t>`.
   - Preserve exact paragraph styles (`<w:pPr>`), run formatting (`<w:rPr>`), numbering IDs (`<w:numPr>`), and cross-references—never strip section numbering.
   - Modify *only* the specific words that change instead of deleting and re-inserting whole paragraphs.
3. **Attach Commercial Rationale Comments**:
   - For every substantive fallback edit (liability cap, indemnification carve-out, governing law, auto-renewal window), insert a concise margin comment in `word/comments.xml` explaining the business rationale so negotiation closes faster.
4. **Validate XML & Render Visual Check**:
   - Repack the `.docx`, run OOXML schema/well-formedness checks, convert to PDF via LibreOffice (`soffice --headless --convert-to pdf`), and verify numbering, margins, and comment callouts render cleanly with zero corruption.

## Guardrails

- This skill prepares draft redlines for human review—always include a notice that final sign-off requires qualified legal counsel.
- Never silently accept or delete existing counterparty Tracked Changes unless explicitly instructed.
- Always write the redlined output to a new versioned filename (e.g., `MSA_v2_Redline.docx`) and keep the original input untouched.

## Example Prompt

```text
Use anthropic-docx-redlines on ./contracts/acme-msa-v1.docx against our fallback rules in ./playbooks/legal-fallbacks.md. Insert native Word Tracked Changes (<w:ins>/<w:del>) for the liability cap and payment terms, add concise margin comments, save as ./contracts/acme-msa-v2-redline.docx, and verify clean LibreOffice rendering.
```
