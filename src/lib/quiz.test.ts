import { describe, expect, it } from 'vitest';
import { VOCAB } from '../content/vocab';
import { germanAnswers } from './generate';
import { spanishAnswers } from './quiz';
import { ttsText } from './speech';

describe('Antworten bei Doppelformen', () => {
  it('nimmt beide Geschlechter an, aber keinen Artikel allein', () => {
    expect(spanishAnswers('el/la ladrón/-ona')).toEqual(['ladrón', 'el ladrón', 'la ladrona', 'ladrona']);
    expect(spanishAnswers('el/la alcalde/-esa')).toContain('la alcaldesa');
    expect(spanishAnswers('innovador/-a')).toEqual(['innovador', 'innovadora']);
    expect(spanishAnswers('el/la testigo')).toEqual(['testigo', 'el testigo', 'la testigo']);
    expect(spanishAnswers('estar enganchado/-a a')).toEqual(['estar enganchado a', 'estar enganchada a']);
    expect(spanishAnswers('el/la hijo/-a único/-a')).toContain('la hija única');
  });
  it('Schreibweise des Kursglossars', () => {
    expect(spanishAnswers('vecino, -a')).toEqual(['vecino', 'vecina']);
    expect(spanishAnswers('profesor, -ora')).toContain('profesora');
    expect(spanishAnswers('dentista, el / la')).toEqual(['dentista', 'el dentista', 'la dentista']);
    expect(spanishAnswers('agua, el (femenino)')).toEqual(['agua', 'el agua']);
    expect(germanAnswers('Lehrer, -in')).toContain('Lehrerin');
  });
  it('Verben mit Ergänzung und Formhinweisen', () => {
    expect(spanishAnswers('buscar algo / a alguien')).toEqual(['buscar algo', 'buscar a alguien', 'buscar']);
    expect(spanishAnswers('soñar (o>ue) con algo / con alguien')).toEqual(['soñar con algo', 'soñar con alguien', 'soñar con']);
    expect(spanishAnswers('estar (está, estás) -estuvo- bien comunicado, -a')).toEqual(['estar bien comunicado', 'estar bien comunicada']);
    expect(spanishAnswers('hervir (e>ie) -herví/hirvió- algo')).toEqual(['hervir algo', 'hervir']);
    expect(spanishAnswers('compañero, -a de piso')).toContain('compañera de piso');
  });
  it('Vorlesen nennt beide Formen', () => {
    expect(ttsText('el/la casero/-a')).toBe('el casero. la casera');
    expect(ttsText('nervioso/-a')).toBe('nervioso. nerviosa');
    expect(ttsText('la fianza')).toBe('la fianza');
    expect(ttsText('estudiante, el')).toBe('estudiante');
    expect(ttsText('Al final, la gente se fue.')).toBe('Al final, la gente se fue.');
  });
  it('Deutsch ebenso', () => {
    expect(germanAnswers('der/die Dieb/-in')).toEqual(expect.arrayContaining(['Dieb', 'der Dieb', 'die Diebin']));
    expect(germanAnswers('der/die Arbeitslose')).toContain('die Arbeitslose');
  });
  it('kein Eintrag hat einen bloßen Artikel oder eine Endung als Lösung', () => {
    const bad = VOCAB.flatMap((v) => [...spanishAnswers(v.es), ...germanAnswers(v.de)].filter((a) => /^(el|la|los|las|der|die|das|-\w+|a alguien)$/.test(a) && !/^mi, tu/.test(v.es) && a !== v.es && a !== v.de).map((a) => `${v.es} = ${v.de}: ${a}`));
    expect(bad).toEqual([]);
  });
});
