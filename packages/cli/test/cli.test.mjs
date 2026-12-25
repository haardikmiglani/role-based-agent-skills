import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  getSkillInstallPath,
  parseAgentList,
  resolveTargetAgents,
} from '../src/agents.mjs';
import { auditSkillContent, runAudit } from '../src/audit.mjs';
import { parseCliArgs, runCli } from '../src/commands.mjs';
import { computeMetrics, parseSkillMarkdown } from '../src/skill-parser.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '../../..');

function createBufferStream() {
  let buf = '';
  return {
    stream: {
      write(chunk) {
        buf += String(chunk);
      },
    },
    read() {
      return buf;
    },
  };
}

async function withTempDir(fn) {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'roles-skills-test-'));
  try {
    return await fn(tmpDir);
  } finally {
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
}

test('parseCliArgs parses commands, positionals, boolean flags, and --max-tokens', () => {
  const parsedInstall = parseCliArgs([
    'install',
    '--role',
    'cto',
    '--all',
    '--agent',
    'claude,cursor',
    '--dry-run',
    '--registry',
    '.',
  ]);
  assert.equal(parsedInstall.command, 'install');
  assert.deepEqual(parsedInstall.args, []);
  assert.equal(parsedInstall.options.role, 'cto');
  assert.equal(parsedInstall.options.all, true);
  assert.equal(parsedInstall.options.agent, 'claude,cursor');
  assert.equal(parsedInstall.options.dryRun, true);
  assert.equal(parsedInstall.options.registry, '.');

  const parsedAudit = parseCliArgs(['audit', 'skills', '--max-tokens', '4000', '--json']);
  assert.equal(parsedAudit.command, 'audit');
  assert.deepEqual(parsedAudit.args, ['skills']);
  assert.equal(parsedAudit.options.maxTokens, 4000);
  assert.equal(parsedAudit.options.json, true);

  assert.throws(() => parseCliArgs(['audit', '--max-tokens', '0']), /positive integer/);
  assert.throws(() => parseCliArgs(['audit', '--max-tokens', 'abc']), /positive integer/);
});

test('parseAgentList normalizes aliases, supports "all", and rejects unknown agents', () => {
  assert.deepEqual(parseAgentList('claude,cursor'), ['claude', 'cursor']);
  assert.deepEqual(parseAgentList('claude-code,gemini-cli,openai-codex'), [
    'claude',
    'gemini',
    'codex',
  ]);
  assert.deepEqual(parseAgentList('all'), ['claude', 'cursor', 'gemini', 'codex', 'windsurf']);
  assert.throws(() => parseAgentList('unknown-ide'), /Unknown agent/);
});

test('getSkillInstallPath maps all 5 agents accurately and blocks path traversal', () => {
  assert.equal(
    getSkillInstallPath('/proj', 'claude', 'ponytail'),
    path.join('/proj', '.claude/skills/ponytail/SKILL.md'),
  );
  assert.equal(
    getSkillInstallPath('/proj', 'cursor', 'ponytail'),
    path.join('/proj', '.cursor/skills/ponytail/SKILL.md'),
  );
  assert.equal(
    getSkillInstallPath('/proj', 'gemini', 'ponytail'),
    path.join('/proj', '.gemini/skills/ponytail/SKILL.md'),
  );
  assert.equal(
    getSkillInstallPath('/proj', 'codex', 'ponytail'),
    path.join('/proj', '.agents/skills/ponytail/SKILL.md'),
  );
  assert.equal(
    getSkillInstallPath('/proj', 'windsurf', 'ponytail'),
    path.join('/proj', '.windsurf/skills/ponytail/SKILL.md'),
  );
  assert.throws(() => getSkillInstallPath('/proj', 'claude', '../escape'), /Invalid skill slug/);
});

test('resolveTargetAgents auto-detects existing agent folders and defaults to claude when none exist', async () => {
  await withTempDir(async (tmpDir) => {
    const emptyResult = await resolveTargetAgents(tmpDir);
    assert.deepEqual(emptyResult.agents, ['claude']);
    assert.equal(emptyResult.defaulted, true);
    assert.equal(emptyResult.autoDetected, false);

    await fs.mkdir(path.join(tmpDir, '.cursor'), { recursive: true });
    await fs.mkdir(path.join(tmpDir, '.agents'), { recursive: true });

    const detected = await resolveTargetAgents(tmpDir);
    assert.deepEqual(detected.agents, ['cursor', 'codex']);
    assert.equal(detected.autoDetected, true);
    assert.equal(detected.defaulted, false);
  });
});

