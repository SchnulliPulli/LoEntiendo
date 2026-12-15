import { useRef } from 'react';
import { actions, useProgress } from '../store';
import { speak } from '../lib/speech';
import { LEVELS, LEVEL_INFO } from '../types';

export default function Settings() {
  const { settings: s } = useProgress();
  const file = useRef<HTMLInputElement>(null);
  const exportData = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([actions.exportJson()], { type: 'application/json' }));
    a.download = `loentiendo-${new Date().toISOString().slice(0, 10)}.json`; a.click();
  };
  return (
    <>
      <h1>Einstellungen</h1>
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
        <label className="check"><input type="checkbox" checked={s.strictAccents} onChange={(e) => actions.setSettings({ strictAccents: e.target.checked })} /> Akzente streng bewerten</label>
        <label className="check"><input type="checkbox" checked={s.showDe} onChange={(e) => actions.setSettings({ showDe: e.target.checked })} /> Deutsche Übersetzungen im Wortschatz zeigen</label>
        <label>Design
          <select value={s.theme} onChange={(e) => { actions.setSettings({ theme: e.target.value as typeof s.theme }); }}>
            <option value="auto">Automatisch</option><option value="light">Hell</option><option value="dark">Dunkel</option></select></label>
      </div>
      <h2>Daten</h2>
      <div className="card row">
        <button className="btn" onClick={exportData}>Export (JSON)</button>
        <button className="btn" onClick={() => file.current?.click()}>Import</button>
        <input ref={file} hidden type="file" accept="application/json" onChange={async (e) => { const f = e.target.files?.[0]; if (!f) return; try { actions.importJson(await f.text()); alert('Importiert.'); } catch { alert('Ungültige Datei.'); } }} />
        <button className="btn danger" onClick={() => confirm('Wirklich allen Fortschritt löschen?') && actions.reset()}>Alles zurücksetzen</button>
      </div>
      <p className="muted">Alle Daten liegen lokal in deinem Browser (localStorage). Ein Konto/Sync-Backend ist in der Roadmap.</p>
    </>
  );
}
