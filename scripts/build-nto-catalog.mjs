/**
 * Сглобява data/places.json от 100-те НТО.
 * Геокодира новите обекти през Nominatim и пази кеш в data/nto-geocode-cache.json.
 *
 *   node scripts/build-nto-catalog.mjs
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { NTO_SITES } from './nto-sites.mjs';

const root = process.cwd();
const placesPath = join(root, 'data', 'places.json');
const cachePath = join(root, 'data', 'nto-geocode-cache.json');

const BG = { minLat: 41.2, maxLat: 44.25, minLng: 22.3, maxLng: 28.65 };

function inBulgaria(lat, lng) {
  return lat >= BG.minLat && lat <= BG.maxLat && lng >= BG.minLng && lng <= BG.maxLng;
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function loadCache() {
  if (!existsSync(cachePath)) return {};
  return JSON.parse(readFileSync(cachePath, 'utf8'));
}

async function geocode(query) {
  const url = new URL('https://nominatim.openstreetmap.org/search');
  url.searchParams.set('format', 'jsonv2');
  url.searchParams.set('countrycodes', 'bg');
  url.searchParams.set('limit', '5');
  url.searchParams.set('q', query);
  let res;
  for (let attempt = 1; attempt <= 4; attempt++) {
    res = await fetch(url, {
      headers: {
        'User-Agent': 'OtkriiBulgaria/1.2 (catalog rebuild; https://otkrii-bulgaria-pwa.vercel.app)',
        'Accept-Language': 'bg',
      },
    });
    if (res.status !== 429 && res.status !== 503) break;
    console.log(`  Nominatim ${res.status}, нов опит ${attempt} за ${query}`);
    await sleep(2000 * attempt);
  }
  if (!res.ok) throw new Error(`Nominatim ${res.status} for ${query}`);
  const rows = await res.json();
  if (!Array.isArray(rows) || rows.length === 0) return null;
  const hit =
    rows.find((r) => inBulgaria(Number(r.lat), Number(r.lon))) ?? rows[0];
  return {
    lat: Number(hit.lat),
    lng: Number(hit.lon),
    display: hit.display_name,
    type: hit.type,
    category: hit.category,
    matchedQuery: query,
  };
}

async function geocodeFirst(queries) {
  let last = null;
  for (const query of queries) {
    if (last) await sleep(1100);
    last = query;
    const geo = await geocode(query);
    if (geo) return geo;
    console.log(`  няма резултат: ${query}`);
  }
  throw new Error(`Няма резултат за: ${queries.join(' | ')}`);
}

function stampLine(stamp) {
  return `Обект №${stamp} от „100 национални туристически обекта“. Печатът се поставя на място.`;
}

function withStamp(practical, stamp) {
  const line = stampLine(stamp);
  if (!practical) return line;
  if (practical.includes('100 национални')) return practical;
  return `${line} ${practical}`;
}

const existing = JSON.parse(readFileSync(placesPath, 'utf8'));
const byName = new Map(existing.map((p) => [p.name, p]));
const cache = loadCache();
let network = false;

const output = [];
const warnings = [];

for (const site of NTO_SITES) {
  if (site.matchName) {
    const src = byName.get(site.matchName);
    if (!src) {
      throw new Error(`Липсва съществуващо място: ${site.matchName}`);
    }
    output.push({
      ...src,
      stamp: site.stamp,
      practical: withStamp(src.practical || '', site.stamp),
    });
    continue;
  }

  let geo = site.override
    ? { lat: site.override.lat, lng: site.override.lng, display: site.override.display || site.name }
    : cache[site.query];
  if (!geo) {
    if (network) await sleep(1100);
    network = true;
    const queries = [site.query, ...(site.fallbacks || [])];
    if (site.expect) queries.push(`${site.expect}, България`);
    geo = await geocodeFirst(queries);
    cache[site.query] = geo;
    writeFileSync(cachePath, JSON.stringify(cache, null, 2));
    console.log(`#${site.stamp} ${geo.lat.toFixed(5)}, ${geo.lng.toFixed(5)}  ${site.name}`);
    console.log(`    ${geo.display}`);
  }

  if (!inBulgaria(geo.lat, geo.lng)) {
    warnings.push(`#${site.stamp} извън България: ${geo.lat}, ${geo.lng} (${site.query})`);
  }
  if (!site.override && site.expect && !String(geo.display).toLowerCase().includes(site.expect.toLowerCase())) {
    warnings.push(`#${site.stamp} „${site.expect}“ не е в адреса: ${geo.display}`);
  }

  output.push({
    name: site.name,
    description: site.description,
    lat: Math.round(geo.lat * 1e6) / 1e6,
    lng: Math.round(geo.lng * 1e6) / 1e6,
    imageUrl: '',
    category: site.category,
    region: site.region,
    practical: stampLine(site.stamp) + ' Провери работното време преди посещение.',
    imageAuthor: '',
    imageLicense: '',
    imageSourceUrl: '',
    imageIsAi: false,
    wikiUrl: '',
    stamp: site.stamp,
  });
}

const stamps = output.map((p) => p.stamp);
const names = output.map((p) => p.name);
if (output.length !== 100) throw new Error(`Очаквани 100 обекта, има ${output.length}`);
if (new Set(stamps).size !== 100) throw new Error('Дублирани номера на печати');
if (new Set(names).size !== 100) throw new Error('Дублирани имена');
const nums = stamps.map(Number).sort((a, b) => a - b);
for (let i = 0; i < 100; i++) {
  if (nums[i] !== i + 1) throw new Error(`Липсва печат №${i + 1}`);
}

writeFileSync(placesPath, JSON.stringify(output, null, 2) + '\n');
writeFileSync(cachePath, JSON.stringify(cache, null, 2) + '\n');
console.log(`Записани ${output.length} обекта в data/places.json`);
if (warnings.length) {
  console.log('ПРЕДУПРЕЖДЕНИЯ:');
  for (const w of warnings) console.log(' - ' + w);
  process.exitCode = 2;
}
