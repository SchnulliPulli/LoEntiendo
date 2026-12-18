import Buddy2D, { BUDDY_KINDS } from '../components/Buddy2D';
import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { actions, levelOf, useProgress } from '../store';
import { speak, spanishVoices, ttsSupported, setPreferredVoice } from '../lib/speech';
import { LEVELS, LEVEL_INFO, type Settings } from '../types';
import { tr } from '../lib/i18n';

/** Aufklappbarer Abschnitt: am PC offen, am Handy zugeklappt (außer `open`) */
function Sec({ title, open, children }: { title: string; open?: boolean; children: ReactNode }) {
  const [o, setO] = useState(() => !!open || window.matchMedia('(min-width: 761px)').matches);
  return (
    <details className="set-sec" open={o} onToggle={(e) => setO((e.currentTarget as HTMLDetailsElement).open)}>
      <summary><h2>{title}</h2></summary>
      {children}
    </details>
  );
}

export default function Settings() {
  const st = useProgress();
  const s = st.settings;
  const b1plus = LEVELS.indexOf(levelOf(st)) >= 2;
  return (
    <>
      <h1>{tr('Einstellungen')}</h1>
      <div className="card lang-card">
        <b>🌍 Sprache der App · Idioma de la app</b>
        <div className="seg">
          <button type="button" className={s.uiLang === 'de' ? 'on' : ''} onClick={() => actions.setSettings({ uiLang: 'de' })}>🇩🇪 Deutsch</button>
          <button type="button" className={s.uiLang === 'es' ? 'on' : ''} onClick={() => actions.setSettings({ uiLang: 'es' })}>🇪🇸 Español</button>
        </div>
        <small className="muted">{tr('Menüs, Aufgabenstellungen und Rückmeldungen auf Spanisch – volle Immersion. Grammatik-Erklärungen und Übersetzungsaufgaben bleiben auf Deutsch.')}</small>
      </div>
      <div className="row" style={{ marginTop: '.5rem' }}><button type="button" className="btn" onClick={() => { actions.setSettings({ tourDone: false }); window.scrollTo(0, 0); }}>🧭 {tr('App-Tour erneut starten')}</button></div>
      <Sec title={tr('Darstellung')} open>
        <div className="card form">
          <label>{tr('Stil')}
            <select value={s.style} onChange={(e) => actions.setSettings({ style: e.target.value as typeof s.style })}>
              <option value="playful">{tr('Verspielt – mit Lola & Tönen')}</option>
              <option value="academic">{tr('Akademisch – schlicht & sachlich')}</option>
            </select></label>
          <label>{tr('Design')}
            <select value={s.look ?? 'aurora'} onChange={(e) => actions.setSettings({ look: e.target.value as typeof s.look })}>
              <option value="aurora">{tr('Aurora – modern, Glas & Farbverläufe')}</option>
              <option value="classic">{tr('Klassisch')}</option>
            </select></label>
          <label>{tr('Dein Name (für Lola und den Lernnachweis)')}
            <input className="input" maxLength={40} placeholder={tr('z. B. Alex')} value={s.learnerName} onChange={(e) => actions.setSettings({ learnerName: e.target.value })} /></label>
          <label>{tr('Lolas Witze')}
            <select value={s.jokes} onChange={(e) => actions.setSettings({ jokes: e.target.value as typeof s.jokes })}>
              <option value="adult">{tr('Frech – ab 18')}</option>
              <option value="clean">{tr('Harmlos – nur albern')}</option>
              <option value="off">{tr('Keine Witze')}</option>
            </select></label>
          <div className="buddy-pick" role="radiogroup" aria-label={tr('Maskottchen')}>
            {BUDDY_KINDS.map((k) => (
              <button key={k.id} type="button" role="radio" aria-checked={(s.buddyKind ?? 'lola') === k.id} className={(s.buddyKind ?? 'lola') === k.id ? 'on' : ''} onClick={() => actions.setSettings({ buddyKind: k.id })}>
                <span className="bp-fig">{k.id === 'lola' ? <span className="bp-lola">🐱</span> : <Buddy2D kind={k.id} mood="happy" size={62} />}</span>
                <b>{k.name}</b><small>{tr(k.blurb)}</small>
              </button>
            ))}
          </div>
          <label className="check"><input type="checkbox" checked={s.buddy} onChange={(e) => actions.setSettings({ buddy: e.target.checked })} /> {tr('Lola bei Übungen einblenden')}</label>
          <label className="check"><input type="checkbox" checked={s.fullscreen !== false} onChange={(e) => actions.setSettings({ fullscreen: e.target.checked })} /> {tr('Vollbild bei Spielen & Training (Handy)')}</label>
          <label className="check"><input type="checkbox" checked={s.lolaPeek} onChange={(e) => actions.setSettings({ lolaPeek: e.target.checked })} /> {tr('Lola schaut ab und zu vom Bildschirmrand herein')}</label>
          <label className="check"><input type="checkbox" checked={s.sounds} onChange={(e) => actions.setSettings({ sounds: e.target.checked })} /> Töne &amp; Sprachausgabe der Lernpartnerin</label>
          <p className="muted">{tr('Lola spricht mit der spanischen Stimme deines Browsers/Geräts. Fehlt eine spanische Stimme, kannst du sie in den Systemeinstellungen nachinstallieren.')}</p>
        </div>
      </Sec>
      <Sec title={tr('Mein Kurs')}>
        <div className="card form">
          <label>{tr('Aktuelles Kurs-Niveau')}
            <select value={s.courseLevel ?? ''} onChange={(e) => actions.setSettings({ courseLevel: (e.target.value || null) as typeof s.courseLevel })}>
              <option value="">{tr('– nicht festgelegt –')}</option>
              {LEVELS.map((l) => <option key={l} value={l}>{l} · {LEVEL_INFO[l].name}</option>)}
            </select></label>
          <label>{tr('Aktuelle Einheit im Kurs')}
            <select value={s.courseUnit ?? ''} onChange={(e) => actions.setSettings({ courseUnit: e.target.value ? +e.target.value : null })}>
              <option value="">{tr('– alle –')}</option>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((u) => <option key={u} value={u}>{tr('Einheit')} {u}</option>)}
            </select></label>
          <label>{tr('Kursname / Notiz (optional)')}
            <input className="input" maxLength={60} placeholder="z. B. VHS B1.2, dienstags" value={s.courseName} onChange={(e) => actions.setSettings({ courseName: e.target.value })} /></label>
          <p className="muted">{tr('Alle Bereiche (Lernpfad, Grammatik, Wortschatz, Hören, Lesen, Sprechen, Schreiben) starten mit diesem Niveau. Du kannst jederzeit auch andere Niveaus ansehen.')}</p>
        </div>
      </Sec>
      <Sec title={tr('Lernen')}>
        <div className="card form">
          <label>{tr('Spanische Varietät (Sprachausgabe & Erkennung)')}
            <select value={s.dialect} onChange={(e) => actions.setSettings({ dialect: e.target.value as typeof s.dialect })}>
              <option value="es-ES">{tr('Español de España')}</option><option value="es-MX">{tr('Español de México')}</option><option value="es-AR">{tr('Español rioplatense (AR)')}</option>
            </select></label>
          <VoicePick s={s} />
          <label>{tr('Sprechtempo:')} {s.ttsRate.toFixed(2)}×
            <input type="range" min="0.5" max="1.3" step="0.05" value={s.ttsRate} onChange={(e) => actions.setSettings({ ttsRate: +e.target.value })} />
            <button className="chip" onClick={() => speak('Hola, ¿cómo estás? Me alegro de verte.', s)}>{tr('🔊 Test')}</button></label>
          <label>{tr('Tagesziel (XP)')}
            <select value={s.dailyGoalXp} onChange={(e) => actions.setSettings({ dailyGoalXp: +e.target.value })}>{[20, 50, 100, 200].map((n) => <option key={n}>{n}</option>)}</select></label>
          <label className="check"><input type="checkbox" checked={!!s.confidence} onChange={(e) => actions.setSettings({ confidence: e.target.checked })} /> {tr('Selbsteinschätzung vor jeder Antwort (geraten / ziemlich / sicher) – trainiert dein Gespür fürs eigene Wissen')}</label>
          <label className="check"><input type="checkbox" checked={s.pretest !== false} onChange={(e) => actions.setSettings({ pretest: e.target.checked })} /> {tr('Vortest vor neuen Themen (erst selbst probieren, dann lesen)')}</label>
          <label className="check"><input type="checkbox" checked={!!s.skipSpeak} onChange={(e) => actions.setSettings({ skipSpeak: e.target.checked })} /> {tr('Sprechaufgaben (Mikrofon) immer auslassen – z. B. unterwegs')}</label>
          <label>{tr('Bewertung bei Texteingaben')}
            <select value={s.strictness ?? 'auto'} onChange={(e) => actions.setSettings({ strictness: e.target.value as 'auto' | 'strict' })}>
              <option value="auto">{tr('Nach Niveau (A1–A2 locker · Akzente ab B1 · Groß-/Kleinschreibung ab B2 · ¿ ¡ ab C1)')}</option>
              <option value="strict">{tr('Immer streng (Akzente, Groß-/Kleinschreibung, Satzzeichen)')}</option>
            </select></label>
          <label className="check"><input type="checkbox" checked={b1plus || s.strictAccents} disabled={b1plus} onChange={(e) => actions.setSettings({ strictAccents: e.target.checked })} /> {tr('Akzente streng bewerten')}{b1plus ? ' – ab B1 immer aktiv' : ' (ab B1 automatisch)'}</label>
          <label className="check"><input type="checkbox" checked={s.showDe} onChange={(e) => actions.setSettings({ showDe: e.target.checked })} /> {tr('Deutsche Übersetzungen im Wortschatz zeigen')}</label>
          <label>{tr('Design')}
            <select value={s.theme} onChange={(e) => { actions.setSettings({ theme: e.target.value as typeof s.theme }); }}>
              <option value="auto">{tr('Automatisch')}</option><option value="light">{tr('Hell')}</option><option value="dark">{tr('Dunkel')}</option></select></label>
        </div>
      </Sec>
      <Sec title={tr('Datenschutz')}>
        <div className="card form">
          <label className="check"><input type="checkbox" checked={s.localVoices} onChange={(e) => actions.setSettings({ localVoices: e.target.checked })} /> {tr('Nur Stimmen auf dem Gerät verwenden (keine Online-Stimmen, kein Text verlässt das Gerät)')}</label>
          <label className="check"><input type="checkbox" checked={s.micConsent} onChange={(e) => actions.setSettings({ micConsent: e.target.checked })} /> {tr('Einwilligung Spracherkennung (Audio wird zur Erkennung an den Browser-Anbieter gesendet)')}</label>
          <p className="muted">{tr('Keine Cookies, kein Tracking, kein Konto – dein Lernstand bleibt auf deinem Gerät.')} <Link to="/datenschutz">{tr('Datenschutzhinweise lesen')}</Link></p>
        </div>
      </Sec>
      <Sec title={tr('Daten')}>
        <div className="card row">
          <Link className="btn primary" to="/sync">💾 Datensicherung &amp; Sync</Link>
          <button className="btn danger" onClick={() => confirm('Wirklich allen Fortschritt löschen?') && actions.reset()}>{tr('Alles zurücksetzen')}</button>
        </div>
      </Sec>
      <p className="muted">Export/Import, lokaler Ordner, NAS (WebDAV) und Google Drive findest du unter „Datensicherung &amp; Sync“.</p>
    </>
  );
}

function VoicePick({ s }: { s: Settings }) {
  const [list, setList] = useState<SpeechSynthesisVoice[]>(() => spanishVoices());
  useEffect(() => {
    if (!ttsSupported()) return;
    const up = () => setList(spanishVoices());
    up(); window.speechSynthesis.addEventListener('voiceschanged', up);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', up);
  }, []);
  const shown = s.localVoices ? list.filter((v) => v.localService) : list;
  if (!ttsSupported() || !shown.length) return null;
  return (
    <label>{tr('Stimme')}
      <select value={s.voiceName ?? ''} onChange={(e) => { actions.setSettings({ voiceName: e.target.value }); setPreferredVoice(e.target.value); window.setTimeout(() => speak('Hola, ¿cómo estás? Me alegro de verte.', s), 50); }}>
        <option value="">{tr('Automatisch')}</option>
        {shown.map((v) => <option key={v.name} value={v.name}>{v.name} ({v.lang}){v.localService ? '' : ' ☁'}</option>)}
      </select></label>
  );
}
