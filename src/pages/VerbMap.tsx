import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TENSES, IMP_PERSONS, type Mood, type TenseDef } from '../content/tenses';
import { PERIPHRASES, TENSE_INFO } from '../content/verbmap';
import { PERSONS, verbByInf, type Verb } from '../content/verbs';
import { grammarById } from '../content/grammar';
import { SpeakButton } from '../components/SpeakButton';
import { levelOf, useProgress, useT } from '../store';
import { LEVELS, type Level } from '../types';

type Branch = Mood | 'Perífrasis';
const COLORS: Record<Branch, string> = { Indicativo: '#3d7be0', Subjuntivo: '#8b4fd6', Imperativo: '#e2603f', 'Formas no personales': '#1f9d74', 'Perífrasis': '#d99a1e' };
const BRANCH_DE: Record<Branch, string> = { Indicativo: 'Wirklichkeit', Subjuntivo: 'Wunsch, Zweifel, Gefühl', Imperativo: 'Aufforderung', 'Formas no personales': 'Infinite Formen', 'Perífrasis': 'Umschreibungen' };
const label = (t: TenseDef) => t.label.replace(/ \(.*\)$/, '').replace(/^Pretérito /, 'P. ').replace(' de subjuntivo', '');
const fullLabel = (t: TenseDef) => t.label.replace(/ \(.*\)$/, '');

const strip = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const MODEL: Record<string, string> = { ar: 'hablar', er: 'comer', ir: 'vivir', arse: 'llamarse' };
/** true, wenn die Form vom regelmäßigen Muster abweicht (Stammwechsel, eigener Stamm, Rechtschreibänderung) */
function irregular(v: Verb, t: TenseDef, i: number, form: string): boolean {
  const end = v.inf.endsWith('arse') ? 'arse' : v.inf.replace(/se$/, '').slice(-2);
  const model = verbByInf(MODEL[end] ?? 'hablar')!;
  const mStem = strip(model.inf.replace(/se$/, '').slice(0, -2)), vStem = strip(v.inf.replace(/se$/, '').slice(0, -2));
  const expected = t.forms(model)[i].map((f) => strip(f).replace(mStem, vStem));
  return !expected.includes(strip(form));
}

export default function VerbMap() {
  const t = useT();
  const p = useProgress();
  const lvl = levelOf(p);
  const [open, setOpen] = useState<string | null>(null);
  const [mine, setMine] = useState(false);
  const [wide, setWide] = useState(() => window.innerWidth >= 820);
  useEffect(() => { const f = () => setWide(window.innerWidth >= 820); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f); }, []);
  const reach = (l: Level) => LEVELS.indexOf(l) <= LEVELS.indexOf(lvl);
  const dim = (l: Level) => mine && !reach(l);

  return (
    <>
      <div className="page-head"><h1>{t('Verben-Mindmap')}</h1><Link className="chip" to="/verbentrainer">🔁 {t('Verbentrainer')}</Link></div>
      <p className="lead small">{t('Alle Zeiten und Modi auf einen Blick. Tippe auf eine Zeit: Gebrauch, Bildung und vor allem die unregelmäßigen Formen.')}</p>
      <div className="row vm-tools">
        <div className="seg">
          <button type="button" className={!mine ? 'on' : ''} onClick={() => setMine(false)}>{t('Alle')}</button>
          <button type="button" className={mine ? 'on' : ''} onClick={() => setMine(true)}>🎯 {t('Bis mein Niveau')} ({lvl})</button>
        </div>
        <span className="vm-legend">{(Object.keys(COLORS) as Branch[]).map((b) => <span key={b}><i style={{ background: COLORS[b] }} />{b}</span>)}</span>
      </div>
      {wide ? <Radial onOpen={setOpen} dim={dim} /> : <Tree onOpen={setOpen} dim={dim} />}
      <div className="card vm-key">
        <b>🧭 {t('So hängt alles zusammen')}</b>
        <ul>
          <li>{t('Zusammengesetzte Zeiten = haber + Partizip: Wer die unregelmäßigen Partizipien kann, kann alle sieben zusammengesetzten Zeiten.')}</li>
          <li>{t('Futur und Konditional teilen sich dieselben 12 unregelmäßigen Stämme (tendr-, har-, dir- …).')}</li>
          <li>{t('Subjuntivo presente kommt von der yo-Form des Präsens (tengo → tenga), Subjuntivo imperfecto von der 3. Person Plural des Indefinido (tuvieron → tuviera).')}</li>
          <li>{t('Der verneinte Imperativ und die usted-Formen sind Subjuntivo.')}</li>
        </ul>
      </div>
      {open && <Detail id={open} onClose={() => setOpen(null)} />}
    </>
  );
}

