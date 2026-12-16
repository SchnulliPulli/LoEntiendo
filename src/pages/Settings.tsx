import { Link } from 'react-router-dom';
import { actions, levelOf, useProgress } from '../store';
import { speak } from '../lib/speech';
import { LEVELS, LEVEL_INFO } from '../types';

export default function Settings() {
  const st = useProgress();
  const s = st.settings;
  const b1plus = LEVELS.indexOf(levelOf(st)) >= 2;
  return (
    <>
      <h1>Einstellungen</h1>
      <h2>Darstellung</h2>
      <div className="card form">
        <label>Stil
          <select value={s.style} onChange={(e) => actions.setSettings({ style: e.target.value as typeof s.style })}>
            <option value="playful">Verspielt – mit Lernpartnerin Lola, Tönen & Animationen</option>
            <option value="academic">Akademisch – schlicht, sachlich, ohne Animationen</option>
          </select></label>
        <label>Dein Name (für Lola und den Lernnachweis)
          <input className="input" maxLength={40} placeholder="z. B. Alex" value={s.learnerName} onChange={(e) => actions.setSettings({ learnerName: e.target.value })} /></label>
        <label>Lolas Witze
          <select value={s.jokes} onChange={(e) => actions.setSettings({ jokes: e.target.value as typeof s.jokes })}>
            <option value="adult">Frech – auch schwarzer Humor &amp; zweideutig (ab 18)</option>
            <option value="clean">Harmlos – nur alberne &amp; Grammatik-Witze</option>
            <option value="off">Keine Witze</option>
          </select></label>
        <label className="check"><input type="checkbox" checked={s.buddy} onChange={(e) => actions.setSettings({ buddy: e.target.checked })} /> Lola bei Übungen einblenden</label>
        <label className="check"><input type="checkbox" checked={s.sounds} onChange={(e) => actions.setSettings({ sounds: e.target.checked })} /> Töne &amp; Sprachausgabe der Lernpartnerin</label>
        <p className="muted">Lola spricht mit der spanischen Stimme deines Browsers/Geräts. Fehlt eine spanische Stimme, kannst du sie in den Systemeinstellungen nachinstallieren.</p>
      </div>
      <h2>Mein Kurs</h2>
      <div className="card form">
        <label>Aktuelles Kurs-Niveau
          <select value={s.courseLevel ?? ''} onChange={(e) => actions.setSettings({ courseLevel: (e.target.value || null) as typeof s.courseLevel })}>
            <option value="">– nicht festgelegt –</option>
            {LEVELS.map((l) => <option key={l} value={l}>{l} · {LEVEL_INFO[l].name}</option>)}
          </select></label>
        <label>Aktuelle Einheit im Kurs
          <select value={s.courseUnit ?? ''} onChange={(e) => actions.setSettings({ courseUnit: e.target.value ? +e.target.value : null })}>
            <option value="">– alle –</option>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((u) => <option key={u} value={u}>Einheit {u}</option>)}
          </select></label>
        <label>Kursname / Notiz (optional)
          <input className="input" maxLength={60} placeholder="z. B. VHS B1.2, dienstags" value={s.courseName} onChange={(e) => actions.setSettings({ courseName: e.target.value })} /></label>
        <p className="muted">Alle Bereiche (Lernpfad, Grammatik, Wortschatz, Hören, Lesen, Sprechen, Schreiben) starten mit diesem Niveau. Du kannst jederzeit auch andere Niveaus ansehen.</p>
      </div>
      <h2>Lernen</h2>
      <div className="card form">
        <label>Spanische Varietät (Sprachausgabe & Erkennung)
          <select value={s.dialect} onChange={(e) => actions.setSettings({ dialect: e.target.value as typeof s.dialect })}>
            <option value="es-ES">Español de España</option><option value="es-MX">Español de México</option><option value="es-AR">Español rioplatense (AR)</option>
          </select></label>
        <label>Sprechtempo: {s.ttsRate.toFixed(2)}×
          <input type="range" min="0.5" max="1.3" step="0.05" value={s.ttsRate} onChange={(e) => actions.setSettings({ ttsRate: +e.target.value })} />
          <button className="chip" onClick={() => speak('Hola, ¿cómo estás? Me alegro de verte.', s)}>🔊 Test</button></label>
        <label>Tagesziel (XP)
          <select value={s.dailyGoalXp} onChange={(e) => actions.setSettings({ dailyGoalXp: +e.target.value })}>{[20, 50, 100, 200].map((n) => <option key={n}>{n}</option>)}</select></label>
        <label className="check"><input type="checkbox" checked={b1plus || s.strictAccents} disabled={b1plus} onChange={(e) => actions.setSettings({ strictAccents: e.target.checked })} /> Akzente streng bewerten{b1plus ? ' – ab B1 immer aktiv' : ' (ab B1 automatisch)'}</label>
        <label className="check"><input type="checkbox" checked={s.showDe} onChange={(e) => actions.setSettings({ showDe: e.target.checked })} /> Deutsche Übersetzungen im Wortschatz zeigen</label>
        <label>Design
          <select value={s.theme} onChange={(e) => { actions.setSettings({ theme: e.target.value as typeof s.theme }); }}>
            <option value="auto">Automatisch</option><option value="light">Hell</option><option value="dark">Dunkel</option></select></label>
      </div>
      <h2>Datenschutz</h2>
      <div className="card form">
        <label className="check"><input type="checkbox" checked={s.localVoices} onChange={(e) => actions.setSettings({ localVoices: e.target.checked })} /> Nur Stimmen auf dem Gerät verwenden (keine Online-Stimmen, kein Text verlässt das Gerät)</label>
        <label className="check"><input type="checkbox" checked={s.micConsent} onChange={(e) => actions.setSettings({ micConsent: e.target.checked })} /> Einwilligung Spracherkennung (Audio wird zur Erkennung an den Browser-Anbieter gesendet)</label>
        <p className="muted">Keine Cookies, kein Tracking, kein Konto – dein Lernstand bleibt auf deinem Gerät. <Link to="/datenschutz">Datenschutzhinweise lesen</Link></p>
      </div>
      <h2>Daten</h2>
      <div className="card row">
        <Link className="btn primary" to="/sync">💾 Datensicherung &amp; Sync</Link>
        <button className="btn danger" onClick={() => confirm('Wirklich allen Fortschritt löschen?') && actions.reset()}>Alles zurücksetzen</button>
      </div>
      <p className="muted">Export/Import, lokaler Ordner, NAS (WebDAV) und Google Drive findest du unter „Datensicherung &amp; Sync“.</p>
    </>
  );
}
