# Role-Based Agent Skills for AI Coding Agents

Use these repository commands and conventions when editing skills, registry metadata, generated indexes, install destinations or the roles-skills CLI package.

← Back to [README](README.md)

## Keep skill metadata portable

- Keep each skill's `name` identical to its directory slug; use `display_name` for its human title.
- Write a `description` that says when an agent should activate the skill and what it should return.
- Keep instructions useful across supported agent folders and avoid claiming integrations the skill does not implement.
- Review replaced skill files and generated registry changes before committing.

## Rebuild and verify

```sh
npm run validate
npm test
npm --prefix packages/cli test
npm run build:registry
```

The registry and site directory index are generated from `skills/`, `roles.json` and `departments.json`. Keep counts and public directory links in the README consistent with generated output.