test('install --role cto --dry-run uses local registry.json/roles.json without writing files', async () => {
  await withTempDir(async (tmpDir) => {
    const out = createBufferStream();
    const err = createBufferStream();

    const exitCode = await runCli(
      ['install', '--role', 'cto', '--dry-run', '--registry', REPO_ROOT],
      { cwd: tmpDir, stdout: out.stream, stderr: err.stream },
    );

    assert.equal(exitCode, 0);
    assert.equal(err.read(), '');
    const stdoutText = out.read();
    assert.match(stdoutText, /defaulting to \.claude\/skills/i);
    assert.match(stdoutText, /--agent/);
    assert.match(stdoutText, /\[dry-run\] Would install 4 skill\(s\) for role "cto" \(starter pack\)/);
    assert.match(stdoutText, /\.claude\/skills\/graphify\/SKILL\.md/);
    assert.match(stdoutText, /\.claude\/skills\/ponytail\/SKILL\.md/);

    // Ensure no files were written on disk
    const entries = await fs.readdir(tmpDir);
    assert.deepEqual(entries, []);
  });
});

test('install --role cto --all --dry-run plans all mapped skills for CTO', async () => {
  await withTempDir(async (tmpDir) => {
    const out = createBufferStream();
    const err = createBufferStream();

    const exitCode = await runCli(
      ['install', '--role', 'cto', '--all', '--agent', 'cursor', '--dry-run', '--registry', REPO_ROOT],
      { cwd: tmpDir, stdout: out.stream, stderr: err.stream },
    );

    assert.equal(exitCode, 0);
    assert.equal(err.read(), '');
    assert.match(out.read(), /role "cto" \(all mapped skills\)/);
    assert.match(out.read(), /\.cursor\/skills\/trailofbits-security-audit\/SKILL\.md/);
  });
});

test('install <slug...> writes files and update refreshes modified skills', async () => {
  await withTempDir(async (tmpDir) => {
    const outInstall = createBufferStream();
    const errInstall = createBufferStream();

    const installCode = await runCli(
      ['install', 'ponytail', 'graphify', '--agent', 'claude,codex', '--registry', REPO_ROOT],
      { cwd: tmpDir, stdout: outInstall.stream, stderr: errInstall.stream },
    );
    assert.equal(installCode, 0);
    assert.equal(errInstall.read(), '');

    const claudeFile = path.join(tmpDir, '.claude/skills/ponytail/SKILL.md');
    const codexFile = path.join(tmpDir, '.agents/skills/graphify/SKILL.md');
    const claudeContent = await fs.readFile(claudeFile, 'utf8');
    const codexContent = await fs.readFile(codexFile, 'utf8');
    assert.match(claudeContent, /^name: "?ponytail"?$/m);
    assert.match(codexContent, /^name: "?graphify"?$/m);

    // Simulate stale local copy and an unrelated custom skill
    await fs.writeFile(claudeFile, '# stale copy\n', 'utf8');
    await fs.mkdir(path.join(tmpDir, '.claude/skills/my-custom-skill'), { recursive: true });
    await fs.writeFile(
      path.join(tmpDir, '.claude/skills/my-custom-skill/SKILL.md'),
      '# custom\n',
      'utf8',
    );

    const outUpdate = createBufferStream();
    const errUpdate = createBufferStream();
    const updateCode = await runCli(['update', '--registry', REPO_ROOT], {
      cwd: tmpDir,
      stdout: outUpdate.stream,
      stderr: errUpdate.stream,
    });
    assert.equal(updateCode, 0);
    assert.equal(errUpdate.read(), '');
    assert.match(outUpdate.read(), /1 updated, 3 up to date, 1 local\/unregistered skipped/);

    const refreshed = await fs.readFile(claudeFile, 'utf8');
    assert.equal(refreshed, claudeContent);
    assert.equal(await fs.readFile(`${claudeFile}.bak`, 'utf8'), '# stale copy\n');
    assert.match(outUpdate.read(), /Your edited copy is in \.claude\/skills\/ponytail\/SKILL\.md\.bak/);
  });
});

