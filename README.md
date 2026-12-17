<div align="center">

<a href="https://www.haardik.in/tools/agent-skills" target="_blank" rel="noopener noreferrer">
  <img src="./docs/banner.svg" alt="Business Agent Skills — Role-Based AI Agent Skills for Modern Companies" width="100%" />
</a>

<br />
<br />

### **The Role-Based AI Agent Skills Registry for Modern Businesses**

**57 token-audited `SKILL.md` playbooks mapped across 25 real company roles** — combining 33 high-star viral & official open-source skills from [@affaan-m](https://github.com/affaan-m), [@msitarzewski](https://github.com/msitarzewski), [@nextlevelbuilder](https://github.com/nextlevelbuilder), [@cloudflare](https://github.com/cloudflare), [@anthropics](https://github.com/anthropics), [@wshobson](https://github.com/wshobson), [@davila7](https://github.com/davila7), [@alirezarezvani](https://github.com/alirezarezvani), [@huggingface](https://github.com/huggingface), [@supabase](https://github.com/supabase), [@DietrichGebert](https://github.com/DietrichGebert), [@Graphify-Labs](https://github.com/Graphify-Labs), [@garrytan](https://github.com/garrytan), [@obra](https://github.com/obra), [@forrestchang](https://github.com/forrestchang), [@mattpocock](https://github.com/mattpocock), [@JuliusBrussee](https://github.com/JuliusBrussee), [@pbakaus](https://github.com/pbakaus), [@blader](https://github.com/blader), [@coreyhaines31](https://github.com/coreyhaines31), [@remotion-dev](https://github.com/remotion-dev), [@firecrawl](https://github.com/firecrawl), [@Ryze-AI-Adgent](https://github.com/Ryze-AI-Adgent), [@vercel-labs](https://github.com/vercel-labs), [@testdino-hq](https://github.com/testdino-hq), [@kepano](https://github.com/kepano), and [@trailofbits](https://github.com/trailofbits) with 24 deep Sales, Marketing, Social Media, Finance, Legal, Product & Ops workflows maintained by [@haardikmiglani](https://github.com/haardikmiglani).

<br />

[![GitHub Stars](https://img.shields.io/github/stars/haardikmiglani/role-based-agent-skills?style=flat-square&color=18181b&labelColor=f4f4f5)](https://github.com/haardikmiglani/role-based-agent-skills/stargazers)
[![CLI](https://img.shields.io/badge/CLI-npx_role--skills-0f172a?style=flat-square&logo=npm&logoColor=white)](#-30-second-quick-install)
[![Total Skills](https://img.shields.io/badge/Curated_Skills-57-18181b?style=flat-square&labelColor=f4f4f5)](#-high-star--official-spotlight)
[![Viral & Official](https://img.shields.io/badge/Viral_%26_Official-33-059669?style=flat-square&labelColor=ecfdf5)](#-high-star--official-spotlight)
[![Roles Covered](https://img.shields.io/badge/Company_Roles-25-18181b?style=flat-square&labelColor=f4f4f5)](#-browse-by-department--role)
[![Credited Owners](https://img.shields.io/badge/Credited_Owners-28-2563eb?style=flat-square&labelColor=eff6ff)](#-credited-owners--upstream-attribution)
[![MIT License](https://img.shields.io/badge/License-MIT-18181b?style=flat-square&labelColor=f4f4f5)](./LICENSE)

<br />

<a href="https://www.haardik.in/tools/agent-skills" target="_blank" rel="noopener noreferrer">
  <img src="https://img.shields.io/badge/Open_Interactive_Directory_%E2%86%92-www.haardik.in%2Ftools%2Fagent--skills-0f172a?style=for-the-badge&logo=vercel&logoColor=white" alt="Browse Interactive Directory on https://www.haardik.in/tools/agent-skills" />
</a>

<br />
<br />

**Works out of the box with:** `Claude Code` · `Cursor` · `Gemini CLI` · `OpenAI Codex` · `Windsurf`

<br />

[What's New](#-whats-new--key-features) · [Visual Company Map](#-visual-map-7-departments--25-roles) · [High-Star Spotlight](#-high-star--official-spotlight) · [CLI Quick Install](#-30-second-quick-install) · [Browse All 25 Roles](#-browse-by-department--role) · [Tagged Owners (28)](#-credited-owners--upstream-attribution) · [Architecture](#-single-source-of-truth-architecture) · [Contribute](#-contribute-a-skill-60-seconds)

</div>

---

## ✨ What's New & Key Features

- **12 New Ultra-High-Star Org Skills Added (57 Total · 33 Viral & Official)** — Expanded every department with flagship open-source & official vendor repositories: [@affaan-m](https://github.com/affaan-m) (`everything-claude-code`), [@msitarzewski](https://github.com/msitarzewski) (`agency-agents`), [@nextlevelbuilder](https://github.com/nextlevelbuilder) (`ui-ux-pro-max-skill`), [@cloudflare](https://github.com/cloudflare) (`security-audit-skill`), [@wshobson](https://github.com/wshobson) (`agents`), [@davila7](https://github.com/davila7) (`claude-code-templates`), [@alirezarezvani](https://github.com/alirezarezvani) (`claude-skills`), [@huggingface](https://github.com/huggingface) (`skills`), [@supabase](https://github.com/supabase) (`agent-skills`), and [@anthropics](https://github.com/anthropics) (`pdf`, `legal`, and `customer-support` plugins).
- **Hardened Zero-Dependency `role-skills` CLI (`packages/cli` v1.0.5)** — Install role starter packs (`npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz install --role cto`), full role bundles (`--all`), or specific skills in one command with automatic agent-folder detection (`.claude`, `.cursor`, `.gemini`, `.agents`, `.windsurf`), strict HTTPS raw-GitHub origin allowlisting, path-traversal confinement, TypeScript declarations.
- **Built-In CI Skill Auditor (`npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz audit --max-tokens <n>`)** — Scans local `SKILL.md` directories, validates YAML frontmatter and required sections, enforces total context token budgets, and catches risk-tier mismatches (such as shell execution or `curl`/HTTP patterns inside a `read-only` skill) with exit code `1` for GitHub Actions.
- **Full Revenue, Social Media, Finance, Legal & Data Coverage** — Every one of the 25 roles across Executive, Finance & Legal, Product & Design, Engineering & Data, Marketing, Sales & CS, and People & Ops now has 5–17 curated skills and a 3–4 skill Day-1 starter pack.
- **Single Source of Truth Feed** — Every merge validates all 57 skills and auto-generates `registry.json` & `sitemap-data.json` (90 SSG routes) powering <a href="https://www.haardik.in/tools/agent-skills" target="_blank" rel="noopener noreferrer"><strong>https://www.haardik.in/tools/agent-skills</strong></a>.

---

## 💡 What Is This Repo? (30-Second Overview)

Most `awesome-agent-skills` lists dump 500–1,000+ unsorted developer prompts into one long bullet list. **Role-Based Agent Skills** solves three real problems for founders, operators, and engineering teams:

1. **Organized by Company Role, Not Random Folders** — Whether you are a **CEO, CFO, Accountant, Legal Counsel, PM, Product Designer, Social Media Creator, Sales AE, SDR, RevOps Lead, Data Analyst, Engineer, or QA**, you get an opinionated 3–4 skill starter pack on Day 1.
2. **Highest-Star Open-Source & Official Skills + Deep Business Playbooks** — Combines 33 flagship community & official agent skill repos (`everything-claude-code`, `agency-agents`, `ui-ux-pro-max`, `cloudflare/security-audit-skill`, `anthropics/skills`, `wshobson/agents`, `ponytail`, `graphify`, `gstack`, `superpowers`, `huggingface/skills`, `supabase/agent-skills`) with 24 real GTM & back-office workflows.
3. **Zero-Dep CLI, Token-Audited & Risk-Tagged** — Every `SKILL.md` is stored **once** (mapped many-to-many across roles), audited for exact context token cost (`token_count`), labeled with `risk_level` (`read-only`, `file-write`, `shell-exec`, `external-api`), installable via `npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz`, and compiled into `registry.json` + `sitemap-data.json`.

---

## 🗺 Visual Map: 7 Departments × 25 Roles

<a href="https://www.haardik.in/tools/agent-skills" target="_blank" rel="noopener noreferrer">
  <img src="./docs/company-map.svg" alt="Company-Wide AI Agent Skills Map across 7 Departments and 25 Roles" width="100%" />
</a>

### How This Compares to Typical `awesome-agent-skills` Lists

| Capability | Typical `awesome-agent-skills` Lists | **`role-based-agent-skills`** |
| :--- | :--- | :--- |
| **Curation Bar** | 500–1,000+ overlapping prompt links | **57 high-leverage skills**: 33 viral/official upstream + 24 deep role-native playbooks |
| **Scope** | Engineering-only coding prompts | **Entire Company**: 7 departments × 25 real roles (`CEO`, `CFO`, `Legal`, `Social`, `AE`, `Data`, `PM`, `Eng`...) |
| **Install & Updates** | Manual copy-paste from raw URLs | **Zero-Dep CLI (`npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz`)**: role starter packs, auto-detected agent folders, `--dry-run`, and `update` |
| **Deduplication** | Repeated or buried across folders | **Many-to-Many Mapping**: Stored once at `skills/<slug>/SKILL.md`, surfaced under every relevant role |
| **Safety & Cost** | Unknown token bloat & tool permissions | **CI Token-Audited (`token_count`)** + explicit `risk_level` + `role-skills audit --max-tokens` mismatch guard |
| **Owner Credit** | Inconsistent links | **Creator-First**: 28 credited owners with GitHub `@handle`, X `@handle`, live stars & native CLI command |
| **Web & SEO Feed** | Manual Markdown only | **Auto-generated `registry.json` & `sitemap-data.json`** powering <a href="https://www.haardik.in/tools/agent-skills" target="_blank" rel="noopener noreferrer"><code>https://www.haardik.in/tools/agent-skills</code></a> |

---

## ★ High-Star & Official Spotlight

These 33 flagship skills come directly from the community's highest-starred open-source agent skill repos and official vendor engineering teams—each tagged with its original owner (`@handle`), live GitHub stars, audited token cost, and mapped business roles.

<!-- HALL_OF_FAME:START -->

| Skill & Upstream Project | Owner | Live Stars | Why Teams Install It | Mapped Roles | Tokens |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **[Everything Claude Code (ECC)](skills/everything-claude-code/SKILL.md)**<br/>[`affaan-m/everything-claude-code`](https://github.com/affaan-m/everything-claude-code) · *Community* | **Affaan Mustafa**<br/>[@affaan-m](https://github.com/affaan-m) | [![Stars](https://img.shields.io/github/stars/affaan-m/everything-claude-code?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/affaan-m/everything-claude-code) | Viral 320k+ star agent harness optimization system with memory persistence, hooks, context budgets, and research-first workflows. | `CTO` `BE` `FE` `SRE` +1 | `513t` |
| **[Agency Agents (Org Personas)](skills/agency-agents-org/SKILL.md)**<br/>[`msitarzewski/agency-agents`](https://github.com/msitarzewski/agency-agents) · *Community* | **Michael Sitarzewski**<br/>[@msitarzewski](https://github.com/msitarzewski) | [![Stars](https://img.shields.io/github/stars/msitarzewski/agency-agents?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/msitarzewski/agency-agents) | 174k+ star library of specialized cross-functional AI agent personas covering Executive, Marketing, Sales, Product, and Ops. | `COO` `CEO` `CMO` `Social` +2 | `547t` |
| **[UI/UX Pro Max Design System](skills/ui-ux-pro-max/SKILL.md)**<br/>[`nextlevelbuilder/ui-ux-pro-max-skill`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) · *Community* | **Next Level Builder**<br/>[@nextlevelbuilder](https://github.com/nextlevelbuilder) | [![Stars](https://img.shields.io/github/stars/nextlevelbuilder/ui-ux-pro-max-skill?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 158k+ star UI/UX design intelligence system with curated typography pairings, color systems, layout grids, and accessibility audits. | `Design` `FE` `PM` `CMO` | `534t` |
| **[Cloudflare Security Audit](skills/cloudflare-security-audit/SKILL.md)**<br/>[`cloudflare/security-audit-skill`](https://github.com/cloudflare/security-audit-skill) · *Official* | **Cloudflare**<br/>[@cloudflare](https://github.com/cloudflare) | [![Stars](https://img.shields.io/github/stars/cloudflare/security-audit-skill?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/cloudflare/security-audit-skill) | Official 84k+ star Cloudflare multi-phase AppSec harness with codebase mapping, isolated threat analysis, and false-positive filtering. | `SRE` `CTO` `BE` `Legal` +1 | `552t` |
| **[Anthropic XLSX Financial Modeler](skills/anthropic-xlsx-finance/SKILL.md)**<br/>[`anthropics/skills`](https://github.com/anthropics/skills) · *Official* | **Anthropic**<br/>[@anthropics](https://github.com/anthropics) | [![Stars](https://img.shields.io/github/stars/anthropics/skills?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/anthropics/skills) | Anthropic's official spreadsheet skill—builds dynamic formula-driven .xlsx models, recalculates via LibreOffice, and verifies zero formula errors. | `CFO` `CPA` `CEO` `Data` +1 | `763t` |
| **[Anthropic PPTX Boardroom Decks](skills/anthropic-pptx-boardroom/SKILL.md)**<br/>[`anthropics/skills`](https://github.com/anthropics/skills) · *Official* | **Anthropic**<br/>[@anthropics](https://github.com/anthropics) | [![Stars](https://img.shields.io/github/stars/anthropics/skills?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/anthropics/skills) | Anthropic's official .pptx presentation skill—generates and edits native PowerPoint decks with OOXML validation and rendered slide visual QA. | `CEO` `COO` `CFO` `EA` +3 | `729t` |
| **[Anthropic DOCX Legal Redlines](skills/anthropic-docx-redlines/SKILL.md)**<br/>[`anthropics/skills`](https://github.com/anthropics/skills) · *Official* | **Anthropic**<br/>[@anthropics](https://github.com/anthropics) | [![Stars](https://img.shields.io/github/stars/anthropics/skills?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/anthropics/skills) | Anthropic's official .docx workflow—applies native Word Tracked Changes (<w:ins>/<w:del>) and margin comments via OOXML instead of raw rewrites. | `Legal` `AE` `CFO` `COO` +1 | `704t` |
| **[Anthropic PDF Document Workflows](skills/anthropic-pdf-workflows/SKILL.md)**<br/>[`anthropics/skills`](https://github.com/anthropics/skills) · *Official* | **Anthropic**<br/>[@anthropics](https://github.com/anthropics) | [![Stars](https://img.shields.io/github/stars/anthropics/skills?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/anthropics/skills) | Official Anthropic PDF skill for structured table extraction, form filling, packet assembly, and invoice/contract PDF audits. | `CPA` `CFO` `Legal` `EA` +2 | `565t` |
| **[Multi-Harness Agent Orchestrator](skills/wshobson-multi-agent-plugins/SKILL.md)**<br/>[`wshobson/agents`](https://github.com/wshobson/agents) · *Community* | **Seth Hobson**<br/>[@wshobson](https://github.com/wshobson) | [![Stars](https://img.shields.io/github/stars/wshobson/agents?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/wshobson/agents) | 43.5k+ star composable multi-harness plugin architecture for lean sub-agent delegation across Claude Code, Cursor, and Codex. | `CTO` `BE` `SRE` `PM` +1 | `534t` |
| **[Anthropic Weighted Sales Forecast](skills/anthropic-sales-forecast/SKILL.md)**<br/>[`anthropics/knowledge-work-plugins`](https://github.com/anthropics/knowledge-work-plugins) · *Official* | **Anthropic**<br/>[@anthropics](https://github.com/anthropics) | [![Stars](https://img.shields.io/github/stars/anthropics/knowledge-work-plugins?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/anthropics/knowledge-work-plugins) | Anthropic's official Knowledge Work sales forecasting skill—weights pipeline deals by evidence, flags slip risk, and outputs Commit/Best-Case/Upside calls. | `RevOps` `AE` `CFO` `CEO` | `746t` |
| **[Anthropic Legal & Compliance Ops](skills/anthropic-knowledge-legal-ops/SKILL.md)**<br/>[`anthropics/knowledge-work-plugins`](https://github.com/anthropics/knowledge-work-plugins) · *Official* | **Anthropic**<br/>[@anthropics](https://github.com/anthropics) | [![Stars](https://img.shields.io/github/stars/anthropics/knowledge-work-plugins?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/anthropics/knowledge-work-plugins) | Official 37k+ star Anthropic knowledge-work plugin for NDA triage, vendor contract risk classification, and legal playbook responses. | `Legal` `COO` `CFO` `BizOps` +1 | `575t` |
| **[Anthropic Support & People Ops](skills/anthropic-knowledge-support-ops/SKILL.md)**<br/>[`anthropics/knowledge-work-plugins`](https://github.com/anthropics/knowledge-work-plugins) · *Official* | **Anthropic**<br/>[@anthropics](https://github.com/anthropics) | [![Stars](https://img.shields.io/github/stars/anthropics/knowledge-work-plugins?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/anthropics/knowledge-work-plugins) | Official 37k+ star Anthropic knowledge-work plugin for support triage, escalation packaging, people-ops guides, and KB drafting. | `CSM` `HR` `EA` `BizOps` +1 | `557t` |
| **[Claude Code Templates Registry](skills/claude-code-templates/SKILL.md)**<br/>[`davila7/claude-code-templates`](https://github.com/davila7/claude-code-templates) · *Community* | **Daniel Avila**<br/>[@davila7](https://github.com/davila7) | [![Stars](https://img.shields.io/github/stars/davila7/claude-code-templates?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/davila7/claude-code-templates) | 34.5k+ star open-source component registry of battle-tested agent templates, hooks, MCP presets, and slash commands across stacks. | `SRE` `FE` `BE` `Data` +1 | `540t` |
| **[C-Level & Org Strategy Suite](skills/alireza-exec-org-skills/SKILL.md)**<br/>[`alirezarezvani/claude-skills`](https://github.com/alirezarezvani/claude-skills) · *Community* | **Alireza Rezvani**<br/>[@alirezarezvani](https://github.com/alirezarezvani) | [![Stars](https://img.shields.io/github/stars/alirezarezvani/claude-skills?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/alirezarezvani/claude-skills) | 31k+ star cross-company skill suite spanning C-level advisory, OKR alignment, financial planning, product strategy, SEO, and RevOps. | `CEO` `CFO` `CPA` `PM` +3 | `548t` |
| **[Ponytail (Lazy Senior Dev)](skills/ponytail/SKILL.md)**<br/>[`DietrichGebert/ponytail`](https://github.com/DietrichGebert/ponytail) · *Community* | **Dietrich Gebert**<br/>[@DietrichGebert](https://github.com/DietrichGebert) | [![Stars](https://img.shields.io/github/stars/DietrichGebert/ponytail?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/DietrichGebert/ponytail) | Enforces a 4-step YAGNI ladder (Delete -> Reuse -> Simplify -> Add) to stop AI agents from bloating codebases with premature abstractions. | `BE` `FE` `CTO` `QA` | `773t` |
| **[Graphify (AST Knowledge Graph)](skills/graphify/SKILL.md)**<br/>[`Graphify-Labs/graphify`](https://github.com/Graphify-Labs/graphify) · *Community* | **Graphify Labs**<br/>[@Graphify-Labs](https://github.com/Graphify-Labs) | [![Stars](https://img.shields.io/github/stars/Graphify-Labs/graphify?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/Graphify-Labs/graphify) | Builds a local tree-sitter AST & doc knowledge graph in graphify-out/ so agents query exact call paths instead of burning tokens grepping raw files. | `CTO` `BE` `FE` `SRE` +1 | `762t` |
| **[gstack CEO & Startup Office](skills/gstack-ceo-office/SKILL.md)**<br/>[`garrytan/gstack`](https://github.com/garrytan/gstack) · *Community* | **Garry Tan**<br/>[@garrytan](https://github.com/garrytan) | [![Stars](https://img.shields.io/github/stars/garrytan/gstack?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/garrytan/gstack) | Garry Tan's YC startup operating stack—runs CEO product taste reviews, /autoplan execution pipelines, and /careful release safety checks. | `CEO` `COO` `CTO` `PM` +1 | `645t` |
| **[Superpowers (Spec-Driven TDD)](skills/superpowers/SKILL.md)**<br/>[`obra/superpowers`](https://github.com/obra/superpowers) · *Community* | **Jesse Vincent**<br/>[@obra](https://github.com/obra) | [![Stars](https://img.shields.io/github/stars/obra/superpowers?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/obra/superpowers) | Battle-tested agent software workflow enforcing brainstorm -> spec -> failing-test-first TDD -> isolated subagent code review. | `BE` `FE` `CTO` `QA` +1 | `716t` |
| **[Karpathy LLM Coding Guidelines](skills/karpathy-coding-guidelines/SKILL.md)**<br/>[`forrestchang/andrej-karpathy-skills`](https://github.com/forrestchang/andrej-karpathy-skills) · *Community* | **Forrest Chang**<br/>[@forrestchang](https://github.com/forrestchang) | [![Stars](https://img.shields.io/github/stars/forrestchang/andrej-karpathy-skills?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/forrestchang/andrej-karpathy-skills) | Codifies Andrej Karpathy's 4 anti-hallucination engineering rules: Think Before Coding, Simplicity First, Surgical Changes, Goal-Driven Execution. | `FE` `BE` `CTO` `QA` | `718t` |
| **[Grill Me (Spec Interrogation)](skills/grill-me/SKILL.md)**<br/>[`mattpocock/skills`](https://github.com/mattpocock/skills) · *Community* | **Matt Pocock**<br/>[@mattpocock](https://github.com/mattpocock) | [![Stars](https://img.shields.io/github/stars/mattpocock/skills?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/mattpocock/skills) | Matt Pocock's relentless decision-tree interrogator—asks one sharp question at a time until every hidden ambiguity in a PRD or pitch is resolved. | `PM` `CEO` `COO` `CTO` +1 | `681t` |
| **[Caveman (Ultra-Concise Token Mode)](skills/caveman/SKILL.md)**<br/>[`JuliusBrussee/caveman`](https://github.com/JuliusBrussee/caveman) · *Community* | **Julius Brussee**<br/>[@JuliusBrussee](https://github.com/JuliusBrussee) | [![Stars](https://img.shields.io/github/stars/JuliusBrussee/caveman?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/JuliusBrussee/caveman) | Cuts AI output tokens by 60–75% while preserving 100% of technical facts, numbers, commands, and action items—built for dense ops briefings. | `EA` `CEO` `COO` `BE` +1 | `633t` |
| **[Impeccable (Anti-AI-Slop Design)](skills/impeccable-design/SKILL.md)**<br/>[`pbakaus/impeccable`](https://github.com/pbakaus/impeccable) · *Community* | **Paul Bakaus**<br/>[@pbakaus](https://github.com/pbakaus) | [![Stars](https://img.shields.io/github/stars/pbakaus/impeccable?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/pbakaus/impeccable) | Paul Bakaus's senior design-director toolkit (/critique, /polish, /bolder, /quieter, /audit) that systematically eliminates generic AI-slop UIs. | `Design` `FE` `CMO` | `820t` |
| **[Humanizer (Anti-AI-Writing)](skills/humanizer/SKILL.md)**<br/>[`blader/humanizer`](https://github.com/blader/humanizer) · *Community* | **Siqi Chen**<br/>[@blader](https://github.com/blader) | [![Stars](https://img.shields.io/github/stars/blader/humanizer?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/blader/humanizer) | Siqi Chen's viral Wikipedia-backed detector that scrubs 24+ AI-writing tells (em-dash spam, inflated symbolism, rule-of-three padding) from prose. | `SEO` `Social` `CMO` `AE` +2 | `726t` |
| **[MarketingSkills (SaaS CRO & Growth)](skills/marketingskills-cro/SKILL.md)**<br/>[`coreyhaines31/marketingskills`](https://github.com/coreyhaines31/marketingskills) · *Community* | **Corey Haines**<br/>[@coreyhaines31](https://github.com/coreyhaines31) | [![Stars](https://img.shields.io/github/stars/coreyhaines31/marketingskills?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/coreyhaines31/marketingskills) | Corey Haines's production SaaS growth playbook covering landing-page CRO, pricing psychology, programmatic SEO, onboarding activation, and lifecycle copy. | `CMO` `PMM` `SEO` `Growth` +2 | `734t` |
| **[Hugging Face ML & Data Skills](skills/huggingface-ml-skills/SKILL.md)**<br/>[`huggingface/skills`](https://github.com/huggingface/skills) · *Official* | **Hugging Face**<br/>[@huggingface](https://github.com/huggingface) | [![Stars](https://img.shields.io/github/stars/huggingface/skills?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/huggingface/skills) | Official 11.4k+ star Hugging Face skills for Hub dataset SQL queries, model evaluations, TRL fine-tuning, and experiment tracking. | `Data` `BE` `CTO` `PM` | `570t` |
| **[Remotion Programmatic Social Video](skills/remotion-social-video/SKILL.md)**<br/>[`remotion-dev/skills`](https://github.com/remotion-dev/skills) · *Official* | **Remotion**<br/>[@remotion-dev](https://github.com/remotion-dev) | [![Stars](https://img.shields.io/github/stars/remotion-dev/skills?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/remotion-dev/skills) | Remotion's official React video skill—generates frame-accurate 9:16 Reels/Shorts, 16:9 launch teasers, animated captions, and product UI demos in code. | `Social` `CMO` `PMM` `FE` +1 | `757t` |
| **[Firecrawl Live Web & Prospect Intel](skills/firecrawl-web-intel/SKILL.md)**<br/>[`firecrawl/skills`](https://github.com/firecrawl/skills) · *Official* | **Firecrawl**<br/>[@firecrawl](https://github.com/firecrawl) | [![Stars](https://img.shields.io/github/stars/firecrawl/skills?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/firecrawl/skills) | Firecrawl's official web-scraping & extraction skill—turns live pricing pages, careers boards, and prospect sites into clean structured Markdown/JSON. | `SDR` `AE` `PMM` `SEO` +1 | `741t` |
| **[Supabase Postgres & RLS Skills](skills/supabase-postgres-skills/SKILL.md)**<br/>[`supabase/agent-skills`](https://github.com/supabase/agent-skills) · *Official* | **Supabase**<br/>[@supabase](https://github.com/supabase) | [![Stars](https://img.shields.io/github/stars/supabase/agent-skills?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/supabase/agent-skills) | Official Supabase agent skills for Postgres schema modeling, Row-Level Security (RLS) policies, safe migrations, and SSR auth. | `BE` `Data` `SRE` `FE` | `591t` |
| **[Paid Media & AI-Search Audit](skills/paid-media-mcp-audit/SKILL.md)**<br/>[`Ryze-AI-Adgent/marketing-engineering-skills`](https://github.com/Ryze-AI-Adgent/marketing-engineering-skills) · *Community* | **Ryze AI**<br/>[@Ryze-AI-Adgent](https://github.com/Ryze-AI-Adgent) | [![Stars](https://img.shields.io/github/stars/Ryze-AI-Adgent/marketing-engineering-skills?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/Ryze-AI-Adgent/marketing-engineering-skills) | Audits Google Ads, Meta Ads, and AI-search visibility with wasted-spend diagnostics, creative fatigue detection, and MCP ad-platform workflows. | `Growth` `CMO` `SEO` `Data` +1 | `744t` |
| **[Vercel React & Next.js Best Practices](skills/vercel-react-best-practices/SKILL.md)**<br/>[`vercel-labs/agent-skills`](https://github.com/vercel-labs/agent-skills) · *Official* | **Vercel Labs**<br/>[@vercel-labs](https://github.com/vercel-labs) | [![Stars](https://img.shields.io/github/stars/vercel-labs/agent-skills?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/vercel-labs/agent-skills) | Vercel Engineering's official performance & architecture skill—eliminates async waterfalls, cuts bundle bloat, and tunes Core Web Vitals. | `FE` `CTO` `Design` `QA` | `695t` |
| **[Playwright Flake-Free E2E Automation](skills/playwright-e2e-automation/SKILL.md)**<br/>[`testdino-hq/playwright-skill`](https://github.com/testdino-hq/playwright-skill) · *Community* | **TestDino**<br/>[@testdino-hq](https://github.com/testdino-hq) | [![Stars](https://img.shields.io/github/stars/testdino-hq/playwright-skill?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/testdino-hq/playwright-skill) | Teaches agents production Playwright engineering—user-facing role locators, web-first auto-waiting, trace-report debugging, and CI sharding. | `QA` `FE` `BE` `SRE` | `697t` |
| **[Obsidian Vault & Knowledge Ops](skills/obsidian-vault-ops/SKILL.md)**<br/>[`kepano/obsidian-skills`](https://github.com/kepano/obsidian-skills) · *Official* | **Stephan Ango**<br/>[@kepano](https://github.com/kepano) | [![Stars](https://img.shields.io/github/stars/kepano/obsidian-skills?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/kepano/obsidian-skills) | Obsidian CEO Stephan Ango's official skills for operating company wikis with Wikilinks, Obsidian Bases (.base), JSON Canvas, and Obsidian CLI. | `BizOps` `EA` `COO` `PM` +1 | `683t` |
| **[Trail of Bits Security Audit](skills/trailofbits-security-audit/SKILL.md)**<br/>[`trailofbits/skills`](https://github.com/trailofbits/skills) · *Official* | **Trail of Bits**<br/>[@trailofbits](https://github.com/trailofbits) | [![Stars](https://img.shields.io/github/stars/trailofbits/skills?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](https://github.com/trailofbits/skills) | Trail of Bits's official security engineering toolkit—maps untrusted entry points, hunts insecure defaults, and runs differential security PR reviews. | `SRE` `CTO` `BE` `QA` +1 | `717t` |

<!-- HALL_OF_FAME:END -->

> **Prefer a visual directory with instant search, risk filters, and 1-click agent installers?** Open <a href="https://www.haardik.in/tools/agent-skills" target="_blank" rel="noopener noreferrer"><strong>https://www.haardik.in/tools/agent-skills</strong></a>.

---

## 📦 30-Second Quick Install

Install role starter packs, individual skills, or run CI token/safety audits with our zero-dependency **`role-skills`** CLI (Node.js 18+):

```bash
# 1. Install a curated starter pack for any of the 25 roles (auto-detects your AI agent folder)
npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz install --role cto
npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz install --role sales-ae --agent claude,cursor

# 2. Install specific skills by slug (or add --dry-run to preview token cost first)
npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz install ponytail graphify
npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz install --role product-manager --all --dry-run

# 3. Audit local SKILL.md files for frontmatter, risk mismatches & context token budget
npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz audit --max-tokens 4000
```

> **All CLI commands:** `install` (`--role`, `--all`, `--agent`, `--dry-run`, `--registry`) · `list` (`--roles`, `--role`, `--json`) · `update` (`--agent`, `--dry-run`) · `audit` (`[dir]`, `--max-tokens`, `--json`)

| `--agent` Flag | Target Local Skill Directory |
| :--- | :--- |
| `claude` *(default if none detected)* | `.claude/skills/<slug>/SKILL.md` |
| `cursor` | `.cursor/skills/<slug>/SKILL.md` |
| `gemini` | `.gemini/skills/<slug>/SKILL.md` |
| `codex` | `.agents/skills/<slug>/SKILL.md` |
| `windsurf` | `.windsurf/skills/<slug>/SKILL.md` |

#### Enforce Skill Safety & Token Budgets in GitHub Actions

```yaml
- name: Audit installed AI Agent Skills
  run: npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz audit --max-tokens 4000
```

### Install Upstream Powerhouses Directly via Native CLI

```bash
# Engineering, Security, Data & Platform (@affaan-m, @cloudflare, @wshobson, @davila7, @huggingface, @supabase, @DietrichGebert, @Graphify-Labs, @obra, @forrestchang, @vercel-labs, @testdino-hq, @trailofbits)
npx skills add cloudflare/security-audit-skill
npx skills add supabase/agent-skills
npx claude-code-templates@latest
npx skills add DietrichGebert/ponytail --skill ponytail
uv tool install graphifyy && graphify install
npx skills add obra/superpowers
npx skills add forrestchang/andrej-karpathy-skills
npx skills add vercel-labs/agent-skills
npx skills add testdino-hq/playwright-skill
npx skills add trailofbits/skills

# Executive, Design, Product, Social Media & Growth (@msitarzewski, @nextlevelbuilder, @alirezarezvani, @garrytan, @mattpocock, @pbakaus, @blader, @coreyhaines31, @remotion-dev, @firecrawl, @JuliusBrussee, @kepano)
npx skills add nextlevelbuilder/ui-ux-pro-max-skill
npx skills add alirezarezvani/claude-skills
npx skills add garrytan/gstack
npx skills add mattpocock/skills --skill grill-me
npx skills add pbakaus/impeccable
npx skills add blader/humanizer
npx skills add coreyhaines31/marketingskills
npx skills add remotion-dev/skills
npx skills add firecrawl/skills
npx skills add JuliusBrussee/caveman
npx skills add kepano/obsidian-skills

# Official Anthropic, ECC, Hugging Face & Multi-Agent Marketplaces (@anthropics, @affaan-m, @wshobson, @huggingface) — Inside Claude Code:
/plugin marketplace add anthropics/skills
/plugin install document-skills@anthropic-agent-skills
/plugin marketplace add anthropics/knowledge-work-plugins
/plugin marketplace add https://github.com/affaan-m/everything-claude-code
/plugin marketplace add wshobson/agents
/plugin marketplace add huggingface/skills
```

<details>
<summary><strong>Manual <code>curl</code> One-Liners (No Node.js Required)</strong></summary>

#### Install a Role Starter Pack via `curl` + `jq`

Swap `ROLE` for any of the 25 roles (`ceo`, `cto`, `cfo-fpa`, `accountant`, `legal-counsel`, `product-manager`, `social-media-creator`, `product-marketer`, `sales-ae`, `sdr-bdr`, `revops-sales-ops`, `frontend-engineer`, `qa-engineer`, etc.):

```bash
ROLE="sales-ae"
AGENT_DIR=".claude/skills" # or .cursor/skills, .gemini/skills, .agents/skills, .windsurf/skills
curl -fsSL https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/registry.json \
  | jq -r --arg role "$ROLE" '.roles[] | select(.slug==$role) | .starter_pack[]' \
  | xargs -I{} sh -c 'mkdir -p "'"$AGENT_DIR"'/{}" && curl -fsSL "https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/skills/{}/SKILL.md" -o "'"$AGENT_DIR"'/{}/SKILL.md"'
```

#### Install Any Single `SKILL.md` by AI Coding Agent

Replace `<slug>` with any skill slug (e.g., `ponytail`, `sales-pitch-deck-builder`, `sales-call-analyzer`, `buyer-intent-analyzer`, `social-media-content-engine`):

| AI Agent / IDE | Local Skill Directory | One-Line Install Command |
| :--- | :--- | :--- |
| **Claude Code** | `.claude/skills/<slug>/SKILL.md` | `mkdir -p .claude/skills/<slug> && curl -fsSL https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/skills/<slug>/SKILL.md -o .claude/skills/<slug>/SKILL.md` |
| **Cursor** | `.cursor/skills/<slug>/SKILL.md` | `mkdir -p .cursor/skills/<slug> && curl -fsSL https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/skills/<slug>/SKILL.md -o .cursor/skills/<slug>/SKILL.md` |
| **Gemini CLI** | `.gemini/skills/<slug>/SKILL.md` | `mkdir -p .gemini/skills/<slug> && curl -fsSL https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/skills/<slug>/SKILL.md -o .gemini/skills/<slug>/SKILL.md` |
| **OpenAI Codex** | `.agents/skills/<slug>/SKILL.md` | `mkdir -p .agents/skills/<slug> && curl -fsSL https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/skills/<slug>/SKILL.md -o .agents/skills/<slug>/SKILL.md` |
| **Windsurf** | `.windsurf/skills/<slug>/SKILL.md` | `mkdir -p .windsurf/skills/<slug> && curl -fsSL https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/skills/<slug>/SKILL.md -o .windsurf/skills/<slug>/SKILL.md` |

</details>

---

## 🧭 Browse by Department & Role

Click any department below to expand every role, audited token count, and direct link to its `SKILL.md` spec and SEO landing page on <a href="https://www.haardik.in/tools/agent-skills" target="_blank" rel="noopener noreferrer"><strong><code>https://www.haardik.in/tools/agent-skills</code></strong></a>.

<!-- ROLE_INDEX:START -->

| Department | Roles Covered | Mapped Skills | Browse on Web |
| :--- | :---: | :---: | :--- |
| **Executive** | `4` | `33` | <a href="https://www.haardik.in/tools/agent-skills/department/executive" target="_blank" rel="noopener noreferrer">Open Executive ↗</a> |
| **Finance & Legal** | `3` | `19` | <a href="https://www.haardik.in/tools/agent-skills/department/finance-legal" target="_blank" rel="noopener noreferrer">Open Finance & Legal ↗</a> |
| **Product & Design** | `2` | `19` | <a href="https://www.haardik.in/tools/agent-skills/department/product-design" target="_blank" rel="noopener noreferrer">Open Product & Design ↗</a> |
| **Engineering & Data** | `5` | `25` | <a href="https://www.haardik.in/tools/agent-skills/department/engineering-data" target="_blank" rel="noopener noreferrer">Open Engineering & Data ↗</a> |
| **Marketing** | `5` | `21` | <a href="https://www.haardik.in/tools/agent-skills/department/marketing-growth" target="_blank" rel="noopener noreferrer">Open Marketing ↗</a> |
| **Sales & CS** | `4` | `23` | <a href="https://www.haardik.in/tools/agent-skills/department/sales-cs" target="_blank" rel="noopener noreferrer">Open Sales & CS ↗</a> |
| **People & Ops** | `2` | `16` | <a href="https://www.haardik.in/tools/agent-skills/department/people-ops" target="_blank" rel="noopener noreferrer">Open People & Ops ↗</a> |

> **Legend:** `★` Viral High-Star Upstream Repo · `◆` Official Vendor Skill · Plain = Role-Native Business Skill · `(###t)` = Audited Token Cost

<details open>
<summary><strong>Executive</strong> — 4 roles · 33 unique skills</summary>

*Board narratives, quarterly OKR alignment, technology strategy, operational SOPs, and executive briefing automation.*

| Role | Count | Mapped Skills (`SKILL.md` & Token Audit) | Directory |
| :--- | :---: | :--- | :--- |
| **CEO / Founder** (`CEO`) | `12` | ★ [gstack CEO & Startup Office](skills/gstack-ceo-office/SKILL.md) (`645t`) · ◆ [Anthropic PPTX Boardroom Decks](skills/anthropic-pptx-boardroom/SKILL.md) (`729t`) · ◆ [Anthropic XLSX Financial Modeler](skills/anthropic-xlsx-finance/SKILL.md) (`763t`) · ★ [Grill Me (Spec Interrogation)](skills/grill-me/SKILL.md) (`681t`) · ★ [Agency Agents (Org Personas)](skills/agency-agents-org/SKILL.md) (`547t`) · ★ [C-Level & Org Strategy Suite](skills/alireza-exec-org-skills/SKILL.md) (`548t`) · ◆ [Anthropic Weighted Sales Forecast](skills/anthropic-sales-forecast/SKILL.md) (`746t`) · ★ [Caveman (Ultra-Concise Token Mode)](skills/caveman/SKILL.md) (`633t`) · ★ [Humanizer (Anti-AI-Writing)](skills/humanizer/SKILL.md) (`726t`) · [SaaS Pricing & Packaging Simulator](skills/pricing-packaging-simulator/SKILL.md) (`759t`) · [Enterprise Sales Pitch Deck Builder](skills/sales-pitch-deck-builder/SKILL.md) (`905t`) · [Social Media Content Creator Engine](skills/social-media-content-engine/SKILL.md) (`797t`) | <a href="https://www.haardik.in/tools/agent-skills/role/ceo" target="_blank" rel="noopener noreferrer">Browse CEO ↗</a> |
| **Chief Technology Officer** (`CTO`) | `16` | ★ [Graphify (AST Knowledge Graph)](skills/graphify/SKILL.md) (`762t`) · ★ [Ponytail (Lazy Senior Dev)](skills/ponytail/SKILL.md) (`773t`) · ★ [Superpowers (Spec-Driven TDD)](skills/superpowers/SKILL.md) (`716t`) · ◆ [Trail of Bits Security Audit](skills/trailofbits-security-audit/SKILL.md) (`717t`) · [API Schema & Zero-Downtime Migration Reviewer](skills/api-contract-migration-guard/SKILL.md) (`543t`) · ◆ [Cloudflare Security Audit](skills/cloudflare-security-audit/SKILL.md) (`552t`) · ★ [Everything Claude Code (ECC)](skills/everything-claude-code/SKILL.md) (`513t`) · ★ [Grill Me (Spec Interrogation)](skills/grill-me/SKILL.md) (`681t`) · ★ [gstack CEO & Startup Office](skills/gstack-ceo-office/SKILL.md) (`645t`) · ◆ [Hugging Face ML & Data Skills](skills/huggingface-ml-skills/SKILL.md) (`570t`) · [Blameless Incident Postmortem & Runbook Builder](skills/incident-postmortem-writer/SKILL.md) (`600t`) · ★ [Karpathy LLM Coding Guidelines](skills/karpathy-coding-guidelines/SKILL.md) (`718t`) · [GDPR & SOC 2 Compliance Gap Auditor](skills/privacy-compliance-gap-audit/SKILL.md) (`521t`) · [Role Scorecard & Structured Interview Rubric Builder](skills/structured-interview-rubric/SKILL.md) (`560t`) · ◆ [Vercel React & Next.js Best Practices](skills/vercel-react-best-practices/SKILL.md) (`695t`) · ★ [Multi-Harness Agent Orchestrator](skills/wshobson-multi-agent-plugins/SKILL.md) (`534t`) | <a href="https://www.haardik.in/tools/agent-skills/role/cto" target="_blank" rel="noopener noreferrer">Browse CTO ↗</a> |
| **Chief Operating Officer** (`COO`) | `11` | ★ [gstack CEO & Startup Office](skills/gstack-ceo-office/SKILL.md) (`645t`) · ◆ [Obsidian Vault & Knowledge Ops](skills/obsidian-vault-ops/SKILL.md) (`683t`) · ◆ [Anthropic PPTX Boardroom Decks](skills/anthropic-pptx-boardroom/SKILL.md) (`729t`) · [Role-Specific 30-60-90 Day Onboarding Plan](skills/employee-onboarding-plan/SKILL.md) (`571t`) · ★ [Agency Agents (Org Personas)](skills/agency-agents-org/SKILL.md) (`547t`) · ◆ [Anthropic DOCX Legal Redlines](skills/anthropic-docx-redlines/SKILL.md) (`704t`) · ◆ [Anthropic Legal & Compliance Ops](skills/anthropic-knowledge-legal-ops/SKILL.md) (`575t`) · ★ [Caveman (Ultra-Concise Token Mode)](skills/caveman/SKILL.md) (`633t`) · [Commercial MSA & DPA Redline Reviewer](skills/contract-redline-reviewer/SKILL.md) (`590t`) · ★ [Grill Me (Spec Interrogation)](skills/grill-me/SKILL.md) (`681t`) · [Role Scorecard & Structured Interview Rubric Builder](skills/structured-interview-rubric/SKILL.md) (`560t`) | <a href="https://www.haardik.in/tools/agent-skills/role/coo" target="_blank" rel="noopener noreferrer">Browse COO ↗</a> |
| **Executive Assistant** (`EA`) | `7` | ◆ [Obsidian Vault & Knowledge Ops](skills/obsidian-vault-ops/SKILL.md) (`683t`) · ★ [Caveman (Ultra-Concise Token Mode)](skills/caveman/SKILL.md) (`633t`) · ★ [Humanizer (Anti-AI-Writing)](skills/humanizer/SKILL.md) (`726t`) · ◆ [Anthropic PPTX Boardroom Decks](skills/anthropic-pptx-boardroom/SKILL.md) (`729t`) · ◆ [Anthropic Support & People Ops](skills/anthropic-knowledge-support-ops/SKILL.md) (`557t`) · ◆ [Anthropic PDF Document Workflows](skills/anthropic-pdf-workflows/SKILL.md) (`565t`) · [Role-Specific 30-60-90 Day Onboarding Plan](skills/employee-onboarding-plan/SKILL.md) (`571t`) | <a href="https://www.haardik.in/tools/agent-skills/role/executive-assistant" target="_blank" rel="noopener noreferrer">Browse EA ↗</a> |

</details>

<details open>
<summary><strong>Finance & Legal</strong> — 3 roles · 19 unique skills</summary>

*General ledger reconciliation, month-end close checks, SaaS runway modeling, contract redlines, and compliance gap audits.*

| Role | Count | Mapped Skills (`SKILL.md` & Token Audit) | Directory |
| :--- | :---: | :--- | :--- |
| **Accountant** (`CPA`) | `6` | ◆ [Anthropic XLSX Financial Modeler](skills/anthropic-xlsx-finance/SKILL.md) (`763t`) · [General Ledger & Bank Reconciliation Auditor](skills/ledger-reconciliation-auditor/SKILL.md) (`572t`) · [Month-End Close Variance & Journal Prep](skills/month-end-close-checklist/SKILL.md) (`531t`) · ★ [C-Level & Org Strategy Suite](skills/alireza-exec-org-skills/SKILL.md) (`548t`) · ◆ [Anthropic PDF Document Workflows](skills/anthropic-pdf-workflows/SKILL.md) (`565t`) · [QBR Value Deck & Churn Risk Diagnoser](skills/qbr-renewal-risk-brief/SKILL.md) (`564t`) | <a href="https://www.haardik.in/tools/agent-skills/role/accountant" target="_blank" rel="noopener noreferrer">Browse CPA ↗</a> |
| **CFO & FP&A** (`CFO`) | `15` | ◆ [Anthropic XLSX Financial Modeler](skills/anthropic-xlsx-finance/SKILL.md) (`763t`) · ◆ [Anthropic PPTX Boardroom Decks](skills/anthropic-pptx-boardroom/SKILL.md) (`729t`) · ◆ [Anthropic Weighted Sales Forecast](skills/anthropic-sales-forecast/SKILL.md) (`746t`) · [SaaS Pricing & Packaging Simulator](skills/pricing-packaging-simulator/SKILL.md) (`759t`) · ★ [C-Level & Org Strategy Suite](skills/alireza-exec-org-skills/SKILL.md) (`548t`) · ◆ [Anthropic DOCX Legal Redlines](skills/anthropic-docx-redlines/SKILL.md) (`704t`) · ◆ [Anthropic Legal & Compliance Ops](skills/anthropic-knowledge-legal-ops/SKILL.md) (`575t`) · ◆ [Anthropic PDF Document Workflows](skills/anthropic-pdf-workflows/SKILL.md) (`565t`) · [Commercial MSA & DPA Redline Reviewer](skills/contract-redline-reviewer/SKILL.md) (`590t`) · [CRM Pipeline Hygiene & Deal Risk Auditor](skills/crm-pipeline-hygiene-auditor/SKILL.md) (`769t`) · [General Ledger & Bank Reconciliation Auditor](skills/ledger-reconciliation-auditor/SKILL.md) (`572t`) · [Month-End Close Variance & Journal Prep](skills/month-end-close-checklist/SKILL.md) (`531t`) · ★ [Paid Media & AI-Search Audit](skills/paid-media-mcp-audit/SKILL.md) (`744t`) · [SQL Metric Logic & Funnel Query Auditor](skills/sql-metric-definition-auditor/SKILL.md) (`672t`) · [SaaS Vendor Evaluation & Renewal Negotiation Brief](skills/vendor-procurement-evaluator/SKILL.md) (`551t`) | <a href="https://www.haardik.in/tools/agent-skills/role/cfo-fpa" target="_blank" rel="noopener noreferrer">Browse CFO ↗</a> |
| **Legal Counsel** (`Legal`) | `8` | ◆ [Anthropic DOCX Legal Redlines](skills/anthropic-docx-redlines/SKILL.md) (`704t`) · [Commercial MSA & DPA Redline Reviewer](skills/contract-redline-reviewer/SKILL.md) (`590t`) · [GDPR & SOC 2 Compliance Gap Auditor](skills/privacy-compliance-gap-audit/SKILL.md) (`521t`) · ◆ [Trail of Bits Security Audit](skills/trailofbits-security-audit/SKILL.md) (`717t`) · ◆ [Anthropic Legal & Compliance Ops](skills/anthropic-knowledge-legal-ops/SKILL.md) (`575t`) · ◆ [Anthropic PDF Document Workflows](skills/anthropic-pdf-workflows/SKILL.md) (`565t`) · ◆ [Cloudflare Security Audit](skills/cloudflare-security-audit/SKILL.md) (`552t`) · [SaaS Vendor Evaluation & Renewal Negotiation Brief](skills/vendor-procurement-evaluator/SKILL.md) (`551t`) | <a href="https://www.haardik.in/tools/agent-skills/role/legal-counsel" target="_blank" rel="noopener noreferrer">Browse Legal ↗</a> |

</details>

<details>
<summary><strong>Product & Design</strong> — 2 roles · 19 unique skills</summary>

*PRD specification drafting, user interview synthesis, accessibility audits, and design token governance.*

| Role | Count | Mapped Skills (`SKILL.md` & Token Audit) | Directory |
| :--- | :---: | :--- | :--- |
| **Product Manager** (`PM`) | `16` | ★ [Grill Me (Spec Interrogation)](skills/grill-me/SKILL.md) (`681t`) · ★ [gstack CEO & Startup Office](skills/gstack-ceo-office/SKILL.md) (`645t`) · [User Interview & Usability Insight Synthesizer](skills/user-interview-synthesizer/SKILL.md) (`526t`) · [SaaS Pricing & Packaging Simulator](skills/pricing-packaging-simulator/SKILL.md) (`759t`) · ★ [C-Level & Org Strategy Suite](skills/alireza-exec-org-skills/SKILL.md) (`548t`) · [Competitive Battlecard Builder](skills/competitive-battlecard-builder/SKILL.md) (`686t`) · [Customer Support Ticket Triager & VoC Digest](skills/customer-support-ticket-triager/SKILL.md) (`700t`) · [Risk-Based QA Test Matrix & Edge-Case Generator](skills/e2e-test-plan-generator/SKILL.md) (`563t`) · ◆ [Hugging Face ML & Data Skills](skills/huggingface-ml-skills/SKILL.md) (`570t`) · ★ [MarketingSkills (SaaS CRO & Growth)](skills/marketingskills-cro/SKILL.md) (`734t`) · ◆ [Obsidian Vault & Knowledge Ops](skills/obsidian-vault-ops/SKILL.md) (`683t`) · [GDPR & SOC 2 Compliance Gap Auditor](skills/privacy-compliance-gap-audit/SKILL.md) (`521t`) · [Role Scorecard & Structured Interview Rubric Builder](skills/structured-interview-rubric/SKILL.md) (`560t`) · ★ [Superpowers (Spec-Driven TDD)](skills/superpowers/SKILL.md) (`716t`) · ★ [UI/UX Pro Max Design System](skills/ui-ux-pro-max/SKILL.md) (`534t`) · ★ [Multi-Harness Agent Orchestrator](skills/wshobson-multi-agent-plugins/SKILL.md) (`534t`) | <a href="https://www.haardik.in/tools/agent-skills/role/product-manager" target="_blank" rel="noopener noreferrer">Browse PM ↗</a> |
| **Product Designer** (`Design`) | `7` | ★ [Impeccable (Anti-AI-Slop Design)](skills/impeccable-design/SKILL.md) (`820t`) · [User Interview & Usability Insight Synthesizer](skills/user-interview-synthesizer/SKILL.md) (`526t`) · ★ [Grill Me (Spec Interrogation)](skills/grill-me/SKILL.md) (`681t`) · ◆ [Remotion Programmatic Social Video](skills/remotion-social-video/SKILL.md) (`757t`) · ★ [gstack CEO & Startup Office](skills/gstack-ceo-office/SKILL.md) (`645t`) · ★ [UI/UX Pro Max Design System](skills/ui-ux-pro-max/SKILL.md) (`534t`) · ◆ [Vercel React & Next.js Best Practices](skills/vercel-react-best-practices/SKILL.md) (`695t`) | <a href="https://www.haardik.in/tools/agent-skills/role/product-designer" target="_blank" rel="noopener noreferrer">Browse Design ↗</a> |

</details>

<details>
<summary><strong>Engineering & Data</strong> — 5 roles · 25 unique skills</summary>

*Architecture decision records, performance profiling, API contract safety, incident postmortems, QA matrices, and SQL audits.*

| Role | Count | Mapped Skills (`SKILL.md` & Token Audit) | Directory |
| :--- | :---: | :--- | :--- |
| **Frontend Engineer** (`FE`) | `14` | ★ [Ponytail (Lazy Senior Dev)](skills/ponytail/SKILL.md) (`773t`) · ◆ [Vercel React & Next.js Best Practices](skills/vercel-react-best-practices/SKILL.md) (`695t`) · ★ [Karpathy LLM Coding Guidelines](skills/karpathy-coding-guidelines/SKILL.md) (`718t`) · ★ [Impeccable (Anti-AI-Slop Design)](skills/impeccable-design/SKILL.md) (`820t`) · [API Schema & Zero-Downtime Migration Reviewer](skills/api-contract-migration-guard/SKILL.md) (`543t`) · ★ [Claude Code Templates Registry](skills/claude-code-templates/SKILL.md) (`540t`) · [Risk-Based QA Test Matrix & Edge-Case Generator](skills/e2e-test-plan-generator/SKILL.md) (`563t`) · ★ [Everything Claude Code (ECC)](skills/everything-claude-code/SKILL.md) (`513t`) · ★ [Graphify (AST Knowledge Graph)](skills/graphify/SKILL.md) (`762t`) · ★ [Playwright Flake-Free E2E Automation](skills/playwright-e2e-automation/SKILL.md) (`697t`) · ◆ [Remotion Programmatic Social Video](skills/remotion-social-video/SKILL.md) (`757t`) · ◆ [Supabase Postgres & RLS Skills](skills/supabase-postgres-skills/SKILL.md) (`591t`) · ★ [Superpowers (Spec-Driven TDD)](skills/superpowers/SKILL.md) (`716t`) · ★ [UI/UX Pro Max Design System](skills/ui-ux-pro-max/SKILL.md) (`534t`) | <a href="https://www.haardik.in/tools/agent-skills/role/frontend-engineer" target="_blank" rel="noopener noreferrer">Browse FE ↗</a> |
| **Backend Engineer** (`BE`) | `16` | ★ [Ponytail (Lazy Senior Dev)](skills/ponytail/SKILL.md) (`773t`) · ★ [Graphify (AST Knowledge Graph)](skills/graphify/SKILL.md) (`762t`) · ★ [Superpowers (Spec-Driven TDD)](skills/superpowers/SKILL.md) (`716t`) · [API Schema & Zero-Downtime Migration Reviewer](skills/api-contract-migration-guard/SKILL.md) (`543t`) · ★ [Caveman (Ultra-Concise Token Mode)](skills/caveman/SKILL.md) (`633t`) · ★ [Claude Code Templates Registry](skills/claude-code-templates/SKILL.md) (`540t`) · ◆ [Cloudflare Security Audit](skills/cloudflare-security-audit/SKILL.md) (`552t`) · [Risk-Based QA Test Matrix & Edge-Case Generator](skills/e2e-test-plan-generator/SKILL.md) (`563t`) · ★ [Everything Claude Code (ECC)](skills/everything-claude-code/SKILL.md) (`513t`) · ◆ [Hugging Face ML & Data Skills](skills/huggingface-ml-skills/SKILL.md) (`570t`) · [Blameless Incident Postmortem & Runbook Builder](skills/incident-postmortem-writer/SKILL.md) (`600t`) · ★ [Karpathy LLM Coding Guidelines](skills/karpathy-coding-guidelines/SKILL.md) (`718t`) · ★ [Playwright Flake-Free E2E Automation](skills/playwright-e2e-automation/SKILL.md) (`697t`) · ◆ [Supabase Postgres & RLS Skills](skills/supabase-postgres-skills/SKILL.md) (`591t`) · ◆ [Trail of Bits Security Audit](skills/trailofbits-security-audit/SKILL.md) (`717t`) · ★ [Multi-Harness Agent Orchestrator](skills/wshobson-multi-agent-plugins/SKILL.md) (`534t`) | <a href="https://www.haardik.in/tools/agent-skills/role/backend-engineer" target="_blank" rel="noopener noreferrer">Browse BE ↗</a> |
| **DevOps & SRE** (`SRE`) | `11` | ◆ [Trail of Bits Security Audit](skills/trailofbits-security-audit/SKILL.md) (`717t`) · ★ [Graphify (AST Knowledge Graph)](skills/graphify/SKILL.md) (`762t`) · [Blameless Incident Postmortem & Runbook Builder](skills/incident-postmortem-writer/SKILL.md) (`600t`) · [GDPR & SOC 2 Compliance Gap Auditor](skills/privacy-compliance-gap-audit/SKILL.md) (`521t`) · ★ [Caveman (Ultra-Concise Token Mode)](skills/caveman/SKILL.md) (`633t`) · ★ [Claude Code Templates Registry](skills/claude-code-templates/SKILL.md) (`540t`) · ◆ [Cloudflare Security Audit](skills/cloudflare-security-audit/SKILL.md) (`552t`) · ★ [Everything Claude Code (ECC)](skills/everything-claude-code/SKILL.md) (`513t`) · ★ [Playwright Flake-Free E2E Automation](skills/playwright-e2e-automation/SKILL.md) (`697t`) · ◆ [Supabase Postgres & RLS Skills](skills/supabase-postgres-skills/SKILL.md) (`591t`) · ★ [Multi-Harness Agent Orchestrator](skills/wshobson-multi-agent-plugins/SKILL.md) (`534t`) | <a href="https://www.haardik.in/tools/agent-skills/role/devops-sre" target="_blank" rel="noopener noreferrer">Browse SRE ↗</a> |
| **QA Engineer** (`QA`) | `11` | ★ [Playwright Flake-Free E2E Automation](skills/playwright-e2e-automation/SKILL.md) (`697t`) · [Risk-Based QA Test Matrix & Edge-Case Generator](skills/e2e-test-plan-generator/SKILL.md) (`563t`) · ★ [Superpowers (Spec-Driven TDD)](skills/superpowers/SKILL.md) (`716t`) · ◆ [Trail of Bits Security Audit](skills/trailofbits-security-audit/SKILL.md) (`717t`) · [API Schema & Zero-Downtime Migration Reviewer](skills/api-contract-migration-guard/SKILL.md) (`543t`) · ◆ [Cloudflare Security Audit](skills/cloudflare-security-audit/SKILL.md) (`552t`) · [Customer Support Ticket Triager & VoC Digest](skills/customer-support-ticket-triager/SKILL.md) (`700t`) · ★ [Everything Claude Code (ECC)](skills/everything-claude-code/SKILL.md) (`513t`) · ★ [Karpathy LLM Coding Guidelines](skills/karpathy-coding-guidelines/SKILL.md) (`718t`) · ★ [Ponytail (Lazy Senior Dev)](skills/ponytail/SKILL.md) (`773t`) · ◆ [Vercel React & Next.js Best Practices](skills/vercel-react-best-practices/SKILL.md) (`695t`) | <a href="https://www.haardik.in/tools/agent-skills/role/qa-engineer" target="_blank" rel="noopener noreferrer">Browse QA ↗</a> |
| **Data Analyst** (`Data`) | `8` | [SQL Metric Logic & Funnel Query Auditor](skills/sql-metric-definition-auditor/SKILL.md) (`672t`) · ◆ [Anthropic XLSX Financial Modeler](skills/anthropic-xlsx-finance/SKILL.md) (`763t`) · ★ [Graphify (AST Knowledge Graph)](skills/graphify/SKILL.md) (`762t`) · ★ [Paid Media & AI-Search Audit](skills/paid-media-mcp-audit/SKILL.md) (`744t`) · ★ [Claude Code Templates Registry](skills/claude-code-templates/SKILL.md) (`540t`) · ◆ [Hugging Face ML & Data Skills](skills/huggingface-ml-skills/SKILL.md) (`570t`) · ◆ [Supabase Postgres & RLS Skills](skills/supabase-postgres-skills/SKILL.md) (`591t`) · ★ [Multi-Harness Agent Orchestrator](skills/wshobson-multi-agent-plugins/SKILL.md) (`534t`) | <a href="https://www.haardik.in/tools/agent-skills/role/data-analyst" target="_blank" rel="noopener noreferrer">Browse Data ↗</a> |

</details>

<details>
<summary><strong>Marketing</strong> — 5 roles · 21 unique skills</summary>

*Go-to-market launch playbooks, social content creation, technical SEO briefs, paid acquisition ROAS diagnostics, and multi-channel repurposing.*

| Role | Count | Mapped Skills (`SKILL.md` & Token Audit) | Directory |
| :--- | :---: | :--- | :--- |
| **Marketing Executive** (`CMO`) | `15` | ★ [MarketingSkills (SaaS CRO & Growth)](skills/marketingskills-cro/SKILL.md) (`734t`) · [Social Media Content Creator Engine](skills/social-media-content-engine/SKILL.md) (`797t`) · ★ [Paid Media & AI-Search Audit](skills/paid-media-mcp-audit/SKILL.md) (`744t`) · ★ [Humanizer (Anti-AI-Writing)](skills/humanizer/SKILL.md) (`726t`) · ★ [Agency Agents (Org Personas)](skills/agency-agents-org/SKILL.md) (`547t`) · ◆ [Anthropic PPTX Boardroom Decks](skills/anthropic-pptx-boardroom/SKILL.md) (`729t`) · [Buyer Intent Analyzer & Account Prioritizer](skills/buyer-intent-analyzer/SKILL.md) (`855t`) · [Competitive Battlecard Builder](skills/competitive-battlecard-builder/SKILL.md) (`686t`) · [Enterprise Deal Qualification & MEDDPICC Coach](skills/enterprise-discovery-meddpicc/SKILL.md) (`616t`) · ★ [Impeccable (Anti-AI-Slop Design)](skills/impeccable-design/SKILL.md) (`820t`) · [Outbound Sequence Personalizer](skills/outbound-sequence-personalizer/SKILL.md) (`798t`) · ◆ [Remotion Programmatic Social Video](skills/remotion-social-video/SKILL.md) (`757t`) · [Social Viral Hook & Analytics Auditor](skills/social-viral-hook-analyzer/SKILL.md) (`714t`) · ★ [UI/UX Pro Max Design System](skills/ui-ux-pro-max/SKILL.md) (`534t`) · [User Interview & Usability Insight Synthesizer](skills/user-interview-synthesizer/SKILL.md) (`526t`) | <a href="https://www.haardik.in/tools/agent-skills/role/marketing-executive" target="_blank" rel="noopener noreferrer">Browse CMO ↗</a> |
| **Social Media & Content Creator** (`Social`) | `5` | [Social Media Content Creator Engine](skills/social-media-content-engine/SKILL.md) (`797t`) · ◆ [Remotion Programmatic Social Video](skills/remotion-social-video/SKILL.md) (`757t`) · [Social Viral Hook & Analytics Auditor](skills/social-viral-hook-analyzer/SKILL.md) (`714t`) · ★ [Humanizer (Anti-AI-Writing)](skills/humanizer/SKILL.md) (`726t`) · ★ [Agency Agents (Org Personas)](skills/agency-agents-org/SKILL.md) (`547t`) | <a href="https://www.haardik.in/tools/agent-skills/role/social-media-creator" target="_blank" rel="noopener noreferrer">Browse Social ↗</a> |
| **Product Marketer (PMM)** (`PMM`) | `9` | [Competitive Battlecard Builder](skills/competitive-battlecard-builder/SKILL.md) (`686t`) · ◆ [Firecrawl Live Web & Prospect Intel](skills/firecrawl-web-intel/SKILL.md) (`741t`) · [Enterprise Sales Pitch Deck Builder](skills/sales-pitch-deck-builder/SKILL.md) (`905t`) · ★ [MarketingSkills (SaaS CRO & Growth)](skills/marketingskills-cro/SKILL.md) (`734t`) · ★ [Agency Agents (Org Personas)](skills/agency-agents-org/SKILL.md) (`547t`) · [SaaS Pricing & Packaging Simulator](skills/pricing-packaging-simulator/SKILL.md) (`759t`) · ◆ [Remotion Programmatic Social Video](skills/remotion-social-video/SKILL.md) (`757t`) · [Sales Call Analyzer (MEDDPICC & Coaching)](skills/sales-call-analyzer/SKILL.md) (`843t`) · [Social Media Content Creator Engine](skills/social-media-content-engine/SKILL.md) (`797t`) | <a href="https://www.haardik.in/tools/agent-skills/role/product-marketer" target="_blank" rel="noopener noreferrer">Browse PMM ↗</a> |
| **SEO & Content Marketer** (`SEO`) | `6` | ★ [Humanizer (Anti-AI-Writing)](skills/humanizer/SKILL.md) (`726t`) · ★ [MarketingSkills (SaaS CRO & Growth)](skills/marketingskills-cro/SKILL.md) (`734t`) · ◆ [Firecrawl Live Web & Prospect Intel](skills/firecrawl-web-intel/SKILL.md) (`741t`) · ★ [Paid Media & AI-Search Audit](skills/paid-media-mcp-audit/SKILL.md) (`744t`) · ★ [C-Level & Org Strategy Suite](skills/alireza-exec-org-skills/SKILL.md) (`548t`) · [Social Media Content Creator Engine](skills/social-media-content-engine/SKILL.md) (`797t`) | <a href="https://www.haardik.in/tools/agent-skills/role/seo-content-marketer" target="_blank" rel="noopener noreferrer">Browse SEO ↗</a> |
| **Performance Marketer** (`Growth`) | `6` | ★ [Paid Media & AI-Search Audit](skills/paid-media-mcp-audit/SKILL.md) (`744t`) · ★ [MarketingSkills (SaaS CRO & Growth)](skills/marketingskills-cro/SKILL.md) (`734t`) · [Buyer Intent Analyzer & Account Prioritizer](skills/buyer-intent-analyzer/SKILL.md) (`855t`) · [SQL Metric Logic & Funnel Query Auditor](skills/sql-metric-definition-auditor/SKILL.md) (`672t`) · ★ [C-Level & Org Strategy Suite](skills/alireza-exec-org-skills/SKILL.md) (`548t`) · [Social Viral Hook & Analytics Auditor](skills/social-viral-hook-analyzer/SKILL.md) (`714t`) | <a href="https://www.haardik.in/tools/agent-skills/role/performance-marketer" target="_blank" rel="noopener noreferrer">Browse Growth ↗</a> |

</details>

<details>
<summary><strong>Sales & CS</strong> — 4 roles · 23 unique skills</summary>

*Enterprise MEDDPICC deal qualification, pitch decks, call analysis, buyer intent scoring, QBRs, and renewal risk detection.*

| Role | Count | Mapped Skills (`SKILL.md` & Token Audit) | Directory |
| :--- | :---: | :--- | :--- |
| **Sales Account Executive** (`AE`) | `17` | [Enterprise Sales Pitch Deck Builder](skills/sales-pitch-deck-builder/SKILL.md) (`905t`) · [Sales Call Analyzer (MEDDPICC & Coaching)](skills/sales-call-analyzer/SKILL.md) (`843t`) · [Buyer Intent Analyzer & Account Prioritizer](skills/buyer-intent-analyzer/SKILL.md) (`855t`) · [Enterprise Deal Qualification & MEDDPICC Coach](skills/enterprise-discovery-meddpicc/SKILL.md) (`616t`) · ★ [Agency Agents (Org Personas)](skills/agency-agents-org/SKILL.md) (`547t`) · ◆ [Anthropic DOCX Legal Redlines](skills/anthropic-docx-redlines/SKILL.md) (`704t`) · ◆ [Anthropic Legal & Compliance Ops](skills/anthropic-knowledge-legal-ops/SKILL.md) (`575t`) · ◆ [Anthropic PPTX Boardroom Decks](skills/anthropic-pptx-boardroom/SKILL.md) (`729t`) · ◆ [Anthropic Weighted Sales Forecast](skills/anthropic-sales-forecast/SKILL.md) (`746t`) · [Competitive Battlecard Builder](skills/competitive-battlecard-builder/SKILL.md) (`686t`) · [Commercial MSA & DPA Redline Reviewer](skills/contract-redline-reviewer/SKILL.md) (`590t`) · [CRM Pipeline Hygiene & Deal Risk Auditor](skills/crm-pipeline-hygiene-auditor/SKILL.md) (`769t`) · ◆ [Firecrawl Live Web & Prospect Intel](skills/firecrawl-web-intel/SKILL.md) (`741t`) · ★ [Humanizer (Anti-AI-Writing)](skills/humanizer/SKILL.md) (`726t`) · ★ [MarketingSkills (SaaS CRO & Growth)](skills/marketingskills-cro/SKILL.md) (`734t`) · [Outbound Sequence Personalizer](skills/outbound-sequence-personalizer/SKILL.md) (`798t`) · [QBR Value Deck & Churn Risk Diagnoser](skills/qbr-renewal-risk-brief/SKILL.md) (`564t`) | <a href="https://www.haardik.in/tools/agent-skills/role/sales-ae" target="_blank" rel="noopener noreferrer">Browse AE ↗</a> |
| **SDR / Outbound BDR** (`SDR`) | `7` | [Buyer Intent Analyzer & Account Prioritizer](skills/buyer-intent-analyzer/SKILL.md) (`855t`) · ◆ [Firecrawl Live Web & Prospect Intel](skills/firecrawl-web-intel/SKILL.md) (`741t`) · [Outbound Sequence Personalizer](skills/outbound-sequence-personalizer/SKILL.md) (`798t`) · [Sales Call Analyzer (MEDDPICC & Coaching)](skills/sales-call-analyzer/SKILL.md) (`843t`) · ◆ [Anthropic Support & People Ops](skills/anthropic-knowledge-support-ops/SKILL.md) (`557t`) · [Competitive Battlecard Builder](skills/competitive-battlecard-builder/SKILL.md) (`686t`) · [Enterprise Sales Pitch Deck Builder](skills/sales-pitch-deck-builder/SKILL.md) (`905t`) | <a href="https://www.haardik.in/tools/agent-skills/role/sdr-bdr" target="_blank" rel="noopener noreferrer">Browse SDR ↗</a> |
| **RevOps & Sales Ops** (`RevOps`) | `6` | ◆ [Anthropic Weighted Sales Forecast](skills/anthropic-sales-forecast/SKILL.md) (`746t`) · [CRM Pipeline Hygiene & Deal Risk Auditor](skills/crm-pipeline-hygiene-auditor/SKILL.md) (`769t`) · [Buyer Intent Analyzer & Account Prioritizer](skills/buyer-intent-analyzer/SKILL.md) (`855t`) · [Sales Call Analyzer (MEDDPICC & Coaching)](skills/sales-call-analyzer/SKILL.md) (`843t`) · ★ [C-Level & Org Strategy Suite](skills/alireza-exec-org-skills/SKILL.md) (`548t`) · [SaaS Pricing & Packaging Simulator](skills/pricing-packaging-simulator/SKILL.md) (`759t`) | <a href="https://www.haardik.in/tools/agent-skills/role/revops-sales-ops" target="_blank" rel="noopener noreferrer">Browse RevOps ↗</a> |
| **Customer Success Manager** (`CSM`) | `9` | [QBR Value Deck & Churn Risk Diagnoser](skills/qbr-renewal-risk-brief/SKILL.md) (`564t`) · [Customer Support Ticket Triager & VoC Digest](skills/customer-support-ticket-triager/SKILL.md) (`700t`) · ◆ [Anthropic PPTX Boardroom Decks](skills/anthropic-pptx-boardroom/SKILL.md) (`729t`) · [Sales Call Analyzer (MEDDPICC & Coaching)](skills/sales-call-analyzer/SKILL.md) (`843t`) · ◆ [Anthropic Support & People Ops](skills/anthropic-knowledge-support-ops/SKILL.md) (`557t`) · [Enterprise Deal Qualification & MEDDPICC Coach](skills/enterprise-discovery-meddpicc/SKILL.md) (`616t`) · [Blameless Incident Postmortem & Runbook Builder](skills/incident-postmortem-writer/SKILL.md) (`600t`) · [Enterprise Sales Pitch Deck Builder](skills/sales-pitch-deck-builder/SKILL.md) (`905t`) · [User Interview & Usability Insight Synthesizer](skills/user-interview-synthesizer/SKILL.md) (`526t`) | <a href="https://www.haardik.in/tools/agent-skills/role/customer-success" target="_blank" rel="noopener noreferrer">Browse CSM ↗</a> |

</details>

<details>
<summary><strong>People & Ops</strong> — 2 roles · 16 unique skills</summary>

*Structured hiring rubrics, 30-60-90 onboarding plans, SaaS vendor procurement evaluations, and cross-functional process playbooks.*

| Role | Count | Mapped Skills (`SKILL.md` & Token Audit) | Directory |
| :--- | :---: | :--- | :--- |
| **HR & Recruiter** (`HR`) | `7` | [Role Scorecard & Structured Interview Rubric Builder](skills/structured-interview-rubric/SKILL.md) (`560t`) · [Role-Specific 30-60-90 Day Onboarding Plan](skills/employee-onboarding-plan/SKILL.md) (`571t`) · ◆ [Anthropic DOCX Legal Redlines](skills/anthropic-docx-redlines/SKILL.md) (`704t`) · ◆ [Obsidian Vault & Knowledge Ops](skills/obsidian-vault-ops/SKILL.md) (`683t`) · ◆ [Anthropic Support & People Ops](skills/anthropic-knowledge-support-ops/SKILL.md) (`557t`) · ◆ [Anthropic PDF Document Workflows](skills/anthropic-pdf-workflows/SKILL.md) (`565t`) · [SaaS Vendor Evaluation & Renewal Negotiation Brief](skills/vendor-procurement-evaluator/SKILL.md) (`551t`) | <a href="https://www.haardik.in/tools/agent-skills/role/hr-recruiter" target="_blank" rel="noopener noreferrer">Browse HR ↗</a> |
| **Business Operations** (`BizOps`) | `14` | ◆ [Obsidian Vault & Knowledge Ops](skills/obsidian-vault-ops/SKILL.md) (`683t`) · [SaaS Vendor Evaluation & Renewal Negotiation Brief](skills/vendor-procurement-evaluator/SKILL.md) (`551t`) · ◆ [Anthropic XLSX Financial Modeler](skills/anthropic-xlsx-finance/SKILL.md) (`763t`) · [SQL Metric Logic & Funnel Query Auditor](skills/sql-metric-definition-auditor/SKILL.md) (`672t`) · ◆ [Anthropic Legal & Compliance Ops](skills/anthropic-knowledge-legal-ops/SKILL.md) (`575t`) · ◆ [Anthropic Support & People Ops](skills/anthropic-knowledge-support-ops/SKILL.md) (`557t`) · ◆ [Anthropic PDF Document Workflows](skills/anthropic-pdf-workflows/SKILL.md) (`565t`) · ★ [Claude Code Templates Registry](skills/claude-code-templates/SKILL.md) (`540t`) · [CRM Pipeline Hygiene & Deal Risk Auditor](skills/crm-pipeline-hygiene-auditor/SKILL.md) (`769t`) · [Customer Support Ticket Triager & VoC Digest](skills/customer-support-ticket-triager/SKILL.md) (`700t`) · [Role-Specific 30-60-90 Day Onboarding Plan](skills/employee-onboarding-plan/SKILL.md) (`571t`) · ◆ [Firecrawl Live Web & Prospect Intel](skills/firecrawl-web-intel/SKILL.md) (`741t`) · [General Ledger & Bank Reconciliation Auditor](skills/ledger-reconciliation-auditor/SKILL.md) (`572t`) · [QBR Value Deck & Churn Risk Diagnoser](skills/qbr-renewal-risk-brief/SKILL.md) (`564t`) | <a href="https://www.haardik.in/tools/agent-skills/role/business-ops" target="_blank" rel="noopener noreferrer">Browse BizOps ↗</a> |

</details>

<!-- ROLE_INDEX:END -->

---

## 🏆 Credited Owners & Upstream Attribution

**Creators come first.** Every skill in this registry permanently credits its upstream owner (`creator.name`, `creator.github`, `creator.x`, `creator.source_url`) and original repository—both here on GitHub and on <a href="https://www.haardik.in/tools/agent-skills" target="_blank" rel="noopener noreferrer"><code>https://www.haardik.in/tools/agent-skills</code></a>.

<!-- CREATORS:START -->

| Owner / Organization | GitHub & X | Upstream Repo(s) | Skills in Catalog |
| :--- | :--- | :--- | :--- |
| **Anthropic** | [@anthropics](https://github.com/anthropics) · [X @AnthropicAI](https://x.com/AnthropicAI) | [`anthropics/skills`](https://github.com/anthropics/skills)<br/>[`anthropics/knowledge-work-plugins`](https://github.com/anthropics/knowledge-work-plugins) | [Anthropic DOCX Legal Redlines](skills/anthropic-docx-redlines/SKILL.md) · [Anthropic Legal & Compliance Ops](skills/anthropic-knowledge-legal-ops/SKILL.md) · [Anthropic Support & People Ops](skills/anthropic-knowledge-support-ops/SKILL.md) *+4 more* |
| **Affaan Mustafa** | [@affaan-m](https://github.com/affaan-m) · [X @affaan_m](https://x.com/affaan_m) | [`affaan-m/everything-claude-code`](https://github.com/affaan-m/everything-claude-code) | [Everything Claude Code (ECC)](skills/everything-claude-code/SKILL.md) |
| **Alireza Rezvani** | [@alirezarezvani](https://github.com/alirezarezvani) | [`alirezarezvani/claude-skills`](https://github.com/alirezarezvani/claude-skills) | [C-Level & Org Strategy Suite](skills/alireza-exec-org-skills/SKILL.md) |
| **Cloudflare** | [@cloudflare](https://github.com/cloudflare) · [X @CloudflareDev](https://x.com/CloudflareDev) | [`cloudflare/security-audit-skill`](https://github.com/cloudflare/security-audit-skill) | [Cloudflare Security Audit](skills/cloudflare-security-audit/SKILL.md) |
| **Corey Haines** | [@coreyhaines31](https://github.com/coreyhaines31) · [X @coreyhainesco](https://x.com/coreyhainesco) | [`coreyhaines31/marketingskills`](https://github.com/coreyhaines31/marketingskills) | [MarketingSkills (SaaS CRO & Growth)](skills/marketingskills-cro/SKILL.md) |
| **Daniel Avila** | [@davila7](https://github.com/davila7) | [`davila7/claude-code-templates`](https://github.com/davila7/claude-code-templates) | [Claude Code Templates Registry](skills/claude-code-templates/SKILL.md) |
| **Dietrich Gebert** | [@DietrichGebert](https://github.com/DietrichGebert) | [`DietrichGebert/ponytail`](https://github.com/DietrichGebert/ponytail) | [Ponytail (Lazy Senior Dev)](skills/ponytail/SKILL.md) |
| **Firecrawl** | [@firecrawl](https://github.com/firecrawl) · [X @firecrawl_dev](https://x.com/firecrawl_dev) | [`firecrawl/skills`](https://github.com/firecrawl/skills) | [Firecrawl Live Web & Prospect Intel](skills/firecrawl-web-intel/SKILL.md) |
| **Forrest Chang** | [@forrestchang](https://github.com/forrestchang) | [`forrestchang/andrej-karpathy-skills`](https://github.com/forrestchang/andrej-karpathy-skills) | [Karpathy LLM Coding Guidelines](skills/karpathy-coding-guidelines/SKILL.md) |
| **Garry Tan** | [@garrytan](https://github.com/garrytan) · [X @garrytan](https://x.com/garrytan) | [`garrytan/gstack`](https://github.com/garrytan/gstack) | [gstack CEO & Startup Office](skills/gstack-ceo-office/SKILL.md) |
| **Graphify Labs** | [@Graphify-Labs](https://github.com/Graphify-Labs) | [`Graphify-Labs/graphify`](https://github.com/Graphify-Labs/graphify) | [Graphify (AST Knowledge Graph)](skills/graphify/SKILL.md) |
| **Hugging Face** | [@huggingface](https://github.com/huggingface) · [X @huggingface](https://x.com/huggingface) | [`huggingface/skills`](https://github.com/huggingface/skills) | [Hugging Face ML & Data Skills](skills/huggingface-ml-skills/SKILL.md) |
| **Jesse Vincent** | [@obra](https://github.com/obra) | [`obra/superpowers`](https://github.com/obra/superpowers) | [Superpowers (Spec-Driven TDD)](skills/superpowers/SKILL.md) |
| **Julius Brussee** | [@JuliusBrussee](https://github.com/JuliusBrussee) | [`JuliusBrussee/caveman`](https://github.com/JuliusBrussee/caveman) | [Caveman (Ultra-Concise Token Mode)](skills/caveman/SKILL.md) |
| **Matt Pocock** | [@mattpocock](https://github.com/mattpocock) · [X @mattpocockuk](https://x.com/mattpocockuk) | [`mattpocock/skills`](https://github.com/mattpocock/skills) | [Grill Me (Spec Interrogation)](skills/grill-me/SKILL.md) |
| **Michael Sitarzewski** | [@msitarzewski](https://github.com/msitarzewski) | [`msitarzewski/agency-agents`](https://github.com/msitarzewski/agency-agents) | [Agency Agents (Org Personas)](skills/agency-agents-org/SKILL.md) |
| **Next Level Builder** | [@nextlevelbuilder](https://github.com/nextlevelbuilder) | [`nextlevelbuilder/ui-ux-pro-max-skill`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | [UI/UX Pro Max Design System](skills/ui-ux-pro-max/SKILL.md) |
| **Paul Bakaus** | [@pbakaus](https://github.com/pbakaus) · [X @pbakaus](https://x.com/pbakaus) | [`pbakaus/impeccable`](https://github.com/pbakaus/impeccable) | [Impeccable (Anti-AI-Slop Design)](skills/impeccable-design/SKILL.md) |
| **Remotion** | [@remotion-dev](https://github.com/remotion-dev) · [X @remotion](https://x.com/remotion) | [`remotion-dev/skills`](https://github.com/remotion-dev/skills) | [Remotion Programmatic Social Video](skills/remotion-social-video/SKILL.md) |
| **Ryze AI** | [@Ryze-AI-Adgent](https://github.com/Ryze-AI-Adgent) | [`Ryze-AI-Adgent/marketing-engineering-skills`](https://github.com/Ryze-AI-Adgent/marketing-engineering-skills) | [Paid Media & AI-Search Audit](skills/paid-media-mcp-audit/SKILL.md) |
| **Seth Hobson** | [@wshobson](https://github.com/wshobson) | [`wshobson/agents`](https://github.com/wshobson/agents) | [Multi-Harness Agent Orchestrator](skills/wshobson-multi-agent-plugins/SKILL.md) |
| **Siqi Chen** | [@blader](https://github.com/blader) · [X @blader](https://x.com/blader) | [`blader/humanizer`](https://github.com/blader/humanizer) | [Humanizer (Anti-AI-Writing)](skills/humanizer/SKILL.md) |
| **Stephan Ango** | [@kepano](https://github.com/kepano) · [X @kepano](https://x.com/kepano) | [`kepano/obsidian-skills`](https://github.com/kepano/obsidian-skills) | [Obsidian Vault & Knowledge Ops](skills/obsidian-vault-ops/SKILL.md) |
| **Supabase** | [@supabase](https://github.com/supabase) · [X @supabase](https://x.com/supabase) | [`supabase/agent-skills`](https://github.com/supabase/agent-skills) | [Supabase Postgres & RLS Skills](skills/supabase-postgres-skills/SKILL.md) |
| **TestDino** | [@testdino-hq](https://github.com/testdino-hq) | [`testdino-hq/playwright-skill`](https://github.com/testdino-hq/playwright-skill) | [Playwright Flake-Free E2E Automation](skills/playwright-e2e-automation/SKILL.md) |
| **Trail of Bits** | [@trailofbits](https://github.com/trailofbits) · [X @trailofbits](https://x.com/trailofbits) | [`trailofbits/skills`](https://github.com/trailofbits/skills) | [Trail of Bits Security Audit](skills/trailofbits-security-audit/SKILL.md) |
| **Vercel Labs** | [@vercel-labs](https://github.com/vercel-labs) · [X @vercel](https://x.com/vercel) | [`vercel-labs/agent-skills`](https://github.com/vercel-labs/agent-skills) | [Vercel React & Next.js Best Practices](skills/vercel-react-best-practices/SKILL.md) |
| **Haardik** | [@haardikmiglani](https://github.com/haardikmiglani) · [X @thehaardik](https://x.com/thehaardik) | [`haardikmiglani/role-based-agent-skills`](https://github.com/haardikmiglani/role-based-agent-skills) | [API Schema & Zero-Downtime Migration Reviewer](skills/api-contract-migration-guard/SKILL.md) · [Buyer Intent Analyzer & Account Prioritizer](skills/buyer-intent-analyzer/SKILL.md) · [Competitive Battlecard Builder](skills/competitive-battlecard-builder/SKILL.md) *+21 more* |

**Credited Owners & Maintainers (28):** [@anthropics](https://github.com/anthropics) · [@affaan-m](https://github.com/affaan-m) · [@alirezarezvani](https://github.com/alirezarezvani) · [@cloudflare](https://github.com/cloudflare) · [@coreyhaines31](https://github.com/coreyhaines31) · [@davila7](https://github.com/davila7) · [@DietrichGebert](https://github.com/DietrichGebert) · [@firecrawl](https://github.com/firecrawl) · [@forrestchang](https://github.com/forrestchang) · [@garrytan](https://github.com/garrytan) · [@Graphify-Labs](https://github.com/Graphify-Labs) · [@huggingface](https://github.com/huggingface) · [@obra](https://github.com/obra) · [@JuliusBrussee](https://github.com/JuliusBrussee) · [@mattpocock](https://github.com/mattpocock) · [@msitarzewski](https://github.com/msitarzewski) · [@nextlevelbuilder](https://github.com/nextlevelbuilder) · [@pbakaus](https://github.com/pbakaus) · [@remotion-dev](https://github.com/remotion-dev) · [@Ryze-AI-Adgent](https://github.com/Ryze-AI-Adgent) · [@wshobson](https://github.com/wshobson) · [@blader](https://github.com/blader) · [@kepano](https://github.com/kepano) · [@supabase](https://github.com/supabase) · [@testdino-hq](https://github.com/testdino-hq) · [@trailofbits](https://github.com/trailofbits) · [@vercel-labs](https://github.com/vercel-labs) · [@haardikmiglani](https://github.com/haardikmiglani)

<!-- CREATORS:END -->

### Featured Creator Badge

If your open-source skill is featured in this registry, you are welcome to add this badge to your repository README:

```html
<a href="https://www.haardik.in/tools/agent-skills" target="_blank" rel="noopener noreferrer">
  <img src="https://img.shields.io/badge/Featured_in-Business_Agent_Skills-0f172a?style=flat-square&logo=github" alt="Featured in Business Agent Skills" />
</a>
```

<a href="https://www.haardik.in/tools/agent-skills" target="_blank" rel="noopener noreferrer">
  <img src="https://img.shields.io/badge/Featured_in-Business_Agent_Skills-0f172a?style=flat-square&logo=github" alt="Featured in Business Agent Skills" />
</a>

---

## 🏗 Single Source of Truth Architecture

<img src="./docs/workflow.svg" alt="Single Source of Truth CI Pipeline — SKILL.md to registry.json, sitemap-data.json, README.md, and https://www.haardik.in/tools/agent-skills" width="100%" />

Every PR runs strict zero-dependency schema validation (`node scripts/build-registry.mjs --validate-only`). Merging to `main` automatically rebuilds `registry.json`, `sitemap-data.json`, and this `README.md` via GitHub Actions so **`haardikmiglani/haardik-site`** stays synced automatically.

```text
role-based-agent-skills/
├── docs/
│   ├── banner.svg               # Custom hero banner for GitHub README
│   ├── company-map.svg          # Visual 7-department × 25-role skill map
│   └── workflow.svg             # Single Source of Truth CI pipeline diagram
├── departments.json             # 7 company departments with display order
├── roles.json                   # 25 business roles, SEO metadata & starter packs
├── skills/<skill-slug>/SKILL.md # 57 skills stored once, mapped many-to-many
├── packages/cli/                # Publishable zero-dep npm CLI (npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz)
├── scripts/
│   ├── registry-lib.mjs         # Zero-dependency YAML parser, validator & generators
│   ├── build-registry.mjs       # CLI validator + artifact builder
│   └── registry-lib.test.mjs    # Automated node:test verification suite
├── registry.json                # Auto-generated single source of truth
├── sitemap-data.json            # Auto-generated SSG & XML sitemap manifest (90 URLs)
└── .github/workflows/           # PR validation, registry auto-build & OIDC npm publish
```

---

## 🤝 Contribute a Skill (60 Seconds)

1. **Fork & Branch**: Add `skills/<your-skill-slug>/SKILL.md` (or [submit via Issue Form](https://github.com/haardikmiglani/role-based-agent-skills/issues/new?template=submit-skill.yml)).
2. **Follow the Spec**: Include strict YAML frontmatter (`source_type`, `upstream_repo` if wrapping a public repo, `primary_role`, `roles`, `risk_level`, `creator`) and all 5 sections (`## Purpose`, `## When to Use`, `## Instructions`, `## Guardrails`, `## Example Prompt`).
3. **Validate Locally**:
   ```bash
   npm run validate && npm test
   ```
4. **Open a Pull Request**: CI verifies every role slug, token count, date, creator handle, and starter pack automatically. See [`CONTRIBUTING.md`](./CONTRIBUTING.md) for the full quality bar.

---

<div align="center">

**MIT License** © [Haardik (`@haardikmiglani`)](https://github.com/haardikmiglani) & Community Contributors

Built to power <a href="https://www.haardik.in/tools/agent-skills" target="_blank" rel="noopener noreferrer"><strong>https://www.haardik.in/tools/agent-skills</strong></a> · Star the repo if this saves your team hours ⭐

</div>
