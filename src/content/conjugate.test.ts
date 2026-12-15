import { describe, expect, it } from 'vitest';
import { condicional, futuro, gerundio, imperativo, subjImpf, subjPres } from './conjugate';
import { makeVerb, verbByInf } from './verbs';

const v = (inf: string) => verbByInf(inf)!;
describe('Konjugator', () => {
  it('subjuntivo presente', () => {
    expect(subjPres(v('hablar'))).toEqual(['hable', 'hables', 'hable', 'hablemos', 'habléis', 'hablen']);
    expect(subjPres(v('tener'))[3]).toBe('tengamos');
    expect(subjPres(v('dormir'))).toEqual(['duerma', 'duermas', 'duerma', 'durmamos', 'durmáis', 'duerman']);
    expect(subjPres(v('preferir'))[3]).toBe('prefiramos');
    expect(subjPres(v('pedir'))[3]).toBe('pidamos');
    expect(subjPres(v('seguir'))[0]).toBe('siga');
    expect(subjPres(v('empezar'))).toEqual(['empiece', 'empieces', 'empiece', 'empecemos', 'empecéis', 'empiecen']);
    expect(subjPres(v('jugar'))[0]).toBe('juegue');
    expect(subjPres(v('llegar'))[0]).toBe('llegue');
    expect(subjPres(v('conocer'))[0]).toBe('conozca');
    expect(subjPres(v('querer'))[3]).toBe('queramos');
    expect(subjPres(v('ir'))[0]).toBe('vaya');
    expect(subjPres(v('ver'))[0]).toBe('vea');
    expect(subjPres(v('decir'))[3]).toBe('digamos');
  });
  it('subjuntivo imperfecto', () => {
    expect(subjImpf(v('hablar'))).toEqual(['hablara', 'hablaras', 'hablara', 'habláramos', 'hablarais', 'hablaran']);
    expect(subjImpf(v('tener'))[3]).toBe('tuviéramos');
    expect(subjImpf(v('ser'))[0]).toBe('fuera');
    expect(subjImpf(v('decir'))[0]).toBe('dijera');
    expect(subjImpf(v('dormir'))[0]).toBe('durmiera');
    expect(subjImpf(v('leer'))[0]).toBe('leyera');
  });
  it('futuro, condicional, gerundio, imperativo', () => {
    expect(futuro(v('tener'))[0]).toBe('tendré');
    expect(futuro(v('hablar'))[5]).toBe('hablarán');
    expect(condicional(v('decir'))[0]).toBe('diría');
    expect(gerundio(v('leer'))).toBe('leyendo');
    expect(gerundio(v('dormir'))).toBe('durmiendo');
    expect(gerundio(v('pedir'))).toBe('pidiendo');
    expect(gerundio(v('levantarse'))).toBe('levantándose');
    expect(imperativo(v('hacer'))![0]).toEqual(['tú', 'haz', 'no hagas']);
    expect(imperativo(v('hablar'))![3]).toEqual(['vosotros', 'hablad', 'no habléis']);
  });
  it('makeVerb für unbekannte regelmäßige Verben', () => {
    const m = makeVerb('caminar')!;
    expect(m.pres[0]).toBe('camino');
    expect(subjPres(m)[0]).toBe('camine');
    expect(makeVerb('xyz')).toBeNull();
  });
});
