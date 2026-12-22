import '../content/vocab/examples';
import { ExampleLine, clozeOf } from '../components/ExampleLine';
import { fx } from '../lib/fx';
import { Merkhilfe } from '../components/Merkhilfe';
import { useSearchParams } from 'react-router-dom';
import { useImmersive } from '../lib/immersive';
import { keepFocus } from '../lib/keepFocus';
import { useEffect, useMemo, useRef, useState } from 'react';
import { LevelTabs } from '../components/LevelTabs';
import { SpeakButton } from '../components/SpeakButton';
import { VOCAB, unitsOf } from '../content/vocab';
import { checkText, shuffle, type Strict } from '../lib/normalize';
import { spanishAnswers } from '../lib/quiz';
import { isDue, newCard, previewInterval, type Grade } from '../lib/srs';
import { speak } from '../lib/speech';
import { accentSlips } from '../lib/accent';
import { actions, strictnessFor, useLevel, useProgress } from '../store';
import type { Level, SrsCard, VocabItem } from '../types';
import { tr } from '../lib/i18n';
import { esKey, smartPool, twinsOf, uniqBy, uniqWords } from '../lib/twins';
import { freshFirst, germanAnswers, remember, vocabExercise } from '../lib/generate';

type Mode = 'flash' | 'type' | 'choice' | 'listen' | 'cloze' | 'mixed';
type Dir = 'es-de' | 'de-es' | 'both';
type Scope = 'smart' | 'new' | 'weak' | 'all';
const clean = (s: string) => s.replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();

export interface Item { v: VocabItem; mode: Exclude<Mode, 'mixed'>; dir: 'es-de' | 'de-es'; retry?: boolean }

