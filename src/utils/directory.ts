import type {
  AgentId,
  RiskLevel,
  RoleRecord,
  SkillRecord,
  SkillSourceType,
} from '../types/registry';

export type SourceOriginFilter = 'all' | 'upstream' | 'role-native';

export interface SkillFilterCriteria {
  query: string;
  department: string | null;
  role: string | null;
  agent: AgentId | 'all';
  riskLevel: RiskLevel | 'all';
  sourceOrigin?: SourceOriginFilter;
}

export const SOURCE_LABELS: Record<SkillSourceType, string> = {
  'curated-upstream': 'Viral Upstream',
  'official-vendor': 'Official Vendor',
  'role-native': 'Role-Native',
};

export const AGENT_OPTIONS: Array<{
  id: AgentId;
  label: string;
  dirHint: string;
}> = [
  { id: 'claude-code', label: 'Claude Code', dirHint: '.claude/skills/' },
  { id: 'cursor', label: 'Cursor', dirHint: '.cursor/rules/' },
  { id: 'gemini-cli', label: 'Gemini CLI', dirHint: '.gemini/skills/' },
  { id: 'codex', label: 'Codex', dirHint: '.codex/skills/' },
  { id: 'windsurf', label: 'Windsurf', dirHint: '.windsurf/rules/' },
];

export const RISK_LABELS: Record<RiskLevel, { label: string; description: string }> = {
  'read-only': {
    label: 'Read-Only',
    description: 'Inspects files and produces analysis without modifying disk or executing commands.',
  },
  'file-write': {
    label: 'File-Write',
    description: 'Creates or updates Markdown specs, ADRs, runbooks, or test files in your workspace.',
  },
  'shell-exec': {
    label: 'Shell-Exec',
    description: 'May suggest or run local CLI validation commands; always requires confirmation.',
  },
  'external-api': {
    label: 'External-API',
    description: 'Supports read-only external API exports or live platform data checks.',
  },
};

export function filterSkills(
  skills: SkillRecord[],
  roles: RoleRecord[],
  criteria: SkillFilterCriteria,
): SkillRecord[] {
  const roleDeptMap = new Map(roles.map((r) => [r.slug, r.department]));
  const q = criteria.query.trim().toLowerCase();
  const origin = criteria.sourceOrigin ?? 'all';

  return skills.filter((skill) => {
    if (criteria.role && !skill.roles.includes(criteria.role)) {
      return false;
    }

    if (criteria.department) {
      const matchesDept = skill.roles.some(
        (rSlug) => roleDeptMap.get(rSlug) === criteria.department,
      );
      if (!matchesDept) return false;
    }

    if (criteria.agent !== 'all' && !skill.agents.includes(criteria.agent)) {
      return false;
    }

    if (criteria.riskLevel !== 'all' && skill.risk_level !== criteria.riskLevel) {
      return false;
    }

    if (origin === 'upstream' && skill.source_type === 'role-native') {
      return false;
    }

    if (origin === 'role-native' && skill.source_type !== 'role-native') {
      return false;
    }

    if (q) {
      const searchable = [
        skill.name,
        skill.slug,
        skill.summary,
        skill.highlights ?? '',
        skill.upstream_repo ?? '',
        skill.primary_role,
        ...skill.roles,
        ...skill.tags,
        ...skill.inputs,
        ...skill.use_cases,
        skill.creator.name,
        skill.creator.github,
      ]
        .join(' ')
        .toLowerCase();

      if (!searchable.includes(q)) {
        return false;
      }
    }

    return true;
  });
}

export function buildSingleSkillInstallCommand(
  skill: Pick<SkillRecord, 'slug' | 'raw_url'>,
  agent: AgentId,
): string {
  switch (agent) {
    case 'claude-code':
      return `mkdir -p .claude/skills/${skill.slug} && \\\ncurl -fsSL ${skill.raw_url} \\\n  -o .claude/skills/${skill.slug}/SKILL.md`;
    case 'cursor':
      return `mkdir -p .cursor/rules && \\\ncurl -fsSL ${skill.raw_url} \\\n  -o .cursor/rules/${skill.slug}.mdc`;
    case 'gemini-cli':
      return `mkdir -p .gemini/skills/${skill.slug} && \\\ncurl -fsSL ${skill.raw_url} \\\n  -o .gemini/skills/${skill.slug}/SKILL.md`;
    case 'codex':
      return `mkdir -p .codex/skills/${skill.slug} && \\\ncurl -fsSL ${skill.raw_url} \\\n  -o .codex/skills/${skill.slug}/SKILL.md`;
    case 'windsurf':
      return `mkdir -p .windsurf/rules && \\\ncurl -fsSL ${skill.raw_url} \\\n  -o .windsurf/rules/${skill.slug}.md`;
  }
}

export function buildRoleStarterPackCommand(
  role: Pick<RoleRecord, 'slug' | 'name' | 'starter_pack'>,
  repo: string,
  agent: AgentId,
): string {
  const slugs = role.starter_pack.join(' ');
  const baseRaw = `https://raw.githubusercontent.com/${repo}/main/skills`;

  if (agent === 'cursor') {
    return `# ${role.name} Starter Pack for Cursor\nmkdir -p .cursor/rules\nfor skill in ${slugs}; do\n  curl -fsSL "${baseRaw}/$skill/SKILL.md" -o ".cursor/rules/$skill.mdc"\ndone`;
  }

  if (agent === 'windsurf') {
    return `# ${role.name} Starter Pack for Windsurf\nmkdir -p .windsurf/rules\nfor skill in ${slugs}; do\n  curl -fsSL "${baseRaw}/$skill/SKILL.md" -o ".windsurf/rules/$skill.md"\ndone`;
  }

  const rootDir =
    agent === 'claude-code'
      ? '.claude/skills'
      : agent === 'gemini-cli'
        ? '.gemini/skills'
        : '.codex/skills';

  return `# ${role.name} Starter Pack for ${AGENT_OPTIONS.find((a) => a.id === agent)?.label ?? agent}\nfor skill in ${slugs}; do\n  mkdir -p "${rootDir}/$skill"\n  curl -fsSL "${baseRaw}/$skill/SKILL.md" -o "${rootDir}/$skill/SKILL.md"\ndone`;
}

export function buildFeaturedCreatorBadge(githubHandle?: string): string {
  const targetUrl =
    githubHandle && !githubHandle.includes('TODO-verify-creator')
      ? `https://www.haardik.in/tools/agent-skills?creator=${encodeURIComponent(githubHandle)}`
      : 'https://www.haardik.in/tools/agent-skills';
  return `<a href="${targetUrl}" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Featured%20Creator-Business%20Agent%20Skills-1d4ed8?style=flat-square&logo=github" alt="Featured Creator — Business Agent Skills" /></a>`;
}

export interface ParsedSkillSection {
  heading: string;
  content: string;
}

export function parseSkillBodySections(rawMarkdown: string): ParsedSkillSection[] {
  const normalized = rawMarkdown.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n[\s\S]*?\n---\n?([\s\S]*)$/);
  const body = (match ? match[1] : normalized).trim();

  const sections: ParsedSkillSection[] = [];
  const parts = body.split(/^##\s+/m).filter(Boolean);

  for (const part of parts) {
    const newlineIdx = part.indexOf('\n');
    if (newlineIdx === -1) {
      sections.push({ heading: part.trim(), content: '' });
    } else {
      sections.push({
        heading: part.slice(0, newlineIdx).trim(),
        content: part.slice(newlineIdx + 1).trim(),
      });
    }
  }

  return sections;
}
