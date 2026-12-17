#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildRegistryPayload,
  buildSitemapPayload,
  injectReadmeCreators,
  injectReadmeHallOfFame,
  injectReadmeRoleIndex,
  parseSkillMarkdown,
  renderReadmeCreators,
  renderReadmeHallOfFame,
  renderReadmeRoleIndex,
  validateRepositoryData,
} from './registry-lib.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const args = new Set(process.argv.slice(2));
const validateOnly = args.has('--validate-only');

function readJson(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw);
}

function loadSkills(skillsRoot) {
  if (!fs.existsSync(skillsRoot)) {
    throw new Error(`Skills directory not found at ${skillsRoot}`);
  }

  const entries = fs
    .readdirSync(skillsRoot, { withFileTypes: true })
    .filter((dirent) => dirent.isDirectory())
    .map((dirent) => dirent.name)
    .sort();

  const parsedSkills = [];
  const parseErrors = [];

  for (const folder of entries) {
    const skillFile = path.join(skillsRoot, folder, 'SKILL.md');
    if (!fs.existsSync(skillFile)) {
      parseErrors.push(`skills/${folder}/ is missing SKILL.md`);
      continue;
    }
    try {
      const content = fs.readFileSync(skillFile, 'utf8');
      const { frontmatter, body } = parseSkillMarkdown(content);
      parsedSkills.push({ folder, frontmatter, body });
    } catch (err) {
      parseErrors.push(`skills/${folder}/SKILL.md: ${err.message}`);
    }
  }

  return { parsedSkills, parseErrors };
}

function main() {
  const departmentsPath = path.join(ROOT_DIR, 'departments.json');
  const rolesPath = path.join(ROOT_DIR, 'roles.json');
  const skillsDir = path.join(ROOT_DIR, 'skills');
  const readmePath = path.join(ROOT_DIR, 'README.md');
  const registryPath = path.join(ROOT_DIR, 'registry.json');
  const sitemapPath = path.join(ROOT_DIR, 'sitemap-data.json');

  const departments = readJson(departmentsPath);
  const roles = readJson(rolesPath);
  const { parsedSkills, parseErrors } = loadSkills(skillsDir);

  const { errors, warnings } = validateRepositoryData({
    departments,
    roles,
    skills: parsedSkills,
  });

  const allErrors = [...parseErrors, ...errors];

  if (warnings.length > 0) {
    console.warn(`\nWarnings (${warnings.length}):`);
    for (const warning of warnings) {
      console.warn(`  - ${warning}`);
    }
  }

  if (allErrors.length > 0) {
    console.error(`\nValidation failed with ${allErrors.length} error(s):`);
    for (const err of allErrors) {
      console.error(`  x ${err}`);
    }
    process.exit(1);
  }

  const registry = buildRegistryPayload({
    departments,
    roles,
    skills: parsedSkills,
  });

  const totalTokens = registry.skills.reduce((sum, s) => sum + s.token_count, 0);
  const avgTokens = Math.round(totalTokens / registry.skills.length);

  console.log(
    `Validated ${registry.stats.total_skills} skills (${registry.stats.curated_upstream_skills} viral upstream, ${registry.stats.official_vendor_skills} official vendor, ${registry.stats.role_native_skills} role-native) across ${registry.stats.total_roles} roles and ${registry.stats.total_departments} departments (${registry.stats.total_creators} creators, avg ${avgTokens} tokens/skill).`,
  );

  if (validateOnly) {
    console.log('Validation passed (--validate-only). No files written.');
    return;
  }

  fs.writeFileSync(registryPath, `${JSON.stringify(registry, null, 2)}\n`, 'utf8');
  console.log(`Generated ${path.relative(ROOT_DIR, registryPath)}`);

  const sitemap = buildSitemapPayload(registry);
  fs.writeFileSync(sitemapPath, `${JSON.stringify(sitemap, null, 2)}\n`, 'utf8');
  console.log(
    `Generated ${path.relative(ROOT_DIR, sitemapPath)} (${sitemap.total_urls} URLs)`,
  );

  if (fs.existsSync(readmePath)) {
    let readmeRaw = fs.readFileSync(readmePath, 'utf8');
    if (readmeRaw.includes('<!-- HALL_OF_FAME:START -->')) {
      const hallOfFameMd = renderReadmeHallOfFame(registry);
      readmeRaw = injectReadmeHallOfFame(readmeRaw, hallOfFameMd);
    }
    if (readmeRaw.includes('<!-- CREATORS:START -->')) {
      const creatorsMd = renderReadmeCreators(registry);
      readmeRaw = injectReadmeCreators(readmeRaw, creatorsMd);
    }
    const roleIndexMd = renderReadmeRoleIndex(registry);
    const updatedReadme = injectReadmeRoleIndex(readmeRaw, roleIndexMd);
    fs.writeFileSync(readmePath, updatedReadme, 'utf8');
    console.log(
      `Updated ${path.relative(ROOT_DIR, readmePath)} Hall of Fame, creators & role index`,
    );
  } else {
    console.error('README.md not found — cannot update role index.');
    process.exit(1);
  }
}

main();
