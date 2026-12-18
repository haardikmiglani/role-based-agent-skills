# Security Policy

## Supported Versions

| Package / Component | Supported Versions |
| :--- | :--- |
| `roles-skills` CLI (`packages/cli`) | `1.x` (latest) |
| Repository Registry & `SKILL.md` Catalog | `main` branch |

## Security Architecture (`roles-skills` CLI)

- **Zero Runtime Dependencies**: Uses only Node.js built-ins (`node:fs/promises`, `node:path`, `node:util`, global `fetch`).
- **No Lifecycle Install Scripts**: Contains zero `preinstall`, `install`, or `postinstall` hooks.
- **Strict Origin Allowlist**: Remote fetches are pinned exclusively to `https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/` with redirects disabled (`redirect: 'error'`) and request timeouts enforced.
- **Path Traversal Confinement**: All local skill writes validate kebab-case slugs and enforce resolved directory confinement within the target agent folder.
- **SLSA Build Provenance**: Published from GitHub Actions via npm OIDC Trusted Publishing (`npm publish --provenance --access public`). Verify locally with:

```bash
npm audit signatures
```

## Reporting a Vulnerability

If you discover a security vulnerability in `roles-skills`, a `SKILL.md` playbook, or the build pipeline:

1. **Do not** open a public GitHub issue containing exploit details.
2. Report it privately using GitHub Security Advisories at `https://github.com/haardikmiglani/role-based-agent-skills/security/advisories/new`.
3. Include reproduction steps, affected version/file, and impact assessment.

We aim to acknowledge reports within 48 hours and release a patched version as quickly as possible.
