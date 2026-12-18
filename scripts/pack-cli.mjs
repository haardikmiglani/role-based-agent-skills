import { cpSync, mkdtempSync, rmSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const stage = mkdtempSync(join(tmpdir(), 'roles-skills-'));
const downloads = join(root, 'downloads');
try {
  mkdirSync(downloads, { recursive: true });
  cpSync(join(root, 'packages/cli'), stage, { recursive: true });
  for (const item of ['skills', 'roles.json', 'registry.json']) {
    cpSync(join(root, item), join(stage, item), { recursive: true });
  }
  execFileSync('npm', ['pack', '--ignore-scripts', '--pack-destination', downloads], { cwd: stage, stdio: 'inherit' });
} finally {
  rmSync(stage, { recursive: true, force: true });
}
