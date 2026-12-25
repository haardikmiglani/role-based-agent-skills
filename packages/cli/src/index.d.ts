export type AgentId = 'claude' | 'cursor' | 'gemini' | 'codex' | 'windsurf';
export type RiskLevel = 'read-only' | 'file-write' | 'shell-exec' | 'external-api';

export interface AgentConfig {
  id: AgentId;
  label: string;
  rootDir: string;
  skillsDir: string;
  /** Set when the folder under the home directory differs from the project one. */
  globalRootDir?: string;
  globalSkillsDir?: string;
}

export interface ParsedSkill {
  frontmatter: Record<string, unknown>;
  body: string;
}

export interface SkillMetrics {
  token_count: number;
  word_count: number;
}

export interface SkillAuditItem {
  file: string;
  slug: string;
  name: string;
  risk_level: string;
  token_count: number;
  word_count: number;
  errors: string[];
  warnings: string[];
  ok: boolean;
}

export interface AuditReport {
  ok: boolean;
  scanned_dirs: string[];
  total_files: number;
  total_tokens: number;
  max_tokens: number | null;
  budget_exceeded: boolean;
  error_count: number;
  warning_count: number;
  files: SkillAuditItem[];
}

export interface CliOptions {
  role?: string;
  roles: boolean;
  all: boolean;
  global: boolean;
  agent?: string;
  dryRun: boolean;
  registry?: string;
  maxTokens: number | null;
  json: boolean;
  help: boolean;
  version: boolean;
}

export interface ParsedCliArgs {
  command: string | null;
  args: string[];
  options: CliOptions;
}

export interface RunCliContext {
  cwd?: string;
  stdout?: { write(chunk: string): unknown };
  stderr?: { write(chunk: string): unknown };
  fetchImpl?: typeof globalThis.fetch;
  /** The folder that --global installs into. Defaults to the user's home folder. */
  home?: string;
}

export declare const CLI_VERSION: string;
export declare const HELP_TEXT: string;
export declare const REPO_SLUG: string;
export declare const DEFAULT_RAW_BASE: string;
export declare const AGENT_CONFIGS: readonly AgentConfig[];
export declare const AGENT_MAP: ReadonlyMap<AgentId, AgentConfig>;
export declare const VALID_AGENT_IDS: readonly AgentId[];
export declare const ALLOWED_RISK_LEVELS: readonly RiskLevel[];
export declare const ALLOWED_AGENTS: readonly string[];
export declare const REQUIRED_SECTIONS: readonly string[];
export declare const SLUG_REGEX: RegExp;

export declare function parseCliArgs(argv: string[]): ParsedCliArgs;
export declare function runCli(argv: string[], context?: RunCliContext): Promise<number>;
export declare function parseAgentList(agentArg: string): AgentId[];
export declare function resolveTargetAgents(
  cwd: string,
  agentArg?: string,
  isGlobal?: boolean,
): Promise<{ agents: AgentId[]; autoDetected: boolean; defaulted: boolean }>;
export declare function findExistingSkillDirs(
  cwd: string,
  agentArg?: string,
  isGlobal?: boolean,
): Promise<Array<{ agent: AgentConfig; dir: string }>>;
export declare function getSkillInstallPath(cwd: string, agentId: AgentId, slug: string, isGlobal?: boolean): string;
export declare function assertTrustedRegistryUrl(rawUrl: string): URL;
export declare function loadRegistryAndRoles(options?: {
  registryPath?: string;
  cwd?: string;
  fetchImpl?: typeof globalThis.fetch;
}): Promise<{ source: string; registry: Record<string, unknown>; roles: Array<Record<string, unknown>> }>;
export declare function loadSkillMarkdown(options: {
  skill: { slug: string; raw_url?: string };
  registryPath?: string;
  cwd?: string;
  fetchImpl?: typeof globalThis.fetch;
}): Promise<string>;
export declare function parseSkillMarkdown(rawContent: string): ParsedSkill;
/** Turns directory details stored as strings under `metadata` back into lists and objects. */
export declare function expandMetadata(frontmatter: Record<string, unknown>): Record<string, unknown>;
export declare function computeMetrics(body: string): SkillMetrics;
export declare function auditSkillContent(filePath: string, rawContent: string): SkillAuditItem;
export declare function runAudit(options?: {
  dir?: string | null;
  cwd?: string;
  maxTokens?: number | null;
  agentArg?: string;
  isGlobal?: boolean;
}): Promise<AuditReport>;