const branchesOf = () => {
  const moods: Mood[] = ['Indicativo', 'Subjuntivo', 'Imperativo', 'Formas no personales'];
  return [...moods.map((m) => ({ b: m as Branch, leaves: TENSES.filter((x) => x.mood === m).map((x) => ({ id: x.id, text: label(x), level: x.level, irr: TENSE_INFO[x.id]?.irr.length ?? 0 })) })),
    { b: 'Perífrasis' as Branch, leaves: PERIPHRASES.map((x, k) => ({ id: `peri-${k}`, text: x.es, level: x.level as Level, irr: 0 })) }];
};

/** Strahlenförmige Mindmap (breite Bildschirme) */
function Radial({ onOpen, dim }: { onOpen: (id: string) => void; dim: (l: Level) => boolean }) {
  const nav = useNavigate();
  const br = useMemo(branchesOf, []);
  const W = 1300, H = 1000, cx = 650, cy = 500;
  // Winkelbereiche je Ast (Grad, 0 = rechts, im Uhrzeigersinn)
  const SECT: Record<Branch, [number, number]> = { Indicativo: [125, 245], Subjuntivo: [285, 345], Imperativo: [356, 368], 'Formas no personales': [20, 34], 'Perífrasis': [90, 90] };
  const pt = (deg: number, r: number) => [cx + Math.cos((deg * Math.PI) / 180) * r, cy + Math.sin((deg * Math.PI) / 180) * r];
  return (
    <div className="vm-radial card">
      <svg viewBox={`0 140 ${W} ${H - 140}`} role="img" aria-label="Mindmap">
        <rect x={0} y={0} width={W} height={H} fill="transparent" />
        {br.map(({ b, leaves }) => {
          const [a0, a1] = SECT[b], mid = (a0 + a1) / 2, col = COLORS[b];
          const peri = b === 'Perífrasis';
          const [bx, by] = peri ? [cx, cy + 185] : pt(mid, 175);
          return (
            <g key={b}>
              <path d={`M${cx},${cy} Q${pt(mid, 90).join(',')} ${bx},${by}`} stroke={col} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} />
              {leaves.map((l, k) => {
                const a = leaves.length === 1 ? mid : a0 + ((a1 - a0) * k) / (leaves.length - 1);
                // Umschreibungen: senkrechte Liste unter dem Ast, sonst strahlenförmig
                const [lx, ly] = peri ? [cx + 34, cy + 245 + k * 33] : pt(a, 330);
                const [c1x, c1y] = peri ? [bx, by + 40] : pt(mid, 250), [c2x, c2y] = peri ? [lx - 30, ly] : pt(a, 270);
                const left = !peri && Math.cos((a * Math.PI) / 180) < -0.05;
                const go = () => (l.id.startsWith('peri-') ? nav(`/grammatik/${PERIPHRASES[+l.id.slice(5)].grammar}`) : onOpen(l.id));
                return (
                  <g key={l.id} className={`vm-leaf ${dim(l.level) ? 'dim' : ''}`} onClick={go} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && go()}>
                    <path d={peri ? `M${bx},${by + 20} L${bx},${ly - 12} Q${bx},${ly} ${bx + 12},${ly} L${lx},${ly}` : `M${bx},${by} C${c1x},${c1y} ${c2x},${c2y} ${lx},${ly}`} stroke={col} strokeWidth={4} fill="none" opacity={0.55} />
                    <circle cx={lx} cy={ly} r={peri ? 7 : 9} fill={col} />
                    <text x={lx + (left ? -16 : 16)} y={ly + 7} textAnchor={left ? 'end' : 'start'} className="vm-lt">
                      {l.text}{peri && <tspan className="vm-lv" dx={8}>{PERIPHRASES[k].de}</tspan>}<tspan className="vm-lv" dx={6}>{l.level}</tspan>{l.irr > 1 && <tspan dx={4}>🔥</tspan>}
                    </text>
                  </g>
                );
              })}
              <g className="vm-branch">
                <rect x={bx - 92} y={by - 24} width={184} height={48} rx={24} fill={col} />
                <text x={bx} y={by + 7} textAnchor="middle" fill="#fff" className="vm-bt">{b === 'Formas no personales' ? 'No personales' : b}</text>
              </g>
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r={70} fill="var(--ink)" />
        <text x={cx} y={cy - 4} textAnchor="middle" fill="var(--surface)" className="vm-ct">El verbo</text>
        <text x={cx} y={cy + 22} textAnchor="middle" fill="var(--surface)" className="vm-cs">20 formas</text>
      </svg>
    </div>
  );
}

/** Baum-Mindmap (Handy) */
function Tree({ onOpen, dim }: { onOpen: (id: string) => void; dim: (l: Level) => boolean }) {
  const t = useT();
  const br = useMemo(branchesOf, []);
  return (
    <div className="vm-tree">
      <div className="vm-root">El verbo</div>
      {br.map(({ b, leaves }) => (
        <section key={b} className="vm-br" style={{ ['--bc' as string]: COLORS[b] }}>
          <p className="vm-bh"><b>{b}</b><small>{t(BRANCH_DE[b])}</small></p>
          <div className="vm-leaves">
            {leaves.map((l) => l.id.startsWith('peri-')
              ? <Link key={l.id} to={`/grammatik/${PERIPHRASES[+l.id.slice(5)].grammar}`} className={`vm-pill ${dim(l.level) ? 'dim' : ''}`}><span>{l.text}</span><small>{t(PERIPHRASES[+l.id.slice(5)].de)}</small><em>{l.level}</em></Link>
              : <button key={l.id} type="button" className={`vm-pill ${dim(l.level) ? 'dim' : ''}`} onClick={() => onOpen(l.id)}><span>{l.text}{l.irr > 1 && ' 🔥'}</span><small>{t(TENSE_INFO[l.id]?.de ?? '')}</small><em>{l.level}</em></button>)}
          </div>
        </section>
      ))}
    </div>
  );
}

function Detail({ id, onClose }: { id: string; onClose: () => void }) {
  const t = useT();
  const nav = useNavigate();
  const tense = TENSES.find((x) => x.id === id)!;
  const info = TENSE_INFO[id];
  const verbs = info.verbs.map(verbByInf).filter((v): v is Verb => !!v);
  const [vi, setVi] = useState(() => Math.min(verbs.length - 1, verbs.findIndex((v) => v.group !== 'regular') >= 0 ? verbs.findIndex((v) => v.group !== 'regular') : 0));
  const v = verbs[vi];
  const forms = v ? tense.forms(v) : [];
  const g = info.grammar ? grammarById(info.grammar) : undefined;
  const col = COLORS[tense.mood];
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [onClose]);
  const train = (irr: boolean) => nav(`/verbentrainer?t=${id}${irr ? '&irr=1' : ''}`);
  return (
    <>
      <div className="us-scrim" onClick={onClose} />
      <div className="unit-sheet vm-detail" role="dialog" aria-label={fullLabel(tense)} style={{ ['--bc' as string]: col }}>
        <div className="vm-dh">
          <span><small>{tense.mood} · {tense.level}</small><b>{fullLabel(tense)}</b><small>{t(info.de)}</small></span>
          <button type="button" className="icon-btn" onClick={onClose} aria-label={t('Schließen')}>✕</button>
        </div>
        <div className="vm-sec"><b>{t('Wofür?')}</b><ul>{info.use.map((u, k) => <li key={k}>{u}</li>)}</ul>{info.signal && <p className="muted small">🔎 {t('Signalwörter')}: <i>{info.signal}</i></p>}</div>
        <div className="vm-sec"><b>{t('Bildung')}</b><p>{info.form}</p></div>
        <div className="vm-irr">
          <b>🔥 {t('Unregelmäßige Formen')}</b>
          {info.irr.map((x, k) => <div key={k} className="vm-ig"><p className="vm-igt">{x.title}</p><p>{x.items}</p>{x.tip && <p className="vm-tip">💡 {x.tip}</p>}</div>)}
        </div>
        {v && (
          <div className="vm-sec">
            <b>{t('Konjugation live')}</b> <small className="muted">· <span className="irr-mark">{t('rot')}</span> = {t('weicht vom regelmäßigen Muster ab')}</small>
            <div className="vm-verbs">{verbs.map((x, k) => <button key={x.inf} type="button" className={`chip ${k === vi ? 'on' : ''} ${x.group !== 'regular' ? 'irrv' : ''}`} onClick={() => setVi(k)}>{x.inf}</button>)}</div>
            <table className="vm-table"><tbody>
              {forms.map((f, i) => f.length > 0 && (
                <tr key={i}>
                  {!tense.single && <td className="muted">{tense.mood === 'Imperativo' ? IMP_PERSONS[i] : PERSONS[i]}</td>}
                  <td>{f.map((x, k) => <span key={k} className={irregular(v, tense, i, x) ? 'irr-mark' : ''}>{k > 0 && ' / '}{x}</span>)}</td>
                  <td className="vm-say"><SpeakButton text={f[0]} /></td>
                </tr>
              ))}
            </tbody></table>
          </div>
        )}
        <p className="vm-ex"><b>{info.ex[0]}</b> <SpeakButton text={info.ex[0]} /><br /><small className="muted">{info.ex[1]}</small></p>
        <div className="row vm-actions">
          <button type="button" className="btn primary" onClick={() => train(true)}>🔥 {t('Unregelmäßige üben')}</button>
          <button type="button" className="btn" onClick={() => train(false)}>🔁 {t('Alle Verben üben')}</button>
          {g && <Link className="btn ghost" to={`/grammatik/${g.id}`}>📖 {t('Grammatik')}</Link>}
        </div>
      </div>
    </>
  );
}
