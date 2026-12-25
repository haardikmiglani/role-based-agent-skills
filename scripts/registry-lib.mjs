/**
 * Pure parsing, validation, and artifact generation utilities for Business Agent Skills.
 * Zero external dependencies — runs cleanly on Node.js 20+ ESM.
 */

export const REPO_SLUG = 'haardikmiglani/role-based-agent-skills';
export const DEFAULT_BRANCH = 'main';
export const WEBSITE_BASE_URL = 'https://www.haardik.in/tools/agent-skills';
export const SCHEMA_VERSION = '1.0.0';

export const ALLOWED_AGENTS = [
  'claude-code',
  'cursor',
  'gemini-cli',
  'codex',
  'windsurf',
];

export const ALLOWED_RISK_LEVELS = [
  'read-only',
  'file-write',
  'shell-exec',
  'external-api',
];

export const ALLOWED_SOURCE_TYPES = [
  'curated-upstream',
  'official-vendor',
  'role-native',
];

export const REQUIRED_SECTIONS = [
  '## Purpose',
  '## When to Use',
  '## Instructions',
  '## Guardrails',
  '## Example Prompt',
];

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const UPSTREAM_REPO_REGEX = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;

/**
 * Parses a YAML scalar or inline JSON-style array string.
 */
function parseYamlScalar(raw) {
  const value = raw.trim();
  if (value === '') return '';
  if (value === 'true') return true;
  if (value === 'false') return false;
  if (value === 'null') return null;

  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1).replace(/\\"/g, '"').replace(/\\'/g, "'");
  }

  if (value.startsWith('[') && value.endsWith(']')) {
    const inner = value.slice(1, -1).trim();
    if (!inner) return [];
    const items = [];
    let current = '';
    let inQuote = null;
    for (let i = 0; i < inner.length; i += 1) {
      const ch = inner[i];
      if (inQuote) {
        if (ch === inQuote && inner[i - 1] !== '\\') {
          inQuote = null;
        }
        current += ch;
      } else if (ch === '"' || ch === "'") {
        inQuote = ch;
        current += ch;
      } else if (ch === ',') {
        items.push(parseYamlScalar(current));
        current = '';
      } else {
        current += ch;
      }
    }
    if (current.trim().length > 0) {
      items.push(parseYamlScalar(current));
    }
    return items;
  }

  if (/^-?\d+(\.\d+)?$/.test(value)) {
    return Number(value);
  }

  return value;
}

/**
 * Splits a SKILL.md document into parsed YAML frontmatter and trimmed Markdown body.
 */
export function parseSkillMarkdown(rawContent) {
  const normalized = rawContent.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    throw new Error('Missing or malformed YAML frontmatter delimiters (---).');
  }

  const yamlBlock = match[1];
  const body = match[2].trim();
  const data = {};
  const lines = yamlBlock.split('\n');

  let currentKey = null;
  let currentMode = null; // 'array' | 'object'

  for (let idx = 0; idx < lines.length; idx += 1) {
    const line = lines[idx];
    if (!line.trim() || line.trim().startsWith('#')) {
      continue;
    }

    const indent = line.search(/\S/);
    const trimmed = line.trim();

    if (indent === 0) {
      currentMode = null;
      const colonIdx = trimmed.indexOf(':');
      if (colonIdx === -1) {
        throw new Error(`Invalid frontmatter line ${idx + 1}: "${line}"`);
      }
      const key = trimmed.slice(0, colonIdx).trim();
      const rest = trimmed.slice(colonIdx + 1).trim();
      currentKey = key;

      if (rest === '') {
        // Peek next non-empty line to decide array vs nested object
        let nextLine = '';
        for (let j = idx + 1; j < lines.length; j += 1) {
          if (lines[j].trim() && !lines[j].trim().startsWith('#')) {
            nextLine = lines[j].trim();
            break;
          }
        }
        if (nextLine.startsWith('- ')) {
          data[key] = [];
          currentMode = 'array';
        } else {
          data[key] = {};
          currentMode = 'object';
        }
      } else {
        data[key] = parseYamlScalar(rest);
      }
    } else {
      if (!currentKey) {
        throw new Error(`Unexpected indented line ${idx + 1}: "${line}"`);
      }
      if (trimmed.startsWith('- ')) {
        if (!Array.isArray(data[currentKey])) {
          data[currentKey] = [];
        }
        currentMode = 'array';
        data[currentKey].push(parseYamlScalar(trimmed.slice(2)));
      } else {
        const colonIdx = trimmed.indexOf(':');
        if (colonIdx === -1) {
          throw new Error(`Invalid nested frontmatter line ${idx + 1}: "${line}"`);
        }
        const subKey = trimmed.slice(0, colonIdx).trim();
        const subVal = trimmed.slice(colonIdx + 1).trim();
        if (
          typeof data[currentKey] !== 'object' ||
          data[currentKey] === null ||
          Array.isArray(data[currentKey])
        ) {
          data[currentKey] = {};
        }
        currentMode = 'object';
        data[currentKey][subKey] = parseYamlScalar(subVal);
      }
    }
  }

  return { frontmatter: expandMetadata(data), body };
}