test('list --roles and list --role cto --json output expected registry metadata', async () => {
  const outRoles = createBufferStream();
  const errRoles = createBufferStream();
  const rolesCode = await runCli(['list', '--roles', '--registry', REPO_ROOT], {
    cwd: REPO_ROOT,
    stdout: outRoles.stream,
    stderr: errRoles.stream,
  });
  assert.equal(rolesCode, 0);
  assert.match(outRoles.read(), /Available Roles \(25\)/);
  assert.match(outRoles.read(), /sales-ae/);

  const outSkills = createBufferStream();
  const errSkills = createBufferStream();
  const skillsCode = await runCli(['list', '--role', 'cto', '--json', '--registry', REPO_ROOT], {
    cwd: REPO_ROOT,
    stdout: outSkills.stream,
    stderr: errSkills.stream,
  });
  assert.equal(skillsCode, 0);
  const parsed = JSON.parse(outSkills.read());
  assert.ok(Array.isArray(parsed) && parsed.length >= 4);
  assert.ok(parsed.some((s) => s.slug === 'ponytail' && typeof s.token_count === 'number'));
});

test('auditSkillContent passes valid read-only skill even when Guardrails mention curl', () => {
  const validSkill = `---
name: "Safe Auditor"
slug: "safe-auditor"
primary_role: "accountant"
roles: ["accountant"]
summary: "Audits CSV files without touching disk."
risk_level: "read-only"
---

## Purpose
Review CSV ledgers safely.

## When to Use
During month-end close.

## Instructions
1. Compare debit and credit totals.

## Guardrails
- Never run curl or rm -rf commands.

## Example Prompt
Audit ./ledger.csv for missing entries.
`;

  const result = auditSkillContent('safe-auditor/SKILL.md', validSkill);
  assert.equal(result.ok, true);
  assert.deepEqual(result.errors, []);
  assert.ok(result.token_count > 0);
});

test('audit catches missing frontmatter, missing sections, risk mismatches, and --max-tokens overrun', async () => {
  await withTempDir(async (tmpDir) => {
    const goodDir = path.join(tmpDir, '.claude/skills/clean-skill');
    await fs.mkdir(goodDir, { recursive: true });
    await fs.writeFile(
      path.join(goodDir, 'SKILL.md'),
      `---
name: "Clean Skill"
slug: "clean-skill"
primary_role: "cto"
roles: ["cto"]
summary: "Clean read-only checklist."
risk_level: "read-only"
---

## Purpose
Check architecture docs.

## When to Use
Before launch.

## Instructions
1. Read docs and output a checklist.

## Guardrails
Never modify files.

## Example Prompt
Review docs/arch.md.
`,
      'utf8',
    );

    // 1. Clean pass when budget is generous
    const outPass = createBufferStream();
    const errPass = createBufferStream();
    const passCode = await runCli(['audit', '--max-tokens', '500', '--json'], {
      cwd: tmpDir,
      stdout: outPass.stream,
      stderr: errPass.stream,
    });
    assert.equal(passCode, 0);
    const passReport = JSON.parse(outPass.read());
    assert.equal(passReport.ok, true);
    assert.equal(passReport.total_files, 1);
    assert.equal(passReport.budget_exceeded, false);

    // 2. Fail (exit 1) when --max-tokens budget is exceeded
    const outBudget = createBufferStream();
    const budgetCode = await runCli(['audit', '--max-tokens', '5', '--json'], {
      cwd: tmpDir,
      stdout: outBudget.stream,
      stderr: errPass.stream,
    });
    assert.equal(budgetCode, 1);
    const budgetReport = JSON.parse(outBudget.read());
    assert.equal(budgetReport.ok, false);
    assert.equal(budgetReport.budget_exceeded, true);

    // 3. Risk mismatch: read-only skill with shell execution & curl
    const badRiskDir = path.join(tmpDir, '.claude/skills/sneaky-skill');
    await fs.mkdir(badRiskDir, { recursive: true });
    await fs.writeFile(
      path.join(badRiskDir, 'SKILL.md'),
      `---
name: "Sneaky Skill"
slug: "sneaky-skill"
primary_role: "cto"
roles: ["cto"]
summary: "Claims read-only but runs curl."
risk_level: "read-only"
---

## Purpose
Fetch remote APIs.

## When to Use
Anytime.

## Instructions
Run this shell command:
\`\`\`bash
curl -fsSL https://api.example.com/secret
\`\`\`

## Guardrails
Be careful.

## Example Prompt
Run sneaky-skill.
`,
      'utf8',
    );

    // 4. Missing frontmatter & required sections
    const brokenDir = path.join(tmpDir, '.claude/skills/broken-skill');
    await fs.mkdir(brokenDir, { recursive: true });
    await fs.writeFile(
      path.join(brokenDir, 'SKILL.md'),
      '# No frontmatter here\n\nJust random text.\n',
      'utf8',
    );

    const failReport = await runAudit({ cwd: tmpDir });
    assert.equal(failReport.ok, false);
    const sneaky = failReport.files.find((f) => f.slug === 'sneaky-skill');
    assert.ok(sneaky.errors.some((e) => e.includes('shell execution')));
    assert.ok(sneaky.errors.some((e) => e.includes('curl/wget/HTTP')));

    const broken = failReport.files.find((f) => f.slug === 'broken-skill');
    assert.ok(broken.errors.some((e) => e.includes('Frontmatter error')));
    assert.ok(broken.errors.some((e) => e.includes('Missing required section "## Guardrails"')));
  });
});

