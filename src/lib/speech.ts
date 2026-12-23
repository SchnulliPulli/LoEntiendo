import type { Settings } from '../types';
import { genderForms } from './quiz';

/** „el/la casero/-a“ → „el casero. la casera“ */
export const spokenForms = (s: string) => { const f = genderForms(s.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim()); return f ? (f.length > 2 ? f.slice(1, 3) : f).join('. ') : s; };

/** Entfernt Lernhinweise („(e>ie)“, „, -a“, „, el“) für die Sprachausgabe */
const running = (s: string) => /[.!?…:;][»”"')]*\s*$/.test(s) || s.trim().split(/\s+/).length > 7;
export const ttsText = (s: string) =>
  // Fließtext nicht kürzen: „Al final, la gente …“ braucht sein „la“
  running(s) ? s.replace(/\s*\/\s*/g, '. ').replace(/\s+/g, ' ').trim() :
  spokenForms(s).replace(/\([^)]*\)/g, ' ').replace(/,\s*-\w+/g, '').replace(/,\s*(el|la|los|las)\b/g, '').replace(/\s*\/\s*/g, '. ').replace(/\s+/g, ' ').trim();

/** Stimme wählen; mit `localOnly` nur Stimmen, die auf dem Gerät erzeugt werden (keine Übertragung). null = keine erlaubte Stimme. */
let preferred = '';
export const setPreferredVoice = (n?: string) => { preferred = n ?? ''; };
export function pickVoice(lang: string, localOnly: boolean): SpeechSynthesisVoice | null | undefined {
  const all = window.speechSynthesis.getVoices().filter((x) => x.lang.replace('_', '-').startsWith('es'));
  const voices = localOnly ? all.filter((x) => x.localService) : all;
  if (localOnly && all.length && !voices.length) return null;
  const pv = preferred && voices.find((x) => x.name === preferred);
  if (pv) return pv;
  return voices.find((x) => x.lang.replace('_', '-') === lang && x.localService) ?? voices.find((x) => x.lang.replace('_', '-') === lang) ?? voices.find((x) => x.localService) ?? voices[0];
}
/** Spanische Stimmen mit Angabe, ob sie lokal laufen */
export const spanishVoices = () => (ttsSupported() ? window.speechSynthesis.getVoices().filter((x) => x.lang.startsWith('es')) : []);
export const ttsSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

export function speak(text: string, s: Pick<Settings, 'dialect' | 'ttsRate'> & { localVoices?: boolean }, onEnd?: () => void, opt: { pitch?: number; onStart?: () => void; onWord?: () => void } = {}) {
  if (!ttsSupported()) return onEnd?.();
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(ttsText(text));
  u.lang = s.dialect;
  u.rate = s.ttsRate;
  const v = pickVoice(s.dialect, !!s.localVoices);
  if (v === null) return onEnd?.(); // nur lokale Stimmen erlaubt, aber keine vorhanden
  if (v) u.voice = v;
  if (opt.pitch) u.pitch = opt.pitch;
  u.onstart = () => opt.onStart?.();
  u.onboundary = () => opt.onWord?.();
  u.onend = () => onEnd?.();
  u.onerror = () => onEnd?.();
  window.speechSynthesis.speak(u);
}

type SR = {
  lang: string; interimResults: boolean; maxAlternatives: number; continuous: boolean;
  start(): void; stop(): void;
  onresult: ((e: any) => void) | null; onerror: ((e: any) => void) | null; onend: (() => void) | null;
};
const SRCtor = (): (new () => SR) | null =>
  typeof window === 'undefined' ? null : (window as any).SpeechRecognition ?? (window as any).webkitSpeechRecognition ?? null;

export const sttSupported = () => SRCtor() !== null;

/** Einmalige Erkennung; gibt Stop-Funktion zurück */
export function listen(
  lang: string,
  cb: { onResult: (text: string, confidence: number) => void; onError: (msg: string) => void; onEnd: () => void },
): () => void {
  const C = SRCtor();
  if (!C) { cb.onError('Spracherkennung wird von diesem Browser nicht unterstützt (Chrome/Edge/Safari nutzen).'); cb.onEnd(); return () => {}; }
  const r = new C();
  r.lang = lang; r.interimResults = false; r.maxAlternatives = 1; r.continuous = false;
  r.onresult = (e) => { const a = e.results[0][0]; cb.onResult(a.transcript, a.confidence ?? 0); };
  r.onerror = (e) => cb.onError(e.error === 'not-allowed' ? 'Mikrofonzugriff verweigert.' : `Fehler: ${e.error}`);
  r.onend = () => cb.onEnd();
  r.start();
  return () => r.stop();
}

const PITCH: Record<string, number> = { M: 1.15, H: 0.8 };
/** satzweise – lange Texte bricht Chrome sonst mittendrin ab */
const sentences = (s: string) => (s.match(/[^.!?…]+[.!?…]+[»”"]?\s*|[^.!?…]+$/g) ?? [s]).map((t) => t.trim()).filter((t) => /[\p{L}\p{N}]/u.test(t));
/** Zeile „M: …“ / „H: …“: Frauen- bzw. Männerstimme über die Tonhöhe */
export const spokenLines = (lines: string[]) => lines.flatMap((l) => {
  const m = /^([MHN]): (.*)$/.exec(l);
  return sentences(m?.[2] ?? l).map((t) => ({ t, pitch: PITCH[m?.[1] ?? ''] ?? 1 }));
});
/** Liest Absätze ab `from` vor; onAt(-1) am Ende. Gibt eine Funktion zum Abbrechen zurück. */
export function playText(text: { paragraphs: string[]; voices?: ('M' | 'H')[] }, s: Parameters<typeof speak>[1], from: number, onAt: (i: number) => void) {
  const parts = text.paragraphs.flatMap((p, i) => i < from ? [] : sentences(p).map((t) => ({ t, i, pitch: text.voices ? PITCH[text.voices[i]] : undefined })));
  let live = true, wait = 0;
  const step = (k: number) => {
    if (!live) return;
    if (k >= parts.length) { onAt(-1); return; }
    if (k === 0 || parts[k].i !== parts[k - 1].i) onAt(parts[k].i);
    speak(parts[k].t, s, () => { if (live) wait = window.setTimeout(() => step(k + 1), parts[k + 1]?.i === parts[k].i ? 60 : 300); }, { pitch: parts[k].pitch });
  };
  step(0);
  return () => { live = false; window.clearTimeout(wait); if (ttsSupported()) window.speechSynthesis.cancel(); };
}
