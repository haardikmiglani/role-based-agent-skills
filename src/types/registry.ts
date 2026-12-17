export type AgentId = 'claude-code' | 'cursor' | 'gemini-cli' | 'codex' | 'windsurf';

export type RiskLevel = 'read-only' | 'file-write' | 'shell-exec' | 'external-api';

export type SkillSourceType = 'curated-upstream' | 'official-vendor' | 'role-native';

export interface DepartmentRecord {
  slug: string;
  name: string;
  short_name?: string;
  description: string;
  order: number;
  role_count: number;
  skill_count: number;
  role_slugs: string[];
}

export interface RoleRecord {
  slug: string;
  name: string;
  department: string;
  short_title: string;
  description: string;
  seo_title: string;
  seo_description: string;
  starter_pack: string[];
  skill_count: number;
  skill_slugs: string[];
  website_url: string;
}

export interface CreatorRecord {
  name: string;
  github: string;
  x?: string;
  source_url: string;
  skill_count: number;
  skill_slugs: string[];
  needs_verification: boolean;
}

export interface SkillRecord {
  name: string;
  slug: string;
  source_type: SkillSourceType;
  upstream_repo?: string;
  upstream_url?: string;
  stars_badge_url?: string;
  install_cmd?: string;
  highlights?: string;
  primary_role: string;
  roles: string[];
  summary: string;
  use_cases: string[];
  agents: AgentId[];
  inputs: string[];
  risk_level: RiskLevel;
  creator: {
    name: string;
    github: string;
    x?: string;
    source_url: string;
  };
  tags: string[];
  updated_at: string;
  token_count: number;
  word_count: number;
  file_path: string;
  raw_url: string;
  github_url: string;
  website_url: string;
}

export interface RegistryData {
  schema_version: string;
  generated_at: string;
  repo: string;
  website_base_url: string;
  stats: {
    total_skills: number;
    curated_upstream_skills: number;
    official_vendor_skills: number;
    role_native_skills: number;
    total_roles: number;
    total_departments: number;
    total_creators: number;
  };
  departments: DepartmentRecord[];
  roles: RoleRecord[];
  creators: CreatorRecord[];
  skills: SkillRecord[];
}

export interface SitemapUrlEntry {
  loc: string;
  type: 'index' | 'department' | 'role' | 'skill';
  slug?: string;
  lastmod: string;
  changefreq: string;
  priority: number;
  title: string;
  description: string;
}

export interface SitemapData {
  schema_version: string;
  generated_at: string;
  base_url: string;
  total_urls: number;
  urls: SitemapUrlEntry[];
}
