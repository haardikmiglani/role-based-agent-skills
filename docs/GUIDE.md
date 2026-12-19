# Role-Based Agent Skills Guide

Select portable SKILL.md files by business role, preview their context cost, and install them into the project directory used by your coding agent.

← Back to [README](../README.md)

## Install by role or slug

Start with a preview:

```sh
npx roles-skills install --role product-manager --agent claude,codex --dry-run
```

Install the same selection after reviewing the files and destinations:

```sh
npx roles-skills install --role product-manager --agent claude,codex
```

Use `--all` for every skill mapped to a role, or name individual skill slugs. `--agent` accepts `claude`, `codex`, `cursor`, `gemini` and `windsurf`; pass a comma-separated selection or `all` as supported by the CLI. `--dry-run` previews writes. Matching skill files can be replaced during install or update, so inspect local changes first.

## Installation directories

| Agent | Destination |
| --- | --- |
| Claude Code | `.claude/skills/` |
| OpenAI Codex | `.agents/skills/` |
| Cursor | `.cursor/skills/` |
| Gemini CLI | `.gemini/skills/` |
| Windsurf | `.windsurf/skills/` |

## Check the selected context budget

```sh
npx roles-skills audit --max-tokens 4000
```

The CLI estimates body tokens per agent and applies the budget to the selected set. Estimates help compare packs; they are not exact model tokenization.

## Update the skill registry

Repository contributors edit source skills, roles and departments, then validate generated registry data:

```sh
npm run validate
npm test
npm --prefix packages/cli test
npm run build:registry
```

The registry and directory index are generated from `skills/`, `roles.json` and `departments.json`. See the repository [contribution guide](../CONTRIBUTING.md) before adding or editing entries.
