import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { PEEK, poolFor, type PeekLine } from '../content/peek';
import { randomJoke } from '../content/jokes';
import { buddySay, buddyStop } from '../lib/voice';
import { useProgress, useT } from '../store';
import { Buddy } from './Buddy';
import { TapText } from './TapText';

type Side = 'left' | 'right' | 'above';
interface Peek { side: Side; line: PeekLine; punch?: { es: string; de: string } }

const COOLDOWN = 55_000; // ms zwischen zwei Besuchen
const IDLE = 40_000;
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const busy = () => !!document.querySelector('.tour, .unit-sheet, .chest-modal, .side-panel, .sheet, [role=dialog]');
/** Steht Lola schon sichtbar auf der Seite (Startseite, Feedback, Ergebnis, Gespräch …)? */
const lolaVisible = () => [...document.querySelectorAll('[data-lola]')].some((el) => {
  if (el.closest('.lola-peek')) return false;
  const r = (el.firstElementChild ?? el).getBoundingClientRect();
  return r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && r.top < window.innerHeight && r.left < window.innerWidth;
});

/** Lola lugt ab und zu vom Bildschirmrand herein – passend zur Seite, nach Pausen und bei Combos. */
export function LolaPeek() {
  const p = useProgress();
  const t = useT();
  const loc = useLocation();
  const [peek, setPeek] = useState<Peek | null>(null);
  const [out, setOut] = useState(false); // Animation: hinausgleiten
  const [talk, setTalk] = useState(false); // Sprechblase offen
  const [de, setDe] = useState(false);
  const [punch, setPunch] = useState(false);
  const last = useRef(Date.now() - COOLDOWN + 8000); // erster Besuch frühestens nach ~8 s
  const hideT = useRef<number>();
  const enabled = p.settings.style === 'playful' && p.settings.lolaPeek !== false && p.settings.tourDone;
  const settings = p.settings;

  const hide = useCallback(() => {
    setOut(true); buddyStop();
    window.setTimeout(() => { setPeek(null); setOut(false); setTalk(false); setDe(false); setPunch(false); }, 450);
  }, []);

  const show = useCallback((pool: string, force = false) => {
    if (!enabled || busy() || peek || lolaVisible()) return;
    if (!force && Date.now() - last.current < COOLDOWN) return;
    last.current = Date.now();
    let line = pick(PEEK[pool] ?? PEEK.general);
    let joke: Peek['punch'];
    if (pool === 'general' && Math.random() < 0.35) {
      const j = randomJoke(settings.jokes);
      if (j) { line = { es: j.setup, de: j.setupDe, mood: 'laugh' }; joke = { es: j.punch, de: j.punchDe }; }
    }
    const side: Side = Math.random() < 0.2 ? 'above' : Math.random() < 0.5 ? 'left' : 'right';
    setPeek({ side, line, punch: joke });
    setTalk(pool === 'combo' || pool === 'struggle');
    window.clearTimeout(hideT.current);
    hideT.current = window.setTimeout(hide, pool === 'combo' || pool === 'struggle' ? 6500 : 9000);
  }, [enabled, peek, settings.jokes, hide]);

  // Seitenwechsel: manchmal nach ein paar Sekunden hereinschauen (nicht auf dem Startbildschirm – da ist sie schon)
  useEffect(() => {
    if (loc.pathname === '/' || loc.pathname === '/datenschutz') return;
    const id = window.setTimeout(() => { if (Math.random() < 0.4) show(poolFor(loc.pathname)); }, 4500 + Math.random() * 4000);
    return () => window.clearTimeout(id);
  }, [loc.pathname, show]);

  // Länger nichts getan → „¿Sigues ahí?“
  useEffect(() => {
    let id = window.setTimeout(() => show('idle'), IDLE);
    const reset = () => { window.clearTimeout(id); id = window.setTimeout(() => show('idle'), IDLE); };
    const ev = ['pointerdown', 'keydown', 'scroll'];
    ev.forEach((e) => window.addEventListener(e, reset, { passive: true }));
    return () => { window.clearTimeout(id); ev.forEach((e) => window.removeEventListener(e, reset)); };
  }, [show]);

  // Ereignisse aus Übungen
  useEffect(() => {
    const on = (e: Event) => show((e as CustomEvent).detail, Date.now() - last.current > 20_000);
    window.addEventListener('lola:peek', on);
    return () => window.removeEventListener('lola:peek', on);
  }, [show]);

  // Taucht Lola währenddessen auf der Seite auf (z. B. Feedback), verschwindet die Gucklola
  useEffect(() => {
    if (!peek || out) return;
    const id = window.setInterval(() => { if (lolaVisible()) hide(); }, 700);
    return () => window.clearInterval(id);
  }, [peek, out, hide]);

  if (!peek) return null;
  const { side, line } = peek;
  const shown = punch && peek.punch ? peek.punch : line;
  const tap = () => {
    window.clearTimeout(hideT.current);
    if (!talk) { setTalk(true); if (settings.sounds) buddySay(line.es, settings); }
    else if (peek.punch && !punch) { setPunch(true); if (settings.sounds) buddySay(peek.punch.es, settings); }
    hideT.current = window.setTimeout(hide, 12000);
  };
  // Solange ein Wort nachgeschlagen wird, bleibt Lola da
  const reading = (open: boolean) => {
    window.clearTimeout(hideT.current);
    if (!open) hideT.current = window.setTimeout(hide, 9000);
  };
  return (
    <div className={`lola-peek ${side} ${out ? 'out' : ''}`} aria-live="polite">
      <button type="button" className="lp-lola" onClick={talk ? hide : tap} aria-label={t('Lola sagt etwas')}>
        <Buddy mood={line.mood} size={104} />
      </button>
      <div className={`lp-bubble ${talk ? 'open' : ''}`} onClick={talk ? undefined : tap}>
        {talk ? (
          <>
            <p className="lp-es"><TapText text={shown.es} onOpenChange={reading} /></p>
            {de && <p className="lp-de">{shown.de}</p>}
            <div className="lp-actions">
              <button type="button" onClick={() => setDe(!de)}>{de ? 'ES' : 'DE'}</button>
              {peek.punch && !punch && <button type="button" onClick={tap}>😏 {t('Pointe')}</button>}
              <button type="button" onClick={hide} aria-label={t('Schließen')}>✕</button>
            </div>
          </>
        ) : <span className="lp-tease">{line.mood === 'laugh' ? '😹' : line.mood === 'think' ? '💡' : '👋'} {t('Psst!')}</span>}
      </div>
    </div>
  );
}
