import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { CLI_VERSION } from './meta.mjs';
import {
  AGENT_MAP,
  VALID_AGENT_IDS,
  findExistingSkillDirs,
  getSkillInstallPath,
  resolveTargetAgents,
  skillsDirFor,
} from './agents.mjs';
import { runAudit } from './audit.mjs';
import { loadRegistryAndRoles, loadSkillMarkdown } from './registry.mjs';
import { parseSkillMarkdown } from './skill-parser.mjs';

export { CLI_VERSION };

export const HELP_TEXT = `roles-skills v${CLI_VERSION} — Role-Based AI Agent Skills CLI

Usage:
  roles-skills install --role <role-slug> [--all] [--agent <list>] [--global] [--dry-run] [--registry <dir>]
  roles-skills install <skill-slug...> [--agent <list>] [--global] [--dry-run] [--registry <dir>]
  roles-skills list [--role <role-slug>] [--roles] [--json] [--registry <dir>]
  roles-skills update [--agent <list>] [--global] [--dry-run] [--registry <dir>]
  roles-skills audit [dir] [--max-tokens <n>] [--agent <list>] [--global] [--json]

Options:
  --role <slug>        Target role slug (e.g., cto, sales-ae, accountant)
  --roles              List all available business roles
  --all                Install all skills mapped to --role (default installs starter_pack)
  --agent <list>       Comma-separated targets: claude,cursor,gemini,codex,windsurf,all
  -g, --global         Use your personal skill folders, so the skills work in every project
  --dry-run            Preview planned file writes and token totals without modifying disk
  --registry <dir>     Load registry.json, roles.json & skills/ from a local directory
  --max-tokens <n>     Fail audit (exit 1) when total context tokens exceed <n>
  --json               Emit machine-readable JSON output (list, audit)
  -h, --help           Show this help message
  -v, --version        Print CLI version

Agent Directory Mapping:
  claude    -> .claude/skills/<slug>/SKILL.md
  cursor    -> .cursor/skills/<slug>/SKILL.md
  gemini    -> .gemini/skills/<slug>/SKILL.md
  codex     -> .agents/skills/<slug>/SKILL.md
  windsurf  -> .windsurf/skills/<slug>/SKILL.md
  With --global these are in your home folder. Windsurf uses .codeium/windsurf/skills there.

If you edited an installed skill, install and update save your copy as SKILL.md.bak first.
`;

/**
 * Parses CLI argv using Node's built-in util.parseArgs (zero dependencies).
 */
export function parseCliArgs(argv) {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    strict: true,
    options: {
      role: { type: 'string' },
      roles: { type: 'boolean', default: false },
      all: { type: 'boolean', default: false },
      agent: { type: 'string' },
      global: { type: 'boolean', short: 'g', default: false },
      'dry-run': { type: 'boolean', default: false },
      registry: { type: 'string' },
      'max-tokens': { type: 'string' },
      json: { type: 'boolean', default: false },
      help: { type: 'boolean', short: 'h', default: false },
      version: { type: 'boolean', short: 'v', default: false },
    },
  });

  let maxTokens = null;
  if (values['max-tokens'] !== undefined) {
    const parsed = Number(values['max-tokens']);
    if (!Number.isInteger(parsed) || parsed <= 0) {
      throw new Error(`Invalid --max-tokens value "${values['max-tokens']}". Expected a positive integer.`);
    }
    maxTokens = parsed;
  }

  const [command, ...rest] = positionals;
  return {
    command: command || null,
    args: rest,
    options: {
      role: values.role,
      roles: values.roles,
      all: values.all,
      agent: values.agent,
      global: values.global,
      dryRun: values['dry-run'],
      registry: values.registry ?? (existsSync(new URL('../registry.json', import.meta.url))
        ? fileURLToPath(new URL('..', import.meta.url))
        : undefined),
      maxTokens,
      json: values.json,
      help: values.help,
      version: values.version,
    },
  };
}

function padRight(str, width) {
  const s = String(str);
  return s.length >= width ? s : s + ' '.repeat(width - s.length);
}

function padLeft(str, width) {
  const s = String(str);
  return s.length >= width ? s : ' '.repeat(width - s.length) + s;
}

