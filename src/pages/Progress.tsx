import { useState } from 'react';
import { AREA_LABEL, CAN_DO, type Area } from '../content/competences';
import { CURRICULUM } from '../content/curriculum';
import { DIALOGUES } from '../content/dialogues';
import { READ_TEXTS, READINGS } from '../content/reading';
import { WRITING_TASKS } from '../content/writing';
import { GRAMMAR } from '../content/grammar';
import { LESSONS } from '../content/lessons';
import { VOCAB } from '../content/vocab';
import { ACHIEVEMENTS } from '../lib/achievements';
import { MasteryPanel } from '../components/MasteryPanel';
import { todayKey } from '../lib/xp';
import { useLevel, useProgress } from '../store';
import { LEVEL_INFO, LEVELS, type Level, type ProgressState, type Skill } from '../types';
import { locale, tr } from '../lib/i18n';

const SKILLS = (): Record<Skill, string> => ({ grammar: tr('Grammatik'), vocab: tr('Wortschatz'), listening: tr('Hören'), reading: tr('Lesen'), speaking: tr('Sprechen'), writing: tr('Schreiben') });

const ratio = (done: number, all: number) => (all ? done / all : 0);
/** Abdeckung (0–1) je Niveau und Kompetenzbereich, abgeleitet aus dem Lernstand */
export function coverage(p: ProgressState, l: Level): Record<Area, number> {
  const ls = LESSONS.filter((x) => x.level === l);
  const cur = CURRICULUM.filter((c) => c.level === l);
  const rs = READ_TEXTS.filter((x) => x.level === l), hs = READINGS.filter((x) => x.level === l && x.voices);
  const ws = WRITING_TASKS.filter((x) => x.level === l);
  const ds = DIALOGUES.filter((x) => x.level === l);
  const written = new Set(p.writing.map((w) => w.taskId));
  const lessonR = ratio(ls.filter((x) => p.lessons[x.id]).length, ls.length);
  return {
    hoeren: (ratio(hs.filter((x) => (p.reading[x.id]?.best ?? 0) >= 0.5).length, hs.length) + lessonR) / 2,
    lesen: ratio(rs.filter((x) => (p.reading[x.id]?.best ?? 0) >= 0.5).length, rs.length),
    sprechen: (ratio(ds.filter((x) => (p.dialogues[x.id]?.best ?? 0) >= 50).length, ds.length) + lessonR) / 2,
    schreiben: ratio(ws.filter((x) => written.has(x.id)).length, ws.length),
    sprachmittel: ratio(cur.filter((c) => (p.grammar[c.id]?.best ?? 0) >= 0.6).length, cur.length),
  };
}
const status = (r: number): [string, string, string] => (r >= 0.8 ? ['ok', '✓', tr('erreicht')] : r > 0 ? ['part', '◐', tr('in Arbeit')] : ['open', '○', tr('offen')]);
const grammarAvg = (p: ProgressState, l: Level) => {
  const xs = CURRICULUM.filter((c) => c.level === l).map((c) => p.grammar[c.id]?.best).filter((x): x is number => x !== undefined);
  return xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 100) : null;
};

