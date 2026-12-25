import fs from 'node:fs/promises';
import path from 'node:path';
import { SLUG_REGEX } from './skill-parser.mjs';

export const AGENT_CONFIGS = [
  { id: 'claude', label: 'Claude Code', rootDir: '.claude', skillsDir: '.claude/skills' },
  { id: 'cursor', label: 'Cursor', rootDir: '.cursor', skillsDir: '.cursor/skills' },
  { id: 'gemini', label: 'Gemini CLI', rootDir: '.gemini', skillsDir: '.gemini/skills' },
  { id: 'codex', label: 'OpenAI Codex', rootDir: '.agents', skillsDir: '.agents/skills' },
  {
    id: 'windsurf',
    label: 'Windsurf',
    rootDir: '.windsurf',
    skillsDir: '.windsurf/skills',
    globalRootDir: '.codeium/windsurf',
    globalSkillsDir: '.codeium/windsurf/skills',
  },
];

export const AGENT_MAP = new Map(AGENT_CONFIGS.map((cfg) => [cfg.id, cfg]));

/** The skills folder of an agent, relative to the project or, with --global, to the home folder. */
export function skillsDirFor(cfg, isGlobal = false) {
  return (isGlobal && cfg.globalSkillsDir) || cfg.skillsDir;
}

const AGENT_ALIASES = {
  claude: 'claude',
  'claude-code': 'claude',
  cursor: 'cursor',
  gemini: 'gemini',
  'gemini-cli': 'gemini',
  codex: 'codex',
  'openai-codex': 'codex',
  windsurf: 'windsurf',
};

export const VALID_AGENT_IDS = AGENT_CONFIGS.map((c) => c.id);

async function pathExists(targetPath) {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

/**
 * Parses a comma-separated --agent list (or "all") into canonical agent IDs.
 */
export function parseAgentList(agentArg) {
  const rawTokens = String(agentArg)
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);

  if (rawTokens.length === 0) {
    throw new Error(
      `Invalid --agent value. Valid options: ${VALID_AGENT_IDS.join(', ')}, all`,
    );
  }

  if (rawTokens.includes('all')) {
    return [...VALID_AGENT_IDS];
  }

  const resolved = [];
  const seen = new Set();
  for (const token of rawTokens) {
    const canonical = AGENT_ALIASES[token];
    if (!canonical) {
      throw new Error(
        `Unknown agent "${token}". Valid options: ${VALID_AGENT_IDS.join(', ')}, all`,
      );
    }
    if (!seen.has(canonical)) {
      seen.add(canonical);
      resolved.push(canonical);
    }
  }

  return resolved;
}

/**
 * Auto-detects existing agent directories in cwd.
 * Defaults to ["claude"] if none exist so installs work zero-config.
 */
export async function resolveTargetAgents(cwd, agentArg, isGlobal = false) {
  if (agentArg) {
    return {
      agents: parseAgentList(agentArg),
      autoDetected: false,
      defaulted: false,
    };
  }

  const detected = [];
  for (const cfg of AGENT_CONFIGS) {
    const rootDir = (isGlobal && cfg.globalRootDir) || cfg.rootDir;
    const hasRoot = await pathExists(path.join(cwd, rootDir));
    const hasSkills = hasRoot || (await pathExists(path.join(cwd, skillsDirFor(cfg, isGlobal))));
    if (hasSkills) {
      detected.push(cfg.id);
    }
  }

  if (detected.length > 0) {
    return {
      agents: detected,
      autoDetected: true,
      defaulted: false,
    };
  }

  return {
    agents: ['claude'],
    autoDetected: false,
    defaulted: true,
  };
}

/**
 * Returns existing agent skill directories in cwd (for update / audit).
 */
export async function findExistingSkillDirs(cwd, agentArg, isGlobal = false) {
  const candidateIds = agentArg ? parseAgentList(agentArg) : VALID_AGENT_IDS;
  const found = [];
  for (const id of candidateIds) {
    const cfg = AGENT_MAP.get(id);
    const fullDir = path.join(cwd, skillsDirFor(cfg, isGlobal));
    if (await pathExists(fullDir)) {
      found.push({ agent: cfg, dir: fullDir });
    }
  }
  return found;
}

/**
 * Safely computes <cwd>/<skillsDir>/<slug>/SKILL.md while rejecting path traversal.
 */
export function getSkillInstallPath(cwd, agentId, slug, isGlobal = false) {
  if (!SLUG_REGEX.test(slug)) {
    throw new Error(`Invalid skill slug "${slug}". Expected lowercase kebab-case.`);
  }
  const cfg = AGENT_MAP.get(agentId);
  if (!cfg) {
    throw new Error(`Unknown agent "${agentId}".`);
  }
  const skillsRoot = path.resolve(cwd, skillsDirFor(cfg, isGlobal));
  const destPath = path.resolve(skillsRoot, slug, 'SKILL.md');
  if (!destPath.startsWith(`${skillsRoot}${path.sep}`)) {
    throw new Error(`Blocked path traversal outside ${skillsDirFor(cfg, isGlobal)} for "${slug}".`);
  }
  return destPath;
}