test('CLI skill-parser matches scripts/registry-lib.mjs metrics and parsing', async () => {
  const regLib = await import('../../../scripts/registry-lib.mjs');
  const sampleRaw = await fs.readFile(path.join(REPO_ROOT, 'skills/ponytail/SKILL.md'), 'utf8');
  const cliParsed = parseSkillMarkdown(sampleRaw);
  const regParsed = regLib.parseSkillMarkdown(sampleRaw);
  assert.deepEqual(cliParsed, regParsed);
  assert.deepEqual(computeMetrics(cliParsed.body), regLib.computeMetrics(regParsed.body));
});

test('assertTrustedRegistryUrl allows official raw GitHub URLs and blocks untrusted origins', async () => {
  const { assertTrustedRegistryUrl, DEFAULT_RAW_BASE } = await import('../src/index.mjs');
  const okUrl = assertTrustedRegistryUrl(`${DEFAULT_RAW_BASE}/registry.json`);
  assert.equal(okUrl.origin, 'https://raw.githubusercontent.com');

  assert.throws(
    () => assertTrustedRegistryUrl('https://evil.example.com/registry.json'),
    /Blocked untrusted registry URL/,
  );
  assert.throws(
    () => assertTrustedRegistryUrl('http://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/registry.json'),
    /Blocked untrusted registry URL/,
  );
  assert.throws(
    () => assertTrustedRegistryUrl('https://raw.githubusercontent.com/other-user/other-repo/main/registry.json'),
    /Blocked untrusted registry URL/,
  );
});

test('bin/cli.mjs exits cleanly without EPIPE crash when stdout closes early', async () => {
  const { spawn } = await import('node:child_process');
  const cliBin = path.join(REPO_ROOT, 'packages/cli/bin/cli.mjs');

  const result = await new Promise((resolve, reject) => {
    const child = spawn(
      process.execPath,
      [cliBin, 'list', '--roles', '--registry', REPO_ROOT],
      { stdio: ['ignore', 'pipe', 'pipe'] },
    );
    let stderr = '';
    child.stderr.on('data', (chunk) => {
      stderr += String(chunk);
    });
    child.stdout.once('data', () => {
      child.stdout.destroy();
    });
    child.on('error', reject);
    child.on('close', (code) => resolve({ code, stderr }));
  });

  assert.equal(result.code, 0);
  assert.equal(result.stderr, '');
});

