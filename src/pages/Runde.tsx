import '../content/vocab/examples';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ExercisePlayer } from '../components/ExercisePlayer';
import { Ring } from '../components/Ring';
import { GUIDE } from '../content/guide';
import { grammarById } from '../content/grammar';
import { lessonById } from '../content/lessons';
import { VOCAB } from '../content/vocab';
import { useImmersive } from '../lib/immersive';
import { shuffle } from '../lib/normalize';
import { drawSet, fullPool } from '../lib/pool';
import { reviewSet } from '../lib/review';
import { ROUND_MINS, dueTomorrow, leechCards, loadRound, maxFreshFor, newRound, nextTopic, planRound, roundCards, roundMinOf, roundMinutes, saveRound, segInfo, type Round, type RoundMin, type Seg, type SegResult } from '../lib/runde';
import { todayKey } from '../lib/xp';
import { actions, getState, levelOf, useProgress, useT } from '../store';
import type { Exercise, Skill } from '../types';
import { GrammarTopic } from './Grammar';
import { balanced, buildListening } from './Listening';
import { Session, ladderItems } from './VocabTrainer';

/** Tagesrunde: führt ohne Umwege durch Karten, Schwaches, Neues und Hören – in 10, 20 oder 40 Minuten */
export default function Runde() {
  const t = useT();
  const [sp, setSp] = useSearchParams();
  const [round, setRound] = useState<Round | null>(() => {
    const cur = loadRound();
    const want = ROUND_MINS.find((m) => String(m) === sp.get('start'));
    if (cur && cur.i < cur.segs.length) return cur;
    if (!want) return cur;
    const r = newRound(getState(), want);
    if (!r.segs.length) return null;
    saveRound(r);
    return r;
  });
  // von der Startseite aus geht es sofort los, nach einer Unterbrechung erst mit der Übersicht
  const [play, setPlay] = useState(() => !!round && round.i === 0 && !!sp.get('start'));
  // sonst würde Neuladen am Ende gleich die nächste Runde starten
  useEffect(() => { if (sp.get('start')) setSp({}, { replace: true }); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, []);
  const over = !!round && round.i >= round.segs.length;
  useImmersive('general', !!round && !over);

  const put = (r: Round | null) => { saveRound(r); setRound(r); };
  const start = (mins: RoundMin) => {
    const r = newRound(getState(), mins);
    if (r.segs.length) { put(r); setPlay(true); }
  };
  const next = (res: SegResult | null) => {
    if (!round) return;
    const seg = round.segs[round.i];
    if (res && seg.kind === 'warmup') actions.setSettings({ warmupDay: todayKey() });
    if (res && (seg.kind === 'review' || seg.kind === 'refresh')) actions.setSettings({ lastReviewAt: Date.now() });
    const r = { ...round, i: round.i + 1, res: [...round.res, res] };
    if (r.i >= r.segs.length && r.mins === 10) actions.setSettings({ roundFocus: r.segs.some((s) => s.kind === 'new') ? 'new' : 'practice' });
    put(r); setPlay(false);
    window.scrollTo(0, 0);
  };

  if (!round) return <Setup onStart={start} />;
  if (over) return <Summary round={round} onAgain={() => put(null)} />;

  const seg = round.segs[round.i];
  const info = segInfo(seg);
  const last = round.i > 0 ? round.res[round.i - 1] : undefined;
  return (
    <>
      <Steps round={round} />
      {play ? (
        <>
          <p className="rd-now"><span>{info.icon} {info.title}</span><button type="button" className="chip" onClick={() => next(null)}>{t('Überspringen')} ›</button></p>
          <Segment key={round.i} seg={seg} mins={round.mins} onDone={next} />
        </>
      ) : (
        <div className="card center rd-between">
          {last !== undefined && <p className="rd-res">{last ? <>✓ {t('Schritt geschafft')}: <b>{Math.round((last.correct / Math.max(1, last.total)) * 100)}%</b></> : t('Schritt übersprungen')}</p>}
          <p className="big">{info.icon}</p>
          <h2>{info.title}</h2>
          <p className="muted">{info.sub} · ≈ {seg.min} {t('Min.')}</p>
          <button type="button" className="btn primary wide" autoFocus onClick={() => setPlay(true)}>▶ {round.i ? t('Weiter') : t('Los geht’s')}</button>
          <p className="row center"><button type="button" className="chip" onClick={() => next(null)}>{t('Überspringen')}</button><button type="button" className="chip" onClick={() => put(null)}>{t('Neu planen')}</button></p>
          <small className="muted">{t('Du kannst jederzeit schließen und heute hier weitermachen.')}</small>
        </div>
      )}
    </>
  );
}

function Steps({ round }: { round: Round }) {
  const t = useT();
  return (
    <div className="rd-steps" role="progressbar" aria-valuemin={0} aria-valuemax={round.segs.length} aria-valuenow={round.i} aria-label={t('Schritt {a} von {b}', { a: Math.min(round.i + 1, round.segs.length), b: round.segs.length })}>
      {round.segs.map((s, k) => <i key={k} className={k < round.i ? (round.res[k] ? 'ok' : 'skip') : k === round.i ? 'now' : ''} style={{ flexGrow: s.min }} />)}
    </div>
  );
}

function StepList({ segs, res }: { segs: Seg[]; res?: (SegResult | null)[] }) {
  const t = useT();
  return (
    <div className="card rd-list">
      {segs.map((s, k) => {
        const i = segInfo(s), r = res?.[k];
        return <div key={k} className="rd-row"><span>{i.icon}</span><span className="rd-t"><b>{i.title}</b><small className="muted">{i.sub}</small></span><small className="muted">{!res ? `${s.min} ${t('Min.')}` : r ? `${Math.round((r.correct / Math.max(1, r.total)) * 100)}%` : '–'}</small></div>;
      })}
    </div>
  );
}

function Setup({ onStart }: { onStart: (m: RoundMin) => void }) {
  const p = useProgress();
  const t = useT();
  const mins = roundMinOf(p);
  const segs = useMemo(() => planRound(p, mins), [p, mins]);
  return (
    <>
      <div className="page-head"><h1><span className="h1-ico" aria-hidden>🚀</span> {t('Tagesrunde')}</h1></div>
      <p className="lead">{t('Eine Runde, alles drin: Die App führt dich ohne Umwege durch das, was heute am meisten bringt.')}</p>
      <div className="tabs" role="group" aria-label={t('Dauer')}>{ROUND_MINS.map((m) => <button key={m} aria-pressed={m === mins} className={m === mins ? 'on' : ''} onClick={() => actions.setSettings({ roundMin: m })}>{m} {t('Min.')}</button>)}</div>
      {segs.length ? <>
        <StepList segs={segs} />
        <button type="button" className="btn primary wide" onClick={() => onStart(mins)}>▶ {t('Runde starten')} (≈ {roundMinutes(segs)} {t('Min.')})</button>
      </> : <div className="card center"><p>{t('Heute ist alles erledigt. Mach gern ein Spiel oder eine freie Wiederholung.')}</p><Link className="btn primary" to="/spiele">🎮 {t('Spiele')}</Link></div>}
    </>
  );
}

function Summary({ round, onAgain }: { round: Round; onAgain: () => void }) {
  const p = useProgress();
  const t = useT();
  const done = round.res.filter((r): r is SegResult => !!r);
  const pct = done.length ? done.reduce((a, r) => a + r.correct / Math.max(1, r.total), 0) / done.length : 0;
  const names = (ok: boolean) => round.segs.filter((_, k) => { const r = round.res[k]; return !!r && (r.correct / Math.max(1, r.total) >= 0.8) === ok; }).map((s) => segInfo(s).title);
  const good = names(true), again = names(false);
  const due = dueTomorrow(p), topic = nextTopic(p);
  return (
    <>
      <div className="card center rd-sum">
        <Ring pct={pct} size={92} stroke={11}><b className="ring-num">{Math.round(pct * 100)}%</b></Ring>
        <h2>{done.length ? t('Tagesrunde geschafft! 🎉') : t('Runde beendet')}</h2>
        <div className="gains"><span className="gain xp">+{Math.max(0, p.xp - round.xp0)} XP</span><span className="gain">🔥 {p.streak} {t('Tage')}</span></div>
      </div>
      <StepList segs={round.segs} res={round.res} />
      <div className="card rd-look">
        {good.length > 0 && <p>✅ <b>{t('Lief gut')}:</b> {good.join(' · ')}</p>}
        {again.length > 0 && <p>🔄 <b>{t('Kommt wieder dran')}:</b> {again.join(' · ')}</p>}
        <p>📅 <b>{t('Morgen')}:</b> {due > 0 ? t('{n} Karten fällig', { n: due }) : t('keine Karten fällig')}{topic && <> · 📖 {topic.title}</>}</p>
      </div>
      <Link className="btn primary wide" to="/">{t('Zur Startseite')}</Link>
      <button type="button" className="btn ghost wide" onClick={onAgain}>{t('Noch eine Runde')}</button>
    </>
  );
}

/** Ein Schritt der Runde – nutzt dieselben Übungen und dieselbe Wertung wie die einzelnen Seiten */
function Segment({ seg, mins, onDone }: { seg: Seg; mins: RoundMin; onDone: (r: SegResult | null) => void }) {
  const t = useT();
  const [kind, id] = (seg.key ?? ':').split(':');
  // einmal beim Start ziehen: während der Runde ändert sich der Lernstand
  const words = useMemo(() => {
    const p = getState();
    if (seg.kind !== 'cards' && seg.kind !== 'leech') return null;
    return shuffle(ladderItems(seg.kind === 'cards' ? roundCards(p, seg.n, maxFreshFor(mins)) : leechCards(p, seg.n), p.cards));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const set = useMemo((): Exercise[] => {
    const p = getState();
    switch (seg.kind) {
      case 'warmup': case 'review': return reviewSet(p, null, seg.n);
      case 'refresh': return reviewSet(p, seg.keys ?? [], seg.n);
      case 'errors': return shuffle(Object.values(p.mistakes).filter((m) => !m.healed)).slice(0, seg.n).map((m) => m.ex);
      case 'fix': case 'exam': {
        const base = (kind === 'grammar' ? grammarById(id) : lessonById(id))?.exercises ?? [];
        return drawSet(fullPool(id, base).filter((e) => e.type !== 'speak'), seg.n, [], Math.min(0.45, p.mastery?.[seg.key!]?.m ?? 0.3));
      }
      case 'listen': return balanced(buildListening(levelOf(p)), seg.n, (e) => e.id.startsWith('dict-'));
      default: return [];
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const pool = useMemo(() => VOCAB.filter((v) => v.level === levelOf(getState())), []);
  const [read, setRead] = useState(seg.kind !== 'fix' && seg.kind !== 'exam');
  const [known] = useState(() => !!getState().grammar[id]);

  if (seg.kind === 'new' || (seg.kind === 'exam' && !known)) return <GrammarTopic id={id} size={seg.n} onDone={onDone} />;
  if (words) return words.length ? <Session auto items={words} pool={pool} onExit={(s) => onDone({ correct: s.ok, total: s.total })} /> : <Empty onDone={onDone} />;
  if (!set.length) return <Empty onDone={onDone} />;
  if (!read) {
    const rule = GUIDE[id]?.rule ?? grammarById(id)?.summary ?? lessonById(id)?.objective;
    return (
      <>
        <div className="guide-rule"><b>💡 {t('Merksatz')}</b><p>{rule}</p></div>
        {(GUIDE[id]?.pitfalls ?? []).length > 0 && <div className="guide-pit"><b>⚠️ {t('Typische Fehler')}</b>{GUIDE[id].pitfalls!.map(([bad, good, why], k) => <p key={k}><s>✗ {bad}</s> <span className="ok">✓ {good}</span> <small className="muted">{why}</small></p>)}</div>}
        <button type="button" className="btn primary wide" autoFocus onClick={() => setRead(true)}>{t('Jetzt üben')}</button>
      </>
    );
  }
  const [per, plus, skill, source]: [number, number, Skill, string] = seg.kind === 'errors' ? [5, 3, 'grammar', 'Fehlertraining'] : seg.kind === 'listen' ? [5, 3, 'listening', 'Hören'] : seg.kind === 'fix' || seg.kind === 'exam' ? [4, 4, 'grammar', kind === 'grammar' ? 'Grammatik' : 'Lektion'] : [3, seg.kind === 'warmup' ? 4 : 3, 'grammar', 'Wiederholung'];
  return <ExercisePlayer source={source} exercises={set} grammarIds={(seg.kind === 'fix' || seg.kind === 'exam') && kind === 'grammar' ? [id] : undefined}
    onFinish={({ correct, total }) => { actions.addXp(Math.round(correct * per) + plus, skill); if (kind === 'grammar') actions.practisedExamTopic(id, correct / Math.max(1, total)); onDone({ correct, total }); }} />;
}

function Empty({ onDone }: { onDone: (r: null) => void }) {
  const t = useT();
  return <div className="card center"><p>{t('Hier ist gerade nichts offen.')}</p><button type="button" className="btn primary" autoFocus onClick={() => onDone(null)}>{t('Weiter')}</button></div>;
}
