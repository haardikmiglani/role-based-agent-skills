import fs from 'node:fs/promises';
import path from 'node:path';
import { findExistingSkillDirs } from './agents.mjs';
import {
  ALLOWED_RISK_LEVELS,
  REQUIRED_SECTIONS,
  computeMetrics,
  parseSkillMarkdown,
} from './skill-parser.mjs';

const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', '.next', '.turbo']);

const SHELL_FENCE_REGEX = /```(?:bash|sh|zsh|shell|powershell|cmd)\b/i;
const SHELL_EXEC_PATTERNS = [
  /\brm\s+-[a-z]*r[a-z]*f/i,
  /\bsudo\s+/i,
  /\b(?:npx|npm\s+install|pnpm\s+add|yarn\s+add|pip\s+install|uv\s+tool\s+install)\b/i,
  /\b(?:chmod|chown)\s+/i,
  /\b(?:child_process|os\.system|subprocess\.(?:run|Popen|call))\b/,
  /\b(?:execSync|spawnSync|execFile)\s*\(/,
];
const NETWORK_EXEC_PATTERNS = [
  /\b(?:curl|wget)\s+/i,
  /\bfetch\s*\(\s*['"`]https?:\/\//i,
  /\b(?:axios\.(?:get|post|put|patch|delete)|http\.request|https\.request)\s*\(/i,
  /\b(?:POST|PUT|PATCH|DELETE)\s+https?:\/\//i,
];
const FILE_WRITE_PATTERNS = [
  /\b(?:fs\.writeFile|writeFileSync|fs\.rmSync|fs\.unlinkSync)\b/,
  /\bsed\s+-i\b/,
];

/**
 * Strips the ## Guardrails section before checking risk-tier mismatches so
 * negative prohibitions (e.g. "Never run curl or rm -rf") are not false-flagged.
 */
function stripGuardrailsSection(body) {
  return body.replace(/(?:^|\n)## Guardrails\b[\s\S]*?(?=\n##\s+|$)/i, '\n');
}

async function collectSkillFilesRecursive(dirPath, results) {
  const entries = await fs.readdir(dirPath, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      await collectSkillFilesRecursive(fullPath, results);
    } else if (entry.isFile() && entry.name === 'SKILL.md') {
      results.push(fullPath);
    }
  }
}

/**
 * Audits a single SKILL.md string for frontmatter schema, required sections,
 * token budget metrics, and risk_level mismatches.
 */
