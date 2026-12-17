import { Check, ChevronDown, Copy, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { AgentId, RegistryData } from '../types/registry';
import {
  AGENT_OPTIONS,
  buildRoleStarterPackCommand,
} from '../utils/directory';

interface InstallPackModalProps {
  open: boolean;
  initialRoleSlug: string;
  registry: RegistryData;
  onClose: () => void;
}

export function InstallPackModal({
  open,
  initialRoleSlug,
  registry,
  onClose,
}: InstallPackModalProps) {
  const [roleSlug, setRoleSlug] = useState(
    initialRoleSlug || registry.roles[0]?.slug || 'ceo',
  );
  const [agent, setAgent] = useState<AgentId>('claude-code');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialRoleSlug) {
      setRoleSlug(initialRoleSlug);
    }
  }, [initialRoleSlug]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const selectedRole =
    registry.roles.find((r) => r.slug === roleSlug) ?? registry.roles[0];

  const skillBySlug = new Map(registry.skills.map((s) => [s.slug, s]));
  const packSkills = selectedRole.starter_pack
    .map((slug) => skillBySlug.get(slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const combinedTokens = packSkills.reduce((sum, s) => sum + s.token_count, 0);
  const command = buildRoleStarterPackCommand(selectedRole, registry.repo, agent);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      // Fallback ignored
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-pack-title"
    >
      <div
        className="fixed inset-0 bg-slate-900/45"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-2xl bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2
              id="install-pack-title"
              className="text-lg font-bold text-slate-900"
            >
              Install Role Starter Pack
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Download curated SKILL.md files directly into your local agent directory.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close install pack dialog"
            className="inline-flex items-center justify-center w-10 h-10 -mr-2 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="pack-role-select"
                className="block text-xs font-semibold text-slate-800"
              >
                Business Role
              </label>
              <div className="relative">
                <select
                  id="pack-role-select"
                  value={selectedRole.slug}
                  onChange={(e) => {
                    setRoleSlug(e.target.value);
                    setCopied(false);
                  }}
                  className="appearance-none truncate w-full h-10 pl-3.5 pr-10 text-sm bg-white border border-slate-300 rounded-md text-slate-900 hover:border-slate-400 focus:border-blue-700 focus:outline-none cursor-pointer"
                >
                  {registry.departments.map((dept) => (
                    <optgroup key={dept.slug} label={dept.name}>
                      {registry.roles
                        .filter((r) => r.department === dept.slug)
                        .map((r) => (
                          <option key={r.slug} value={r.slug}>
                            {r.name} ({r.starter_pack.length})
                          </option>
                        ))}
                    </optgroup>
                  ))}
                </select>
                <ChevronDown
                  className="w-4 h-4 text-slate-500 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-slate-800">
                Target AI Agent
              </span>
              <div
                role="group"
                aria-label="Choose target AI agent"
                className="flex flex-wrap gap-1.5"
              >
                {AGENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setAgent(opt.id);
                      setCopied(false);
                    }}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                      agent === opt.id
                        ? 'bg-blue-700 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-900">
                Included in {selectedRole.name} Starter Pack ({packSkills.length}{' '}
                skills)
              </span>
              <span className="font-mono tabular-nums text-slate-500">
                Total context: {combinedTokens} tokens
              </span>
            </div>
            <ul className="divide-y divide-slate-100 border border-slate-200 rounded-md">
              {packSkills.map((skill) => (
                <li
                  key={skill.slug}
                  className="px-3 py-2 flex items-center justify-between gap-3 text-xs"
                >
                  <span className="font-medium text-slate-900 truncate">
                    {skill.name}
                  </span>
                  <span className="font-mono tabular-nums text-slate-500 shrink-0">
                    {skill.token_count}t
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <pre className="p-4 bg-slate-900 text-slate-100 rounded-md text-xs font-mono whitespace-pre-wrap break-words leading-relaxed">
              <code>{command}</code>
            </pre>

            <div className="flex items-center justify-between gap-3 pt-1">
              <span className="text-xs text-slate-500">
                Installs into{' '}
                <code className="font-mono text-slate-700">
                  {AGENT_OPTIONS.find((a) => a.id === agent)?.dirHint}
                </code>
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap"
              >
                {copied ? (
                  <Check className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{copied ? 'Command Copied' : 'Copy Install Script'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
