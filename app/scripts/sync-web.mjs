// Sayt fayllarini app/www ga nusxalaydi (Capacitor shu papkani ilovaga joylaydi).
// Faqat ochiq sayt fayllari olinadi: sinov, hujjat, bot, maxfiy yoki qurilish fayllari tushmaydi.
// ZK_SKIP_PAGES=1 — kimyo kitobi rasmlari (pages/, ~70 MB) ilovaga kiritilmaydi (ular internetdan olinadi).
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const FILE_EXT = new Set(['.html', '.js', '.css', '.webmanifest', '.png', '.jpg', '.webp', '.svg', '.ico']);
export const DIRS = ['assets', 'lib', 'pages'];
// ildizdagi fayllardan olinmaydiganlari (kengaytmasi mos kelsa ham)
export const SKIP_FILES = new Set(['sw.js', '404.html', 'offline.html']);

export function isWebFile(name) {
  return FILE_EXT.has(extname(name).toLowerCase()) && !SKIP_FILES.has(name) && !name.startsWith('.');
}

export function pickRoot(names, { skipPages = false } = {}) {
  return names.filter((n) => isWebFile(n)).concat(DIRS.filter((d) => !(skipPages && d === 'pages') && names.includes(d)));
}

export function sync({ skipPages = process.env.ZK_SKIP_PAGES === '1' } = {}) {
  const here = dirname(fileURLToPath(import.meta.url));
  const repo = join(here, '..', '..');
  const out = join(here, '..', 'www');
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  const names = readdirSync(repo);
  const picked = pickRoot(names, { skipPages });
  for (const n of picked) {
    const src = join(repo, n);
    if (statSync(src).isDirectory()) cpSync(src, join(out, n), { recursive: true });
    else cpSync(src, join(out, n));
  }
  return { out, count: picked.length, skipPages };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const r = sync();
  if (!existsSync(join(r.out, 'index.html'))) { console.error('index.html topilmadi'); process.exit(1); }
  console.log(`app/www tayyor: ${r.count} ta element${r.skipPages ? ' (pages/ siz)' : ''}`);
}