export default function VocabTrainer() {
  const p = useProgress();
  const mine = useLevel();
  const [sp] = useSearchParams();
  const [lvl, setLvl] = useState<Level | 'all'>(sp.get('scope') === 'weak' ? 'all' : mine);
  const [unit, setUnit] = useState<number | 'all'>('all');
  const [topic, setTopic] = useState('all');
  const [mode, setMode] = useState<Mode>('mixed');
  const [dir, setDir] = useState<Dir>('both');
  const [scope, setScope] = useState<Scope>(sp.get('scope') === 'weak' ? 'weak' : 'smart');
  const [size, setSize] = useState(15);
  const [run, setRun] = useState<Item[] | null>(null);
  const [summary, setSummary] = useState<{ ok: number; total: number; xp: number } | null>(null);

  const units = lvl === 'all' ? [] : unitsOf(lvl);
  const base = useMemo(() => VOCAB.filter((v) => (lvl === 'all' || v.level === lvl) && (unit === 'all' || v.units?.includes(unit))), [lvl, unit]);
  const topics = useMemo(() => [...new Set(base.map((v) => v.topic))].sort(), [base]);
  const sel = useMemo(() => uniqWords(base.filter((v) => topic === 'all' || v.topic === topic), p.cards), [base, topic, p.cards]);
  // Fälliges aus allen Stufen, solange nicht auf Einheit oder Thema eingegrenzt ist – sonst bliebe Älteres liegen
  const dueAll = useMemo(() => {
    const src = unit === 'all' && topic === 'all' ? VOCAB : base.filter((v) => topic === 'all' || v.topic === topic);
    // erst Fälliges filtern, dann Doppelte: sonst verdeckt eine noch nicht fällige Fassung die fällige
    return uniqWords(src.filter((v) => p.cards[v.id] && isDue(p.cards[v.id])), p.cards).sort((a, b) => p.cards[a.id].due - p.cards[b.id].due);
  }, [base, unit, topic, p.cards]);

  const stats = useMemo(() => {
    let nw = 0, learning = 0, mature = 0;
    sel.forEach((v) => { const c = p.cards[v.id]; if (!c) nw++; else { (c.interval >= 21 ? mature++ : learning++); } });
    return { nw, learning, mature, due: dueAll.length };
  }, [sel, dueAll, p.cards]);

  const build = () => {
    const now = Date.now();
    let pool: VocabItem[];
    const fresh = (xs: VocabItem[]) => freshFirst(xs, (v) => `vocab:${v.id}`);
    if (scope === 'new') pool = fresh(sel.filter((v) => !p.cards[v.id]));
    else if (scope === 'weak') pool = sel.filter((v) => (p.cards[v.id]?.lapses ?? 0) > 0).sort((a, b) => p.cards[b.id].lapses - p.cards[a.id].lapses);
    else if (scope === 'all') pool = fresh(sel);
    else {
      pool = smartPool(dueAll.filter((v) => p.cards[v.id].due <= now), fresh(sel.filter((v) => !p.cards[v.id])), fresh(sel.filter((v) => p.cards[v.id])), size);
    }
    pool = uniqBy(pool, esKey).slice(0, size);
    remember(pool.map((v) => `vocab:${v.id}`));
    const modes: Exclude<Mode, 'mixed'>[] = ['flash', 'type', 'choice', 'listen', 'cloze'];
    const items: Item[] = pool.map((v) => {
      let m: Exclude<Mode, 'mixed'> = mode === 'mixed' ? modes[Math.floor(Math.random() * modes.length)] : mode;
      if (m === 'choice' && sel.length < 4) m = 'flash';
      if (m === 'cloze' && !clozeOf(v)) m = 'type';
      const d = dir === 'both' ? (Math.random() < 0.5 ? 'es-de' : 'de-es') : dir;
      return { v, mode: m, dir: m === 'listen' ? 'es-de' : d };
    });
    setSummary(null);
    setRun(shuffle(items));
  };

  if (run) return <Session items={run} pool={sel} onExit={(s) => { setRun(null); setSummary(s); }} />;

  return (
    <>
      <h1>{tr('Vokabeltrainer')}</h1>
      {summary && <div className="card"><b>{tr('Letzte Runde:')}</b> {summary.ok}/{summary.total} {tr('richtig · +')}{summary.xp} XP</div>}
      <LevelTabs all value={lvl} onChange={(l) => { setLvl(l); setUnit('all'); setTopic('all'); }} />
      {units.length > 0 && (
        <div className="tabs" aria-label={tr('Einheit')}>
          <button className={unit === 'all' ? 'on' : ''} onClick={() => { setUnit('all'); setTopic('all'); }}>{tr('Alle')}</button>
          {units.map((u) => <button key={u} className={unit === u ? 'on' : ''} onClick={() => { setUnit(u); setTopic('all'); }}>U{u}</button>)}
        </div>
      )}
      <select className="input" aria-label={tr('Thema')} value={topic} onChange={(e) => setTopic(e.target.value)}>
        <option value="all">{tr('Alle Themen (')}{base.length})</option>
        {topics.map((t) => <option key={t} value={t}>{t}</option>)}
      </select>
      <div className="card vstats">
        <div className="grid" style={{ gridTemplateColumns: 'repeat(4,1fr)', textAlign: 'center' }}>
          <div><b>{stats.nw}</b><br /><small className="muted">{tr('neu')}</small></div>
          <div><b>{stats.learning}</b><br /><small className="muted">{tr('in Arbeit')}</small></div>
          <div><b>{stats.mature}</b><br /><small className="muted">{tr('sicher')}</small></div>
          <div><b style={{ color: stats.due ? 'var(--brand)' : undefined }}>{stats.due}</b><br /><small className="muted">{tr('fällig')}</small></div>
        </div>
        <div className="meter"><span style={{ width: `${sel.length ? (stats.mature / sel.length) * 100 : 0}%` }} /></div>
      </div>

      <h3>{tr('Übungsart')}</h3>
      <div className="tabs">
        {([['mixed', tr('🎲 Gemischt')], ['flash', tr('🃏 Karteikarten')], ['type', tr('⌨️ Tippen')], ['choice', tr('☑️ Auswahl')], ['listen', tr('🎧 Hören & Schreiben')], ['cloze', tr('🧩 Lückensatz')]] as [Mode, string][]).map(([m, l]) => <button key={m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)}>{l}</button>)}
      </div>
      <h3>{tr('Richtung')}</h3>
      <div className="tabs">
        {([['es-de', 'ES → DE'], ['de-es', 'DE → ES'], ['both', 'Beides']] as [Dir, string][]).map(([m, l]) => <button key={m} className={dir === m ? 'on' : ''} onClick={() => setDir(m)}>{l}</button>)}
      </div>
      <h3>{tr('Welche Wörter?')}</h3>
      <div className="tabs">
        {([['smart', tr('Fällige + neue')], ['new', tr('Nur neue')], ['weak', tr('Fehlerwörter')], ['all', tr('Alles zufällig')]] as [Scope, string][]).map(([m, l]) => <button key={m} className={scope === m ? 'on' : ''} onClick={() => setScope(m)}>{l}</button>)}
      </div>
      <div className="tabs">{[10, 15, 25, 40].map((n) => <button key={n} className={size === n ? 'on' : ''} onClick={() => setSize(n)}>{n} {tr('Wörter')}</button>)}</div>
      <div className="row"><button className="btn primary" disabled={!sel.length} onClick={build}>{tr('Training starten')}</button></div>
      {scope === 'weak' && stats.learning + stats.mature === 0 && <p className="muted">{tr('Noch keine Fehlerwörter – starte erst eine Runde.')}</p>}
    </>
  );
}

