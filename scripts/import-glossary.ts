/**
 * Importiert Kurs-Glossare (pdftotext -layout) nach src/content/vocab/<out>.json
 * Aufruf: npx tsx scripts/import-glossary.ts <ausgabe-name> <level> <datei.txt>...
 *
 * Format: Seitenkopf „ELE.O A2_U3_<Thema> <n>“, danach Blöcke „U<n> <spanisch>“ + deutsche Zeile(n),
 * getrennt durch Leerzeilen.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const [, , outName, level, ...files] = process.argv;
if (!outName || !level || !files.length) { console.error('Usage: import-glossary.ts <name> <level> <datei>...'); process.exit(1); }

const head = /^\s*ELE\.?O\s*[A-Z0-9]+_U(\d+)_(.+?)\s*\d*\s*$/;
const entry = /^U(\d+)\s+(.+)$/;
const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);

interface Item { es: string; de: string; units: number[]; topic: string }
const map = new Map<string, Item>();
let skipped = 0;

for (const f of files) {
  const lines = readFileSync(f, 'utf8').split(/\r?\n/);
  let topic = 'Verschiedenes';
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const h = head.exec(raw);
    if (h) { topic = h[2].trim().replace(/_Adjektive$/, ' (Adjektive)').replace(/_/g, ' – ').replace('Wöhnungen', 'Wohnungen').replace('Positionbeschreibung', 'Positionsbeschreibung'); continue; }
    const m = entry.exec(raw.trim());
    if (!m) continue;
    const block: string[] = [];
    for (let j = i + 1; j < lines.length && lines[j].trim() && !head.test(lines[j]) && !entry.test(lines[j].trim()); j++) block.push(lines[j].trim());
    let es = m[2].trim();
    while (block.length > 1 && block[0].startsWith('(')) es += ' ' + block.shift();
    const de = block.join(' / ').replace(/\s+/g, ' ').trim();
    es = es.replace(/\s+/g, ' ');
    if (!es || !de) { skipped++; continue; }
    const key = (es + '|' + de).toLowerCase();
    const hit = map.get(key), unit = +m[1];
    if (hit) { if (!hit.units.includes(unit)) hit.units.push(unit); } else map.set(key, { es, de, units: [unit], topic });
  }
}
const out = [...map.values()].map((v, n) => ({ id: `${outName}-${String(n).padStart(4, '0')}-${slug(v.es)}`, es: v.es, de: v.de, level, topic: v.topic, units: v.units }));
writeFileSync(new URL(`../src/content/vocab/${outName}.json`, import.meta.url), JSON.stringify(out).replace(/\},\{/g, '},\n{') + '\n');
const byUnit: Record<number, number> = {};
out.forEach((o) => o.units.forEach((u) => (byUnit[u] = (byUnit[u] ?? 0) + 1)));
console.log(`✓ ${out.length} Einträge (übersprungen: ${skipped}). Pro Einheit:`, byUnit);
const topics = new Map<string, Set<number>>();
out.forEach((o) => { (topics.get(o.topic) ?? topics.set(o.topic, new Set()).get(o.topic)!).add(o.units[0]); });
for (const u of [1, 2, 3, 4, 5, 6, 7, 8]) console.log(`U${u}:`, [...topics].filter(([, s]) => s.has(u)).map(([t]) => t).join(' | '));
