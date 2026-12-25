# Changelog

All notable changes to `roles-skills` are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2026-12-25

### Added
- `--global` (`-g`) for `install`, `update` and `audit` uses your personal skill folders, so a skill works in every project.
- Edits are kept. When `install` or `update` replaces a skill you changed, your copy is saved as `SKILL.md.bak`.
- Skills that store directory details under `metadata` are read, and so is the older layout. `expandMetadata` is exported.

### Changed
- `audit` asks for directory fields such as `primary_role` only in skills from this directory. Any other skill needs a name and a description.

## [1.0.7] - 2026-12-18

### Fixed
- Read the CLI version and HTTP User-Agent from package metadata so release versions stay in sync automatically.

## [1.0.6] - 2026-12-18

### Fixed
- Normalized npm package metadata so the `roles-skills` executable is retained during publishing.

### Changed
- Publish the CLI through the configured GitHub Actions trusted publisher with npm provenance.

## [1.0.5] - 2026-12-18

### Changed
- Renamed the npm package and CLI executable to `roles-skills`. The previous `role-skills` package remains a separate legacy package.
- Updated install, import, and audit examples to use the new npm package.

## [1.0.2] - 2026-12-13

### Fixed
- Handled `EPIPE` cleanly on `process.stdout` in `bin/cli.mjs` so piping `role-skills` output into commands like `head`, `grep`, or `jq` exits cleanly with code `0`.

## [1.0.1] - 2026-12-13

### Security
- Enforced strict HTTPS origin allowlisting (`https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/`) with `redirect: 'error'` and 15-second `AbortSignal.timeout` on all remote registry and `SKILL.md` fetches.
- Added strict resolved-path confinement checks in `getSkillInstallPath()` to prevent directory traversal outside agent skill folders.
- Enabled npm OIDC Trusted Publishing with SLSA build provenance (`publishConfig.provenance: true`).

### Added
- Exported public ESM entry point (`src/index.mjs`) and full TypeScript declarations (`src/index.d.ts`) via `package.json` `exports`.
- Bundled `LICENSE` and `CHANGELOG.md` inside the published npm tarball.
- Expanded CLI documentation with programmatic usage, exit codes, and provenance verification steps.

## [1.0.0] - 2026-12-13

### Added
- Initial zero-dependency ESM CLI (`install`, `list`, `update`, `audit`) supporting Claude Code, Cursor, Gemini CLI, OpenAI Codex, and Windsurf.
- Automatic agent directory detection, `--dry-run` token preview, offline `--registry <dir>` mode, and CI-ready `audit --max-tokens <n> --json` checks.