/** The top-level fields that claude.ai uploads and the Agent Skills specification accept. */
export const PORTABLE_FIELDS = ['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools'];

/** Top-level fields in a SKILL.md that belong under metadata. */
export function misplacedFields(rawContent) {
  const block = rawContent.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  return [...block.matchAll(/^([\w-]+):/gm)].map((match) => match[1]).filter((key) => !PORTABLE_FIELDS.includes(key));
}

const LIST_FIELDS = ['roles', 'agents', 'inputs', 'tags'];

/**
 * SKILL.md allows only a few top-level fields, so directory details are strings under `metadata`.
 * This turns them back into the lists and objects used by the registry. Files in the older layout,
 * with every detail at the top level, are returned as they are.
 */
export function expandMetadata(frontmatter) {
  const { metadata, ...fields } = frontmatter;
  if (!metadata || typeof metadata !== 'object' || Array.isArray(metadata) || !metadata.primary_role) {
    return frontmatter;
  }
  const { creator_name, creator_github, creator_x, source_url, use_cases, ...rest } = metadata;
  const split = (value, separator) => String(value).split(separator).map((item) => item.trim()).filter(Boolean);
  for (const field of LIST_FIELDS) {
    if (rest[field] !== undefined) rest[field] = split(rest[field], ',');
  }
  return {
    ...fields,
    slug: fields.name,
    ...rest,
    ...(use_cases !== undefined ? { use_cases: split(use_cases, ' | ') } : {}),
    creator: {
      ...(creator_name !== undefined ? { name: creator_name } : {}),
      ...(creator_github !== undefined ? { github: creator_github } : {}),
      ...(creator_x !== undefined ? { x: creator_x } : {}),
      ...(source_url !== undefined ? { source_url } : {}),
    },
  };
}