export function auditSkillContent(filePath, rawContent) {
  const errors = [];
  const warnings = [];
  let frontmatter = null;
  let body = rawContent;

  try {
    const parsed = parseSkillMarkdown(rawContent);
    frontmatter = parsed.frontmatter;
    body = parsed.body;
  } catch (err) {
    errors.push(`Frontmatter error: ${err.message}`);
  }

  const { token_count, word_count } = computeMetrics(body);

  // An ordinary skill from somewhere else has none of the directory's own fields, and needs none of them.
  const fromDirectory =
    !frontmatter || ['slug', 'primary_role', 'risk_level'].some((field) => frontmatter[field] !== undefined);

  if (frontmatter && !fromDirectory) {
    for (const field of ['name', 'description']) {
      if (!frontmatter[field]) errors.push(`Missing required frontmatter field "${field}".`);
    }
  } else if (frontmatter) {
    const requiredFields = ['name', 'slug', 'primary_role', 'roles', 'summary', 'risk_level'];
    for (const field of requiredFields) {
      const val = frontmatter[field];
      const missing =
        val === undefined ||
        val === null ||
        val === '' ||
        (Array.isArray(val) && val.length === 0);
      if (missing) {
        errors.push(`Missing required frontmatter field "${field}".`);
      }
    }

    const riskLevel =
      typeof frontmatter.risk_level === 'string'
        ? frontmatter.risk_level.trim().toLowerCase()
        : '';

    if (riskLevel && !ALLOWED_RISK_LEVELS.includes(riskLevel)) {
      errors.push(
        `Invalid risk_level "${frontmatter.risk_level}". Allowed: ${ALLOWED_RISK_LEVELS.join(', ')}.`,
      );
    }

    for (const section of REQUIRED_SECTIONS) {
      if (!body.includes(section)) {
        errors.push(`Missing required section "${section}".`);
      }
    }

    // Risk-mismatch analysis on actionable sections (excluding ## Guardrails)
    const activeBody = stripGuardrailsSection(body);
    const hasShellFence = SHELL_FENCE_REGEX.test(activeBody);
    const hasShellExec = SHELL_EXEC_PATTERNS.some((re) => re.test(activeBody));
    const hasNetworkExec = NETWORK_EXEC_PATTERNS.some((re) => re.test(activeBody));
    const hasFileWrite = FILE_WRITE_PATTERNS.some((re) => re.test(activeBody));

    if (riskLevel === 'read-only') {
      if (hasShellFence || hasShellExec) {
        errors.push(
          'Risk mismatch: skill is labeled "read-only" but contains shell execution instructions/commands.',
        );
      }
      if (hasNetworkExec) {
        errors.push(
          'Risk mismatch: skill is labeled "read-only" but contains curl/wget/HTTP network call patterns.',
        );
      }
      if (hasFileWrite) {
        errors.push(
          'Risk mismatch: skill is labeled "read-only" but contains file-write mutation commands.',
        );
      }
    } else if (riskLevel === 'file-write') {
      if (hasNetworkExec) {
        errors.push(
          'Risk mismatch: skill is labeled "file-write" but contains curl/wget/HTTP external network patterns.',
        );
      }
      if (hasShellExec) {
        warnings.push(
          'Risk warning: skill is labeled "file-write" but references shell execution commands; verify if "shell-exec" is more accurate.',
        );
      }
    }
  } else {
    for (const section of REQUIRED_SECTIONS) {
      if (!body.includes(section)) {
        errors.push(`Missing required section "${section}".`);
      }
    }
  }

  return {
    file: filePath,
    slug: frontmatter?.slug || path.basename(path.dirname(filePath)),
    name: frontmatter?.display_name || frontmatter?.name || '(unnamed skill)',
    risk_level: frontmatter?.risk_level || 'unknown',
    token_count,
    word_count,
    errors,
    warnings,
    ok: errors.length === 0,
  };
}

/**
 * Runs a full directory or agent-folder audit and enforces optional --max-tokens budget.
 */
export async function runAudit({ dir, cwd = process.cwd(), maxTokens = null, agentArg, isGlobal = false } = {}) {
  const scannedDirs = [];
  const discoveredFiles = [];

  if (dir) {
    const resolvedTarget = path.resolve(cwd, dir);
    let stat;
    try {
      stat = await fs.stat(resolvedTarget);
    } catch {
      throw new Error(`Audit target not found: ${dir}`);
    }

    if (stat.isFile()) {
      scannedDirs.push(path.dirname(resolvedTarget));
      discoveredFiles.push(resolvedTarget);
    } else {
      scannedDirs.push(resolvedTarget);
      await collectSkillFilesRecursive(resolvedTarget, discoveredFiles);
    }
  } else {
    const agentDirs = await findExistingSkillDirs(cwd, agentArg, isGlobal);
    for (const entry of agentDirs) {
      scannedDirs.push(entry.dir);
      await collectSkillFilesRecursive(entry.dir, discoveredFiles);
    }
  }

  const results = [];
  let totalTokens = 0;
  let errorCount = 0;
  let warningCount = 0;

  for (const filePath of discoveredFiles) {
    const raw = await fs.readFile(filePath, 'utf8');
    const relPath = path.relative(cwd, filePath) || filePath;
    const item = auditSkillContent(relPath, raw);
    results.push(item);
    totalTokens += item.token_count;
    errorCount += item.errors.length;
    warningCount += item.warnings.length;
  }

  const budgetExceeded =
    typeof maxTokens === 'number' && Number.isFinite(maxTokens) && totalTokens > maxTokens;

  if (budgetExceeded) {
    errorCount += 1;
  }

  return {
    ok: errorCount === 0,
    scanned_dirs: scannedDirs.map((d) => path.relative(cwd, d) || '.'),
    total_files: results.length,
    total_tokens: totalTokens,
    max_tokens: maxTokens,
    budget_exceeded: budgetExceeded,
    error_count: errorCount,
    warning_count: warningCount,
    files: results,
  };
}
