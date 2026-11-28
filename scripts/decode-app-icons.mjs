// Декодира иконите на приложението (червения пин от картата) от data/app-icons.json
// в public/. Пуска се автоматично преди build и dev (prebuild/predev).
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'data', 'app-icons.json');
const outDir = join(root, 'public');

mkdirSync(outDir, { recursive: true });
const icons = JSON.parse(readFileSync(src, 'utf8'));
let count = 0;
for (const [name, b64] of Object.entries(icons)) {
  if (name.includes('..') || name.includes('/') || name.includes('\\')) {
    throw new Error(`Невалидно име на икона: ${name}`);
  }
  writeFileSync(join(outDir, name), Buffer.from(String(b64), 'base64'));
  count += 1;
}
console.log(`[app-icons] декодирани ${count} икони в public/`);
