import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildFeaturedCreatorBadge,
  buildRoleStarterPackCommand,
  buildSingleSkillInstallCommand,
  filterSkills,
  parseSkillBodySections,
} from './directory';
import type { RoleRecord, SkillRecord } from '../types/registry';

const ROLES: RoleRecord[] = [
  {
    slug: 'accountant',
    name: 'Accountant',
    department: 'finance-legal',
    short_title: 'CPA',
    description: 'Accounting workflows',
    seo_title: 'Accountant Skills',
    seo_description: 'x'.repeat(145),
    starter_pack: ['ledger-reconciliation-auditor', 'month-end-close-checklist', 'saas-cohort-financial-model'],
    skill_count: 2,
    skill_slugs: ['ledger-reconciliation-auditor', 'month-end-close-checklist'],
    website_url: 'https://www.haardik.in/tools/agent-skills/role/accountant',
  },
  {
    slug: 'devops-sre',
    name: 'DevOps & SRE',
    department: 'engineering-data',
    short_title: 'SRE',
    description: 'Reliability workflows',
    seo_title: 'SRE Skills',
    seo_description: 'x'.repeat(145),
    starter_pack: ['ci-pipeline-hardener', 'incident-postmortem-writer', 'architecture-decision-record'],
    skill_count: 1,
    skill_slugs: ['ci-pipeline-hardener'],
    website_url: 'https://www.haardik.in/tools/agent-skills/role/devops-sre',
  },
];

const SKILLS: SkillRecord[] = [
  {
    name: 'General Ledger & Bank Reconciliation Auditor',
    slug: 'ledger-reconciliation-auditor',
    source_type: 'role-native',
    primary_role: 'accountant',
    roles: ['accountant'],
    summary: 'Cross-check bank statements against general ledger CSVs.',
    use_cases: ['Monthly bank rec', 'Stripe tie-out'],
    agents: ['claude-code', 'cursor', 'gemini-cli'],
    inputs: ['csv', 'xlsx'],
    risk_level: 'read-only',
    creator: {
      name: 'Haardik',
      github: 'haardikmiglani',
      source_url: 'https://github.com/haardikmiglani/role-based-agent-skills',
    },
    tags: ['accounting', 'reconciliation', 'ledger'],
    updated_at: '2026-12-10',
    token_count: 420,
    word_count: 280,
    file_path: 'skills/ledger-reconciliation-auditor/SKILL.md',
    raw_url:
      'https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/skills/ledger-reconciliation-auditor/SKILL.md',
    github_url:
      'https://github.com/haardikmiglani/role-based-agent-skills/blob/main/skills/ledger-reconciliation-auditor/SKILL.md',
    website_url: 'https://www.haardik.in/tools/agent-skills/skill/ledger-reconciliation-auditor',
  },
  {
    name: 'Graphify (AST Knowledge Graph)',
    slug: 'graphify',
    source_type: 'curated-upstream',
    upstream_repo: 'Graphify-Labs/graphify',
    install_cmd: 'uv tool install graphifyy && graphify install',
    highlights: 'Local tree-sitter AST knowledge graph cutting token burn.',
    primary_role: 'devops-sre',
    roles: ['devops-sre'],
    summary: 'Turn any codebase into a local tree-sitter AST knowledge graph.',
    use_cases: ['Map monorepo', 'Trace shortest call paths'],
    agents: ['claude-code', 'windsurf'],
    inputs: ['codebase'],
    risk_level: 'shell-exec',
    creator: {
      name: 'Graphify Labs',
      github: 'Graphify-Labs',
      source_url: 'https://github.com/Graphify-Labs/graphify',
    },
    tags: ['knowledge-graph', 'tree-sitter', 'ast'],
    updated_at: '2026-12-12',
    token_count: 510,
    word_count: 340,
    file_path: 'skills/graphify/SKILL.md',
    raw_url:
      'https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/skills/graphify/SKILL.md',
    github_url:
      'https://github.com/haardikmiglani/role-based-agent-skills/blob/main/skills/graphify/SKILL.md',
    website_url: 'https://www.haardik.in/tools/agent-skills/skill/graphify',
  },
];

test('filterSkills filters by department, role, agent, riskLevel, sourceOrigin, and query', () => {
  assert.equal(
    filterSkills(SKILLS, ROLES, {
      query: '',
      department: 'finance-legal',
      role: null,
      agent: 'all',
      riskLevel: 'all',
    }).length,
    1,
  );

  assert.equal(
    filterSkills(SKILLS, ROLES, {
      query: 'Graphify-Labs',
      department: null,
      role: null,
      agent: 'windsurf',
      riskLevel: 'shell-exec',
      sourceOrigin: 'upstream',
    })[0]?.slug,
    'graphify',
  );

  assert.equal(
    filterSkills(SKILLS, ROLES, {
      query: '',
      department: null,
      role: null,
      agent: 'all',
      riskLevel: 'all',
      sourceOrigin: 'role-native',
    })[0]?.slug,
    'ledger-reconciliation-auditor',
  );

  assert.equal(
    filterSkills(SKILLS, ROLES, {
      query: 'nonexistent',
      department: null,
      role: null,
      agent: 'all',
      riskLevel: 'all',
    }).length,
    0,
  );
});

test('buildSingleSkillInstallCommand outputs agent-specific target directories', () => {
  const claude = buildSingleSkillInstallCommand(SKILLS[0], 'claude-code');
  assert.ok(claude.includes('.claude/skills/ledger-reconciliation-auditor/SKILL.md'));

  const cursor = buildSingleSkillInstallCommand(SKILLS[0], 'cursor');
  assert.ok(cursor.includes('.cursor/skills/ledger-reconciliation-auditor/SKILL.md'));

  const codex = buildSingleSkillInstallCommand(SKILLS[0], 'codex');
  assert.ok(codex.includes('.agents/skills/ledger-reconciliation-auditor/SKILL.md'));

  const gemini = buildSingleSkillInstallCommand(SKILLS[0], 'gemini-cli');
  assert.ok(gemini.includes('.gemini/skills/ledger-reconciliation-auditor/SKILL.md'));
});

test('buildRoleStarterPackCommand includes all starter pack slugs', () => {
  const cmd = buildRoleStarterPackCommand(
    ROLES[0],
    'haardikmiglani/role-based-agent-skills',
    'claude-code',
  );
  assert.ok(cmd.includes('ledger-reconciliation-auditor'));
  assert.ok(cmd.includes('month-end-close-checklist'));
  assert.ok(cmd.includes('.claude/skills/$skill/SKILL.md'));
});

test('buildFeaturedCreatorBadge includes creator query param for verified handles only', () => {
  const verified = buildFeaturedCreatorBadge('haardikmiglani');
  assert.ok(
    verified.includes(
      'href="https://www.haardik.in/tools/agent-skills?creator=haardikmiglani" target="_blank" rel="noopener noreferrer"',
    ),
  );
  const placeholder = buildFeaturedCreatorBadge('TODO-verify-creator');
  assert.ok(
    placeholder.includes(
      'href="https://www.haardik.in/tools/agent-skills" target="_blank" rel="noopener noreferrer"',
    ),
  );
});

test('parseSkillBodySections splits H2 sections cleanly after frontmatter', () => {
  const md = `---\nname: "Demo"\n---\n\n## Purpose\nSolve X.\n\n## Guardrails\nNever do Y.\n`;
  const sections = parseSkillBodySections(md);
  assert.equal(sections.length, 2);
  assert.equal(sections[0].heading, 'Purpose');
  assert.equal(sections[0].content, 'Solve X.');
  assert.equal(sections[1].heading, 'Guardrails');
});
