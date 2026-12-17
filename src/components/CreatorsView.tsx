import { Check, Copy, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import type { RegistryData, SkillRecord } from '../types/registry';
import { buildFeaturedCreatorBadge } from '../utils/directory';

interface CreatorsViewProps {
  registry: RegistryData;
  onSelectSkill: (skill: SkillRecord) => void;
}

export function CreatorsView({ registry, onSelectSkill }: CreatorsViewProps) {
  const [badgeHandle, setBadgeHandle] = useState('haardikmiglani');
  const [copiedBadge, setCopiedBadge] = useState(false);

  const skillBySlug = new Map(registry.skills.map((s) => [s.slug, s]));
  const badgeMarkdown = buildFeaturedCreatorBadge(badgeHandle.trim());

  const verifiedCount = registry.creators.filter(
    (c) => !c.needs_verification,
  ).length;
  const pendingCount = registry.creators.filter(
    (c) => c.needs_verification,
  ).length;

  const handleCopyBadge = async () => {
    try {
      await navigator.clipboard.writeText(badgeMarkdown);
    } catch {
      // Fallback ignored
    }
    setCopiedBadge(true);
    window.setTimeout(() => setCopiedBadge(false), 1800);
  };

  return (
    <div className="space-y-8">
      <header className="border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-medium text-slate-500">
            Creator Attribution Directory · {verifiedCount} verified · {pendingCount}{' '}
            placeholder slots marked TODO-verify-creator
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Skill Creators &amp; Attribution Badge
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Every skill credits its author with GitHub, optional X handle, and
            canonical source URL in both frontmatter and <code className="font-mono text-slate-800">registry.json</code>.
            Placeholder external authors are explicitly flagged so they can be verified
            before public launch.
          </p>
        </div>
      </header>

      {/* Featured Creator Badge Builder */}
      <section className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Featured Creator Markdown Badge
            </h2>
            <p className="text-sm text-slate-600">
              Contributors can embed this badge in their GitHub profile or repository README.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="badge-handle" className="text-xs font-medium text-slate-600">
              GitHub handle
            </label>
            <input
              id="badge-handle"
              type="text"
              value={badgeHandle}
              onChange={(e) => setBadgeHandle(e.target.value.replace(/^@/, ''))}
              placeholder="your-github"
              className="h-9 px-3 text-sm font-mono bg-white border border-slate-300 rounded-md text-slate-900 w-44 focus:border-blue-700 focus:outline-none"
            />
          </div>
        </div>

        <pre className="p-3.5 bg-slate-900 text-slate-100 rounded-md text-xs font-mono overflow-x-auto leading-relaxed">
          <code>{badgeMarkdown}</code>
        </pre>

        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-slate-500">
            Links directly to{' '}
            <span className="font-mono text-slate-700">
              https://www.haardik.in/tools/agent-skills
              {badgeHandle.trim() ? `?creator=${badgeHandle.trim()}` : ''}
            </span>
          </span>
          <button
            type="button"
            onClick={handleCopyBadge}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap"
          >
            {copiedBadge ? (
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{copiedBadge ? 'Badge Copied' : 'Copy Markdown Badge'}</span>
          </button>
        </div>
      </section>

      {/* Creators Table */}
      <section className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <th className="py-2.5 px-4">Creator</th>
              <th className="py-2.5 px-4">Status</th>
              <th className="py-2.5 px-4 text-right">Skills</th>
              <th className="py-2.5 px-4">Attributed Skills</th>
              <th className="py-2.5 px-4 text-right">Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {registry.creators.map((creator) => (
              <tr
                key={`${creator.github}-${creator.name}`}
                className="hover:bg-slate-50/70 align-top"
              >
                <td className="py-3.5 px-4">
                  <div className="font-semibold text-slate-900">
                    {creator.name}
                  </div>
                  <div className="font-mono text-xs text-slate-500 mt-0.5">
                    github.com/{creator.github}
                    {creator.x ? ` · x.com/${creator.x}` : ''}
                  </div>
                </td>
                <td className="py-3.5 px-4 whitespace-nowrap">
                  <span
                    className={`text-xs font-medium ${
                      creator.needs_verification
                        ? 'text-amber-700'
                        : 'text-emerald-700'
                    }`}
                  >
                    {creator.needs_verification
                      ? 'Pending verification'
                      : 'Verified creator'}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-900">
                  {creator.skill_count}
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs">
                    {creator.skill_slugs.map((slug, idx) => {
                      const skill = skillBySlug.get(slug);
                      return (
                        <span key={slug} className="inline-flex items-center gap-2">
                          {idx > 0 && (
                            <span aria-hidden="true" className="text-slate-300">
                              ·
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => skill && onSelectSkill(skill)}
                            className="font-mono text-blue-700 hover:underline"
                          >
                            {slug}
                          </button>
                        </span>
                      );
                    })}
                  </div>
                </td>
                <td className="py-3.5 px-4 text-right whitespace-nowrap">
                  <a
                    href={creator.source_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-blue-700"
                  >
                    <span>Source</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