// Lexical containment alone cannot protect an install through a symlinked agent directory.
async function writeFileInside(cwd, file, content) {
  const parts = path.relative(cwd, file).split(path.sep)
  let dir = cwd
  for (const part of parts.slice(0, -1)) {
    dir = path.join(dir, part)
    try {
      await fs.mkdir(dir)
    } catch (error) {
      if (error.code !== 'EEXIST') throw error
      if (!(await fs.lstat(dir)).isDirectory()) throw new Error('Expected a local directory at ' + dir)
    }
  }
  // Rename a complete file into place so a link at that name cannot redirect the write.
  const stage = await fs.mkdtemp(path.join(dir, '.install-'))
  try {
    const staged = path.join(stage, path.basename(file))
    await fs.writeFile(staged, content, 'utf8')
    await fs.rename(staged, file)
  } finally {
    await fs.rm(stage, { recursive: true, force: true })
  }
}

const RECORD = '.roles-skills.json';
const digest = (text) => createHash('sha256').update(text).digest('hex');

async function readOptional(file) {
  try {
    return await fs.readFile(file, 'utf8');
  } catch {
    return null;
  }
}

/** The checksum of each file as it was installed, kept beside the skills to tell an edit from an old version. */
async function readRecord(skillsDir) {
  try {
    const record = JSON.parse(await fs.readFile(path.join(skillsDir, RECORD), 'utf8'));
    return record && typeof record === 'object' && !Array.isArray(record) ? record : {};
  } catch {
    return {};
  }
}

function bodyOf(markdown) {
  try {
    return parseSkillMarkdown(markdown).body;
  } catch {
    return markdown;
  }
}

/** True when replacing `current` would lose something the user wrote. */
function wasEdited(current, latest, recorded) {
  if (current === null || current === latest) return false;
  return recorded ? digest(current) !== recorded : bodyOf(current) !== bodyOf(latest);
}

/** Installs one skill and saves an edited copy first. Returns the path of that copy, if any. */
async function replaceSkill(cwd, file, latest) {
  const slug = path.basename(path.dirname(file));
  const skillsDir = path.dirname(path.dirname(file));
  const current = await readOptional(file);
  const record = await readRecord(skillsDir);
  const edited = wasEdited(current, latest, record[slug]);
  if (edited) await writeFileInside(cwd, `${file}.bak`, current);
  if (current !== latest) await writeFileInside(cwd, file, latest);
  if (record[slug] !== digest(latest)) {
    record[slug] = digest(latest);
    await writeFileInside(cwd, path.join(skillsDir, RECORD), `${JSON.stringify(record, null, 2)}\n`);
  }
  return edited ? `${file}.bak` : null;
}

