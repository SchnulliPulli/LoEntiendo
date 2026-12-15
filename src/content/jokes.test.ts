import { describe, expect, it } from 'vitest';
import { JOKES, randomJoke } from './jokes';

describe('Witze', () => {
  it('eindeutige IDs, vollständige Übersetzungen', () => {
    expect(new Set(JOKES.map((j) => j.id)).size).toBe(JOKES.length);
    for (const j of JOKES) for (const k of ['setup', 'punch', 'setupDe', 'punchDe'] as const) expect(j[k].length).toBeGreaterThan(3);
  });
  it('„harmlos“ liefert nie freche oder morbide Witze, „aus“ keine', () => {
    for (let i = 0; i < 200; i++) expect(['tonto', 'gramatica']).toContain(randomJoke('clean')!.tag);
    expect(randomJoke('off')).toBeNull();
  });
});