export function isValidIsoDate(dateStr) {
  if (typeof dateStr !== 'string' || !DATE_REGEX.test(dateStr)) {
    return false;
  }
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

export function computeMetrics(body) {
  const token_count = Math.ceil(body.length / 4);
  const words = body.trim() ? body.trim().split(/\s+/).length : 0;
  return { token_count, word_count: words };
}

/**
 * Validates departments, roles, and parsed skill entries.
 * Returns { errors: string[], warnings: string[] }.
 */
export function validateRepositoryData({ departments, roles, skills }) {
  const errors = [];
  const warnings = [];

  // 1. Validate departments
  if (!Array.isArray(departments) || departments.length === 0) {
    errors.push('departments.json must be a non-empty array.');
  }
  const deptSlugs = new Set();
  for (const dept of departments || []) {
    if (!dept.slug || !SLUG_REGEX.test(dept.slug)) {
      errors.push(`Department has invalid slug: "${dept.slug}"`);
    } else if (deptSlugs.has(dept.slug)) {
      errors.push(`Duplicate department slug: "${dept.slug}"`);
    } else {
      deptSlugs.add(dept.slug);
    }
    if (!dept.name || typeof dept.name !== 'string') {
      errors.push(`Department "${dept.slug}" is missing a valid name.`);
    }
    if (!dept.description || typeof dept.description !== 'string') {
      errors.push(`Department "${dept.slug}" is missing a valid description.`);
    }
    if (typeof dept.order !== 'number' || !Number.isFinite(dept.order)) {
      errors.push(`Department "${dept.slug}" must have a numeric order.`);
    }
  }

  // 2. Validate roles
  if (!Array.isArray(roles) || roles.length === 0) {
    errors.push('roles.json must be a non-empty array.');
  }
  const roleMap = new Map();
  for (const role of roles || []) {
    if (!role.slug || !SLUG_REGEX.test(role.slug)) {
      errors.push(`Role has invalid slug: "${role.slug}"`);
      continue;
    }
    if (roleMap.has(role.slug)) {
      errors.push(`Duplicate role slug: "${role.slug}"`);
      continue;
    }
    roleMap.set(role.slug, role);

    if (!deptSlugs.has(role.department)) {
      errors.push(
        `Role "${role.slug}" references unknown department "${role.department}".`,
      );
    }
    for (const field of ['name', 'short_title', 'description', 'seo_title', 'seo_description']) {
      if (!role[field] || typeof role[field] !== 'string') {
        errors.push(`Role "${role.slug}" is missing required field "${field}".`);
      }
    }
    if (typeof role.seo_description === 'string') {
      const len = role.seo_description.length;
      if (len < 140 || len > 155) {
        errors.push(
          `Role "${role.slug}" seo_description must be 140–155 chars (got ${len}).`,
        );
      }
    }
    if (
      !Array.isArray(role.starter_pack) ||
      role.starter_pack.length < 3 ||
      role.starter_pack.length > 5
    ) {
      errors.push(
        `Role "${role.slug}" starter_pack must contain 3–5 skill slugs.`,
      );
    }
  }

  // 3. Validate skills
  const skillMap = new Map();
  const roleSkillCounts = new Map();
  for (const slug of roleMap.keys()) {
    roleSkillCounts.set(slug, new Set());
  }

  for (const item of skills || []) {
    const label = `skills/${item.folder}/SKILL.md`;
    const fm = item.frontmatter || {};
    const body = item.body || '';

    if (!fm.name || typeof fm.name !== 'string') {
      errors.push(`${label}: missing required string field "name".`);
    }
    if (!fm.slug || typeof fm.slug !== 'string' || !SLUG_REGEX.test(fm.slug)) {
      errors.push(`${label}: invalid or missing kebab-case "slug".`);
    } else {
      if (fm.slug !== item.folder) {
        errors.push(
          `${label}: frontmatter slug "${fm.slug}" does not match folder name "${item.folder}".`,
        );
      }
      if (skillMap.has(fm.slug)) {
        errors.push(`${label}: duplicate skill slug "${fm.slug}".`);
      } else {
        skillMap.set(fm.slug, item);
      }
    }

    if (!fm.primary_role || !roleMap.has(fm.primary_role)) {
      errors.push(
        `${label}: primary_role "${fm.primary_role}" does not exist in roles.json.`,
      );
    }

    if (!Array.isArray(fm.roles) || fm.roles.length === 0) {
      errors.push(`${label}: "roles" must be a non-empty array.`);
    } else {
      const uniqueRoles = new Set(fm.roles);
      if (uniqueRoles.size !== fm.roles.length) {
        errors.push(`${label}: "roles" contains duplicate entries.`);
      }
      if (fm.primary_role && !uniqueRoles.has(fm.primary_role)) {
        errors.push(
          `${label}: primary_role "${fm.primary_role}" must also be included in "roles".`,
        );
      }
      for (const rSlug of fm.roles) {
        if (!roleMap.has(rSlug)) {
          errors.push(`${label}: unknown role "${rSlug}" in "roles".`);
        } else if (fm.slug) {
          roleSkillCounts.get(rSlug).add(fm.slug);
        }
      }
    }

    if (!fm.summary || typeof fm.summary !== 'string') {
      errors.push(`${label}: missing required "summary".`);
    } else if (fm.summary.length > 140) {
      errors.push(
        `${label}: summary exceeds 140 chars (${fm.summary.length} chars).`,
      );
    }

    if (
      !Array.isArray(fm.use_cases) ||
      fm.use_cases.length < 2 ||
      fm.use_cases.length > 3
    ) {
      errors.push(`${label}: "use_cases" must be an array of 2–3 scenarios.`);
    }

    if (!Array.isArray(fm.agents) || fm.agents.length === 0) {
      errors.push(`${label}: "agents" must be a non-empty array.`);
    } else {
      for (const agent of fm.agents) {
        if (!ALLOWED_AGENTS.includes(agent)) {
          errors.push(
            `${label}: invalid agent "${agent}". Allowed: ${ALLOWED_AGENTS.join(', ')}.`,
          );
        }
      }
    }

    if (!Array.isArray(fm.inputs) || fm.inputs.length === 0) {
      errors.push(`${label}: "inputs" must be a non-empty array.`);
    }

    if (!ALLOWED_RISK_LEVELS.includes(fm.risk_level)) {
      errors.push(
        `${label}: invalid risk_level "${fm.risk_level}". Allowed: ${ALLOWED_RISK_LEVELS.join(', ')}.`,
      );
    }

    if (!fm.creator || typeof fm.creator !== 'object') {
      errors.push(`${label}: missing required "creator" metadata object.`);
    } else {
      if (!fm.creator.name || typeof fm.creator.name !== 'string') {
        errors.push(`${label}: creator.name is required.`);
      }
      if (!fm.creator.github || typeof fm.creator.github !== 'string') {
        errors.push(`${label}: creator.github is required.`);
      } else if (fm.creator.github.startsWith('@')) {
        errors.push(`${label}: creator.github must not include a leading "@".`);
      }
      if (
        fm.creator.x !== undefined &&
        (typeof fm.creator.x !== 'string' || fm.creator.x.startsWith('@'))
      ) {
        errors.push(`${label}: creator.x must be a handle without "@".`);
      }
      if (
        !fm.creator.source_url ||
        typeof fm.creator.source_url !== 'string' ||
        !/^https?:\/\/.+/.test(fm.creator.source_url)
      ) {
        errors.push(`${label}: creator.source_url must be a valid http(s) URL.`);
      }
      if (
        String(fm.creator.github).includes('TODO-verify-creator') ||
        String(fm.creator.name).includes('TODO-verify-creator')
      ) {
        warnings.push(
          `${label}: creator marked with TODO-verify-creator (replace before public launch).`,
        );
      }
    }

    if (!Array.isArray(fm.tags) || fm.tags.length < 3 || fm.tags.length > 6) {
      errors.push(`${label}: "tags" must contain 3–6 keywords.`);
    }

    if (fm.source_type !== undefined && !ALLOWED_SOURCE_TYPES.includes(fm.source_type)) {
      errors.push(
        `${label}: invalid source_type "${fm.source_type}". Allowed: ${ALLOWED_SOURCE_TYPES.join(', ')}.`,
      );
    }

    const effectiveSourceType = fm.source_type || 'role-native';
    if (effectiveSourceType !== 'role-native') {
      if (
        !fm.upstream_repo ||
        typeof fm.upstream_repo !== 'string' ||
        !UPSTREAM_REPO_REGEX.test(fm.upstream_repo)
      ) {
        errors.push(
          `${label}: "upstream_repo" (owner/repo) is required when source_type is "${effectiveSourceType}".`,
        );
      }
    } else if (
      fm.upstream_repo !== undefined &&
      (typeof fm.upstream_repo !== 'string' || !UPSTREAM_REPO_REGEX.test(fm.upstream_repo))
    ) {
      errors.push(
        `${label}: "upstream_repo" must match "owner/repo" format (got "${fm.upstream_repo}").`,
      );
    }

    if (
      fm.install_cmd !== undefined &&
      (typeof fm.install_cmd !== 'string' || fm.install_cmd.trim().length === 0)
    ) {
      errors.push(`${label}: "install_cmd" must be a non-empty string if specified.`);
    }

    if (fm.highlights !== undefined) {
      if (typeof fm.highlights !== 'string' || fm.highlights.trim().length === 0) {
        errors.push(`${label}: "highlights" must be a non-empty string if specified.`);
      } else if (fm.highlights.length > 160) {
        errors.push(
          `${label}: "highlights" exceeds 160 chars (${fm.highlights.length} chars).`,
        );
      }
    }

    if (!isValidIsoDate(fm.updated_at)) {
      errors.push(
        `${label}: "updated_at" must be a valid YYYY-MM-DD calendar date (got "${fm.updated_at}").`,
      );
    }

    for (const heading of REQUIRED_SECTIONS) {
      if (!body.includes(heading)) {
        errors.push(`${label}: body is missing required section "${heading}".`);
      }
    }
  }

  // 4. Cross-check starter packs & role coverage
  for (const role of roles || []) {
    if (!roleMap.has(role.slug)) continue;
    const mapped = roleSkillCounts.get(role.slug) || new Set();
    if (mapped.size < 2) {
      errors.push(
        `Role "${role.slug}" has only ${mapped.size} mapped skill(s); minimum required is 2.`,
      );
    }
    if (Array.isArray(role.starter_pack)) {
      for (const spSlug of role.starter_pack) {
        if (!skillMap.has(spSlug)) {
          errors.push(
            `Role "${role.slug}" starter_pack references unknown skill "${spSlug}".`,
          );
        } else if (!mapped.has(spSlug)) {
          errors.push(
            `Role "${role.slug}" starter_pack skill "${spSlug}" does not list "${role.slug}" in its frontmatter roles.`,
          );
        }
      }
    }
  }

  return { errors, warnings };
}

/**
 * Builds the enriched registry.json object from validated inputs.
 */
export function buildRegistryPayload({
  departments,
  roles,
  skills,
  generatedAt = new Date().toISOString(),
  repo = REPO_SLUG,
  websiteBaseUrl = WEBSITE_BASE_URL,
}) {
  const sortedDepartments = [...departments].sort((a, b) => a.order - b.order);

  const enrichedSkills = [...skills]
    .sort((a, b) => a.frontmatter.slug.localeCompare(b.frontmatter.slug))
    .map(({ frontmatter, body }) => {
      const { token_count, word_count } = computeMetrics(body);
      const filePath = `skills/${frontmatter.slug}/SKILL.md`;
      const source_type = frontmatter.source_type || 'role-native';
      const upstream_repo = frontmatter.upstream_repo || undefined;
      return {
        name: frontmatter.display_name || frontmatter.name,
        slug: frontmatter.slug,
        source_type,
        ...(upstream_repo
          ? {
              upstream_repo,
              upstream_url: `https://github.com/${upstream_repo}`,
              stars_badge_url: `https://img.shields.io/github/stars/${upstream_repo}?style=flat-square&color=18181b&labelColor=f4f4f5&label=`,
            }
          : {}),
        ...(frontmatter.install_cmd ? { install_cmd: frontmatter.install_cmd } : {}),
        ...(frontmatter.highlights ? { highlights: frontmatter.highlights } : {}),
        primary_role: frontmatter.primary_role,
        roles: frontmatter.roles,
        summary: frontmatter.summary,
        use_cases: frontmatter.use_cases,
        agents: frontmatter.agents,
        inputs: frontmatter.inputs,
        risk_level: frontmatter.risk_level,
        creator: {
          name: frontmatter.creator.name,
          github: frontmatter.creator.github,
          ...(frontmatter.creator.x ? { x: frontmatter.creator.x } : {}),
          source_url: frontmatter.creator.source_url,
        },
        tags: frontmatter.tags,
        updated_at: frontmatter.updated_at,
        token_count,
        word_count,
        file_path: filePath,
        raw_url: `https://raw.githubusercontent.com/${repo}/${DEFAULT_BRANCH}/${filePath}`,
        github_url: `https://github.com/${repo}/blob/${DEFAULT_BRANCH}/${filePath}`,
        website_url: `${websiteBaseUrl}/skill/${frontmatter.slug}`,
      };
    });

  const enrichedRoles = roles.map((role) => {
    const mappedSkills = enrichedSkills
      .filter((s) => s.roles.includes(role.slug))
      .map((s) => s.slug);
    return {
      ...role,
      skill_count: mappedSkills.length,
      skill_slugs: mappedSkills,
      website_url: `${websiteBaseUrl}/role/${role.slug}`,
    };
  });

  const enrichedDepartments = sortedDepartments.map((dept) => {
    const deptRoles = enrichedRoles.filter((r) => r.department === dept.slug);
    const deptSkillSlugs = new Set();
    for (const r of deptRoles) {
      for (const s of r.skill_slugs) deptSkillSlugs.add(s);
    }
    return {
      ...dept,
      role_count: deptRoles.length,
      skill_count: deptSkillSlugs.size,
      role_slugs: deptRoles.map((r) => r.slug),
    };
  });

  // Deduplicated creators directory keyed by normalized github + name (so separate TODO placeholders stay visible)
  const creatorMap = new Map();
  for (const skill of enrichedSkills) {
    const isPlaceholder =
      skill.creator.github === 'TODO-verify-creator' ||
      skill.creator.name.includes('TODO-verify-creator');
    const key = isPlaceholder
      ? `placeholder:${skill.creator.name.toLowerCase()}`
      : skill.creator.github.toLowerCase();

    if (!creatorMap.has(key)) {
      creatorMap.set(key, {
        name: skill.creator.name,
        github: skill.creator.github,
        ...(skill.creator.x ? { x: skill.creator.x } : {}),
        source_url: skill.creator.source_url,
        skill_count: 0,
        skill_slugs: [],
        needs_verification: isPlaceholder,
      });
    }
    const entry = creatorMap.get(key);
    entry.skill_count += 1;
    entry.skill_slugs.push(skill.slug);
  }

  const creators = [...creatorMap.values()].sort(
    (a, b) => b.skill_count - a.skill_count || a.name.localeCompare(b.name),
  );

  const curatedUpstreamCount = enrichedSkills.filter(
    (s) => s.source_type === 'curated-upstream',
  ).length;
  const officialVendorCount = enrichedSkills.filter(
    (s) => s.source_type === 'official-vendor',
  ).length;
  const roleNativeCount = enrichedSkills.filter(
    (s) => s.source_type === 'role-native',
  ).length;

  return {
    schema_version: SCHEMA_VERSION,
    generated_at: generatedAt,
    repo,
    website_base_url: websiteBaseUrl,
    stats: {
      total_skills: enrichedSkills.length,
      curated_upstream_skills: curatedUpstreamCount,
      official_vendor_skills: officialVendorCount,
      role_native_skills: roleNativeCount,
      total_roles: enrichedRoles.length,
      total_departments: enrichedDepartments.length,
      total_creators: creators.length,
    },
    departments: enrichedDepartments,
    roles: enrichedRoles,
    creators,
    skills: enrichedSkills,
  };
}

/**
 * Generates sitemap-data.json consumed by haardikmiglani/haardik-site for SSG & XML sitemap generation.
 */
export function buildSitemapPayload(registry) {
  const base = registry.website_base_url;
  const latestSkillDate =
    registry.skills
      .map((s) => s.updated_at)
      .sort()
      .at(-1) || registry.generated_at.slice(0, 10);

  const urls = [
    {
      loc: base,
      type: 'index',
      lastmod: latestSkillDate,
      changefreq: 'weekly',
      priority: 1.0,
      title: 'Business Agent Skills — Role-Based AI Agent Skills Directory',
      description:
        'Open-source, token-audited AI Agent Skills mapped to every role in a company for Claude Code, Cursor, Gemini CLI, Codex, and Windsurf.',
    },
    ...registry.departments.map((dept) => ({
      loc: `${base}/department/${dept.slug}`,
      type: 'department',
      slug: dept.slug,
      lastmod: latestSkillDate,
      changefreq: 'weekly',
      priority: 0.85,
      title: `${dept.name} AI Agent Skills — Business Agent Skills`,
      description: dept.description,
    })),
    ...registry.roles.map((role) => ({
      loc: `${base}/role/${role.slug}`,
      type: 'role',
      slug: role.slug,
      department: role.department,
      lastmod: latestSkillDate,
      changefreq: 'weekly',
      priority: 0.9,
      title: role.seo_title,
      description: role.seo_description,
    })),
    ...registry.skills.map((skill) => ({
      loc: `${base}/skill/${skill.slug}`,
      type: 'skill',
      slug: skill.slug,
      primary_role: skill.primary_role,
      lastmod: skill.updated_at,
      changefreq: 'monthly',
      priority: 0.8,
      title: `${skill.name} — AI Agent Skill`,
      description: skill.summary,
    })),
  ];

  return {
    schema_version: registry.schema_version,
    generated_at: registry.generated_at,
    base_url: base,
    total_urls: urls.length,
    urls,
  };
}

const HALL_OF_FAME_PRIORITY = [
  'everything-claude-code',
  'agency-agents-org',
  'ui-ux-pro-max',
  'cloudflare-security-audit',
  'anthropic-xlsx-finance',
  'anthropic-pptx-boardroom',
  'anthropic-docx-redlines',
  'anthropic-pdf-workflows',
  'wshobson-multi-agent-plugins',
  'anthropic-sales-forecast',
  'anthropic-knowledge-legal-ops',
  'anthropic-knowledge-support-ops',
  'claude-code-templates',
  'alireza-exec-org-skills',
  'ponytail',
  'graphify',
  'gstack-ceo-office',
  'superpowers',
  'karpathy-coding-guidelines',
  'grill-me',
  'caveman',
  'impeccable-design',
  'humanizer',
  'marketingskills-cro',
  'huggingface-ml-skills',
  'remotion-social-video',
  'firecrawl-web-intel',
  'supabase-postgres-skills',
  'paid-media-mcp-audit',
  'vercel-react-best-practices',
  'playwright-e2e-automation',
  'obsidian-vault-ops',
  'trailofbits-security-audit',
];

/**
 * Renders the high-star upstream & official vendor table for docs/SKILLS.md.
 */
export function renderReadmeHallOfFame(registry) {
  const roleShortBySlug = new Map(registry.roles.map((r) => [r.slug, r.short_title]));
  const featured = registry.skills
    .filter((s) => s.source_type === 'curated-upstream' || s.source_type === 'official-vendor')
    .sort((a, b) => {
      const idxA = HALL_OF_FAME_PRIORITY.indexOf(a.slug);
      const idxB = HALL_OF_FAME_PRIORITY.indexOf(b.slug);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.name.localeCompare(b.name);
    });

  const lines = [
    '| Skill and project | Owner | Stars | What it does | Roles | Tokens |',
    '| :--- | :--- | :---: | :--- | :--- | :---: |',
  ];

  for (const s of featured) {
    const tag = s.source_type === 'official-vendor' ? 'Official' : 'Community';
    const repoLink = s.upstream_repo
      ? `[\`${s.upstream_repo}\`](${s.upstream_url})`
      : `[@${s.creator.github}](${s.creator.source_url})`;
    const ownerTag = `**${s.creator.name}**<br/>[@${s.creator.github}](https://github.com/${s.creator.github})`;
    const starBadge = s.upstream_repo
      ? `[![Stars](https://img.shields.io/github/stars/${s.upstream_repo}?style=flat-square&color=18181b&labelColor=f4f4f5&label=)](${s.upstream_url})`
      : '—';
    const why = (s.highlights || s.summary).replace(/\|/g, '\\|');
    const rolesText = s.roles
      .slice(0, 4)
      .map((r) => `\`${roleShortBySlug.get(r) || r}\``)
      .join(' ');
    const more = s.roles.length > 4 ? ` +${s.roles.length - 4}` : '';

    lines.push(
      `| **[${s.name}](skills/${s.slug}/SKILL.md)**<br/>${repoLink} · *${tag}* | ${ownerTag} | ${starBadge} | ${why} | ${rolesText}${more} | \`${s.token_count}t\` |`,
    );
  }

  return lines.join('\n');
}

/**
 * Renders the credited upstream owners & creators attribution table with clickable @handle tags.
 */
export function renderReadmeCreators(registry) {
  const skillBySlug = new Map(registry.skills.map((s) => [s.slug, s]));
  const orderedCreators = [...registry.creators].sort((a, b) => {
    const aIsMaintainer = a.github.toLowerCase() === 'haardikmiglani';
    const bIsMaintainer = b.github.toLowerCase() === 'haardikmiglani';
    if (aIsMaintainer !== bIsMaintainer) return aIsMaintainer ? 1 : -1;
    if (b.skill_count !== a.skill_count) return b.skill_count - a.skill_count;
    return a.name.localeCompare(b.name);
  });

  const lines = [
    '| Owner | Profiles | Projects | Skills here |',
    '| :--- | :--- | :--- | :--- |',
  ];

  for (const c of orderedCreators) {
    const creatorSkills = c.skill_slugs
      .map((slug) => skillBySlug.get(slug))
      .filter(Boolean);
    const uniqueRepos = [
      ...new Set(creatorSkills.map((s) => s.upstream_repo).filter(Boolean)),
    ];
    const repoCell =
      uniqueRepos.length > 0
        ? uniqueRepos
            .map((repo) => `[\`${repo}\`](https://github.com/${repo})`)
            .join('<br/>')
        : `[\`${registry.repo}\`](${c.source_url})`;

    const githubLink = `[@${c.github}](https://github.com/${c.github})`;
    const xLink = c.x ? ` · [X @${c.x}](https://x.com/${c.x})` : '';

    const skillsCell =
      creatorSkills.length <= 4
        ? creatorSkills
            .map((s) => `[${s.name}](skills/${s.slug}/SKILL.md)`)
            .join(' · ')
        : `${creatorSkills
            .slice(0, 3)
            .map((s) => `[${s.name}](skills/${s.slug}/SKILL.md)`)
            .join(' · ')} *+${creatorSkills.length - 3} more*`;

    lines.push(
      `| **${c.name}** | ${githubLink}${xLink} | ${repoCell} | ${skillsCell} |`,
    );
  }

  const taggedList = orderedCreators
    .map((c) => `[@${c.github}](https://github.com/${c.github})`)
    .join(' · ');

  lines.push('');
  lines.push(`**Credited Owners & Maintainers (${orderedCreators.length}):** ${taggedList}`);

  return lines.join('\n');
}

/** The anchor GitHub gives a heading. */
const headingAnchor = (text) => text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s/g, '-');

