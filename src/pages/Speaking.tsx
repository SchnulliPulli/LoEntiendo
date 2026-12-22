import '../content/vocab/examples';
import { balanced } from './Listening';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { LevelTabs } from '../components/LevelTabs';
import { Result } from '../components/Result';
import { LESSONS } from '../content/lessons';
import { VOCAB } from '../content/vocab';
import { requestMic } from '../lib/consent';
import { wordHits } from '../lib/normalize';
import { listen, speak, sttSupported } from '../lib/speech';
import { textStats } from '../lib/textcheck';
import { actions, useLevel, useProgress } from '../store';
import type { Exercise, Level } from '../types';
import { tr } from '../lib/i18n';

const MONOLOGS: Record<Level, string[]> = {
  A1: ['Stell dich vor: Name, Herkunft, Beruf.', 'Beschreibe deine Familie.', 'Was isst du gern? Was nicht?', 'Beschreibe deinen typischen Tag.'],
  A2: ['Erzähle, was du gestern gemacht hast.', 'Beschreibe deine Wohnung.', 'Wie war es, als du ein Kind warst?', 'Erzähle von deinem letzten Urlaub.'],
  B1: ['Erzähle von einer Reise und gib eine Empfehlung.', 'Sprich über deine Zukunftspläne.', 'Was würdest du ändern, wenn du Bürgermeister/in wärst?', 'Erzähle von einem Missverständnis, das du erlebt hast.'],
  B2: ['Diskutiere Vor- und Nachteile von Homeoffice.', 'Nimm Stellung zu: „Soziale Medien schaden Jugendlichen.“', 'Sollte der Tourismus in Städten begrenzt werden?', 'Beschreibe ein Problem in deiner Stadt und schlage Lösungen vor.'],
  C1: ['Analysiere die Rolle der Sprache für nationale Identität.', 'Halte ein Kurzreferat zu einem Thema deiner Wahl (3 Min.).', 'Wie verändert künstliche Intelligenz die Arbeitswelt?', 'Vergleiche zwei Bildungssysteme, die du kennst.'],
  C2: ['Verteidige eine unpopuläre These mit rhetorischen Mitteln.', 'Fasse ein komplexes Thema für ein Fachpublikum zusammen und beantworte fiktive Einwände.', 'Halte eine Laudatio auf eine Person, die du bewunderst.', 'Improvisiere: Du musst eine Rede halten, deren Thema du erst jetzt erfährst – „el silencio“.'],
};

export default function Speaking() {
  const [lvl, setLvl] = useState<Level>(useLevel());
  const [tab, setTab] = useState<'shadow' | 'mono' | 'tongue'>('shadow');
  const [run, setRun] = useState<number | null>(null);
  const [res, setRes] = useState<{ correct: number; total: number; xp: number } | null>(null);
  const pool = useMemo<Exercise[]>(() => {
    const a = LESSONS.filter((l) => l.level === lvl).flatMap((l) => l.exercises.filter((e) => e.type === 'speak'));
    const b: Exercise[] = VOCAB.filter((v) => v.level === lvl && v.example).map((v) => ({ id: `sp-${v.id}`, type: 'speak', prompt: 'Sprich den Satz nach (Shadowing).', target: v.example! }));
    return [...a, ...b];
  }, [lvl]);
  const set = useMemo(() => balanced(pool, 6, (e) => e.id.startsWith('sp-')), [pool, run]);

  if (run !== null && !res) return <ExercisePlayer key={run} source="Sprechen" exercises={set} onFinish={({ correct, total }) => { const xp = Math.round(correct * 6) + 3; actions.addXp(xp, 'speaking'); setRes({ correct, total, xp }); }} />;
  if (res) return <Result {...res} backTo="/sprechen" backLabel="Zurück" onRetry={() => { setRes(null); setRun((run ?? 0) + 1); }} />;
  return (
    <>
      <h1>{tr('Sprechen')}</h1>
      {!sttSupported() && <div className="card warn">{tr('Dein Browser unterstützt keine Spracherkennung (Chrome/Edge/Safari verwenden). Die Übungen laufen dann mit Selbstbewertung.')}</div>}
      <LevelTabs value={lvl} onChange={(l) => l !== 'all' && setLvl(l)} />
      <div className="tabs"><button className={tab === 'shadow' ? 'on' : ''} onClick={() => setTab('shadow')}>{tr('Shadowing')}</button><button className={tab === 'mono' ? 'on' : ''} onClick={() => setTab('mono')}>{tr('Monolog')}</button><button className={tab === 'tongue' ? 'on' : ''} onClick={() => setTab('tongue')}>{tr('Zungenbrecher')}</button></div>
      {tab === 'shadow' && (
        <div className="card"><p>{tr('Höre den Satz, sprich ihn nach – die Erkennung gibt dir Wort-für-Wort-Feedback. (')}{pool.length}{tr(" Sätze)")}</p>
          <button className="btn primary" disabled={!pool.length} onClick={() => setRun(0)}>{tr('Start')}</button></div>
      )}
      {tab === 'mono' && <Monolog level={lvl} />}
      {tab === 'tongue' && <Tongue />}
    </>
  );
}

