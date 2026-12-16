import { describe, expect, it } from 'vitest';
import { sourceKeys, dataKeys } from '../../scripts/i18n-keys';
import { ES } from './i18n-es';
import { tr, setUiLang } from './i18n';

describe('i18n', () => {
  it('alle UI-Texte haben eine spanische Übersetzung', () => {
    const missing = [...sourceKeys(), ...dataKeys()].filter((k) => !(k in ES));
    expect(missing).toEqual([]);
  });
  it('tr() ersetzt Platzhalter und fällt auf Deutsch zurück', () => {
    setUiLang('es');
    expect(tr('{n} Tage in Folge', { n: 5 })).toBe('5 días seguidos');
    expect(tr('Unbekannter Text')).toBe('Unbekannter Text');
    setUiLang('de');
    expect(tr('{n} Tage in Folge', { n: 5 })).toBe('5 Tage in Folge');
  });
});