/** Renders the short department table injected between ROLE_INDEX markers in README.md. */
export function renderReadmeRoleIndex(registry) {
  return [
    '| Department | Roles | Skills |',
    '| :--- | :--- | :---: |',
    ...registry.departments.map((dept) => {
      const names = registry.roles.filter((r) => r.department === dept.slug).map((r) => r.name).join(', ');
      return `| [**${dept.name}**](docs/SKILLS.md#${headingAnchor(dept.name)}) | ${names} | ${dept.skill_count} |`;
    }),
  ].join('\n');
}

/** Renders docs/SKILLS.md, the full list of skills by role with sources and credits. */
export function renderSkillsPage(registry) {
  const { total_skills, total_roles, total_departments } = registry.stats;
  return `${[
    '<!-- Generated by scripts/build-registry.mjs. Edit skills/, roles.json or departments.json instead. -->',
    '',
    '# All skills by role',
    '',
    `${total_skills} skills for ${total_roles} roles in ${total_departments} departments. The number after a skill is its estimated token cost.`,
    '',
    '← Back to [README](../README.md)',
    '',
    '`★` adapted from a community project · `◆` adapted from a vendor’s own skills · unmarked skills were written for this repository',
    '',
    renderDepartments(registry),
    '',
    '## Upstream projects',
    '',
    renderReadmeHallOfFame(registry),
    '',
    '## Credits',
    '',
    renderReadmeCreators(registry),
  ].join('\n').replaceAll('](skills/', '](../skills/')}\n`;
}