/** Übungsform nach Lernstand: Neues erst ansehen, dann erkennen, dann im Satz, zuletzt frei schreiben */
export function ladderItems(words: VocabItem[], cards: Record<string, SrsCard>): Item[] {
  const any = (xs: Item['mode'][]) => xs[Math.floor(Math.random() * xs.length)];
  return words.map((v) => {
    const c = cards[v.id];
    if (!c || c.reps === 0 && !c.lapses) return { v, mode: 'flash', dir: 'es-de' };
    let mode: Item['mode'] = c.interval < 3 ? any(['choice', 'cloze']) : c.interval < 14 ? any(['cloze', 'type', 'listen']) : any(['type', 'type', 'listen']);
    if (mode === 'cloze' && !clozeOf(v)) mode = c.interval < 3 ? 'choice' : 'type';
    return { v, mode, dir: mode === 'listen' || (mode === 'choice' && Math.random() < 0.5) ? 'es-de' : 'de-es' };
  });
}

/** auto: am Ende ohne Zwischenkarte weiter (Tagesrunde) */
export function Session({ items, pool, onExit, auto }: { items: Item[]; pool: VocabItem[]; onExit: (s: { ok: number; total: number; xp: number }) => void; auto?: boolean }) {
  const p = useProgress();
  useImmersive('vocab');
  const [queue, setQueue] = useState(items);
  const [i, setI] = useState(0);
  const [stat, setStat] = useState({ ok: 0, total: 0, xp: 0 });
  const it = queue[i];
  const finish = (s = stat) => { onExit(s); };
  const over = !it;
  useEffect(() => { if (over && auto) onExit(stat); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [over]);
  if (!it && auto) return null;
  if (!it) { return <div className="card center"><h2>{tr('Runde geschafft 🎉')}</h2><p>{stat.ok}/{stat.total} {tr('richtig · +')}{stat.xp} XP</p><button className="btn primary" onClick={() => finish()}>{tr('Fertig')}</button></div>; }

  /** result: Note 0..3; beim ersten Versuch → SRS, bei Fehlern wird das Wort ans Ende gehängt */
  const done = (grade: Grade) => {
    const ok = grade >= 2;
    if (!it.retry) {
      actions.gradeCard(it.v.id, grade, twinsOf(it.v.id));
      if (grade === 0) actions.logMistake(vocabExercise(it.v, pool), 'Vokabeln');
      else if (ok) actions.healStep(`vocab:${it.v.id}`);
    }
    const xp = ok ? 2 : 0;
    if (xp) actions.addXp(xp, 'vocab');
    setStat((s) => ({ ok: s.ok + (ok && !it.retry ? 1 : 0), total: s.total + (it.retry ? 0 : 1), xp: s.xp + xp }));
    if (!ok && !it.retry) setQueue((q) => [...q, { ...it, retry: true, mode: 'flash' }]);
    setI(i + 1);
  };
  return (
    <>
      <p className="muted">{Math.min(i + 1, queue.length)}/{queue.length} {!auto && <button className="chip" onClick={() => finish()}>{tr('Beenden')}</button>}</p>
      <div className="meter"><span style={{ width: `${(i / queue.length) * 100}%` }} /></div>
      {it.mode === 'flash' && <Flash key={i} it={it} onGrade={done} />}
      {it.mode === 'type' && <Typed key={i} it={it} strict={strictnessFor(p)} onGrade={done} />}
      {it.mode === 'listen' && <Typed key={i} it={it} strict={strictnessFor(p)} listen onGrade={done} />}
      {it.mode === 'cloze' && <Typed key={i} it={it} strict={strictnessFor(p)} cloze onGrade={done} />}
      {it.mode === 'choice' && <Choice key={i} it={it} pool={pool} onGrade={done} />}
    </>
  );
}

function Flash({ it, onGrade }: { it: Item; onGrade: (g: Grade) => void }) {
  const p = useProgress();
  const [flip, setFlip] = useState(false);
  const card = p.cards[it.v.id] ?? newCard();
  const front = it.dir === 'es-de' ? it.v.es : it.v.de;
  const back = it.dir === 'es-de' ? it.v.de : it.v.es;
  return (
    <>
      <div className="card flash" onClick={() => setFlip(true)}>
        <p className="big">{front}</p>{it.dir === 'es-de' && <SpeakButton text={it.v.es} />}
        {flip ? <><hr /><p className="big">{back}</p>{it.dir === 'de-es' && <SpeakButton text={it.v.es} />}<ExampleLine v={it.v} /><Merkhilfe v={it.v} /></> : <p className="muted">{tr('Tippen zum Aufdecken')}</p>}
      </div>
      {flip && <div className="row grades">{([['Nochmal', 0], ['Schwer', 1], ['Gut', 2], ['Leicht', 3]] as [string, Grade][]).map(([l, g]) => <button key={g} className={`btn g${g}`} onClick={() => onGrade(g)}>{l}<small>{previewInterval(card, g)}</small></button>)}</div>}
    </>
  );
}

function Typed({ it, strict, listen, cloze, onGrade }: { it: Item; strict: Strict; listen?: boolean; cloze?: boolean; onGrade: (g: Grade) => void }) {
  const gap = cloze ? clozeOf(it.v) : null;
  const toEs = !!gap || listen || it.dir === 'de-es';
  const answers = gap ? [gap.word] : toEs ? spanishAnswers(it.v.es) : germanAnswers(it.v.de);
  const [val, setVal] = useState('');
  const [res, setRes] = useState<null | 'correct' | 'almost' | 'wrong'>(null);
  const inp = useRef<HTMLInputElement>(null);
  const p = useProgress();
  const target = answers.find((a) => /^(el|la|los|las) /.test(a)) ?? answers[0];
  const check = () => { const r = checkText(val, answers, toEs ? strict : { accents: false }); setRes(r); fx(r === 'wrong' ? 'bad' : 'ok'); };
  const proceed = () => onGrade(res === 'correct' ? 2 : res === 'almost' ? 1 : 0);
  return (
    <div className="card center">
      {gap
        ? <><p className="muted">{tr('Ergänze das fehlende Wort')}</p><p className="cloze-q">{gap.before}<span className={`cloze-gap ${res ?? ''}`}>{res ? gap.word : '___'}</span>{gap.after}</p><p className="muted small">{it.v.exampleDe}</p><p className="small">→ {it.v.de}</p></>
        : listen
        ? <><p className="muted">{tr('Höre zu und schreibe das Wort')}</p><button className="btn" onClick={() => speak(target, p.settings)}>{tr('🔊 Anhören')}</button></>
        : <><p className="muted">{toEs ? 'Auf Spanisch:' : 'Auf Deutsch:'}</p><p className="big">{toEs ? it.v.de : it.v.es}</p>{!toEs && <SpeakButton text={it.v.es} />}</>}
      <div className="inrow">
        <input ref={inp} autoFocus className="input" value={val} aria-readonly={!!res} autoCapitalize="off" autoCorrect="off" spellCheck={false}
          onChange={(e) => { if (!res) setVal(e.target.value); }} onKeyDown={(e) => { if (e.key === 'Enter') (res ? proceed() : val.trim() && check()); }} />
        {!res ? <button type="button" className="ok-btn" aria-label={tr('Prüfen')} disabled={!val.trim()} {...keepFocus(check)}>✓</button>
          : <button type="button" className="ok-btn" aria-label={tr('Weiter')} {...keepFocus(proceed)}>→</button>}
      </div>
      {res && <p style={{ color: res === 'correct' ? 'var(--ok)' : res === 'almost' ? 'var(--gold)' : 'var(--bad)' }}>{res === 'correct' ? tr('✓ Richtig') : res === 'almost' ? tr('Fast richtig (Akzent/Tippfehler): ') : tr('✗ Richtig wäre: ')}{res !== 'correct' && <b>{answers.join(' / ')}</b>}</p>}
      {res === 'correct' && !strict && (() => { const sl = answers.map((a) => accentSlips(val, a)).find((x) => x.length); return sl ? <p className="accent-fix">✍️ {tr('Akzent-Info (zählt hier noch nicht als Fehler):')} {sl.map((x, k) => <span key={k}><s>{x.wrote}</s> → <b>{x.correct}</b> </span>)}</p> : null; })()}
      {res && <ExampleLine v={it.v} />}
      {res && <Merkhilfe v={it.v} />}
      {!res && <div className="row skip-row"><button type="button" className="btn-skip" onClick={() => setRes('wrong')}>🤷 {tr('Weiß ich nicht')} <small>({tr('Lösung zeigen')})</small></button></div>}
      {toEs && <div className="accents row">{['á', 'é', 'í', 'ó', 'ú', 'ñ', '¿', '¡'].map((c) => <button key={c} type="button" className="chip" disabled={!!res} {...keepFocus(() => { setVal(val + c); inp.current?.focus(); })}>{c}</button>)}</div>}
    </div>
  );
}

function Choice({ it, pool, onGrade }: { it: Item; pool: VocabItem[]; onGrade: (g: Grade) => void }) {
  const toEs = it.dir === 'de-es';
  const key = toEs ? 'es' : 'de';
  const correct = clean(it.v[key]);
  const opts = useMemo(() => {
    const others = shuffle(pool.filter((x) => x.id !== it.v.id && clean(x[key]) !== correct)).slice(0, 3).map((x) => clean(x[key]));
    return shuffle([correct, ...others]);
  }, [it.v.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const [pick, setPick] = useState<number | null>(null);
  return (
    <div className="card center">
      <p className="muted">{toEs ? tr('Wie sagt man auf Spanisch?') : tr('Was bedeutet das?')}</p>
      <p className="big">{toEs ? it.v.de : it.v.es} {!toEs && <SpeakButton text={it.v.es} />}</p>
      <div className="options">
        {opts.map((o, k) => <button key={o} disabled={pick !== null} className={`opt ${pick !== null ? (o === correct ? 'right' : k === pick ? 'bad' : '') : ''}`} onClick={() => setPick(k)}>{o}</button>)}
      </div>
      {pick !== null && <ExampleLine v={it.v} />}
      {pick !== null && <Merkhilfe v={it.v} />}
      {pick !== null && <div className="row"><button className="btn primary" onClick={() => onGrade(opts[pick] === correct ? 2 : 0)}>{tr('Weiter')}</button></div>}
    </div>
  );
}
