import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildRegistryPayload,
  buildSitemapPayload,
  computeMetrics,
  injectReadmeRoleIndex,
  isValidIsoDate,
  misplacedFields,
  parseSkillMarkdown,
  renderReadmeCreators,
  renderReadmeHallOfFame,
  renderReadmeRoleIndex,
  renderSkillsPage,
  validateRepositoryData,
} from './registry-lib.mjs';

const SAMPLE_SKILL_MD = `---
name: "Ledger Audit Test"
slug: "ledger-audit-test"
source_type: "curated-upstream"
upstream_repo: "DietrichGebert/ponytail"
install_cmd: "npx skills add DietrichGebert/ponytail --skill ponytail"
highlights: "4-step YAGNI decision ladder preventing premature abstractions."
primary_role: "accountant"
roles: ["accountant", "cfo-fpa"]
summary: "Audit ledger CSVs against bank statements to surface timing variances."
use_cases:
  - "Monthly bank reconciliation"
  - "Duplicate vendor detection"
agents: ["claude-code", "cursor", "gemini-cli"]
inputs: ["csv", "xlsx"]
risk_level: "read-only"
creator:
  name: "Haardik"
  github: "haardikmiglani"
  x: "example_handle"
  source_url: "https://github.com/haardikmiglani/role-based-agent-skills"
tags: ["accounting", "reconciliation", "audit"]
updated_at: "2026-12-10"
---

## Purpose
Reconcile bank feeds against general ledger lines.

## When to Use
Monthly close.

## Instructions
1. Match amounts and dates.

## Guardrails
Never round away variances.

## Example Prompt
Run ledger-audit-test on ./bank.csv.
`;

const SAMPLE_DEPARTMENTS = [
  {
    slug: 'finance-legal',
    name: 'Finance & Legal',
    description: 'Accounting and finance operations.',
    order: 1,
  },
];

const SAMPLE_ROLES = [
  {
    slug: 'accountant',
    name: 'Accountant',
    department: 'finance-legal',
    short_title: 'CPA',
    description: 'Automate reconciliations and close checks.',
    seo_title: 'AI Agent Skills for Accountants — Claude Code & Cursor',
    seo_description:
      'Token-audited AI agent skills for accountants covering bank ledger reconciliation, month-end close variance checks, and SaaS revenue validation.',
    starter_pack: ['ledger-audit-test', 'close-check', 'runway-audit'],
  },
  {
    slug: 'cfo-fpa',
    name: 'CFO & FP&A',
    department: 'finance-legal',
    short_title: 'CFO',
    description: 'Model SaaS runway and variance.',
    seo_title: 'AI Agent Skills for CFOs — Claude Code & Gemini CLI',
    seo_description:
      'Open-source AI agent skills for CFOs and FP&A teams covering SaaS cohort models, month-end close audits, board decks, and procurement reviews.',
    starter_pack: ['ledger-audit-test', 'close-check', 'runway-audit'],
  },
];

function makeSkill(slug, overrides = {}) {
  const parsed = parseSkillMarkdown(SAMPLE_SKILL_MD);
  return {
    folder: slug,
    frontmatter: {
      ...parsed.frontmatter,
      slug,
      name: `Skill ${slug}`,
      ...overrides,
    },
    body: parsed.body,
  };
}

test('parseSkillMarkdown parses inline arrays, block arrays, upstream metadata, and nested creator object', () => {
  const { frontmatter, body } = parseSkillMarkdown(SAMPLE_SKILL_MD);
  assert.equal(frontmatter.name, 'Ledger Audit Test');
  assert.equal(frontmatter.slug, 'ledger-audit-test');
  assert.equal(frontmatter.source_type, 'curated-upstream');
  assert.equal(frontmatter.upstream_repo, 'DietrichGebert/ponytail');
  assert.equal(frontmatter.install_cmd, 'npx skills add DietrichGebert/ponytail --skill ponytail');
  assert.deepEqual(frontmatter.roles, ['accountant', 'cfo-fpa']);
  assert.deepEqual(frontmatter.use_cases, [
    'Monthly bank reconciliation',
    'Duplicate vendor detection',
  ]);
  assert.equal(frontmatter.creator.github, 'haardikmiglani');
  assert.equal(frontmatter.creator.x, 'example_handle');
  assert.ok(body.includes('## Purpose'));
});