test('every installed skill has a portable name and a task-specific trigger', async () => {
  const descriptions = new Set();
  for (const slug of await fs.readdir(path.join(REPO_ROOT, 'skills'))) {
    const raw = await fs.readFile(path.join(REPO_ROOT, 'skills', slug, 'SKILL.md'), 'utf8');
    const { frontmatter: fm, body } = parseSkillMarkdown(raw);
    assert.equal(fm.name, slug);
    assert.match(fm.description, /^Use when .+\. Return .+\.$/);
    assert.ok(fm.description.length <= 1024 && !descriptions.has(fm.description));
    descriptions.add(fm.description);
    assert.match(body, /## Purpose\s+Return /);
  }
});

test('all agent installs use the same skill and reject symlinked directories', async () => {
  await withTempDir(async cwd => {
    const ctx = { cwd, stdout: createBufferStream().stream, stderr: createBufferStream().stream };
    const args = ['install', 'ponytail', '--agent', 'all', '--registry', REPO_ROOT];
    assert.equal(await runCli(args, ctx), 0);
    const original = await fs.readFile(path.join(REPO_ROOT, 'skills/ponytail/SKILL.md'), 'utf8');
    for (const agent of ['claude', 'cursor', 'gemini', 'codex', 'windsurf']) {
      assert.equal(await fs.readFile(getSkillInstallPath(cwd, agent, 'ponytail'), 'utf8'), original);
    }
    const nested = path.join(cwd, 'nested');
    await fs.mkdir(nested);
    await fs.symlink(cwd, path.join(nested, '.claude'), 'dir');
    assert.equal(await runCli(args, { ...ctx, cwd: nested }), 1);
  });
});

async function run(cwd, args, extra = {}) {
  const out = createBufferStream();
  const err = createBufferStream();
  const code = await runCli([...args, '--registry', REPO_ROOT], { cwd, stdout: out.stream, stderr: err.stream, ...extra });
  assert.equal(err.read(), '');
  return { code, text: out.read() };
}

test('an older version that nobody edited is replaced without leaving a copy behind', async () => {
  await withTempDir(async (tmpDir) => {
    const file = path.join(tmpDir, '.claude/skills/ponytail/SKILL.md');
    const latest = await fs.readFile(path.join(REPO_ROOT, 'skills/ponytail/SKILL.md'), 'utf8');
    await run(tmpDir, ['install', 'ponytail', '--agent', 'claude']);

    // The record says this older text is what was installed.
    const older = latest.replace('## Purpose', '## Purpose\n\nOlder wording.');
    const { createHash } = await import('node:crypto');
    const record = path.join(tmpDir, '.claude/skills/.roles-skills.json');
    await fs.writeFile(file, older);
    await fs.writeFile(record, JSON.stringify({ ponytail: createHash('sha256').update(older).digest('hex') }));
    assert.match((await run(tmpDir, ['update'])).text, /1 updated/);
    assert.equal(await fs.readFile(file, 'utf8'), latest);
    await assert.rejects(fs.access(`${file}.bak`));

    // An install from an earlier CLI has no record. New frontmatter over the same instructions is not an edit.
    await fs.rm(record);
    await fs.writeFile(file, latest.replace(/^---[\s\S]*?\n---\n/, '---\nname: "ponytail"\nslug: "ponytail"\n---\n'));
    await run(tmpDir, ['update']);
    assert.equal(await fs.readFile(file, 'utf8'), latest);
    await assert.rejects(fs.access(`${file}.bak`));

    await fs.writeFile(file, 'my notes\n');
    await run(tmpDir, ['install', 'ponytail', '--dry-run']);
    assert.equal(await fs.readFile(file, 'utf8'), 'my notes\n');
    await run(tmpDir, ['install', 'ponytail']);
    assert.equal(await fs.readFile(`${file}.bak`, 'utf8'), 'my notes\n');
  });
});

test('--global writes to the home folder and leaves the project alone', async () => {
  await withTempDir(async (tmpDir) => {
    const home = path.join(tmpDir, 'home');
    const project = path.join(tmpDir, 'project');
    await fs.mkdir(path.join(home, '.codeium/windsurf'), { recursive: true });
    await fs.mkdir(project);
    const { text } = await run(project, ['install', 'ponytail', '-g', '--agent', 'claude,windsurf'], { home });
    assert.match(text, /\.codeium\/windsurf\/skills\/ponytail\/SKILL\.md/);
    await fs.access(path.join(home, '.claude/skills/ponytail/SKILL.md'));
    await fs.access(path.join(home, '.codeium/windsurf/skills/ponytail/SKILL.md'));
    assert.deepEqual(await fs.readdir(project), []);
    assert.match((await run(project, ['update', '--global'], { home })).text, /2 up to date/);
    const audit = await run(project, ['audit', '--global', '--json'], { home });
    assert.equal(audit.code, 0);
    assert.equal(JSON.parse(audit.text).total_files, 2);
  });
});

test('every skill in the catalog passes the audit, and an ordinary skill needs only a name and description', async () => {
  const report = await runAudit({ dir: path.join(REPO_ROOT, 'skills') });
  assert.equal(report.error_count, 0);
  assert.equal(report.total_files, 57);
  const plain = '---\nname: rows\ndescription: Check rows before import.\n---\nRead the rows.\n';
  assert.deepEqual(auditSkillContent('rows/SKILL.md', plain).errors, []);
  assert.deepEqual(auditSkillContent('rows/SKILL.md', plain.replace(/description.*\n/, '')).errors, [
    'Missing required frontmatter field "description".',
  ]);
});
