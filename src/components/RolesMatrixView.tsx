import { Terminal } from 'lucide-react';
import type { RegistryData, SkillRecord } from '../types/registry';

interface RolesMatrixViewProps {
  registry: RegistryData;
  onSelectRole: (roleSlug: string) => void;
  onSelectSkill: (skill: SkillRecord) => void;
  onOpenInstallForRole: (roleSlug: string) => void;
}

export function RolesMatrixView({
  registry,
  onSelectRole,
  onSelectSkill,
  onOpenInstallForRole,
}: RolesMatrixViewProps) {
  const skillBySlug = new Map(registry.skills.map((s) => [s.slug, s]));

  return (
    <div className="space-y-8">
      <header className="border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-medium text-slate-500">
            roles.json · {registry.stats.total_roles} roles across{' '}
            {registry.stats.total_departments} departments
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Company Role Taxonomy &amp; SEO Audit
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Every role includes a curated 3–4 skill starter pack, many-to-many mapped
            skills without file duplication, and search-optimized metadata validated
            between 140 and 155 characters for static SSG pages on{' '}
            <span className="font-mono text-slate-800">https://www.haardik.in/tools/agent-skills</span>.
          </p>
        </div>
      </header>

      <div className="space-y-8">
        {registry.departments.map((dept) => {
          const deptRoles = registry.roles.filter(
            (r) => r.department === dept.slug,
          );

          return (
            <section key={dept.slug} className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    {dept.order}. {dept.name}
                  </h2>
                  <p className="text-sm text-slate-600">{dept.description}</p>
                </div>
                <span className="font-mono text-xs tabular-nums text-slate-500">
                  {dept.role_count} roles · {dept.skill_count} unique skills
                </span>
              </div>

              <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[760px]">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <th className="py-2.5 px-4">Role</th>
                      <th className="py-2.5 px-4 text-right">Skills</th>
                      <th className="py-2.5 px-4">Starter Pack</th>
                      <th className="py-2.5 px-4">SEO Meta Description Audit</th>
                      <th className="py-2.5 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {deptRoles.map((role) => {
                      const seoLen = role.seo_description.length;
                      const seoOk = seoLen >= 140 && seoLen <= 155;
                      return (
                        <tr
                          key={role.slug}
                          className="hover:bg-slate-50/70 transition-colors align-top"
                        >
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => onSelectRole(role.slug)}
                              className="font-semibold text-slate-900 hover:text-blue-700 text-left block"
                            >
                              {role.name}
                            </button>
                            <span className="font-mono text-xs text-slate-500">
                              {role.slug} · {role.short_title}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right font-mono text-sm tabular-nums text-slate-900">
                            {role.skill_count}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="flex flex-col gap-1">
                              {role.starter_pack.map((slug) => {
                                const skill = skillBySlug.get(slug);
                                return (
                                  <button
                                    key={slug}
                                    type="button"
                                    onClick={() => skill && onSelectSkill(skill)}
                                    className="font-mono text-xs text-blue-700 hover:underline text-left"
                                  >
                                    {slug}
                                  </button>
                                );
                              })}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 max-w-sm">
                            <p className="text-xs font-medium text-slate-800">
                              {role.seo_title}
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                              {role.seo_description}
                            </p>
                            <p
                              className={`font-mono text-[11px] tabular-nums mt-1 ${
                                seoOk ? 'text-emerald-700' : 'text-amber-700'
                              }`}
                            >
                              {seoLen} chars ({seoOk ? 'Valid 140–155' : 'Check length'})
                            </p>
                          </td>
                          <td className="py-3.5 px-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => onSelectRole(role.slug)}
                                className="px-2.5 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 hover:border-blue-700 hover:text-blue-700 rounded-md transition-colors"
                              >
                                Browse
                              </button>
                              <button
                                type="button"
                                onClick={() => onOpenInstallForRole(role.slug)}
                                aria-label={`Install starter pack for ${role.name}`}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-blue-700 rounded-md transition-colors"
                              >
                                <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Pack</span>
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