test('computeMetrics calculates token_count as ceil(body.length / 4) and exact word_count', () => {
  const body = 'One two three four five'; // 23 chars -> ceil(23/4)=6, 5 words
  const metrics = computeMetrics(body);
  assert.equal(metrics.token_count, 6);
  assert.equal(metrics.word_count, 5);
});

test('isValidIsoDate rejects impossible calendar dates', () => {
  assert.equal(isValidIsoDate('2026-12-10'), true);
  assert.equal(isValidIsoDate('2026-02-30'), false);
  assert.equal(isValidIsoDate('12-10-2026'), false);
});

test('validateRepositoryData passes valid data and catches invalid risk, source_type, upstream_repo, roles, dates, and @ handles', () => {
  const validSkills = [
    makeSkill('ledger-audit-test'),
    makeSkill('close-check', { source_type: 'role-native', upstream_repo: undefined }),
    makeSkill('runway-audit', { source_type: 'official-vendor', upstream_repo: 'anthropics/skills' }),
  ];

  const okResult = validateRepositoryData({
    departments: SAMPLE_DEPARTMENTS,
    roles: SAMPLE_ROLES,
    skills: validSkills,
  });
  assert.deepEqual(okResult.errors, []);

  const badSkills = [
    makeSkill('ledger-audit-test', {
      risk_level: 'root-access',
      source_type: 'curated-upstream',
      upstream_repo: 'not-a-valid-repo',
      updated_at: '2026-99-01',
      roles: ['accountant', 'nonexistent-role'],
      creator: {
        name: 'Bad Handle',
        github: '@badhandle',
        source_url: 'not-a-url',
      },
    }),
    makeSkill('close-check', { source_type: 'unknown-origin' }),
    makeSkill('runway-audit'),
  ];

  const badResult = validateRepositoryData({
    departments: SAMPLE_DEPARTMENTS,
    roles: SAMPLE_ROLES,
    skills: badSkills,
  });
  assert.ok(badResult.errors.some((e) => e.includes('invalid risk_level')));
  assert.ok(badResult.errors.some((e) => e.includes('invalid source_type')));
  assert.ok(badResult.errors.some((e) => e.includes('"upstream_repo"')));
  assert.ok(badResult.errors.some((e) => e.includes('valid YYYY-MM-DD')));
  assert.ok(badResult.errors.some((e) => e.includes('unknown role "nonexistent-role"')));
  assert.ok(badResult.errors.some((e) => e.includes('leading "@"')));
  assert.ok(badResult.errors.some((e) => e.includes('valid http(s) URL')));
});

