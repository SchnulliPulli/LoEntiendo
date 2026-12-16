/** Sammelt alle zu übersetzenden Oberflächentexte (für i18n-es.ts und den Test). */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { NAV_GROUPS, TABBAR } from '../src/components/nav';
import { COURSE } from '../src/content/course';
import { ACHIEVEMENTS } from '../src/lib/achievements';
import { LEVEL_INFO } from '../src/types';
import { CURRICULUM } from '../src/content/curriculum';
import { GAMES } from '../src/games';
import { STEPS } from '../src/components/tourSteps';

const walk = (d: string): string[] => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : /\.tsx?$/.test(f) && !/\.test\./.test(f) ? [p] : []; });
export function sourceKeys(root = 'src'): Set<string> {
  const keys = new Set<string>();
  for (const f of walk(root)) {
    if (f.includes('i18n') || f.includes('/content/')) continue;
    const s = readFileSync(f, 'utf8');
    for (const m of s.matchAll(/\b(?:t|tr)\('((?:[^'\\]|\\.)*)'/g)) keys.add(m[1].replace(/\\'/g, "'").replace(/\\\\/g, '\\'));
  }
  return keys;
}
export function dataKeys(): Set<string> {
  const k = new Set<string>();
  NAV_GROUPS.forEach((g) => { if (g.title) k.add(g.title); g.items.forEach(([, , l, sub]) => { k.add(l); if (sub) k.add(sub); }); });
  TABBAR.forEach((t) => k.add(t.label));
  Object.values(LEVEL_INFO).forEach((l) => { k.add(l.name); k.add(l.desc); });
  Object.values(COURSE).flat().forEach((u) => u && k.add(u.title));
  ACHIEVEMENTS.forEach((a) => { k.add(a.title); k.add(a.desc); });
  CURRICULUM.forEach((c) => k.add(c.area));
  GAMES.forEach((g) => { k.add(g.title); k.add(g.desc); k.add(g.area); });
  STEPS.forEach((s) => { k.add(s.title); k.add(s.body); });
  return k;
}
if (process.argv[2] === 'missing') {
  const { ES } = await import('../src/lib/i18n-es');
  const all = [...sourceKeys(), ...dataKeys()].filter((x) => !(x in ES));
  console.log(JSON.stringify([...new Set(all)], null, 0));
}
