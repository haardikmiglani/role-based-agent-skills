import { Check, Copy, ExternalLink, X } from 'lucide-react';
import type React from 'react';
import { useEffect, useState } from 'react';
import type { AgentId, RoleRecord, SkillRecord } from '../types/registry';
import {
  AGENT_OPTIONS,
  RISK_LABELS,
  SOURCE_LABELS,
  buildSingleSkillInstallCommand,
  parseSkillBodySections,
} from '../utils/directory';

interface SkillInspectorDrawerProps {
  skill: SkillRecord | null;
  rawMarkdown: string;
  roles: RoleRecord[];
  onClose: () => void;
  onSelectRole: (roleSlug: string) => void;
}

function renderInlineFormatting(text: string) {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="font-mono text-[12px] bg-slate-100 text-slate-800 px-1 py-0.5 rounded"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function StructuredMarkdownContent({ content }: { content: string }) {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith('```')) {
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      elements.push(
        <pre
          key={`code-${i}`}
          className="p-3.5 bg-slate-900 text-slate-100 rounded-md text-xs font-mono whitespace-pre-wrap break-words leading-relaxed"
        >
          <code>{codeLines.join('\n')}</code>
        </pre>,
      );
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i += 1;
      }
      elements.push(
        <ul key={`ul-${i}`} className="list-disc pl-5 space-y-1.5">
          {items.map((item, idx) => (
            <li key={idx}>{renderInlineFormatting(item)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: Array<{ main: string; sub: string[] }> = [];
      while (i < lines.length) {
        const curTrimmed = lines[i].trim();
        if (/^\d+\.\s+/.test(curTrimmed)) {
          items.push({
            main: curTrimmed.replace(/^\d+\.\s+/, ''),
            sub: [],
          });
          i += 1;
        } else if (/^[-*]\s+/.test(curTrimmed) && items.length > 0) {
          items[items.length - 1].sub.push(curTrimmed.replace(/^[-*]\s+/, ''));
          i += 1;
        } else {
          break;
        }
      }
      elements.push(
        <ol key={`ol-${i}`} className="list-decimal pl-5 space-y-2">
          {items.map((item, idx) => (
            <li key={idx} className="space-y-1">
              <div>{renderInlineFormatting(item.main)}</div>
              {item.sub.length > 0 && (
                <ul className="list-disc pl-5 space-y-1 text-slate-600">
                  {item.sub.map((s, sIdx) => (
                    <li key={sIdx}>{renderInlineFormatting(s)}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    elements.push(
      <p key={`p-${i}`}>{renderInlineFormatting(trimmed)}</p>,
    );
    i += 1;
  }

  return <div className="space-y-2.5 text-sm text-slate-700 leading-relaxed">{elements}</div>;
}

export function SkillInspectorDrawer({
  skill,
  rawMarkdown,
  roles,
  onClose,
  onSelectRole,
}: SkillInspectorDrawerProps) {
  const [selectedAgent, setSelectedAgent] = useState<AgentId>('claude-code');
  const [viewMode, setViewMode] = useState<'rendered' | 'raw'>('rendered');
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [copiedUpstream, setCopiedUpstream] = useState(false);
  const [copiedRaw, setCopiedRaw] = useState(false);

  useEffect(() => {
    if (!skill) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [skill, onClose]);

  if (!skill) return null;

  const installCommand = buildSingleSkillInstallCommand(skill, selectedAgent);
  const sections = parseSkillBodySections(rawMarkdown);
  const riskInfo = RISK_LABELS[skill.risk_level];
  const roleMap = new Map(roles.map((r) => [r.slug, r]));
  const isUnverified =
    skill.creator.github.includes('TODO-verify-creator') ||
    skill.creator.name.includes('TODO-verify-creator');

  const copyText = async (text: string, which: 'cmd' | 'upstream' | 'raw') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback ignored
    }
    if (which === 'cmd') {
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1800);
    } else if (which === 'upstream') {
      setCopiedUpstream(true);
      window.setTimeout(() => setCopiedUpstream(false), 1800);
    } else {
      setCopiedRaw(true);
      window.setTimeout(() => setCopiedRaw(false), 1800);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="skill-inspector-title"
    >
      <div
        className="fixed inset-0 bg-slate-900/40"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-2xl bg-white h-full border-l border-slate-200 flex flex-col">
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0 space-y-1">
            <p className="font-mono text-xs text-slate-500 truncate">
              {skill.file_path} · {SOURCE_LABELS[skill.source_type]}
            </p>
            <h2
              id="skill-inspector-title"
              className="text-lg sm:text-xl font-bold text-slate-900 leading-tight"
            >
              {skill.name}
            </h2>
            <p className="text-xs text-slate-500 font-mono tabular-nums">
              {skill.token_count} tokens · {skill.word_count} words ·{' '}
              {riskInfo.label} · Updated {skill.updated_at}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close skill inspector"
            className="inline-flex items-center justify-center w-10 h-10 -mr-2 -mt-1 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          <div className="space-y-2">
            <p className="text-sm text-slate-800 leading-relaxed font-medium">
              {skill.highlights ?? skill.summary}
            </p>
            {skill.highlights && skill.highlights !== skill.summary && (
              <p className="text-sm text-slate-600 leading-relaxed">
                {skill.summary}
              </p>
            )}
          </div>

          {/* Recommended Upstream CLI Install (when backed by a viral/official repo) */}
          {skill.install_cmd && (
            <section className="space-y-2.5 border border-emerald-200 rounded-lg p-4 bg-emerald-50/40">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-semibold text-slate-900">
                  Upstream Package Install ({SOURCE_LABELS[skill.source_type]})
                </div>
                {skill.upstream_repo && skill.upstream_url && (
                  <a
                    href={skill.upstream_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-emerald-800 hover:underline"
                  >
                    <span>github.com/{skill.upstream_repo}</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                )}
              </div>

              <pre className="p-3 bg-slate-900 text-slate-100 rounded-md text-xs font-mono whitespace-pre-wrap break-all leading-relaxed">
                <code>{skill.install_cmd}</code>
              </pre>

              <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                <span>Installs the full upstream package or CLI directly from source.</span>
                <button
                  type="button"
                  onClick={() => copyText(skill.install_cmd!, 'upstream')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  {copiedUpstream ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedUpstream ? 'Copied' : 'Copy Upstream CLI'}</span>
                </button>
              </div>
            </section>
          )}

          {/* Direct SKILL.md Install Command Block */}
          <section className="space-y-2.5 border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-900">
                Direct Token-Audited SKILL.md Install
              </span>
              <div
                role="group"
                aria-label="Select install agent"
                className="flex flex-wrap items-center gap-1"
              >
                {AGENT_OPTIONS.filter((a) => skill.agents.includes(a.id)).map(
                  (agent) => (
                    <button
                      key={agent.id}
                      type="button"
                      onClick={() => setSelectedAgent(agent.id)}
                      className={`px-2.5 py-1 text-xs font-medium rounded whitespace-nowrap transition-colors ${
                        selectedAgent === agent.id
                          ? 'bg-slate-900 text-white'
                          : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
                      }`}
                    >
                      {agent.label}
                    </button>
                  ),
                )}
              </div>
            </div>

            <pre className="p-3 bg-slate-900 text-slate-100 rounded-md text-xs font-mono whitespace-pre-wrap break-all leading-relaxed">
              <code>{installCommand}</code>
            </pre>

            <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
              <span>
                Target path:{' '}
                <code className="font-mono text-slate-700">
                  {AGENT_OPTIONS.find((a) => a.id === selectedAgent)?.dirHint}
                </code>
              </span>
              <button
                type="button"
                onClick={() => copyText(installCommand, 'cmd')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap"
              >
                {copiedCmd ? (
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{copiedCmd ? 'Copied' : 'Copy Command'}</span>
              </button>
            </div>
          </section>

          {/* Structured Metadata Grid */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs border-y border-slate-200 py-4">
            <div className="space-y-1">
              <dt className="font-semibold text-slate-900">Mapped Roles</dt>
              <dd className="flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-600">
                {skill.roles.map((rSlug, idx) => {
                  const role = roleMap.get(rSlug);
                  return (
                    <span key={rSlug} className="inline-flex items-center gap-2">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          onSelectRole(rSlug);
                          onClose();
                        }}
                        className="text-blue-700 hover:underline font-medium"
                      >
                        {role ? role.name : rSlug}
                        {rSlug === skill.primary_role ? ' (Primary)' : ''}
                      </button>
                    </span>
                  );
                })}
              </dd>
            </div>

            <div className="space-y-1">
              <dt className="font-semibold text-slate-900">Creator Attribution</dt>
              <dd className="text-slate-600 space-y-0.5">
                <div className="font-medium text-slate-900">
                  {skill.creator.name}
                </div>
                <div className="flex flex-wrap items-center gap-x-2">
                  <span className="font-mono">
                    github.com/{skill.creator.github}
                  </span>
                  {skill.creator.x && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">x.com/{skill.creator.x}</span>
                    </>
                  )}
                </div>
                {isUnverified && (
                  <p className="text-amber-700 font-medium">
                    Placeholder creator — verify before public launch
                  </p>
                )}
              </dd>
            </div>

            <div className="space-y-1">
              <dt className="font-semibold text-slate-900">Supported Inputs & Tags</dt>
              <dd className="text-slate-600">
                Inputs: <span className="font-mono">{skill.inputs.join(', ')}</span>
                <br />
                Tags: {skill.tags.join(' · ')}
              </dd>
            </div>

            <div className="space-y-1">
              <dt className="font-semibold text-slate-900">Risk Classification</dt>
              <dd className="text-slate-600">
                <span className="font-semibold text-slate-900">
                  {riskInfo.label}:
                </span>{' '}
                {riskInfo.description}
              </dd>
            </div>
          </dl>

          {/* Use Cases */}
          <section className="space-y-2">
            <h3 className="text-sm font-semibold text-slate-900">
              Concrete Business Scenarios
            </h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
              {skill.use_cases.map((uc) => (
                <li key={uc}>{uc}</li>
              ))}
            </ul>
          </section>

          {/* Rendered vs Raw SKILL.md Viewer */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div
                role="group"
                aria-label="Skill document view mode"
                className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-md"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('rendered')}
                  className={`px-3 py-1 text-xs font-medium rounded whitespace-nowrap transition-colors ${
                    viewMode === 'rendered'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Structured Guide
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('raw')}
                  className={`px-3 py-1 text-xs font-medium rounded whitespace-nowrap transition-colors ${
                    viewMode === 'raw'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Raw SKILL.md
                </button>
              </div>

              <button
                type="button"
                onClick={() => copyText(rawMarkdown, 'raw')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap"
              >
                {copiedRaw ? (
                  <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{copiedRaw ? 'Copied SKILL.md' : 'Copy SKILL.md'}</span>
              </button>
            </div>

            {viewMode === 'raw' ? (
              <pre className="p-4 bg-slate-900 text-slate-100 rounded-lg text-xs font-mono overflow-x-auto leading-relaxed whitespace-pre-wrap">
                <code>{rawMarkdown}</code>
              </pre>
            ) : (
              <div className="space-y-5 pt-1">
                {sections.map((section) => (
                  <div key={section.heading} className="space-y-2">
                    <h3 className="text-sm font-semibold text-slate-900 border-b border-slate-200 pb-1">
                      {section.heading}
                    </h3>
                    <StructuredMarkdownContent content={section.content} />
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Drawer Footer */}
        <div className="px-6 py-3 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          <a
            href={skill.github_url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-blue-700"
          >
            <span>View on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={skill.website_url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-blue-700 hover:underline"
          >
            <span>www.haardik.in/tools/agent-skills/skill/{skill.slug}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