async function handleInstall(args, options, ctx) {
  const { cwd, writeOut, writeErr, fetchImpl } = ctx;
  const { registry, roles } = await loadRegistryAndRoles({
    registryPath: options.registry,
    cwd,
    fetchImpl,
  });

  const skillBySlug = new Map(registry.skills.map((s) => [s.slug, s]));
  const roleBySlug = new Map(roles.map((r) => [r.slug, r]));
  const targetSlugs = [];
  const seenSlugs = new Set();

  if (options.role) {
    const role = roleBySlug.get(options.role);
    if (!role) {
      const available = roles.map((r) => r.slug).join(', ');
      writeErr(`Error: Unknown role "${options.role}".\nAvailable roles: ${available}\n`);
      return 1;
    }
    const roleRegistryEntry = registry.roles.find((r) => r.slug === role.slug);
    const chosen = options.all
      ? roleRegistryEntry?.skill_slugs || role.starter_pack
      : role.starter_pack;

    for (const slug of chosen) {
      if (!seenSlugs.has(slug)) {
        seenSlugs.add(slug);
        targetSlugs.push(slug);
      }
    }
  }

  for (const slug of args) {
    if (!seenSlugs.has(slug)) {
      seenSlugs.add(slug);
      targetSlugs.push(slug);
    }
  }

  if (targetSlugs.length === 0) {
    writeErr(
      'Error: Specify --role <role-slug> or one or more <skill-slug> arguments.\nRun "roles-skills --help" for usage.\n',
    );
    return 1;
  }

  const missingSlugs = targetSlugs.filter((slug) => !skillBySlug.has(slug));
  if (missingSlugs.length > 0) {
    writeErr(
      `Error: Unknown skill slug(s): ${missingSlugs.join(', ')}.\nRun "roles-skills list" to see available skills.\n`,
    );
    return 1;
  }

  const { agents, autoDetected, defaulted } = await resolveTargetAgents(cwd, options.agent, options.global);
  const selectedSkills = targetSlugs.map((slug) => skillBySlug.get(slug));
  const totalTokens = selectedSkills.reduce((sum, s) => sum + (s.token_count || 0), 0);

  if (defaulted) {
    writeOut(
      `Note: No existing agent directory detected in ${cwd}; defaulting to .claude/skills.\n` +
        `      Use --agent <list> to target specific agents (${VALID_AGENT_IDS.join(',')},all).\n\n`,
    );
  } else if (autoDetected) {
    writeOut(
      `Detected agent folder(s): ${agents.map((id) => skillsDirFor(AGENT_MAP.get(id), options.global)).join(', ')}\n\n`,
    );
  }

  const scopeLabel = options.role
    ? `role "${options.role}" (${options.all ? 'all mapped skills' : 'starter pack'})`
    : `${selectedSkills.length} skill(s)`;

  writeOut(
    `${options.dryRun ? '[dry-run] Would install' : 'Installing'} ${selectedSkills.length} skill(s) for ${scopeLabel} -> ${agents.join(', ')}\n`,
  );

  let filesWritten = 0;
  for (const skill of selectedSkills) {
    const markdown = options.dryRun
      ? null
      : await loadSkillMarkdown({
          skill,
          registryPath: options.registry,
          cwd,
          fetchImpl,
        });

    for (const agentId of agents) {
      const destPath = getSkillInstallPath(cwd, agentId, skill.slug, options.global);
      const relPath = path.relative(cwd, destPath);
      const saved = options.dryRun ? null : await replaceSkill(cwd, destPath, markdown);
      filesWritten += 1;
      writeOut(
        `  ${options.dryRun ? '~' : '+'} ${relPath}  (${skill.token_count} tokens · ${skill.risk_level})\n`,
      );
      if (saved) writeOut(`    Your edited copy is in ${path.relative(cwd, saved)}\n`);
    }
  }

  writeOut(
    `\n${options.dryRun ? 'Dry-run summary' : 'Done'}: ${selectedSkills.length} skill(s), ${filesWritten} file(s), ~${totalTokens} context tokens per agent.\n`,
  );
  return 0;
}

