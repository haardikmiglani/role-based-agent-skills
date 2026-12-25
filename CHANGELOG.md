# Changelog

Version history for the roles-skills CLI and curated role-based SKILL.md registry, including supported agents, installation behavior and compatibility notes for each release.

← Back to [README](README.md)

This project follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and Semantic Versioning.

## [1.1.0] - 2026-12-25

### Changed

- All 57 skills follow the Agent Skills specification. Directory details moved from the top level to `metadata`, so the files can be uploaded to claude.ai, which rejects unknown fields. `registry.json` is unchanged.
- The CLI gains `--global`, keeps your edits as `SKILL.md.bak` and audits skills from other sources fairly. See its [changelog](packages/cli/CHANGELOG.md).
- The local directory app shows the same install folders as the CLI for Codex, Cursor and Windsurf.

### Added

- CI runs Skill Auditor Linter on every skill and fails on warnings. Tests also run on each push to `main`.

### Removed

- Unused packages, template files and an old CLI archive.

## [1.0.7] - 2026-12-19

### Added

- A zero-runtime-dependency Node.js CLI to list roles, preview and install skill packs, update selections, and audit token budgets.
- Registry coverage for 57 skills across 25 business roles and seven departments.
- Project destinations for Claude Code, Codex, Cursor, Gemini CLI and Windsurf.
- Dry-run previews and an audit command to help review selected skill files and context cost.

### Notes

- Install and update can replace matching skill files; preview the change and review the project before and after writing.
