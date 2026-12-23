# Role-Based Agent Skills

Give your AI coding agent the working habits of a specific job. Pick a role, see what it will cost in context, and install only the skills that role needs.

```sh
npx roles-skills install --role cto --dry-run
```

[![CI](https://github.com/haardikmiglani/role-based-agent-skills/actions/workflows/validate-pr.yml/badge.svg)](https://github.com/haardikmiglani/role-based-agent-skills/actions/workflows/validate-pr.yml) [![npm](https://img.shields.io/npm/v/roles-skills?color=315e9c)](https://www.npmjs.com/package/roles-skills) [![MIT license](https://img.shields.io/badge/license-MIT-35705f)](LICENSE)

**57 skills for 25 roles in 7 departments.** They work in Claude Code, Codex, Cursor, Gemini CLI and Windsurf. [Search them on the web](https://www.haardik.in/tools/agent-skills) or [read the full list](docs/SKILLS.md).

## What is a skill?

A skill is a `SKILL.md` file: written instructions that your agent loads when a task matches. It can say what to check, what to hand back, and what to do when the evidence is incomplete. It is text, not a program, though some skills ask your agent to run commands. The preview shows the risk level of each one.

## Install a role

You need Node.js 18 or newer. Run these in your project folder.

```sh
npx roles-skills list --roles                              # see every role
npx roles-skills install --role cto --agent codex --dry-run  # preview files and token cost
npx roles-skills install --role cto --agent codex            # install the starter pack
npx roles-skills audit --max-tokens 4000                     # check what you have installed
```

The CTO starter pack is four skills and about 2,730 tokens. Add `--all` for every skill mapped to the role, or name single skills: `npx roles-skills install grill-me humanizer`.

> [!IMPORTANT]
> Installing or updating a skill replaces the file with the same name, including any edits you made to it. Commit your changes first.

| Agent | `--agent` | Installs to |
| --- | --- | --- |
| Claude Code | `claude` | `.claude/skills/` |
| OpenAI Codex | `codex` | `.agents/skills/` |
| Cursor | `cursor` | `.cursor/skills/` |
| Gemini CLI | `gemini` | `.gemini/skills/` |
| Windsurf | `windsurf` | `.windsurf/skills/` |

Use a comma-separated list or `all` for several agents. With no flag, the CLI uses the agent folders it finds and falls back to Claude Code. The [CLI reference](packages/cli/README.md) covers every option.

## Try one without touching your project

This installs a single skill into a temporary folder, offline, and prints where it went.

```sh
git clone --depth 1 https://github.com/haardikmiglani/role-based-agent-skills.git
cd role-based-agent-skills
sh examples/install.sh
```

![One API review skill installed into five agent folders, with its trigger and token cost](docs/install.svg)

Open the printed folder in your agent and start a new session. Then try the [migration guard](skills/api-contract-migration-guard/SKILL.md):

> The old POST /orders accepts {"sku":"A17"}. The new schema requires currency too. Show which clients break, a failing request and a safe rollout order.

A good answer names the clients that leave out currency, shows the rejected request, and makes the server accept both versions before any client moves.

## Browse by department

<!-- ROLE_INDEX:START -->

| Department | Roles | Skills |
| :--- | :--- | :---: |
| [**Executive**](docs/SKILLS.md#executive) | CEO / Founder, Chief Technology Officer, Chief Operating Officer, Executive Assistant | 33 |
| [**Finance & Legal**](docs/SKILLS.md#finance--legal) | Accountant, CFO & FP&A, Legal Counsel | 19 |
| [**Product & Design**](docs/SKILLS.md#product--design) | Product Manager, Product Designer | 19 |
| [**Engineering & Data**](docs/SKILLS.md#engineering--data) | Frontend Engineer, Backend Engineer, DevOps & SRE, QA Engineer, Data Analyst | 25 |
| [**Marketing**](docs/SKILLS.md#marketing) | Marketing Executive, Social Media & Content Creator, Product Marketer (PMM), SEO & Content Marketer, Performance Marketer | 21 |
| [**Sales & CS**](docs/SKILLS.md#sales--cs) | Sales Account Executive, SDR / Outbound BDR, RevOps & Sales Ops, Customer Success Manager | 23 |
| [**People & Ops**](docs/SKILLS.md#people--ops) | HR & Recruiter, Business Operations | 16 |

<!-- ROLE_INDEX:END -->

Some skills were written for this repository. Others are adapted from community and vendor projects, and [each one is credited](docs/SKILLS.md#credits). If a skill includes an upstream install command, review it before you run it.

## Before you rely on a skill

- **Token counts are estimates.** They help you compare packs. Your model may count differently.
- **A skill is advice, not a control.** It can’t stop an agent from ignoring it, so keep your usual reviews.
- **Extra fields are expected.** Every skill passes `roles-skills audit`. [Skill Auditor Linter](https://github.com/haardikmiglani/skill-auditor-linter) also warns that directory fields such as `roles` and `tags` are outside the core Agent Skills spec.

## Contribute

Start with the [contribution guide](CONTRIBUTING.md), then check your change:

```sh
npm run validate
npm test
npm --prefix packages/cli test
```

[Quickstart](docs/QUICKSTART.md) · [Guide](docs/GUIDE.md) · [Changelog](CHANGELOG.md) · [Security](SECURITY.md) · [Notes for coding agents](AGENTS.md)

**Also by Haardik:** [Skill Auditor Linter](https://github.com/haardikmiglani/skill-auditor-linter) checks a skill before you install it. [API Rehearsal](https://github.com/haardikmiglani/api-rehearsal) turns API docs into tests you can run.
