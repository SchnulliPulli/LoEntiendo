import { describe, expect, it } from 'vitest';
import { accentSlips, attach, pluralize, stressClass, syllables, withStressAt } from './accent';

describe('Akzent-Engine', () => {
  it('Pronomen anhängen setzt die Tilde', () => {
    const cases: [string[], string][] = [[['di', 'me', 'lo'], 'dímelo'], [['levanta', 'te'], 'levántate'], [['levantemos', 'nos'], 'levantémonos'], [['levantad', 'os'], 'levantaos'],
      [['vestid', 'os'], 'vestíos'], [['levante', 'se'], 'levántese'], [['ve', 'te'], 'vete'], [['pon', 'lo'], 'ponlo'], [['diciendo', 'lo'], 'diciéndolo'], [['dé', 'me'], 'deme'], [['cuida', 'te'], 'cuídate'], [['compra', 'se', 'lo'], 'cómpraselo'], [['id', 'os'], 'idos']];
    for (const [[f, ...p], r] of cases) expect(attach(f, ...p)).toBe(r);
  });
  it('Plural behält die Betonung', () => {
    for (const [a, b] of [['canción', 'canciones'], ['joven', 'jóvenes'], ['lápiz', 'lápices'], ['crisis', 'crisis'], ['examen', 'exámenes'], ['carácter', 'caracteres'], ['inglés', 'ingleses'], ['país', 'países']]) expect(pluralize(a)).toBe(b);
  });
  it('Silben & Betonungsklassen', () => {
    expect(syllables('teléfono').join('·')).toBe('te·lé·fo·no');
    expect(syllables('aéreo').join('·')).toBe('a·é·re·o');
    expect(syllables('guitarra').join('·')).toBe('gui·ta·rra');
    expect(stressClass('árbol')).toBe('llana'); expect(stressClass('canción')).toBe('aguda'); expect(stressClass('música')).toBe('esdrújula');
    expect(withStressAt('pais', 2)).toBe('país');
  });
  it('erkennt reine Akzentfehler', () => {
    expect(accentSlips('Esta en casa', 'Está en casa')).toEqual([{ wrote: 'esta', correct: 'está' }]);
    expect(accentSlips('Está en casa', 'Está en casa')).toEqual([]);
  });
});