test('buildRegistryPayload, buildSitemapPayload, Hall of Fame, and README injection generate expected outputs', () => {
  const skills = [
    makeSkill('ledger-audit-test', { source_type: 'curated-upstream', upstream_repo: 'DietrichGebert/ponytail' }),
    makeSkill('close-check', { source_type: 'role-native', upstream_repo: undefined }),
    makeSkill('runway-audit', { source_type: 'official-vendor', upstream_repo: 'anthropics/skills' }),
  ];
  const registry = buildRegistryPayload({
    departments: SAMPLE_DEPARTMENTS,
    roles: SAMPLE_ROLES,
    skills,
    generatedAt: '2026-12-12T00:00:00.000Z',
  });

  assert.equal(registry.stats.total_skills, 3);
  assert.equal(registry.stats.curated_upstream_skills, 1);
  assert.equal(registry.stats.official_vendor_skills, 1);
  assert.equal(registry.stats.role_native_skills, 1);
  assert.equal(registry.stats.total_roles, 2);
  assert.equal(registry.stats.total_departments, 1);
  assert.equal(registry.stats.total_creators, 1);
  assert.equal(registry.roles[0].skill_count, 3);
  assert.equal(
    registry.skills[0].raw_url,
    'https://raw.githubusercontent.com/haardikmiglani/role-based-agent-skills/main/skills/close-check/SKILL.md',
  );

  const sitemap = buildSitemapPayload(registry);
  assert.equal(sitemap.total_urls, 7);

  const hofMd = renderReadmeHallOfFame(registry);
  assert.ok(hofMd.includes('DietrichGebert/ponytail'));
  assert.ok(hofMd.includes('[@haardikmiglani](https://github.com/haardikmiglani)'));
  assert.ok(hofMd.includes('anthropics/skills'));
  assert.ok(!hofMd.includes('close-check'));

  const creatorsMd = renderReadmeCreators(registry);
  assert.ok(creatorsMd.includes('[@haardikmiglani](https://github.com/haardikmiglani)'));
  assert.ok(creatorsMd.includes('[X @example_handle](https://x.com/example_handle)'));

  const indexMd = renderReadmeRoleIndex(registry);
  assert.ok(indexMd.includes('[**Finance & Legal**](docs/SKILLS.md#finance--legal)'));
  assert.ok(!indexMd.includes('SKILL.md)'), 'the README lists departments only');

  const page = renderSkillsPage(registry);
  assert.ok(page.includes('## Finance & Legal'));
  assert.ok(page.includes('](https://www.haardik.in/tools/agent-skills/role/accountant)'));
  assert.ok(page.includes('](../skills/close-check/SKILL.md)'));
  assert.ok(!page.includes('](skills/'));

  const updated = injectReadmeRoleIndex(
    'Header\n<!-- ROLE_INDEX:START -->\nold\n<!-- ROLE_INDEX:END -->\nFooter',
    indexMd,
  );
  assert.ok(updated.includes('Header'));
  assert.ok(updated.includes('Footer'));
  assert.ok(!updated.includes('\nold\n'));
});

const PORTABLE_SKILL_MD = `---
name: ledger-audit-test
description: "Use when a ledger needs checking. Return the entries that differ."
metadata:
  display_name: "Ledger Audit Test"
  primary_role: "accountant"
  roles: "accountant, cfo-fpa"
  summary: "Audit ledger CSVs."
  use_cases: "Monthly close, with cut-off checks | Duplicate vendor detection"
  agents: "claude-code, cursor"
  inputs: "csv"
  risk_level: "read-only"
  tags: "ledger, audit, close"
  creator_name: "Example"
  creator_github: "example"
  source_url: "https://github.com/example/skills"
  updated_at: "2026-12-12"
---

## Purpose

Check rows.
`;

test('directory details stored as metadata strings are read back as lists and objects', () => {
  const { frontmatter } = parseSkillMarkdown(PORTABLE_SKILL_MD);
  assert.equal(frontmatter.slug, 'ledger-audit-test');
  assert.equal(frontmatter.display_name, 'Ledger Audit Test');
  assert.deepEqual(frontmatter.roles, ['accountant', 'cfo-fpa']);
  assert.deepEqual(frontmatter.use_cases, ['Monthly close, with cut-off checks', 'Duplicate vendor detection']);
  assert.deepEqual(frontmatter.creator, { name: 'Example', github: 'example', source_url: 'https://github.com/example/skills' });
  assert.equal(frontmatter.metadata, undefined);
});

test('metadata from another project is left as it is', () => {
  const { frontmatter } = parseSkillMarkdown('---\nname: other\ndescription: Read rows.\nmetadata:\n  version: "1.0"\n---\nRead rows.');
  assert.deepEqual(frontmatter, { name: 'other', description: 'Read rows.', metadata: { version: '1.0' } });
});

test('fields that an upload would reject are named', () => {
  assert.deepEqual(misplacedFields(PORTABLE_SKILL_MD), []);
  assert.deepEqual(misplacedFields('---\nname: a\nroles: ["cto"]\ncreator:\n  name: "x"\n---\nroles: text'), ['roles', 'creator']);
});
