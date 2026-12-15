import type { Settings } from '../types';

/** Entfernt Lernhinweise („(e>ie)“, „, -a“, „, el“) für die Sprachausgabe */
export const ttsText = (s: string) =>
  s.replace(/\([^)]*\)/g, ' ').replace(/,\s*-\w+/g, '').replace(/,\s*(el|la|los|las)\b/g, '').replace(/\s*\/\s*/g, '. ').replace(/\s+/g, ' ').trim();

export const ttsSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

export function speak(text: string, s: Pick<Settings, 'dialect' | 'ttsRate'>, onEnd?: () => void, opt: { pitch?: number; onStart?: () => void; onWord?: () => void } = {}) {
  if (!ttsSupported()) return onEnd?.();
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(ttsText(text));
  u.lang = s.dialect;
  u.rate = s.ttsRate;
  const voices = window.speechSynthesis.getVoices();
  const v = voices.find((x) => x.lang === s.dialect) ?? voices.find((x) => x.lang.startsWith('es'));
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
