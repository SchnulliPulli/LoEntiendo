/**
 * Importiert eine Kurs-Vokabelliste (Textexport) nach src/content/vocab/<out>.json
 * Aufruf: npx tsx scripts/import-vocab.ts <Vokabeln.txt> <ausgabe-name> [level]
 *
 * Format der Quelle: abwechselnd „U<n> <spanisch>“ / „<deutsch>“; Seitenfüße wie
 * „ELE.O_A1_U1_Persönliche Daten 2“ benennen das Thema der soeben beendeten Seite.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const [, , src, outName = 'kurs', level = 'A1'] = process.argv;
if (!src) { console.error('Usage: import-vocab.ts <datei> [name] [level]'); process.exit(1); }

interface Raw { unit: number; es: string[]; de: string[]; topic?: string }
const lines = readFileSync(src, 'utf8').split(/\r?\n/).map((l) => l.trim());
const footer = /^ELE\.O_[A-Z0-9]+_U(\d+)_(.+?)\s*\d*\s*$/;
const header = /^U(\d+)_(.+?)\s*\d*\s*$/; // erste Zeile der Datei
const unitLine = /^U(\d+)\s+(.*)$/;

const items: Raw[] = [];
let cur: Raw | null = null;
let lead = true; // Anfang der Datei: Einträge ohne U-Präfix, abwechselnd es/de
let leadUnit = 1;
let leadToggle = 0;

for (const line of lines) {
  if (!line) continue;
  const f = footer.exec(line);
  if (f) {
    const topic = f[2].trim();
    for (const it of items) if (!it.topic) it.topic = topic;
    continue;
  }
  if (lead && header.test(line)) { leadUnit = +header.exec(line)![1]; continue; }
  const u = unitLine.exec(line);
  if (u && !/^U\d+_/.test(line)) {
    lead = false;
    cur = { unit: +u[1], es: [u[2]], de: [] };
    items.push(cur);
    continue;
  }
  if (lead) {
    if (leadToggle % 2 === 0) { cur = { unit: leadUnit, es: [line], de: [] }; items.push(cur); } else cur!.de.push(line);
    leadToggle++;
    continue;
  }
  cur?.de.push(line);
}
// Die ersten Einträge ohne Präfix: Thema aus Position (bis „zumo“ = Essen und trinken)
const zumo = items.findIndex((i) => i.es[0] === 'zumo');
items.slice(0, zumo + 1).forEach((i) => (i.topic = 'Essen und trinken'));

// Mehrzeilige Einträge normalisieren
const norm = items.map((i) => {
  let es = i.es.join(' '); let de = i.de.slice();
  if (de.length >= 2 && de[0].startsWith('(')) { es += ' ' + de.shift(); } // Fortsetzung der es-Zeile
  return { unit: i.unit, topic: i.topic ?? 'Verschiedenes', es: es.replace(/\s+/g, ' ').trim(), de: de.join(' / ').replace(/\s+/g, ' ').trim() };
}).filter((i) => i.es && i.de);

// Duplikate (gleiches es+de) zusammenführen, Einheiten sammeln
const map = new Map<string, { es: string; de: string; units: number[]; topic: string }>();
for (const i of norm) {
  const k = (i.es + '|' + i.de).toLowerCase();
  const hit = map.get(k);
  if (hit) { if (!hit.units.includes(i.unit)) hit.units.push(i.unit); } else map.set(k, { es: i.es, de: i.de, units: [i.unit], topic: i.topic });
}
const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
const out = [...map.values()].map((v, n) => ({
  id: `${outName}-${String(n).padStart(4, '0')}-${slug(v.es)}`,
  es: v.es, de: v.de, level, topic: v.topic.replace(/\s*\d+$/, '').replace(/_Adjektive$/, ' (Adjektive)'), units: v.units,
}));
writeFileSync(new URL(`../src/content/vocab/${outName}.json`, import.meta.url), JSON.stringify(out, null, 0).replace(/\},\{/g, '},\n{') + '\n');
const byUnit: Record<number, number> = {};
out.forEach((o) => o.units.forEach((u) => (byUnit[u] = (byUnit[u] ?? 0) + 1)));
console.log(`✓ ${out.length} Einträge (aus ${norm.length} Zeilen). Pro Einheit:`, byUnit);
console.log('Themen:', [...new Set(out.map((o) => o.topic))].length);
