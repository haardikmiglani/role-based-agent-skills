/**
 * Self-contained SKILL.md frontmatter parser, token estimator, and schema constants.
 * Mirrors the parsing and metrics logic in scripts/registry-lib.mjs so packages/cli
 * publishes with zero runtime dependencies and no external workspace imports.
 */

export const ALLOWED_RISK_LEVELS = [
  'read-only',
  'file-write',
  'shell-exec',
  'external-api',
];

export const ALLOWED_AGENTS = [
  'claude-code',
  'cursor',
  'gemini-cli',
  'codex',
  'windsurf',
];

export const REQUIRED_SECTIONS = [
  '## Purpose',
  '## When to Use',
  '## Instructions',
  '## Guardrails',
  '## Example Prompt',
];

export const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function parseYamlScalar(raw) {
  const value = raw.trim();
  if (value === '') return '';
  if (value === 'true') return true;
  if (value === 'false') return false;
  if (value === 'null') return null;

  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1).replace(/\\"/g, '"').replace(/\\'/g, "'");
  }

  if (value.startsWith('[') && value.endsWith(']')) {
    const inner = value.slice(1, -1).trim();
    if (!inner) return [];
    const items = [];
    let current = '';
    let inQuote = null;
    for (let i = 0; i < inner.length; i += 1) {
      const ch = inner[i];
      if (inQuote) {
        if (ch === inQuote && inner[i - 1] !== '\\') {
          inQuote = null;
        }
        current += ch;
      } else if (ch === '"' || ch === "'") {
        inQuote = ch;
        current += ch;
      } else if (ch === ',') {
        items.push(parseYamlScalar(current));
        current = '';
      } else {
        current += ch;
      }
    }
    if (current.trim().length > 0) {
      items.push(parseYamlScalar(current));
    }
    return items;
  }

  if (/^-?\d+(\.\d+)?$/.test(value)) {
    return Number(value);
  }

  return value;
}

/**
 * Splits a SKILL.md document into parsed YAML frontmatter and trimmed Markdown body.
 */
export function parseSkillMarkdown(rawContent) {
  const normalized = rawContent.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    throw new Error('Missing or malformed YAML frontmatter delimiters (---).');
  }

  const yamlBlock = match[1];
  const body = match[2].trim();
  const data = {};
  const lines = yamlBlock.split('\n');

  let currentKey = null;

  for (let idx = 0; idx < lines.length; idx += 1) {
    const line = lines[idx];
    if (!line.trim() || line.trim().startsWith('#')) {
      continue;
    }

    const indent = line.search(/\S/);
    const trimmed = line.trim();

    if (indent === 0) {
      const colonIdx = trimmed.indexOf(':');
      if (colonIdx === -1) {
        throw new Error(`Invalid frontmatter line ${idx + 1}: "${line}"`);
      }
      const key = trimmed.slice(0, colonIdx).trim();
      const rest = trimmed.slice(colonIdx + 1).trim();
      currentKey = key;

      if (rest === '') {
        let nextLine = '';
        for (let j = idx + 1; j < lines.length; j += 1) {
          if (lines[j].trim() && !lines[j].trim().startsWith('#')) {
            nextLine = lines[j].trim();
            break;
          }
        }
        if (nextLine.startsWith('- ')) {
          data[key] = [];
        } else {
          data[key] = {};
        }
      } else {
        data[key] = parseYamlScalar(rest);
      }
    } else {
      if (!currentKey) {
        throw new Error(`Unexpected indented line ${idx + 1}: "${line}"`);
      }
      if (trimmed.startsWith('- ')) {
        if (!Array.isArray(data[currentKey])) {
          data[currentKey] = [];
        }
        data[currentKey].push(parseYamlScalar(trimmed.slice(2)));
      } else {
        const colonIdx = trimmed.indexOf(':');
        if (colonIdx === -1) {
          throw new Error(`Invalid nested frontmatter line ${idx + 1}: "${line}"`);
        }
        const subKey = trimmed.slice(0, colonIdx).trim();
        const subVal = trimmed.slice(colonIdx + 1).trim();
        if (
          typeof data[currentKey] !== 'object' ||
          data[currentKey] === null ||
          Array.isArray(data[currentKey])
        ) {
          data[currentKey] = {};
        }
        data[currentKey][subKey] = parseYamlScalar(subVal);
      }
    }
  }

  return { frontmatter: data, body };
}

/**
 * Computes approximate context token cost (ceil(body.length / 4)) and word count.
 */
export function computeMetrics(body) {
  const token_count = Math.ceil(body.length / 4);
  const word_count = body.trim() ? body.trim().split(/\s+/).length : 0;
  return { token_count, word_count };
}
