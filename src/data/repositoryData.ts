import registryJson from '../../registry.json';
import sitemapJson from '../../sitemap-data.json';
import departmentsRaw from '../../departments.json?raw';
import rolesRaw from '../../roles.json?raw';
import registryRaw from '../../registry.json?raw';
import sitemapRaw from '../../sitemap-data.json?raw';
import readmeRaw from '../../README.md?raw';
import bannerSvgRaw from '../../docs/banner.svg?raw';
import bannerSvgUrl from '../../docs/banner.svg?url';
import companyMapSvgRaw from '../../docs/company-map.svg?raw';
import companyMapSvgUrl from '../../docs/company-map.svg?url';
import workflowSvgRaw from '../../docs/workflow.svg?raw';
import workflowSvgUrl from '../../docs/workflow.svg?url';
import contributingRaw from '../../CONTRIBUTING.md?raw';
import validatePrWorkflowRaw from '../../.github/workflows/validate-pr.yml?raw';
import buildRegistryWorkflowRaw from '../../.github/workflows/build-registry.yml?raw';
import submitSkillTemplateRaw from '../../.github/ISSUE_TEMPLATE/submit-skill.yml?raw';
import type { RegistryData, SitemapData } from '../types/registry';

export const registryData = registryJson as RegistryData;
export const sitemapData = sitemapJson as SitemapData;
export const readmeBannerUrl = bannerSvgUrl;
export const companyMapUrl = companyMapSvgUrl;
export const workflowDiagramUrl = workflowSvgUrl;

const skillMarkdownModules = import.meta.glob('/skills/*/SKILL.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export const skillMarkdownBySlug: Record<string, string> = Object.fromEntries(
  Object.entries(skillMarkdownModules).map(([pathKey, content]) => {
    const match = pathKey.match(/\/skills\/([^/]+)\/SKILL\.md$/);
    const slug = match ? match[1] : pathKey;
    return [slug, content];
  }),
);

export interface RepoFileEntry {
  path: string;
  label: string;
  description: string;
  language: 'json' | 'markdown' | 'yaml' | 'svg';
  content: string;
}

export const repositoryFiles: RepoFileEntry[] = [
  {
    path: 'README.md',
    label: 'README.md',
    description:
      'Visual GitHub homepage with SVG hero banner, 7-department company map, owner-tagged Hall of Fame, credited creators table, and collapsible Role Index.',
    language: 'markdown',
    content: readmeRaw,
  },
  {
    path: 'docs/banner.svg',
    label: 'docs/banner.svg',
    description: 'Custom 1200×320 SVG hero banner featuring KPI counters and credited upstream owners.',
    language: 'svg',
    content: bannerSvgRaw,
  },
  {
    path: 'docs/company-map.svg',
    label: 'docs/company-map.svg',
    description: 'Visual 7-department × 25-role company taxonomy diagram embedded in README.md.',
    language: 'svg',
    content: companyMapSvgRaw,
  },
  {
    path: 'docs/workflow.svg',
    label: 'docs/workflow.svg',
    description: 'Single Source of Truth CI validation and build pipeline diagram embedded in README.md.',
    language: 'svg',
    content: workflowSvgRaw,
  },
  {
    path: 'registry.json',
    label: 'registry.json',
    description: 'Auto-generated single source of truth consumed by https://www.haardik.in/tools/agent-skills.',
    language: 'json',
    content: registryRaw,
  },
  {
    path: 'sitemap-data.json',
    label: 'sitemap-data.json',
    description: 'SSG route and SEO metadata feed for XML sitemap generation.',
    language: 'json',
    content: sitemapRaw,
  },
  {
    path: 'departments.json',
    label: 'departments.json',
    description: 'Canonical list of 7 company departments with display order.',
    language: 'json',
    content: departmentsRaw,
  },
  {
    path: 'roles.json',
    label: 'roles.json',
    description: '25 role definitions with SEO titles, descriptions, and starter packs.',
    language: 'json',
    content: rolesRaw,
  },
  {
    path: '.github/workflows/validate-pr.yml',
    label: 'validate-pr.yml',
    description: 'PR CI workflow validating frontmatter schema, role references, and token audits.',
    language: 'yaml',
    content: validatePrWorkflowRaw,
  },
  {
    path: '.github/workflows/build-registry.yml',
    label: 'build-registry.yml',
    description: 'Main-branch automation rebuilding registry.json, sitemap-data.json, and README.md.',
    language: 'yaml',
    content: buildRegistryWorkflowRaw,
  },
  {
    path: '.github/ISSUE_TEMPLATE/submit-skill.yml',
    label: 'submit-skill.yml',
    description: 'Structured GitHub Issue form with Role dropdown and creator attribution fields.',
    language: 'yaml',
    content: submitSkillTemplateRaw,
  },
  {
    path: 'CONTRIBUTING.md',
    label: 'CONTRIBUTING.md',
    description: 'Contributor quality bar, frontmatter schema reference, and local CLI workflow.',
    language: 'markdown',
    content: contributingRaw,
  },
];
