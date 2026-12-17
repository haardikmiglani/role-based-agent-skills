import { useMemo, useState } from 'react';
import { CreatorsView } from './components/CreatorsView';
import { DirectoryView } from './components/DirectoryView';
import { InstallPackModal } from './components/InstallPackModal';
import { RepoFilesView } from './components/RepoFilesView';
import { RoleSidebar } from './components/RoleSidebar';
import { RolesMatrixView } from './components/RolesMatrixView';
import { SkillInspectorDrawer } from './components/SkillInspectorDrawer';
import { TopBar, type ActiveTab } from './components/TopBar';
import {
  companyMapUrl,
  readmeBannerUrl,
  registryData,
  repositoryFiles,
  sitemapData,
  skillMarkdownBySlug,
  workflowDiagramUrl,
} from './data/repositoryData';
import type { AgentId, RiskLevel, SkillRecord } from './types/registry';
import { filterSkills, type SourceOriginFilter } from './utils/directory';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('directory');
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAgent, setSelectedAgent] = useState<AgentId | 'all'>('all');
  const [selectedRisk, setSelectedRisk] = useState<RiskLevel | 'all'>('all');
  const [selectedSource, setSelectedSource] = useState<SourceOriginFilter>('all');
  const [inspectedSkill, setInspectedSkill] = useState<SkillRecord | null>(null);
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [installModalRole, setInstallModalRole] = useState<string>('ceo');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const activeDepartmentObj = useMemo(
    () =>
      selectedDepartment
        ? registryData.departments.find((d) => d.slug === selectedDepartment) ?? null
        : null,
    [selectedDepartment],
  );

  const activeRoleObj = useMemo(
    () =>
      selectedRole
        ? registryData.roles.find((r) => r.slug === selectedRole) ?? null
        : null,
    [selectedRole],
  );

  const filteredSkills = useMemo(
    () =>
      filterSkills(registryData.skills, registryData.roles, {
        query: searchQuery,
        department: selectedDepartment,
        role: selectedRole,
        agent: selectedAgent,
        riskLevel: selectedRisk,
        sourceOrigin: selectedSource,
      }),
    [searchQuery, selectedDepartment, selectedRole, selectedAgent, selectedRisk, selectedSource],
  );

  const handleSelectAll = () => {
    setActiveTab('directory');
    setSelectedDepartment(null);
    setSelectedRole(null);
  };

  const handleSelectDepartment = (deptSlug: string) => {
    setActiveTab('directory');
    setSelectedDepartment(deptSlug);
    setSelectedRole(null);
  };

  const handleSelectRole = (roleSlug: string) => {
    setActiveTab('directory');
    setSelectedDepartment(null);
    setSelectedRole(roleSlug);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedDepartment(null);
    setSelectedRole(null);
    setSelectedAgent('all');
    setSelectedRisk('all');
    setSelectedSource('all');
  };

  const handleOpenInstallForRole = (roleSlug: string) => {
    setInstallModalRole(roleSlug);
    setInstallModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenInstallModal={() =>
          handleOpenInstallForRole(selectedRole ?? 'ceo')
        }
        onToggleMobileNav={() => setMobileNavOpen((prev) => !prev)}
      />

      <div className="flex-1 w-full max-w-[1440px] mx-auto flex">
        <RoleSidebar
          departments={registryData.departments}
          roles={registryData.roles}
          totalSkills={registryData.stats.total_skills}
          selectedDepartment={selectedDepartment}
          selectedRole={selectedRole}
          activeTab={activeTab}
          mobileOpen={mobileNavOpen}
          onSelectAll={handleSelectAll}
          onSelectDepartment={handleSelectDepartment}
          onSelectRole={handleSelectRole}
          onSelectTab={setActiveTab}
          onCloseMobile={() => setMobileNavOpen(false)}
        />

        <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {activeTab === 'directory' && (
            <DirectoryView
              registry={registryData}
              filteredSkills={filteredSkills}
              activeDepartment={activeDepartmentObj}
              activeRole={activeRoleObj}
              searchQuery={searchQuery}
              selectedAgent={selectedAgent}
              selectedRisk={selectedRisk}
              selectedSource={selectedSource}
              onSearchChange={setSearchQuery}
              onAgentChange={setSelectedAgent}
              onRiskChange={setSelectedRisk}
              onSourceChange={setSelectedSource}
              onResetFilters={handleResetFilters}
              onSelectSkill={setInspectedSkill}
              onSelectRole={handleSelectRole}
              onOpenInstallForRole={handleOpenInstallForRole}
            />
          )}

          {activeTab === 'roles' && (
            <RolesMatrixView
              registry={registryData}
              onSelectRole={handleSelectRole}
              onSelectSkill={setInspectedSkill}
              onOpenInstallForRole={handleOpenInstallForRole}
            />
          )}

          {activeTab === 'creators' && (
            <CreatorsView
              registry={registryData}
              onSelectSkill={setInspectedSkill}
            />
          )}

          {activeTab === 'repo' && (
            <RepoFilesView
              files={repositoryFiles}
              registry={registryData}
              bannerUrl={readmeBannerUrl}
              companyMapUrl={companyMapUrl}
              workflowUrl={workflowDiagramUrl}
              sitemapUrlCount={sitemapData.total_urls}
              onSelectSkill={setInspectedSkill}
            />
          )}

          <footer className="mt-12 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
            <span>
              MIT Licensed ·{' '}
              <a
                href={`https://github.com/${registryData.repo}`}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-slate-700 hover:text-blue-700"
              >
                {registryData.repo}
              </a>
            </span>
            <span>
              Companion directory:{' '}
              <a
                href={registryData.website_base_url}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-slate-700 hover:text-blue-700"
              >
                www.haardik.in/tools/agent-skills
              </a>
            </span>
          </footer>
        </main>
      </div>

      <SkillInspectorDrawer
        skill={inspectedSkill}
        rawMarkdown={
          inspectedSkill ? skillMarkdownBySlug[inspectedSkill.slug] ?? '' : ''
        }
        roles={registryData.roles}
        onClose={() => setInspectedSkill(null)}
        onSelectRole={handleSelectRole}
      />

      <InstallPackModal
        open={installModalOpen}
        initialRoleSlug={installModalRole}
        registry={registryData}
        onClose={() => setInstallModalOpen(false)}
      />
    </div>
  );
}
