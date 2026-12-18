import fs from 'node:fs/promises';
import path from 'node:path';
import { CLI_VERSION } from './meta.mjs';
import { SLUG_REGEX } from './skill-parser.mjs';

export const REPO_SLUG = 'haardikmiglani/role-based-agent-skills';
export const DEFAULT_RAW_BASE = `https://raw.githubusercontent.com/${REPO_SLUG}/main`;
const TRUSTED_RAW_ORIGIN = 'https://raw.githubusercontent.com';
const TRUSTED_RAW_PATH_PREFIX = `/${REPO_SLUG}/`;
const REQUEST_TIMEOUT_MS = 15_000;

/**
 * Ensures remote fetches only ever target the official GitHub raw repository over HTTPS.
 */
export function assertTrustedRegistryUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error(`Invalid registry URL: "${rawUrl}"`);
  }

  if (parsed.origin !== TRUSTED_RAW_ORIGIN || !parsed.pathname.startsWith(TRUSTED_RAW_PATH_PREFIX)) {
    throw new Error(
      `Blocked untrusted registry URL "${rawUrl}". Only ${TRUSTED_RAW_ORIGIN}${TRUSTED_RAW_PATH_PREFIX}* is permitted.`,
    );
  }

  if (parsed.pathname.includes('..')) {
    throw new Error(`Blocked path traversal in registry URL: "${rawUrl}"`);
  }

  return parsed;
}

function buildFetchOptions() {
  const options = {
    headers: { 'User-Agent': `roles-skills-cli/${CLI_VERSION}` },
    redirect: 'error',
  };
  if (typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function') {
    options.signal = AbortSignal.timeout(REQUEST_TIMEOUT_MS);
  }
  return options;
}

async function fetchJson(url, fetchImpl) {
  const safeUrl = assertTrustedRegistryUrl(url).href;
  const res = await fetchImpl(safeUrl, buildFetchOptions());
  if (!res.ok) {
    throw new Error(`Failed to fetch ${safeUrl} (HTTP ${res.status} ${res.statusText})`);
  }
  return res.json();
}

async function fetchText(url, fetchImpl) {
  const safeUrl = assertTrustedRegistryUrl(url).href;
  const res = await fetchImpl(safeUrl, buildFetchOptions());
  if (!res.ok) {
    throw new Error(`Failed to fetch ${safeUrl} (HTTP ${res.status} ${res.statusText})`);
  }
  return res.text();
}

/**
 * Loads registry.json and roles.json either from a local directory (--registry)
 * or from raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/.
 */
export async function loadRegistryAndRoles({
  registryPath,
  cwd = process.cwd(),
  fetchImpl = globalThis.fetch,
} = {}) {
  if (registryPath) {
    const resolvedBase = path.resolve(cwd, registryPath);
    const [registryRaw, rolesRaw] = await Promise.all([
      fs.readFile(path.join(resolvedBase, 'registry.json'), 'utf8'),
      fs.readFile(path.join(resolvedBase, 'roles.json'), 'utf8'),
    ]);
    return {
      source: resolvedBase,
      registry: JSON.parse(registryRaw),
      roles: JSON.parse(rolesRaw),
    };
  }

  const [registry, roles] = await Promise.all([
    fetchJson(`${DEFAULT_RAW_BASE}/registry.json`, fetchImpl),
    fetchJson(`${DEFAULT_RAW_BASE}/roles.json`, fetchImpl),
  ]);

  return {
    source: DEFAULT_RAW_BASE,
    registry,
    roles,
  };
}

/**
 * Loads the raw SKILL.md content for a given skill record from local --registry or GitHub raw.
 */
export async function loadSkillMarkdown({
  skill,
  registryPath,
  cwd = process.cwd(),
  fetchImpl = globalThis.fetch,
}) {
  if (!skill || !SLUG_REGEX.test(skill.slug)) {
    throw new Error(`Invalid skill record or slug: "${skill?.slug}"`);
  }

  if (registryPath) {
    const resolvedBase = path.resolve(cwd, registryPath);
    const skillsRoot = path.resolve(resolvedBase, 'skills');
    const resolvedFile = path.resolve(skillsRoot, skill.slug, 'SKILL.md');
    if (!resolvedFile.startsWith(`${skillsRoot}${path.sep}`)) {
      throw new Error(`Blocked path traversal outside skills directory for "${skill.slug}".`);
    }
    return fs.readFile(resolvedFile, 'utf8');
  }

  const url = skill.raw_url || `${DEFAULT_RAW_BASE}/skills/${skill.slug}/SKILL.md`;
  return fetchText(url, fetchImpl);
}
