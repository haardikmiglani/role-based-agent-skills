# Role-based agent skills

57 reconstructed starter workflows for 25 roles. Each file uses the surviving directory metadata and credits its sources. These starters do not bundle third-party software. Review each file before installing.

[Browse the directory](https://www.haardik.in/tools/agent-skills)

With Node.js 18 or newer, preview an installation from this folder.

```sh
node bin/cli.mjs list --roles --registry .
node bin/cli.mjs install graphify --agent codex --registry . --dry-run
node bin/cli.mjs audit skills --max-tokens 30000
```

Remove `--dry-run` to install. The CLI is adapted from the MIT-licensed role-skills 1.0.2 package.

Use the bundled registry to avoid a separate network request for each skill.

```sh
npx https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/downloads/role-skills-1.0.4.tgz install graphify --agent codex --dry-run
```