async function handleList(options, ctx) {
  const { cwd, writeOut, writeErr, fetchImpl } = ctx;
  const { registry, roles } = await loadRegistryAndRoles({
    registryPath: options.registry,
    cwd,
    fetchImpl,
  });

  if (options.roles) {
    const regRoleMap = new Map(registry.roles.map((r) => [r.slug, r]));
    const rows = roles.map((r) => ({
      slug: r.slug,
      name: r.name,
      short_title: r.short_title,
      department: r.department,
      starter_pack_count: r.starter_pack.length,
      skill_count: regRoleMap.get(r.slug)?.skill_count ?? r.starter_pack.length,
    }));

    if (options.json) {
      writeOut(`${JSON.stringify(rows, null, 2)}\n`);
      return 0;
    }

    writeOut(`Available Roles (${rows.length}):\n\n`);
    writeOut(
      `  ${padRight('ROLE SLUG', 24)} ${padRight('DEPARTMENT', 18)} ${padLeft('STARTER', 7)} ${padLeft('ALL', 5)}  NAME\n`,
    );
    writeOut(`  ${'-'.repeat(76)}\n`);
    for (const row of rows) {
      writeOut(
        `  ${padRight(row.slug, 24)} ${padRight(row.department, 18)} ${padLeft(row.starter_pack_count, 7)} ${padLeft(row.skill_count, 5)}  ${row.name}\n`,
      );
    }
    return 0;
  }

  let skills = registry.skills;
  let heading = `Available Skills (${skills.length})`;

  if (options.role) {
    const role = roles.find((r) => r.slug === options.role);
    if (!role) {
      writeErr(
        `Error: Unknown role "${options.role}". Run "roles-skills list --roles" to see valid role slugs.\n`,
      );
      return 1;
    }
    const starterSet = new Set(role.starter_pack);
    skills = registry.skills
      .filter((s) => s.roles.includes(role.slug))
      .sort((a, b) => {
        const aStar = starterSet.has(a.slug) ? 0 : 1;
        const bStar = starterSet.has(b.slug) ? 0 : 1;
        if (aStar !== bStar) return aStar - bStar;
        return a.slug.localeCompare(b.slug);
      });
    heading = `Skills for ${role.name} (${role.slug}) — ${skills.length} skill(s)`;
  }

  if (options.json) {
    const payload = skills.map((s) => ({
      slug: s.slug,
      name: s.name,
      primary_role: s.primary_role,
      roles: s.roles,
      token_count: s.token_count,
      risk_level: s.risk_level,
      source_type: s.source_type,
    }));
    writeOut(`${JSON.stringify(payload, null, 2)}\n`);
    return 0;
  }

  writeOut(`${heading}:\n\n`);
  writeOut(
    `  ${padRight('SKILL SLUG', 34)} ${padLeft('TOKENS', 7)}  ${padRight('RISK', 13)} NAME\n`,
  );
  writeOut(`  ${'-'.repeat(84)}\n`);
  for (const s of skills) {
    writeOut(
      `  ${padRight(s.slug, 34)} ${padLeft(`${s.token_count}t`, 7)}  ${padRight(s.risk_level, 13)} ${s.name}\n`,
    );
  }
  return 0;
}

async function handleUpdate(options, ctx) {
  const { cwd, writeOut, fetchImpl } = ctx;
  const skillDirs = await findExistingSkillDirs(cwd, options.agent, options.global);

  if (skillDirs.length === 0) {
    writeOut(
      `No existing agent skill folders found in ${cwd}.\n` +
        `Install skills first with: roles-skills install --role <role-slug>\n`,
    );
    return 0;
  }

  const { registry } = await loadRegistryAndRoles({
    registryPath: options.registry,
    cwd,
    fetchImpl,
  });
  const skillBySlug = new Map(registry.skills.map((s) => [s.slug, s]));
  const contentCache = new Map();

  let updatedCount = 0;
  let unchangedCount = 0;
  let customSkipped = 0;

  for (const { agent, dir } of skillDirs) {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    entries.sort((a, b) => a.name.localeCompare(b.name));

    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const skillFile = path.join(dir, entry.name, 'SKILL.md');
      let existingContent;
      try {
        existingContent = await fs.readFile(skillFile, 'utf8');
      } catch {
        continue;
      }

      const skill = skillBySlug.get(entry.name);
      if (!skill) {
        customSkipped += 1;
        continue;
      }

      let latestContent = contentCache.get(skill.slug);
      if (latestContent === undefined) {
        latestContent = await loadSkillMarkdown({
          skill,
          registryPath: options.registry,
          cwd,
          fetchImpl,
        });
        contentCache.set(skill.slug, latestContent);
      }

      const relPath = path.relative(cwd, skillFile);
      if (existingContent === latestContent) {
        unchangedCount += 1;
        writeOut(`  = ${relPath} (up to date)\n`);
      } else {
        const saved = options.dryRun ? null : await replaceSkill(cwd, skillFile, latestContent);
        updatedCount += 1;
        writeOut(
          `  ${options.dryRun ? '~' : '↑'} ${relPath} (${options.dryRun ? 'would update' : 'updated'} · ${agent.id})\n`,
        );
        if (saved) writeOut(`    Your edited copy is in ${path.relative(cwd, saved)}\n`);
      }
    }
  }

  writeOut(
    `\nUpdate summary: ${updatedCount} updated, ${unchangedCount} up to date` +
      `${customSkipped > 0 ? `, ${customSkipped} local/unregistered skipped` : ''}.\n`,
  );
  return 0;
}

