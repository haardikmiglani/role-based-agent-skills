import { X } from 'lucide-react';
import type { DepartmentRecord, RoleRecord } from '../types/registry';
import type { ActiveTab } from './TopBar';

interface RoleSidebarProps {
  departments: DepartmentRecord[];
  roles: RoleRecord[];
  totalSkills: number;
  selectedDepartment: string | null;
  selectedRole: string | null;
  activeTab: ActiveTab;
  mobileOpen: boolean;
  onSelectAll: () => void;
  onSelectDepartment: (deptSlug: string) => void;
  onSelectRole: (roleSlug: string) => void;
  onSelectTab: (tab: ActiveTab) => void;
  onCloseMobile: () => void;
}

const MOBILE_TABS: Array<{ id: ActiveTab; label: string }> = [
  { id: 'directory', label: 'Directory' },
  { id: 'roles', label: 'Roles' },
  { id: 'creators', label: 'Creators' },
  { id: 'repo', label: 'Repo Files' },
];

export function RoleSidebar({
  departments,
  roles,
  totalSkills,
  selectedDepartment,
  selectedRole,
  activeTab,
  mobileOpen,
  onSelectAll,
  onSelectDepartment,
  onSelectRole,
  onSelectTab,
  onCloseMobile,
}: RoleSidebarProps) {
  const isAllActive =
    activeTab === 'directory' && !selectedDepartment && !selectedRole;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white">
      <div className="lg:hidden flex items-center justify-between px-4 h-14 border-b border-slate-200 shrink-0">
        <span className="font-display text-sm font-semibold text-slate-900">
          Navigation
        </span>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="inline-flex items-center justify-center w-10 h-10 -mr-2 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <div className="md:hidden px-4 py-3 border-b border-slate-200 grid grid-cols-2 gap-1.5">
        {MOBILE_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              onSelectTab(tab.id);
              onCloseMobile();
            }}
            className={`px-3 py-2 text-xs font-medium rounded-md text-left whitespace-nowrap transition-colors ${
              activeTab === tab.id
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <nav
        aria-label="Departments and business roles"
        className="flex-1 overflow-y-auto px-3 py-4 space-y-5"
      >
        <div>
          <button
            type="button"
            onClick={() => {
              onSelectAll();
              onCloseMobile();
            }}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              isAllActive
                ? 'bg-blue-50 text-blue-700'
                : 'text-slate-800 hover:bg-slate-100'
            }`}
          >
            <span>All Business Skills</span>
            <span className="font-mono text-xs tabular-nums text-slate-500">
              {totalSkills}
            </span>
          </button>
        </div>

        {departments.map((dept) => {
          const deptRoles = roles.filter((r) => r.department === dept.slug);
          const isDeptSelected =
            activeTab === 'directory' &&
            selectedDepartment === dept.slug &&
            !selectedRole;

          return (
            <div key={dept.slug} className="space-y-1">
              <button
                type="button"
                onClick={() => {
                  onSelectDepartment(dept.slug);
                  onCloseMobile();
                }}
                className={`w-full flex items-center justify-between px-3 py-1.5 rounded-md text-xs font-semibold tracking-tight transition-colors ${
                  isDeptSelected
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span className="truncate">{dept.name}</span>
                <span className="font-mono text-[11px] tabular-nums ml-2 shrink-0">
                  {dept.skill_count}
                </span>
              </button>

              <ul className="space-y-0.5 pl-1">
                {deptRoles.map((role) => {
                  const isRoleSelected =
                    activeTab === 'directory' && selectedRole === role.slug;
                  return (
                    <li key={role.slug}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectRole(role.slug);
                          onCloseMobile();
                        }}
                        className={`w-full flex items-center justify-between px-3 py-1.5 rounded-md text-sm transition-colors ${
                          isRoleSelected
                            ? 'bg-blue-700 text-white font-medium'
                            : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <span className="truncate">{role.name}</span>
                        <span
                          className={`font-mono text-xs tabular-nums ml-2 shrink-0 ${
                            isRoleSelected ? 'text-blue-100' : 'text-slate-400'
                          }`}
                        >
                          {role.skill_count}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-200 bg-white sticky top-14 h-[calc(100vh-3.5rem)]">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Role navigation menu"
        >
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full border-r border-slate-200 bg-white">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
