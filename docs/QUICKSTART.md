# Quickstart Guide

Install one role-focused skill pack with Node.js, preview the files first, and see where the selected agent will load the skills in your project.

← Back to [README](../README.md)

## Requirements

- Node.js 18 or newer
- A project directory where you want the skills to live

## Discover and preview a role

```sh
npx roles-skills list --roles
npx roles-skills install --role cto --agent codex --dry-run
```

The first command lists supported roles. The preview lists the selected skill files and estimated context cost without writing them.

## Install after reviewing the preview

```sh
npx roles-skills install --role cto --agent codex
npx roles-skills audit --max-tokens 4000
```

Codex skills are written under `.agents/skills/`. Review existing files before installing: matching skill paths can be replaced. See the [full guide](GUIDE.md) for agent directories, package selection and registry maintenance.
