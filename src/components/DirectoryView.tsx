import { Check, ChevronDown, Copy, ExternalLink, Search, Terminal, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type {
  AgentId,
  DepartmentRecord,
  RegistryData,
  RiskLevel,
  RoleRecord,
  SkillRecord,
  SkillSourceType,
} from '../types/registry';
import {
  AGENT_OPTIONS,
  RISK_LABELS,
  SOURCE_LABELS,
  buildRoleStarterPackCommand,
  type SourceOriginFilter,
} from '../utils/directory';

interface DirectoryViewProps {
  registry: RegistryData;
  filteredSkills: SkillRecord[];
  activeDepartment: DepartmentRecord | null;
  activeRole: RoleRecord | null;
  searchQuery: string;
  selectedAgent: AgentId | 'all';
  selectedRisk: RiskLevel | 'all';
  selectedSource: SourceOriginFilter;
  onSearchChange: (q: string) => void;
  onAgentChange: (agent: AgentId | 'all') => void;
  onRiskChange: (risk: RiskLevel | 'all') => void;
  onSourceChange: (source: SourceOriginFilter) => void;
  onResetFilters: () => void;
  onSelectSkill: (skill: SkillRecord) => void;
  onSelectRole: (roleSlug: string) => void;
  onOpenInstallForRole: (roleSlug: string) => void;
}

const SPOTLIGHT_ORDER = [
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

function getRiskColorClass(risk: RiskLevel): string {
  switch (risk) {
    case 'read-only':
      return 'text-emerald-700';
    case 'file-write':
      return 'text-blue-700';
    case 'shell-exec':
      return 'text-amber-700';
    case 'external-api':
      return 'text-rose-700';
  }
}

function getSourceColorClass(source: SkillSourceType): string {
  switch (source) {
    case 'curated-upstream':
      return 'text-emerald-700';
    case 'official-vendor':
      return 'text-blue-700';
    case 'role-native':
      return 'text-slate-500';
  }
}

export function DirectoryView({
  registry,
  filteredSkills,
  activeDepartment,
  activeRole,
  searchQuery,
  selectedAgent,
  selectedRisk,
  selectedSource,
  onSearchChange,
  onAgentChange,
  onRiskChange,
  onSourceChange,
  onResetFilters,
  onSelectSkill,
  onSelectRole,
  onOpenInstallForRole,
}: DirectoryViewProps) {
  const [copiedPack, setCopiedPack] = useState(false);

  const roleNameMap = new Map(registry.roles.map((r) => [r.slug, r.short_title]));
  const totalTokens = registry.skills.reduce((sum, s) => sum + s.token_count, 0);
  const avgTokens = Math.round(totalTokens / Math.max(1, registry.skills.length));
  const upstreamAndOfficialCount =
    registry.stats.curated_upstream_skills + registry.stats.official_vendor_skills;

  const sortedSkills = useMemo(() => {
    return [...filteredSkills].sort((a, b) => {
      if (activeRole) {
        const aStarter = activeRole.starter_pack.indexOf(a.slug);
        const bStarter = activeRole.starter_pack.indexOf(b.slug);
        if (aStarter !== -1 && bStarter !== -1) return aStarter - bStarter;
        if (aStarter !== -1) return -1;
        if (bStarter !== -1) return 1;
      }

      const idxA = SPOTLIGHT_ORDER.indexOf(a.slug);
      const idxB = SPOTLIGHT_ORDER.indexOf(b.slug);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.name.localeCompare(b.name);
    });
  }, [filteredSkills, activeRole]);

  const hasFilters =
    Boolean(searchQuery.trim()) ||
    Boolean(activeDepartment) ||
    Boolean(activeRole) ||
    selectedAgent !== 'all' ||
    selectedRisk !== 'all' ||
    selectedSource !== 'all';

  const handleCopyStarterPack = async () => {
    if (!activeRole) return;
    const targetAgent: AgentId =
      selectedAgent === 'all' ? 'claude-code' : selectedAgent;
    const cmd = buildRoleStarterPackCommand(activeRole, registry.repo, targetAgent);
    try {
      await navigator.clipboard.writeText(cmd);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
    setCopiedPack(true);
    window.setTimeout(() => setCopiedPack(false), 1800);
  };

  return (
    <div className="space-y-6">
      {/* Contextual Hero / Header */}
      <section className="border-b border-slate-200 pb-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-medium text-slate-500">
              {activeRole
                ? `Role Directory · ${registry.departments.find((d) => d.slug === activeRole.department)?.name ?? activeRole.department}`
                : activeDepartment
                  ? `Department Directory · ${activeDepartment.role_count} roles`
                  : `${registry.repo} · MIT License · Compatible with Claude Code, Cursor, Gemini CLI, Codex & Windsurf`}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              {activeRole
                ? `${activeRole.name} AI Agent Skills`
                : activeDepartment
                  ? `${activeDepartment.name} Skills`
                  : 'Role-Based AI Agent Skills for Modern Businesses'}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {activeRole
                ? activeRole.description
                : activeDepartment
                  ? activeDepartment.description
                  : `Curated high-star upstream powerhouses (Ponytail, Graphify, gstack, Superpowers, Remotion, Firecrawl, Anthropic Docs & Sales) and deep role-native workflows—token-audited and mapped across all ${registry.stats.total_roles} company roles.`}
            </p>
          </div>

          {activeRole ? (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyStarterPack}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                {copiedPack ? (
                  <Check className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
                <span>
                  {copiedPack
                    ? 'Starter Pack Copied'
                    : `Copy ${activeRole.short_title} Starter Pack (${activeRole.starter_pack.length})`}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onOpenInstallForRole(activeRole.slug)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <Terminal className="w-4 h-4" aria-hidden="true" />
                <span>Customize Agent</span>
              </button>
            </div>
          ) : (
            <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-2 border-t lg:border-t-0 lg:border-l border-slate-200 pt-4 lg:pt-0 lg:pl-6 shrink-0">
              <div>
                <dt className="text-xs text-slate-500">Skills</dt>
                <dd className="font-mono text-lg font-semibold tabular-nums text-slate-900">
                  {registry.stats.total_skills}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Viral &amp; Official</dt>
                <dd className="font-mono text-lg font-semibold tabular-nums text-emerald-700">
                  {upstreamAndOfficialCount}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Roles</dt>
                <dd className="font-mono text-lg font-semibold tabular-nums text-slate-900">
                  {registry.stats.total_roles}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Avg Tokens</dt>
                <dd className="font-mono text-lg font-semibold tabular-nums text-slate-900">
                  {avgTokens}
                </dd>
              </div>
            </dl>
          )}
        </div>

        {/* Role Starter Pack & SEO Metadata strip when a role is active */}
        {activeRole && (
          <div className="mt-5 pt-4 border-t border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-3 text-xs text-slate-600">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-semibold text-slate-900">Starter Pack:</span>
              {activeRole.starter_pack.map((slug, idx) => {
                const matched = registry.skills.find((s) => s.slug === slug);
                return (
                  <span key={slug} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => matched && onSelectSkill(matched)}
                      className="font-mono text-blue-700 hover:underline"
                    >
                      {slug}
                    </button>
                  </span>
                );
              })}
            </div>
            <div className="font-mono text-[11px] text-slate-500 truncate">
              {activeRole.website_url}
            </div>
          </div>
        )}
      </section>

      {/* Filter Toolbar */}
      <section aria-label="Filter skills" className="space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <label htmlFor="skill-search" className="sr-only">
              Search skills by name, upstream repo, role, input type, tag, or use case
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="skill-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search skills, repos, roles, tags (e.g. ponytail, remotion, deck, call, intent, xlsx)..."
              className="w-full h-10 pl-10 pr-4 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="risk-filter" className="sr-only">
              Filter by risk level
            </label>
            <div className="relative">
              <select
                id="risk-filter"
                value={selectedRisk}
                onChange={(e) => onRiskChange(e.target.value as RiskLevel | 'all')}
                className="appearance-none h-10 pl-3.5 pr-9 text-sm bg-white border border-slate-300 rounded-md text-slate-800 hover:border-slate-400 focus:border-blue-700 focus:outline-none cursor-pointer"
              >
                <option value="all">All Risk Levels</option>
                <option value="read-only">Read-Only</option>
                <option value="file-write">File-Write</option>
                <option value="shell-exec">Shell-Exec</option>
                <option value="external-api">External-API</option>
              </select>
              <ChevronDown
                className="w-4 h-4 text-slate-500 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 h-10 px-3 text-xs font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {/* Source Origin Segmented Control */}
            <div
              role="group"
              aria-label="Filter by skill origin"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-md"
            >
              {(
                [
                  { id: 'all', label: `All Sources (${registry.stats.total_skills})` },
                  { id: 'upstream', label: `Viral & Official (${upstreamAndOfficialCount})` },
                  { id: 'role-native', label: `Role-Native (${registry.stats.role_native_skills})` },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSourceChange(opt.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap transition-colors ${
                    selectedSource === opt.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Agent Compatibility Segmented Control */}
            <div
              role="group"
              aria-label="Filter by AI agent compatibility"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-md"
            >
              <button
                type="button"
                onClick={() => onAgentChange('all')}
                className={`px-2.5 py-1.5 text-xs font-medium rounded whitespace-nowrap transition-colors ${
                  selectedAgent === 'all'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All Agents
              </button>
              {AGENT_OPTIONS.map((agent) => (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => onAgentChange(agent.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded whitespace-nowrap transition-colors ${
                    selectedAgent === agent.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {agent.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-500 font-mono tabular-nums">
            Showing {sortedSkills.length} of {registry.stats.total_skills} skills
          </p>
        </div>
      </section>

      {/* Skills Data List */}
      {sortedSkills.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-lg px-6 py-12 text-center space-y-3">
          <h2 className="text-base font-semibold text-slate-900">
            No matching skills found
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            Try removing your risk or source filter, or search for a keyword such as
            &ldquo;ponytail&rdquo;, &ldquo;graphify&rdquo;, &ldquo;xlsx&rdquo;, or &ldquo;SQL&rdquo;.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div
          className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200"
          data-testid="skills-list"
        >
          {sortedSkills.map((skill) => {
            const riskMeta = RISK_LABELS[skill.risk_level];
            const isStarter = activeRole?.starter_pack.includes(skill.slug);

            return (
              <article
                key={skill.slug}
                className="p-4 sm:px-5 sm:py-4 hover:bg-slate-50/80 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div className="min-w-0 space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <h2 className="text-base font-semibold text-slate-900 leading-snug">
                        <button
                          type="button"
                          onClick={() => onSelectSkill(skill)}
                          className="text-left hover:text-blue-700 transition-colors focus-visible:underline"
                        >
                          {skill.name}
                        </button>
                      </h2>
                      <span
                        className={`text-xs font-medium ${getSourceColorClass(skill.source_type)}`}
                      >
                        {SOURCE_LABELS[skill.source_type]}
                      </span>
                      {skill.upstream_repo && skill.upstream_url ? (
                        <a
                          href={skill.upstream_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 hover:text-blue-700 hover:underline"
                        >
                          <span>{skill.upstream_repo}</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="font-mono text-xs text-slate-400">
                          {skill.slug}
                        </span>
                      )}
                      {isStarter && (
                        <span className="text-xs font-medium text-blue-700">
                          · Starter Pack
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
                      {skill.highlights ?? skill.summary}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 pt-0.5">
                      <span className={`font-medium ${getRiskColorClass(skill.risk_level)}`}>
                        {riskMeta.label}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        Roles:{' '}
                        {skill.roles.map((rSlug, idx) => (
                          <span key={rSlug}>
                            {idx > 0 && ', '}
                            <button
                              type="button"
                              onClick={() => onSelectRole(rSlug)}
                              className={`hover:text-blue-700 hover:underline ${
                                rSlug === skill.primary_role
                                  ? 'font-semibold text-slate-800'
                                  : 'text-slate-600'
                              }`}
                            >
                              {roleNameMap.get(rSlug) ?? rSlug}
                            </button>
                          </span>
                        ))}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Inputs: {skill.inputs.join(', ')}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        By{' '}
                        <span className="text-slate-700 font-medium">
                          {skill.creator.name}
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 shrink-0 pt-1 sm:pt-0">
                    <div className="text-left sm:text-right">
                      <div className="font-mono text-xs font-medium tabular-nums text-slate-900">
                        {skill.token_count} tokens
                      </div>
                      <div className="font-mono text-[11px] tabular-nums text-slate-500">
                        {skill.word_count} words · {skill.updated_at}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectSkill(skill)}
                      className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:border-blue-700 hover:text-blue-700 rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      Inspect SKILL.md
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
