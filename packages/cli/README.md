# `role-skills`

[![npm version](https://img.shields.io/npm/v/role-skills?style=flat-square&color=0f172a)](https://www.npmjs.com/package/role-skills)
[![License: MIT](https://img.shields.io/badge/License-MIT-059669?style=flat-square)](./LICENSE)
[![Node.js >= 18](https://img.shields.io/badge/node-%3E%3D18.0.0-18181b?style=flat-square)](https://nodejs.org)

Zero-dependency, TypeScript-typed CLI and Node.js library to install, update, list, and audit **57 role-based AI Agent Skills (`SKILL.md`)** across **25 company roles** from [`haardikmiglani/role-based-agent-skills`](https://github.com/haardikmiglani/role-based-agent-skills) for **Claude Code**, **Cursor**, **Gemini CLI**, **OpenAI Codex**, and **Windsurf**.

- **Zero Runtime Dependencies**: Built strictly on Node.js built-ins (`node:fs/promises`, `node:path`, `node:util`, and native `fetch`).
- **No Lifecycle Scripts**: Zero `preinstall`, `install`, or `postinstall` hooks.
- **SLSA Build Provenance**: Published via GitHub Actions npm OIDC Trusted Publishing (`npm publish --provenance --access public`).

---

## Quick Start

```bash
# 1. Install a curated starter pack for any of the 25 business roles
npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz install --role cto
npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz install --role sales-ae --agent claude,cursor

# 2. Install every skill mapped to a role
npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz install --role product-manager --all

# 3. Install specific skills by slug
npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz install everything-claude-code cloudflare-security-audit ponytail

# 4. Preview planned files and total context token cost without writing to disk
npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz install --role cto --dry-run

# 5. List all 25 roles or skills (with optional --json)
npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz list --roles
npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz list --role sales-ae --json

# 6. Update previously installed registry skills in place
npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz update

# 7. Audit local SKILL.md files (frontmatter, sections, risk mismatches & token budget)
npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz audit --max-tokens 4000
```

---

## Command Reference

| Command | Description | Key Flags |
| :--- | :--- | :--- |
| `role-skills install --role <slug>` | Installs the 3–4 skill `starter_pack` for a role (or all mapped skills with `--all`). | `--all`, `--agent`, `--dry-run`, `--registry` |
| `role-skills install <slug...>` | Installs one or more specific skills by slug from `registry.json`. | `--agent`, `--dry-run`, `--registry` |
| `role-skills list` | Lists all 57 skills (or all 25 roles with `--roles`) with token cost & risk level. | `--roles`, `--role`, `--json`, `--registry` |
| `role-skills update` | Scans detected agent folders and refreshes installed skills matching the registry. | `--agent`, `--dry-run`, `--registry` |
| `role-skills audit [dir]` | Validates frontmatter, required sections, risk-tier mismatches, and token budgets. | `--max-tokens <n>`, `--agent`, `--json` |

### Exit Codes

| Code | Meaning |
| :---: | :--- |
| `0` | Command succeeded (or `audit` passed with zero errors and within `--max-tokens`). |
| `1` | Invalid arguments, unknown role/skill slug, network error, audit schema/risk error, or token budget violation. |

---

## Agent Directory Mapping

When `--agent` is omitted, `role-skills` auto-detects existing agent directories in your current working directory (falling back to `.claude/skills` if none exist):

| `--agent` | Aliases | Target Skill Path |
| :--- | :--- | :--- |
| `claude` | `claude-code` | `.claude/skills/<slug>/SKILL.md` |
| `cursor` | `cursor` | `.cursor/skills/<slug>/SKILL.md` |
| `gemini` | `gemini-cli` | `.gemini/skills/<slug>/SKILL.md` |
| `codex` | `openai-codex` | `.agents/skills/<slug>/SKILL.md` |
| `windsurf` | `windsurf` | `.windsurf/skills/<slug>/SKILL.md` |

Pass `--agent all` to install or update across all five agent directories at once.

---

## GitHub Actions Token & Safety Audit

Use `role-skills audit` in CI to prevent prompt bloat and catch unsafe skill risk-tier mismatches (for example, shell execution or `curl`/HTTP patterns inside a skill labeled `read-only`):

```yaml
- name: Audit AI Agent Skills
  run: npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.5.tgz audit --max-tokens 4000
```

---

## Programmatic API (ESM + TypeScript)

`role-skills` also exports typed ESM utilities for custom internal tooling and CI checks:

```js
import { auditSkillContent, runAudit, parseSkillMarkdown, computeMetrics } from 'role-skills';

const report = await runAudit({ dir: '.claude/skills', maxTokens: 4000 });
if (!report.ok) {
  console.error(`Skill audit failed with ${report.error_count} error(s).`);
  process.exit(1);
}
```

---

## Security & Supply Chain Verification

- **Strict Remote Origin Allowlist**: All remote fetches are locked exclusively to `https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/` with HTTP redirects disabled (`redirect: 'error'`) and a 15-second request timeout.
- **Path Traversal Confinement**: All skill slugs are validated against strict kebab-case (`^[a-z0-9]+(?:-[a-z0-9]+)*$`) and resolved write paths are verified to stay within the target agent folder.
- **Offline / Air-Gapped Mode**: Pass `--registry /path/to/local/clone` to install, list, or update with zero network access.
- **Verify npm Provenance Locally**:

```bash
npm audit signatures
```

---

## Credited Upstream Developers & Maintainers (28)

Powered by high-star open-source and official skills from [@affaan-m](https://github.com/affaan-m), [@msitarzewski](https://github.com/msitarzewski), [@nextlevelbuilder](https://github.com/nextlevelbuilder), [@cloudflare](https://github.com/cloudflare), [@anthropics](https://github.com/anthropics), [@wshobson](https://github.com/wshobson), [@davila7](https://github.com/davila7), [@alirezarezvani](https://github.com/alirezarezvani), [@huggingface](https://github.com/huggingface), [@supabase](https://github.com/supabase), [@DietrichGebert](https://github.com/DietrichGebert), [@Graphify-Labs](https://github.com/Graphify-Labs), [@garrytan](https://github.com/garrytan), [@obra](https://github.com/obra), [@forrestchang](https://github.com/forrestchang), [@mattpocock](https://github.com/mattpocock), [@JuliusBrussee](https://github.com/JuliusBrussee), [@pbakaus](https://github.com/pbakaus), [@blader](https://github.com/blader), [@coreyhaines31](https://github.com/coreyhaines31), [@remotion-dev](https://github.com/remotion-dev), [@firecrawl](https://github.com/firecrawl), [@Ryze-AI-Adgent](https://github.com/Ryze-AI-Adgent), [@vercel-labs](https://github.com/vercel-labs), [@testdino-hq](https://github.com/testdino-hq), [@kepano](https://github.com/kepano), [@trailofbits](https://github.com/trailofbits), and maintained by [@haardikmiglani](https://github.com/haardikmiglani).

Browse the interactive visual directory at <a href="https://www.haardik.in/tools/agent-skills" target="_blank" rel="noopener noreferrer"><strong>https://www.haardik.in/tools/agent-skills</strong></a>.

## License

[MIT](./LICENSE) © 2026 Haardik ([@haardikmiglani](https://github.com/haardikmiglani))
