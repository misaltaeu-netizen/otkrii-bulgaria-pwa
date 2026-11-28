// Декодира AI илюстрациите от data/place-images/*.json (пакети { slug: base64 webp })
// в public/places/<slug>.webp. Пуска се автоматично преди build и dev (prebuild/predev).
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const srcDir = join(process.cwd(), 'data', 'place-images');
const outDir = join(process.cwd(), 'public', 'places');

if (!existsSync(srcDir)) {
  console.log('[place-images] няма data/place-images, пропускам');
  process.exit(0);
}

mkdirSync(outDir, { recursive: true });
let count = 0;
for (const file of readdirSync(srcDir).sort()) {
  if (!file.endsWith('.json')) continue;
  const bundle = JSON.parse(readFileSync(join(srcDir, file), 'utf8'));
  for (const [slug, b64] of Object.entries(bundle)) {
    if (!/^[a-z0-9-]+$/.test(slug)) continue;
    writeFileSync(join(outDir, `${slug}.webp`), Buffer.from(String(b64), 'base64'));
    count += 1;
  }
}
console.log(`[place-images] декодирани ${count} изображения в public/places`);