async function handleAudit(args, options, ctx) {
  const { cwd, writeOut } = ctx;
  const targetDir = args[0] || null;
  const report = await runAudit({
    dir: targetDir,
    cwd,
    maxTokens: options.maxTokens,
    agentArg: options.agent,
    isGlobal: options.global,
  });

  if (options.json) {
    writeOut(`${JSON.stringify(report, null, 2)}\n`);
    return report.ok ? 0 : 1;
  }

  if (report.total_files === 0) {
    writeOut(
      targetDir
        ? `No SKILL.md files found in "${targetDir}".\n`
        : `No installed agent SKILL.md files found in ${cwd}.\nPass a directory (e.g., "roles-skills audit skills") or install skills first.\n`,
    );
    return 0;
  }

  writeOut(
    `Audited ${report.total_files} SKILL.md file(s) in ${report.scanned_dirs.join(', ')}:\n\n`,
  );
  writeOut(
    `  ${padRight('STATUS', 6)} ${padRight('SLUG', 34)} ${padLeft('TOKENS', 7)}  ${padRight('RISK', 13)} FILE\n`,
  );
  writeOut(`  ${'-'.repeat(92)}\n`);

  for (const item of report.files) {
    const badge = item.ok ? 'PASS' : 'FAIL';
    writeOut(
      `  ${padRight(badge, 6)} ${padRight(item.slug, 34)} ${padLeft(`${item.token_count}t`, 7)}  ${padRight(item.risk_level, 13)} ${item.file}\n`,
    );
    for (const err of item.errors) {
      writeOut(`         ERROR: ${err}\n`);
    }
    for (const warn of item.warnings) {
      writeOut(`         WARN:  ${warn}\n`);
    }
  }

  const budgetNote =
    report.max_tokens !== null
      ? ` / ${report.max_tokens} max (${report.budget_exceeded ? 'EXCEEDED' : 'OK'})`
      : '';

  writeOut(
    `\nSummary: ${report.total_files} skill(s) · ${report.total_tokens} total tokens${budgetNote} · ${report.error_count} error(s) · ${report.warning_count} warning(s)\n`,
  );

  if (report.budget_exceeded) {
    writeOut(
      `ERROR: Total context token budget exceeded (${report.total_tokens} > ${report.max_tokens}).\n`,
    );
  }

  return report.ok ? 0 : 1;
}

/**
 * Main CLI runner. Returns numeric process exit code (0 on success, 1 on failure).
 */
export async function runCli(
  argv,
  {
    cwd = process.cwd(),
    stdout = process.stdout,
    stderr = process.stderr,
    fetchImpl = globalThis.fetch,
    home = os.homedir(),
  } = {},
) {
  const writeOut = (text) => stdout.write(text);
  const writeErr = (text) => stderr.write(text);
  const ctx = { cwd, writeOut, writeErr, fetchImpl };

  let parsed;
  try {
    parsed = parseCliArgs(argv);
  } catch (err) {
    writeErr(`Error: ${err.message}\nRun "roles-skills --help" for usage.\n`);
    return 1;
  }

  const { command, args, options } = parsed;
  if (options.global) {
    // A --registry path is still relative to where the command was typed.
    if (options.registry) options.registry = path.resolve(cwd, options.registry);
    if (args[0] && command === 'audit') args[0] = path.resolve(cwd, args[0]);
    ctx.cwd = home;
  }

  if (options.version) {
    writeOut(`${CLI_VERSION}\n`);
    return 0;
  }

  if (options.help || !command || command === 'help') {
    writeOut(HELP_TEXT);
    return 0;
  }

  try {
    switch (command) {
      case 'install':
        return await handleInstall(args, options, ctx);
      case 'list':
        return await handleList(options, ctx);
      case 'update':
        return await handleUpdate(options, ctx);
      case 'audit':
        return await handleAudit(args, options, ctx);
      default:
        writeErr(`Error: Unknown command "${command}".\nRun "roles-skills --help" for usage.\n`);
        return 1;
    }
  } catch (err) {
    writeErr(`Error: ${err.message}\n`);
    return 1;
  }
}
