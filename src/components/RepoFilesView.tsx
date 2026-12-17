import { Check, Copy, ExternalLink, FileCode2 } from 'lucide-react';
import { useState } from 'react';
import type { RepoFileEntry } from '../data/repositoryData';
import type { RegistryData, SkillRecord } from '../types/registry';
import { SOURCE_LABELS } from '../utils/directory';

interface RepoFilesViewProps {
  files: RepoFileEntry[];
  registry: RegistryData;
  bannerUrl: string;
  companyMapUrl: string;
  workflowUrl: string;
  sitemapUrlCount: number;
  onSelectSkill: (skill: SkillRecord) => void;
}

const GITHUB_ABOUT_DESCRIPTION =
  '57 token-audited AI Agent Skills (SKILL.md) for 25 business roles (Sales, Marketing, Finance, Legal, Product, Data & Eng) — Claude Code, Cursor, Gemini CLI, Codex & Windsurf. Curated from @affaan-m, @msitarzewski, @nextlevelbuilder, @cloudflare, @anthropics, @garrytan, @wshobson & more · https://www.haardik.in/tools/agent-skills';

const GITHUB_TOPICS = [
  'ai-agent-skills',
  'agent-skills',
  'claude-code',
  'cursor-skills',
  'gemini-cli',
  'codex',
  'windsurf',
  'skill-md',
  'awesome-agent-skills',
  'business-automation',
  'sales-ai',
  'marketing-ai',
  'social-media-ai',
  'finance-ai',
  'revops',
  'developer-tools',
];