function renderDepartments(registry) {
  const skillBySlug = new Map(registry.skills.map((s) => [s.slug, s]));
  const blocks = [];

  registry.departments.forEach((dept) => {
    const deptRoles = registry.roles.filter((r) => r.department === dept.slug);

    blocks.push(`## ${dept.name}`);
    blocks.push('');
    blocks.push(`${dept.description} [Browse on the web](${registry.website_base_url}/department/${dept.slug})`);
    blocks.push('');
    blocks.push('| Role | Skills | Included skills, starter pack first |');
    blocks.push('| :--- | :---: | :--- |');

    for (const role of deptRoles) {
      const orderedSlugs = [
        ...role.starter_pack,
        ...role.skill_slugs.filter((slug) => !role.starter_pack.includes(slug)),
      ];
      const skillLinks = orderedSlugs
        .map((slug) => {
          const s = skillBySlug.get(slug);
          if (!s) return slug;
          const marker =
            s.source_type === 'curated-upstream'
              ? '★ '
              : s.source_type === 'official-vendor'
                ? '◆ '
                : '';
          return `${marker}[${s.name}](skills/${s.slug}/SKILL.md) (\`${s.token_count}t\`)`;
        })
        .join(' · ');

      blocks.push(
        `| [**${role.name}**](${role.website_url}) | ${role.skill_count} | ${skillLinks} |`,
      );
    }

    blocks.push('');
  });

  return blocks.join('\n').trim();
}

/**
 * Replaces content strictly between <!-- ROLE_INDEX:START --> and <!-- ROLE_INDEX:END -->.
 */
export function injectReadmeRoleIndex(readmeContent, indexMarkdown) {
  const startMarker = '<!-- ROLE_INDEX:START -->';
  const endMarker = '<!-- ROLE_INDEX:END -->';
  const startIdx = readmeContent.indexOf(startMarker);
  const endIdx = readmeContent.indexOf(endMarker);

  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error(
      `README.md must contain both ${startMarker} and ${endMarker} markers in order.`,
    );
  }

  const before = readmeContent.slice(0, startIdx + startMarker.length);
  const after = readmeContent.slice(endIdx);
  return `${before}\n\n${indexMarkdown}\n\n${after}`;
}
