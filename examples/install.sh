#!/bin/sh
set -eu
root=$(cd "$(dirname "$0")/.." && pwd)
project=$(mktemp -d)
cd "$project"
node "$root/packages/cli/bin/cli.mjs" install api-contract-migration-guard --agent all --registry "$root"
head -3 .agents/skills/api-contract-migration-guard/SKILL.md
printf 'Installed in %s\n' "$project"
