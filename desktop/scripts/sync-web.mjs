import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const desktopDir = join(here, '..');
const src = join(desktopDir, '..', 'index.html');
const dstDir = join(desktopDir, 'web');
const dst = join(dstDir, 'index.html');

if (!existsSync(src)) {
  console.error('[sync-web] 找不到仓库根目录的 index.html');
  process.exit(1);
}

mkdirSync(dstDir, { recursive: true });
copyFileSync(src, dst);
const kb = Math.round(statSync(dst).size / 1024);
console.log(`[sync-web] index.html -> desktop/web/index.html (${kb} KB)`);
