import type { VocabItem } from '../types';
import { SpeakButton } from './SpeakButton';
import { TapText } from './TapText';

/** Lückensatz aus dem markierten Beispiel – nur wenn genau eine Stelle markiert ist */
export function clozeOf(v: VocabItem): { before: string; word: string; after: string } | null {
  const p = v.marked?.split('*');
  return p?.length === 3 ? { before: p[0], word: p[1].replace(/[¿?¡!.,]/g, '').trim(), after: p[2] } : null;
}

/** Beispielsatz mit hervorgehobenem Wort, Anhören und Übersetzung */
export function ExampleLine({ v }: { v: VocabItem }) {
  if (!v.example) return null;
  return (
    <p className="ex-line"><i><TapText text={v.marked ?? v.example} /></i> <SpeakButton text={v.example} />{v.exampleDe && <><br /><small className="muted">{v.exampleDe}</small></>}</p>
  );
}
