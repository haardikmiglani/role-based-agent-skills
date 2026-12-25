<p align="center">
<a href="https://www.haardik.in/tools/agent-skills"><picture><source media="(prefers-reduced-motion: reduce)" srcset="docs/hero-still.webp"><img src="docs/hero.webp" width="100%" alt="Agent Skills: an astronaut in the dark. The visor lights up with a job title: CTO, PM, QA, then SDR."></picture></a>
</p>

# Agent skills by role for Claude Code, Codex, Cursor, Gemini CLI and Windsurf

**Give your AI coding agent a job title.** Pick one of 25 roles, see what it will cost in context, and install only the `SKILL.md` files that role needs. There are 57 skills, from code review and security audits to board decks and sales calls.

```sh
npx roles-skills install --role cto --dry-run
```

**[Search the skills](https://www.haardik.in/tools/agent-skills)** · [Full list](docs/SKILLS.md) · [CLI reference](packages/cli/README.md) · [Quickstart](docs/QUICKSTART.md)

[![CI](https://github.com/haardikmiglani/role-based-agent-skills/actions/workflows/validate-pr.yml/badge.svg)](https://github.com/haardikmiglani/role-based-agent-skills/actions/workflows/validate-pr.yml) [![npm](https://img.shields.io/npm/v/roles-skills?color=1b2436&labelColor=05070d)](https://www.npmjs.com/package/roles-skills) [![57 skills](https://img.shields.io/badge/skills-57-1b2436?labelColor=05070d)](docs/SKILLS.md) [![25 roles](https://img.shields.io/badge/roles-25-1b2436?labelColor=05070d)](#find-agent-skills-for-your-job) [![MIT license](https://img.shields.io/badge/license-MIT-1b2436?labelColor=05070d)](LICENSE)

## Install agent skills with one command

You need Node.js 18 or newer. Run these in your project folder.

```sh
npx roles-skills list --roles                                # see every role
npx roles-skills install --role cto --agent codex --dry-run  # preview files and token cost
npx roles-skills install --role cto --agent codex            # install the starter pack
npx roles-skills audit --max-tokens 4000                     # check what you have installed
```

The CTO starter pack is four skills and about 2,730 tokens. Add `--all` for every skill mapped to the role, or name single skills: `npx roles-skills install grill-me humanizer`. Add `--global` to install into your personal folders, so the skills work in every project.

> [!NOTE]
> Installing or updating a skill replaces the file with the same name. If you edited yours, the CLI saves your copy beside it as `SKILL.md.bak`.

## Find agent skills for your job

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

## One skill, five coding agents

<img src="docs/agents.webp" width="100%" alt="Five astronauts side by side: Claude Code, Codex, Cursor, Gemini CLI and Windsurf.">

| Agent | `--agent` | Installs to |
| --- | --- | --- |
| Claude Code | `claude` | `.claude/skills/` |
| OpenAI Codex | `codex` | `.agents/skills/` |
| Cursor | `cursor` | `.cursor/skills/` |
| Gemini CLI | `gemini` | `.gemini/skills/` |
| Windsurf | `windsurf` | `.windsurf/skills/` |

Use a comma-separated list or `all` for several agents. With no flag, the CLI uses the agent folders it finds and falls back to Claude Code.

## Try one without touching your project

This installs a single skill into a temporary folder, offline, and prints where it went.

```sh
git clone --depth 1 https://github.com/haardikmiglani/role-based-agent-skills.git
cd role-based-agent-skills
sh examples/install.sh
```

Open the printed folder in your agent and start a new session. Then try the [migration guard](skills/api-contract-migration-guard/SKILL.md):

> The old POST /orders accepts {"sku":"A17"}. The new schema requires currency too. Show which clients break, a failing request and a safe rollout order.

A good answer names the clients that leave out currency, shows the rejected request, and makes the server accept both versions before any client moves.

## Questions

### What is an agent skill?

A skill is a `SKILL.md` file: written instructions that your agent loads when a task matches. It can say what to check, what to hand back, and what to do when the evidence is incomplete. It is text, not a program, though some skills ask your agent to run commands.

### Are these skills safe?

The install preview shows the risk level of each one, and every file is plain text you can read first. A skill is advice, not a control: it can’t stop an agent from ignoring it, so keep your usual reviews.

### Can I scan a skill before I install it?

Yes, with [Skill Auditor Linter](https://github.com/haardikmiglani/skill-auditor-linter). Every skill here passes it with no warnings, and CI checks that on each change.

### Can I use these skills in claude.ai?

Yes. Each file follows the [Agent Skills specification](https://agentskills.io/specification), so you can zip a skill’s folder and upload it. Directory details such as roles and tags sit under `metadata`, where every client accepts them.

### Will skills fill up my context window?

The preview gives a token count for each skill. It covers the instructions below the frontmatter, because that is what an agent loads when it uses the skill. Counts are estimates (characters divided by four) for comparing packs, and your model may count differently.

[Skill Auditor](https://github.com/haardikmiglani/skill-auditor-linter) shows this number as **Body**. Its first number, `Tokens`, is for the whole file with all directory details, so it is higher: about 4,150 for the CTO pack, compared with about 2,730 here.

## Contribute a skill

Start with the [contribution guide](CONTRIBUTING.md), then check your change:

```sh
npm run validate
npm test
npm --prefix packages/cli test
```

## More from this workshop

- **[Skill Auditor Linter](https://github.com/haardikmiglani/skill-auditor-linter)**: a linter and security scanner for `SKILL.md` files.
- **[API Rehearsal](https://github.com/haardikmiglani/api-rehearsal)**: contract tests from your API docs.
- **[26 free developer tools](https://www.haardik.in/tools)** that run in your browser.

[Guide](docs/GUIDE.md) · [Changelog](CHANGELOG.md) · [Security](SECURITY.md) · [Notes for coding agents](AGENTS.md) · Built by [Haardik Miglani](https://www.haardik.in)