function Monolog({ level }: { level: Level }) {
  const prompts = MONOLOGS[level];
  const [pi, setPi] = useState(0);
  const [rec, setRec] = useState(false);
  const [secs, setSecs] = useState(0);
  const [url, setUrl] = useState<string | null>(null);
  const mr = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const { settings } = useProgress();
  const [withText, setWithText] = useState(sttSupported());
  const [transcript, setTranscript] = useState('');
  const live = useRef(false);
  const stopSr = useRef<() => void>(() => {});
  const loop = () => { if (!live.current) return; stopSr.current = listen(settings.dialect, { onResult: (t) => setTranscript((x) => (x ? `${x} ${t}` : t)), onError: () => {}, onEnd: () => setTimeout(loop, 50) }); };
  const stats = textStats(transcript, level);
  useEffect(() => { if (!rec) return; const t = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(t); }, [rec]);
  const start = async () => {
    if (withText && !(await requestMic())) setWithText(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const m = new MediaRecorder(stream); chunks.current = [];
      m.ondataavailable = (e) => chunks.current.push(e.data);
      m.onstop = () => { stream.getTracks().forEach((t) => t.stop()); setUrl(URL.createObjectURL(new Blob(chunks.current, { type: m.mimeType }))); };
      m.start(); mr.current = m; setSecs(0); setUrl(null); setRec(true); setTranscript('');
      if (withText) { live.current = true; loop(); }
    } catch { alert('Mikrofon nicht verfügbar.'); }
  };
  const stop = () => { live.current = false; stopSr.current(); mr.current?.stop(); setRec(false); actions.addXp(Math.min(20, Math.max(2, Math.round(secs / 6))), 'speaking'); };
  return (
    <div className="card">
      <p className="lead">{tr(prompts[pi % prompts.length])}</p>
      <button className="chip" onClick={() => setPi(pi + 1)}>{tr('Anderes Thema')}</button>
      <p className="big">{String(Math.floor(secs / 60)).padStart(2, '0')}:{String(secs % 60).padStart(2, '0')}</p>
      <button className={`btn primary ${rec ? 'rec' : ''}`} onClick={rec ? stop : start}>{rec ? tr('⏹ Stopp') : tr('⏺ Aufnahme starten')}</button>
      {sttSupported() && !rec && <label className="check"><input type="checkbox" checked={withText} onChange={(e) => setWithText(e.target.checked)} /> {tr('Live-Transkript (nutzt die Spracherkennung des Browsers)')}</label>}
      {transcript && <div className="card transcript"><p>{transcript}</p>
        <p className="muted small">{stats.words} {tr('Wörter ·')} {secs ? Math.round(stats.words / (secs / 60)) : 0} {tr('Wörter/Min. · Konnektoren:')} {stats.connectors.join(', ') || '–'}{stats.suggest.length ? ` · Probier mal: ${stats.suggest.slice(0, 4).join(', ')}` : ''}</p></div>}
      {url && <><p className="muted">{tr('Höre dich selbst ab und vergleiche mit der Checkliste: Flüssigkeit · Aussprache · Grammatik · Wortschatz.')}</p><audio controls src={url} /></>}
    </div>
  );
}