const SPOTLIGHT_SLUGS = [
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

const VISUAL_SVG_PATHS = new Set([
  'docs/banner.svg',
  'docs/company-map.svg',
  'docs/workflow.svg',
]);

export function RepoFilesView({
  files,
  registry,
  bannerUrl,
  companyMapUrl,
  workflowUrl,
  sitemapUrlCount,
  onSelectSkill,
}: RepoFilesViewProps) {
  const [selectedPath, setSelectedPath] = useState(files[0]?.path ?? 'README.md');
  const [previewMode, setPreviewMode] = useState<'visual' | 'raw'>('visual');
  const [copied, setCopied] = useState(false);
  const [copiedAbout, setCopiedAbout] = useState<'desc' | 'topics' | null>(null);

  const activeFile = files.find((f) => f.path === selectedPath) ?? files[0];
  const supportsVisual =
    activeFile?.path === 'README.md' ||
    (activeFile ? VISUAL_SVG_PATHS.has(activeFile.path) : false);

  const lineCount = activeFile ? activeFile.content.split('\n').length : 0;
  const kbSize = activeFile
    ? (new TextEncoder().encode(activeFile.content).length / 1024).toFixed(1)
    : '0.0';

  const roleShortMap = new Map(registry.roles.map((r) => [r.slug, r.short_title]));
  const spotlightSkills = registry.skills
    .filter((s) => s.source_type !== 'role-native')
    .sort((a, b) => {
      const idxA = SPOTLIGHT_SLUGS.indexOf(a.slug);
      const idxB = SPOTLIGHT_SLUGS.indexOf(b.slug);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      return a.name.localeCompare(b.name);
    });

  const orderedCreators = [...registry.creators].sort((a, b) => {
    const aIsMaintainer = a.github.toLowerCase() === 'haardikmiglani';
    const bIsMaintainer = b.github.toLowerCase() === 'haardikmiglani';
    if (aIsMaintainer !== bIsMaintainer) return aIsMaintainer ? 1 : -1;
    if (b.skill_count !== a.skill_count) return b.skill_count - a.skill_count;
    return a.name.localeCompare(b.name);
  });

  const svgAssetByPath: Record<string, { url: string; alt: string; caption: string }> = {
    'docs/banner.svg': {
      url: bannerUrl,
      alt: 'Business Agent Skills GitHub README Hero Banner',
      caption: 'docs/banner.svg · 1200×320 vector SVG hero banner with KPIs & credited upstream owners',
    },
    'docs/company-map.svg': {
      url: companyMapUrl,
      alt: 'Company-Wide AI Agent Skills Map across 7 Departments and 25 Roles',
      caption: 'docs/company-map.svg · 1200×456 visual taxonomy map across all 7 departments & 25 roles',
    },
    'docs/workflow.svg': {
      url: workflowUrl,
      alt: 'Single Source of Truth CI Pipeline Diagram',
      caption: 'docs/workflow.svg · 1200×250 CI validation & registry generation pipeline diagram',
    },
  };

  const handleCopy = async () => {
    if (!activeFile) return;
    try {
      await navigator.clipboard.writeText(activeFile.content);
    } catch {
      // Fallback ignored
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleCopyAbout = async (kind: 'desc' | 'topics') => {
    const text =
      kind === 'desc' ? GITHUB_ABOUT_DESCRIPTION : GITHUB_TOPICS.join(' ');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback ignored
    }
    setCopiedAbout(kind);
    window.setTimeout(() => setCopiedAbout(null), 1800);
  };

  return (
    <div className="space-y-6">
      <header className="border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-medium text-slate-500">
            Single Source of Truth · {files.length} core repository files ·{' '}
            {sitemapUrlCount} sitemap URLs generated
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            GitHub README, Visual Diagrams &amp; Repo Artifacts
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Preview the visual GitHub <code className="font-mono text-slate-800">README.md</code>,{' '}
            <code className="font-mono text-slate-800">docs/company-map.svg</code>, and{' '}
            <code className="font-mono text-slate-800">docs/workflow.svg</code>, copy the
            keyword-optimized GitHub About description, or inspect live generated feeds.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-[260px_minmax(0,1fr)] gap-6 items-start">
        {/* File List */}
        <nav
          aria-label="Repository files"
          className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200"
        >
          {files.map((file) => {
            const isSelected = file.path === activeFile?.path;
            return (
              <button
                key={file.path}
                type="button"
                onClick={() => {
                  setSelectedPath(file.path);
                  setCopied(false);
                  if (file.path === 'README.md' || VISUAL_SVG_PATHS.has(file.path)) {
                    setPreviewMode('visual');
                  } else {
                    setPreviewMode('raw');
                  }
                }}
                className={`w-full px-3.5 py-3 text-left transition-colors flex items-start gap-2.5 ${
                  isSelected
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <FileCode2
                  className={`w-4 h-4 mt-0.5 shrink-0 ${
                    isSelected ? 'text-blue-700' : 'text-slate-400'
                  }`}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <div className="font-mono text-xs font-semibold truncate">
                    {file.label}
                  </div>
                  <div className="font-mono text-[11px] text-slate-500 truncate mt-0.5">
                    {file.path}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* File Viewer */}
        {activeFile && (
          <section className="bg-white border border-slate-200 rounded-lg overflow-hidden min-w-0">
            <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <h2 className="font-mono text-sm font-semibold text-slate-900 truncate">
                  {activeFile.path}
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  {activeFile.description}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {supportsVisual && (
                  <div
                    role="group"
                    aria-label="Preview mode"
                    className="inline-flex items-center gap-1 p-0.5 bg-slate-200/70 rounded-md"
                  >
                    <button
                      type="button"
                      onClick={() => setPreviewMode('visual')}
                      className={`px-2.5 py-1 text-xs font-medium rounded whitespace-nowrap transition-colors ${
                        previewMode === 'visual'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Visual Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewMode('raw')}
                      className={`px-2.5 py-1 text-xs font-medium rounded whitespace-nowrap transition-colors ${
                        previewMode === 'raw'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Raw Source
                    </button>
                  </div>
                )}

                <span className="font-mono text-xs tabular-nums text-slate-500">
                  {lineCount} lines · {kbSize} KB
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy File'}</span>
                </button>
              </div>
            </div>

            {supportsVisual &&
            previewMode === 'visual' &&
            svgAssetByPath[activeFile.path] ? (
              <div className="p-6 bg-slate-50 space-y-3">
                <img
                  src={svgAssetByPath[activeFile.path].url}
                  alt={svgAssetByPath[activeFile.path].alt}
                  className="w-full h-auto rounded-lg border border-slate-200 shadow-xs"
                />
                <p className="text-xs text-slate-500 font-mono">
                  {svgAssetByPath[activeFile.path].caption}
                </p>
              </div>
            ) : supportsVisual && previewMode === 'visual' && activeFile.path === 'README.md' ? (
              <div className="p-6 sm:p-8 space-y-8 bg-white">
                {/* GitHub Repo About & Topics Quick-Copy Box */}
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                        GitHub Repo &ldquo;About&rdquo; Settings (Ready to Paste)
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Search-optimized description ({GITHUB_ABOUT_DESCRIPTION.length}/350 chars) &amp;
                        {` ${GITHUB_TOPICS.length} `}GitHub topic keywords.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyAbout('desc')}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap"
                      >
                        {copiedAbout === 'desc' ? (
                          <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{copiedAbout === 'desc' ? 'Copied Description' : 'Copy Description'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopyAbout('topics')}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-md transition-colors whitespace-nowrap"
                      >
                        {copiedAbout === 'topics' ? (
                          <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{copiedAbout === 'topics' ? 'Copied Topics' : 'Copy Topics'}</span>
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-800 bg-white border border-slate-200 rounded px-3 py-2 leading-relaxed">
                    {GITHUB_ABOUT_DESCRIPTION}
                  </p>
                  <p className="font-mono text-[11px] text-slate-600 leading-relaxed">
                    <span className="font-sans font-semibold text-slate-700">Topics:</span>{' '}
                    {GITHUB_TOPICS.join(' · ')}
                  </p>
                </div>

                {/* GitHub Hero Banner */}
                <div className="space-y-4">
                  <a
                    href={registry.website_base_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <img
                      src={bannerUrl}
                      alt="Business Agent Skills GitHub README Hero Banner"
                      className="w-full h-auto rounded-lg border border-slate-200 hover:border-blue-300 transition-colors"
                    />
                  </a>
                  <div className="text-center max-w-3xl mx-auto space-y-2 pt-1">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                      The Role-Based AI Agent Skills Registry for Modern Businesses
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      <strong>{registry.stats.total_skills} token-audited SKILL.md playbooks</strong>{' '}
                      mapped across {registry.stats.total_roles} company roles — combining{' '}
                      {registry.stats.curated_upstream_skills + registry.stats.official_vendor_skills}{' '}
                      viral &amp; official open-source skills from{' '}
                      <span className="font-mono text-xs text-slate-800">
                        @anthropics, @DietrichGebert, @Graphify-Labs, @garrytan, @obra,
                        @remotion-dev, @firecrawl, @vercel-labs, @mattpocock, @pbakaus,
                        @blader, @coreyhaines31, @kepano, @trailofbits
                      </span>{' '}
                      with {registry.stats.role_native_skills} deep Sales, Marketing, Social,
                      Finance, Legal, Product &amp; Ops workflows.
                    </p>
                    <p className="text-xs font-mono text-slate-500 pt-1">
                      {registry.stats.total_skills} Curated Skills ·{' '}
                      {registry.stats.curated_upstream_skills + registry.stats.official_vendor_skills}{' '}
                      Viral &amp; Official · {registry.stats.total_roles} Roles ·{' '}
                      {registry.stats.total_creators} Credited Owners · MIT License
                    </p>
                  </div>
                </div>

                {/* Visual Company Map */}
                <div className="space-y-3 border-t border-slate-200 pt-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-bold text-slate-900">
                      Visual Map: 7 Departments × {registry.stats.total_roles} Roles
                    </h4>
                    <span className="font-mono text-xs text-slate-500">
                      docs/company-map.svg
                    </span>
                  </div>
                  <a
                    href={registry.website_base_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <img
                      src={companyMapUrl}
                      alt="Company-Wide AI Agent Skills Map across 7 Departments and 25 Roles"
                      className="w-full h-auto rounded-lg border border-slate-200 hover:border-blue-300 transition-colors"
                    />
                  </a>
                </div>

                {/* Auto-Generated Hall of Fame Table Preview with Tagged Owners */}
                <div className="space-y-3 border-t border-slate-200 pt-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-bold text-slate-900">
                      High-Star &amp; Official Spotlight ({spotlightSkills.length} Skills)
                    </h4>
                    <span className="font-mono text-xs text-slate-500">
                      Auto-injected between HALL_OF_FAME markers
                    </span>
                  </div>
                  <div className="overflow-x-auto border border-slate-200 rounded-lg">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                          <th className="px-4 py-2.5 font-semibold">Skill &amp; Upstream Repo</th>
                          <th className="px-4 py-2.5 font-semibold">Tagged Owner</th>
                          <th className="px-4 py-2.5 font-semibold">Why Teams Install It</th>
                          <th className="px-4 py-2.5 font-semibold">Roles</th>
                          <th className="px-4 py-2.5 font-semibold text-right">Tokens</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {spotlightSkills.map((skill) => (
                          <tr key={skill.slug} className="hover:bg-slate-50/70">
                            <td className="px-4 py-2.5 align-top whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => onSelectSkill(skill)}
                                className="font-semibold text-slate-900 hover:text-blue-700 hover:underline text-left block"
                              >
                                {skill.name}
                              </button>
                              {skill.upstream_repo && skill.upstream_url && (
                                <a
                                  href={skill.upstream_url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 hover:text-blue-700 mt-0.5"
                                >
                                  <span>{skill.upstream_repo}</span>
                                  <ExternalLink className="w-2.5 h-2.5" aria-hidden="true" />
                                </a>
                              )}
                              <div className="text-[11px] text-emerald-700 font-medium">
                                {SOURCE_LABELS[skill.source_type]}
                              </div>
                            </td>
                            <td className="px-4 py-2.5 align-top whitespace-nowrap">
                              <div className="font-medium text-slate-900">{skill.creator.name}</div>
                              <a
                                href={`https://github.com/${skill.creator.github}`}
                                target="_blank"
                                rel="noreferrer"
                                className="font-mono text-[11px] text-blue-700 hover:underline"
                              >
                                @{skill.creator.github}
                              </a>
                            </td>
                            <td className="px-4 py-2.5 align-top text-slate-600 max-w-sm">
                              {skill.highlights ?? skill.summary}
                            </td>
                            <td className="px-4 py-2.5 align-top font-mono text-[11px] text-slate-600">
                              {skill.roles
                                .map((r) => roleShortMap.get(r) ?? r)
                                .join(' · ')}
                            </td>
                            <td className="px-4 py-2.5 align-top text-right font-mono tabular-nums text-slate-700 whitespace-nowrap">
                              {skill.token_count}t
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Credited Owners & Upstream Attribution */}
                <div className="space-y-3 border-t border-slate-200 pt-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-bold text-slate-900">
                      Credited Owners &amp; Upstream Attribution ({orderedCreators.length} Tagged)
                    </h4>
                    <span className="font-mono text-xs text-slate-500">
                      Auto-injected between CREATORS markers
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg p-3.5">
                    {orderedCreators.map((c) => (
                      <a
                        key={c.github}
                        href={`https://github.com/${c.github}`}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-blue-700 hover:underline"
                      >
                        @{c.github}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Single Source of Truth Architecture Diagram */}
                <div className="space-y-3 border-t border-slate-200 pt-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-bold text-slate-900">
                      Single Source of Truth Architecture
                    </h4>
                    <span className="font-mono text-xs text-slate-500">
                      docs/workflow.svg
                    </span>
                  </div>
                  <img
                    src={workflowUrl}
                    alt="Single Source of Truth CI Pipeline Diagram"
                    className="w-full h-auto rounded-lg border border-slate-200"
                  />
                </div>
              </div>
            ) : (
              <pre className="p-4 bg-slate-950 text-slate-100 text-xs font-mono overflow-x-auto max-h-[640px] overflow-y-auto leading-relaxed">
                <code>{activeFile.content}</code>
              </pre>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