export default function Progress() {
  const myLevel = useLevel();
  const [lv, setLv] = useState<Level>(myLevel);
  const p = useProgress();
  const maxSkill = Math.max(10, ...Object.values(p.skillXp));
  const days = Array.from({ length: 28 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (27 - i)); return todayKey(d); });
  const maxDay = Math.max(10, ...days.map((d) => p.dayXp[d] ?? 0));
  const mature = Object.values(p.cards).filter((c) => c.interval >= 21).length;
  return (
    <>
      <div className="row no-print"><h1 style={{ flex: 1, margin: 0 }}>{tr('Fortschritt')}</h1><button className="btn" title={tr('Lernnachweis drucken oder als PDF speichern')} onClick={() => window.print()}>{tr('🖨️ Lernnachweis')}</button></div>
      <Certificate p={p} />
      <h2 className="no-print">{tr('Wie sicher bist du?')}</h2>
      <div className="no-print"><MasteryPanel /></div>
      <details className="fold"><summary><h2>{tr('Kompetenzprofil (GER)')}</h2></summary>
      <div className="tabs lvl-tabs no-print">{LEVELS.map((l) => <button key={l} className={l === lv ? 'on' : ''} onClick={() => setLv(l)}>{l}</button>)}</div>
      <div className="card cando no-print">
        <p className="muted small">{lv} · {LEVEL_INFO[lv].name} {tr('– Status ergibt sich aus deinen erledigten Lektionen, Texten, Gesprächen und Grammatik-Ergebnissen.')}</p>
        {(Object.keys(AREA_LABEL) as Area[]).map((a) => { const r = coverage(p, lv)[a]; const [cls, ico, txt] = status(r); return (
          <div key={a} className={`cando-row ${cls}`}><span className="cando-ico" title={txt}>{ico}</span><div><b>{AREA_LABEL[a]}</b><p>{CAN_DO[lv][a]}</p></div><span className="cando-pct">{Math.round(r * 100)} %</span></div>
        ); })}
      </div>
      </details>
      <div className="grid">
        <div className="card"><h3>{tr('XP gesamt')}</h3><p className="big">{p.xp}</p></div>
        <div className="card"><h3>{tr('Serie')}</h3><p className="big">🔥 {p.streak}</p><p className="muted">{tr('Rekord')} {p.bestStreak}</p></div>
        <div className="card"><h3>{tr('Wörter')}</h3><p className="big">{Object.keys(p.cards).length}</p><p className="muted">{mature} {tr('gefestigt (≥ 21 Tage)')}</p></div>
        <div className="card"><h3>{tr('Texte')}</h3><p className="big">{p.writing.length}</p></div>
      </div>
      <details className="fold"><summary><h2>{tr('Erfolge')} <span className="pill">{Object.keys(p.achievements).length}/{ACHIEVEMENTS.length}</span></h2></summary>
      <div className="trophies">{ACHIEVEMENTS.map((a) => (
        <div key={a.id} className={`trophy ${p.achievements[a.id] ? 'got' : ''}`} title={a.desc}>
          <span className="t-ico">{p.achievements[a.id] ? a.icon : '🔒'}</span><b>{a.title}</b><small>{a.desc}</small>
        </div>
      ))}</div>
      </details>
      <details className="fold" open><summary><h2>{tr('Fertigkeiten')}</h2></summary>
      <div className="card">{(Object.keys(SKILLS()) as Skill[]).map((s) => (
        <div key={s} className="barrow"><span>{SKILLS()[s]}</span><div className="meter"><span style={{ width: `${(p.skillXp[s] / maxSkill) * 100}%` }} /></div><span>{p.skillXp[s]}</span></div>
      ))}</div>
      </details>
      <details className="fold" open><summary><h2>{tr('Letzte 28 Tage')}</h2></summary>
      <div className="card"><div className="spark" role="img" aria-label={tr('XP pro Tag')}>{days.map((d) => <span key={d} title={`${d}: ${p.dayXp[d] ?? 0} XP`} style={{ height: `${Math.max(4, ((p.dayXp[d] ?? 0) / maxDay) * 100)}%` }} />)}</div></div>
      </details>
      <details className="fold"><summary><h2>{tr('Abdeckung nach Niveau')}</h2></summary>
      <div className="tablewrap"><table><thead><tr><th>{tr('Niveau')}</th><th>{tr('Lektionen')}</th><th>{tr('Grammatik')}</th><th>{tr('Wörter')}</th></tr></thead><tbody>
        {LEVELS.map((l) => {
          const ls = LESSONS.filter((x) => x.level === l); const gs = GRAMMAR.filter((x) => x.level === l); const vs = VOCAB.filter((x) => x.level === l);
          return <tr key={l}><td><b>{l}</b></td>
            <td>{ls.filter((x) => p.lessons[x.id]).length}/{ls.length}</td>
            <td>{gs.filter((x) => p.grammar[x.id]).length}/{CURRICULUM.filter((c) => c.level === l).length}</td>
            <td>{vs.filter((x) => p.cards[x.id]).length}/{vs.length}</td></tr>;
        })}</tbody></table></div>
      </details>
    </>
  );
}