// Traditionelle Zungenbrecher (Volksgut)
const TONGUE: { es: string; de: string; focus: string }[] = [
  { es: 'Tres tristes tigres tragaban trigo en un trigal.', de: 'Drei traurige Tiger schluckten Weizen in einem Weizenfeld.', focus: 'tr' },
  { es: 'Erre con erre cigarro, erre con erre barril, rápido ruedan los carros cargados de azúcar del ferrocarril.', de: 'R mit R …', focus: 'r / rr' },
  { es: 'Pablito clavó un clavito. ¿Qué clavito clavó Pablito?', de: 'Pablito schlug einen kleinen Nagel ein …', focus: 'cl / Betonung' },
  { es: 'El perro de San Roque no tiene rabo porque Ramón Rodríguez se lo ha cortado.', de: 'Der Hund von San Roque hat keinen Schwanz …', focus: 'rr' },
  { es: 'Como poco coco como, poco coco compro.', de: 'Da ich wenig Kokos esse, kaufe ich wenig Kokos.', focus: 'c / o' },
  { es: 'Pepe Pecas pica papas con un pico.', de: 'Pepe Pecas hackt Kartoffeln mit einer Hacke.', focus: 'p' },
  { es: 'Compadre, cómprame un coco. Compadre, coco no compro, que el que poco coco come, poco coco compra.', de: 'Gevatter, kauf mir eine Kokosnuss …', focus: 'c' },
  { es: 'El cielo está enladrillado, ¿quién lo desenladrillará? El desenladrillador que lo desenladrille buen desenladrillador será.', de: 'Der Himmel ist mit Ziegeln gepflastert …', focus: 'lange Wörter' },
  { es: 'Si yo como como como, y tú comes como comes, ¿cómo comes como como? Si yo como como como.', de: 'Wenn ich esse, wie ich esse …', focus: 'como / cómo' },
  { es: 'Treinta y tres tramos de troncos trozaron tres tristes trozadores.', de: 'Dreiunddreißig Stammstücke …', focus: 'tr' },
  { es: 'Busca el bosque Francisco, un vasco bizco muy brusco.', de: 'Francisco sucht den Wald, ein sehr schroffer, schielender Baske.', focus: 'b / v / s' },
  { es: 'Juan junta juncos junto a la zanja.', de: 'Juan sammelt Binsen neben dem Graben.', focus: 'j' },
];
function Tongue() {
  const { settings } = useProgress();
  const [i, setI] = useState(0);
  const [rec, setRec] = useState(false);
  const [hits, setHits] = useState<{ word: string; ok: boolean }[] | null>(null);
  const [best, setBest] = useState<Record<number, number>>(() => JSON.parse(localStorage.getItem('loentiendo:tongue') ?? '{}'));
  const t = TONGUE[i % TONGUE.length];
  const go = async () => {
    if (!(await requestMic())) return;
    setRec(true); setHits(null);
    listen(settings.dialect, {
      onResult: (txt) => {
        const h = wordHits(t.es, txt); setHits(h);
        const pct = Math.round((h.filter((x) => x.ok).length / h.length) * 100);
        if (pct > (best[i] ?? 0)) { const b = { ...best, [i]: pct }; setBest(b); localStorage.setItem('loentiendo:tongue', JSON.stringify(b)); }
        actions.addXp(pct >= 90 ? 5 : 2, 'speaking');
      },
      onError: () => setRec(false), onEnd: () => setRec(false),
    });
  };
  return (
    <div className="card center">
      <p className="muted">{tr('Trabalenguas')} {i % TONGUE.length + 1}/{TONGUE.length} {tr('· Fokus:')} {t.focus}{best[i % TONGUE.length] ? ` · Bestwert ${best[i % TONGUE.length]} %` : ''}</p>
      <p className="tongue">{hits ? hits.map((h, k) => <span key={k} className={h.ok ? 'ok-text' : 'bad-text'}>{h.word} </span>) : t.es}</p>
      <p className="muted small">{tr(t.de)}</p>
      <div className="row center">
        <button className="chip" onClick={() => speak(t.es, { ...settings, ttsRate: 0.7 })}>{tr('🐢 langsam hören')}</button>
        <button className="chip" onClick={() => speak(t.es, { ...settings, ttsRate: 1.25 })}>{tr('🐇 schnell hören')}</button>
        {sttSupported() && <button className={`btn primary ${rec ? 'rec' : ''}`} disabled={rec} onClick={go}>{rec ? tr('… ich höre zu') : tr('🎤 Jetzt du!')}</button>}
        <button className="btn" onClick={() => { setI(i + 1); setHits(null); }}>{tr('Nächster ›')}</button>
      </div>
      {!sttSupported() && <p className="muted small">{tr('Ohne Spracherkennung: sprich laut mit und steigere das Tempo.')}</p>}
    </div>
  );
}
