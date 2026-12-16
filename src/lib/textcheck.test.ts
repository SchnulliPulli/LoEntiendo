import { describe, expect, it } from 'vitest';
import { applyFix, checkText, textStats } from './textcheck';

const fixes = (t: string) => checkText(t).filter((i) => i.sure).map((i) => `${i.found}>${i.fix ?? ''}`);

describe('textcheck', () => {
  it('findet fehlende und falsche Tilden', () => {
    expect(fixes('La cancion es facil y tambien dificil.')).toEqual(['cancion>canción', 'facil>fácil', 'tambien>también', 'dificil>difícil']);
    expect(fixes('Ayer fuí al cine y me dió miedo.')).toEqual(['fuí>fui', 'dió>dio']);
  });
  it('Kontextregeln: Fragewörter, está, mí, al/del', () => {
    expect(fixes('¿Donde vives? Esta bien, para mi. Voy a el parque.')).toEqual(['Donde>Dónde', 'Esta>Está', 'mi>mí', 'a el>al']);
  });
  it('meldet keine korrekten Texte', () => {
    expect(checkText('¿Qué tal? Esta casa es mía. Él habló con mi madre el lunes, pero no está aquí.')).toEqual([]);
  });
  it('¿ ¡ fehlen, Monate groß', () => {
    expect(fixes('Vienes en Mayo? Que bien!').length).toBe(3);
  });
  it('applyFix', () => {
    const t = 'Es facil.'; expect(applyFix(t, checkText(t)[0])).toBe('Es fácil.');
  });
  it('Statistik', () => {
    const s = textStats('Primero comemos. Sin embargo, después no salimos porque llueve.', 'B1');
    expect(s.connectors).toEqual(expect.arrayContaining(['primero', 'sin embargo', 'después', 'porque']));
    expect(s.sentences).toBe(2);
  });
});