/** Druckbarer Lernnachweis (nur im Druck sichtbar) */
function Certificate({ p }: { p: ProgressState }) {
  const s = p.settings;
  const lv = s.courseLevel ?? p.placement?.level ?? 'A1';
  const cov = coverage(p, lv);
  const date = new Date().toLocaleDateString(locale(), { day: '2-digit', month: 'long', year: 'numeric' });
  const activeDays = Object.values(p.dayXp).filter((x) => x > 0).length;
  return (
    <section className="certificate print-only">
      <header><p className="cert-brand">¡Lo<b>{tr('Entiendo')}</b>!</p><h1>{tr('Lernnachweis Spanisch')}</h1><p>{tr('Selbstständiges Begleitstudium · Stand:')} {date}</p></header>
      <table className="cert-meta"><tbody>
        <tr><th>{tr('Name')}</th><td>{s.learnerName || '—'}</td><th>{tr('Kurs')}</th><td>{s.courseName || '—'} ({lv}{s.courseUnit ? `, Einheit ${s.courseUnit}` : ''})</td></tr>
        <tr><th>{tr('Aktive Lerntage')}</th><td>{activeDays}</td><th>{tr('Gesammelte XP')}</th><td>{p.xp}</td></tr>
        <tr><th>{tr('Wortschatz (SRS)')}</th><td>{Object.keys(p.cards).length} {tr('Karten,')} {Object.values(p.cards).filter((c) => c.interval >= 21).length} {tr('gefestigt')}</td><th>{tr('Schreibaufgaben')}</th><td>{p.writing.length} {tr('Texte,')} {p.writing.reduce((a, w) => a + w.words, 0)} {tr('Wörter')}</td></tr>
      </tbody></table>
      <h2>{tr('Bearbeitung nach Niveau')}</h2>
      <table><thead><tr><th>{tr('Niveau')}</th><th>{tr('Lektionen')}</th><th>{tr('Grammatikthemen (≥ 60 %)')}</th><th>{tr('Ø Grammatik')}</th><th>{tr('Lesetexte')}</th><th>{tr('Gespräche')}</th></tr></thead><tbody>
        {LEVELS.map((l) => { const ls = LESSONS.filter((x) => x.level === l); const cur = CURRICULUM.filter((c) => c.level === l); const rs = READ_TEXTS.filter((x) => x.level === l); const ds = DIALOGUES.filter((x) => x.level === l); const avg = grammarAvg(p, l); return (
          <tr key={l}><td><b>{l}</b></td><td>{ls.filter((x) => p.lessons[x.id]).length}/{ls.length}</td><td>{cur.filter((c) => (p.grammar[c.id]?.best ?? 0) >= 0.6).length}/{cur.length}</td><td>{avg === null ? '—' : `${avg} %`}</td><td>{rs.filter((x) => p.reading[x.id]).length}/{rs.length}</td><td>{ds.filter((x) => p.dialogues[x.id]).length}/{ds.length}</td></tr>
        ); })}
      </tbody></table>
      <h2>{tr('Kompetenzprofil')} {lv} {tr('(Selbsteinschätzung auf Basis der bearbeiteten Inhalte)')}</h2>
      <table><tbody>{(Object.keys(AREA_LABEL) as Area[]).map((a) => (
        <tr key={a}><th>{AREA_LABEL[a]}</th><td>{CAN_DO[lv][a]}</td><td>{status(cov[a])[2]} ({Math.round(cov[a] * 100)} %)</td></tr>
      ))}</tbody></table>
      <p className="cert-note">{tr('Dieser Nachweis dokumentiert die selbstständige Arbeit mit der Lern-App LoEntiendo und ersetzt kein offizielles Zertifikat (z. B. DELE/SIELE).')}</p>
      <div className="cert-sign"><span>{tr('Ort, Datum')}</span><span>{tr('Unterschrift Lehrkraft')}</span></div>
    </section>
  );
}
