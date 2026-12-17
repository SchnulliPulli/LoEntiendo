import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SpeakButton } from '../components/SpeakButton';
import { analyze, type WordInfo } from '../lib/analyze';
import { AI_MODELS, AiError, activeKey, ghTest, providerOf, aiTranslate, claudeLink, clearAi, detectLang, deviceTranslate, deviceTranslatorAvailable, freeAllowed, freeTranslate, loadAi, saveAi, setFreeAllowed, type AiConfig, type AiModel, type AiResult, type Lang, type Region, type Tone } from '../lib/translate';
import { useLevel, useProgress, useT } from '../store';

interface HistItem { at: number; text: string; from: Lang; out: string }
const HIST = 'loentiendo:tr-history';
const loadHist = (): HistItem[] => { try { return JSON.parse(localStorage.getItem(HIST) ?? '[]'); } catch { return []; } };

/** Übersetzer: KI mit Erklärungen (eigener Schlüssel), Gerät-Übersetzung und Offline-Wortanalyse */
export default function Translator() {
  const p = useProgress();
  const t = useT();
  const level = useLevel();
  const [text, setText] = useState('');
  const [dir, setDir] = useState<'auto' | 'es-de' | 'de-es'>('auto');
  const [tone, setTone] = useState<Tone>('neutral');
  const [region, setRegion] = useState<Region>(p.settings.dialect);
  const [ctx, setCtx] = useState('');
  const [ai, setAi] = useState<AiConfig>(loadAi);
  const [showKey, setShowKey] = useState(false);
  const [keyDraft, setKeyDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const [res, setRes] = useState<AiResult | null>(null);
  const [quick, setQuick] = useState<string | null>(null);
  const [words, setWords] = useState<WordInfo[]>([]);
  const [hist, setHist] = useState<HistItem[]>(loadHist);
  const [copied, setCopied] = useState(false);
  const [free, setFree] = useState(freeAllowed);
  const [engine, setEngine] = useState('');
  const [askFree, setAskFree] = useState(false);
  const ta = useRef<HTMLTextAreaElement>(null);

  const from: Lang = dir === 'auto' ? detectLang(text) : dir === 'es-de' ? 'es' : 'de';
  const to: Lang = from === 'es' ? 'de' : 'es';
  const device = useMemo(deviceTranslatorAvailable, []);

  useEffect(() => { setRes(null); setQuick(null); setErr(''); }, [text, dir]);

  const remember = (out: string) => {
    const next = [{ at: Date.now(), text: text.trim(), from, out }, ...hist.filter((h) => h.text !== text.trim())].slice(0, 30);
    setHist(next); localStorage.setItem(HIST, JSON.stringify(next));
  };

  const deviceDead = useRef(false);
  const go = async (allowFree = free) => {
    const s = text.trim();
    if (!s) return;
    setErr(''); setRes(null); setQuick(null);
    setWords(analyze(s, from));
    if (activeKey(ai)) {
      setBusy(true);
      try {
        const r = await aiTranslate(s, { from, to, tone, region, level, context: ctx }, ai);
        setRes(r); remember(r.translation);
      } catch (e) {
        setErr(e instanceof AiError ? t(e.message) : String(e));
        if (e instanceof AiError && e.kind === 'auth') setShowKey(true);
      } finally { setBusy(false); }
    } else {
      // ohne Schlüssel: erst auf dem Gerät, dann (nach Zustimmung) kostenlos online
      setBusy(true);
      const out = device && !deviceDead.current ? await deviceTranslate(s, from, to) : null;
      if (device && !out) deviceDead.current = true; // nicht jedes Mal erneut warten
      if (out) { setQuick(out); setEngine(t('Übersetzung auf dem Gerät')); remember(out); setBusy(false); return; }
      if (!allowFree) { setAskFree(true); setBusy(false); return; }
      try {
        const o2 = await freeTranslate(s, from, to);
        setQuick(o2); setEngine('MyMemory'); remember(o2);
      } catch (e) {
        setErr(`${t('Die kostenlose Online-Übersetzung ist gerade nicht erreichbar (Tageslimit: ca. 5.000 Zeichen).')} ${e instanceof Error ? e.message : ''}`);
      } finally { setBusy(false); }
    }
  };

  const copy = async (s: string) => { try { await navigator.clipboard.writeText(s); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch { /* */ } };
  const prov = providerOf(ai.model);
  const saveKey = () => { const c = prov === 'github' ? { ...ai, gh: keyDraft.trim() } : { ...ai, key: keyDraft.trim() }; saveAi(c); setAi(c); setKeyDraft(''); setShowKey(false); setTest(''); if (prov === 'github') void runTest(c.gh); };
  const removeKey = () => { const c = prov === 'github' ? { ...ai, gh: '' } : { ...ai, key: '' }; if (!c.key && !c.gh) { clearAi(); setAi(loadAi()); } else { saveAi(c); setAi(c); } setTest(''); };
  const [test, setTest] = useState('');
  const runTest = async (tok = ai.gh) => {
    setTest(t('Teste …'));
    try { await ghTest(tok, ai.model); setTest(`✅ ${t('Verbindung klappt – GitHub Models ist bereit.')}`); }
    catch (e) { setTest(`❌ ${e instanceof AiError ? t(e.message) : String(e)}`); }
  };
  const setModel = (m: AiModel) => { const c = { ...ai, model: m }; saveAi(c); setAi(c); };
  const swap = () => { const out = res?.translation ?? quick; if (out) { setText(out); setDir(to === 'es' ? 'es-de' : 'de-es'); } else setDir(from === 'es' ? 'de-es' : 'es-de'); };
  const main = res?.translation ?? quick;
  const flag = (l: Lang) => (l === 'es' ? '🇪🇸 Español' : '🇩🇪 Deutsch');

  return (
    <>
      <h1>🌐 {t('Übersetzer')}</h1>
      <p className="muted">{t('Übersetzt sinngemäß statt Wort für Wort – mit Alternativen, Register, Regionalvarianten und Erklärungen, damit du dabei lernst.')}</p>

      <div className="tr-dir">
        <button className="chip" onClick={() => setDir(dir === 'auto' ? 'es-de' : dir === 'es-de' ? 'de-es' : 'auto')}>
          {dir === 'auto' ? `🔎 ${t('Automatisch')}: ${flag(from)}` : flag(from)}
        </button>
        <button className="chip tr-swap" onClick={swap} aria-label={t('Richtung tauschen')}>⇄</button>
        <span className="chip static">{flag(to)}</span>
      </div>

      <div className="card tr-box">
        <textarea ref={ta} className="input" rows={4} value={text} placeholder={from === 'es' ? 'Escribe aquí…' : t('Text eingeben …')}
          lang={from} spellCheck autoCapitalize="sentences"
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) void go(); }} />
        {from === 'es' && <div className="accents row">{['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'].map((c) => <button key={c} type="button" className="chip" onMouseDown={(e) => e.preventDefault()} onClick={() => setText(text + c)}>{c}</button>)}</div>}
        <details className="tr-opts">
          <summary>{t('Ton, Region & Situation')}</summary>
          <div className="tabs">{([['neutral', t('Neutral')], ['formal', t('Formell (usted)')], ['casual', t('Locker (tú)')]] as [Tone, string][]).map(([k, l]) => <button key={k} className={tone === k ? 'on' : ''} onClick={() => setTone(k)}>{l}</button>)}</div>
          <div className="tabs">{([['es-ES', '🇪🇸 España'], ['es-MX', '🇲🇽 Latinoamérica'], ['es-AR', '🇦🇷 Río de la Plata']] as [Region, string][]).map(([k, l]) => <button key={k} className={region === k ? 'on' : ''} onClick={() => setRegion(k)}>{l}</button>)}</div>
          <input className="input" value={ctx} onChange={(e) => setCtx(e.target.value)} placeholder={t('Situation, z. B. „E-Mail an die Vermieterin“ oder „Chat mit Freunden“')} />
        </details>
        <div className="row">
          <button className="btn primary" disabled={!text.trim() || busy} onClick={() => void go()}>{busy ? t('Übersetze …') : t('Übersetzen')}</button>
          {text && <button className="btn ghost" onClick={() => { setText(''); ta.current?.focus(); }}>{t('Leeren')}</button>}
          {text.trim() && <a className="btn ghost" href={claudeLink(text, { from, to, tone, region, level, context: ctx })} target="_blank" rel="noopener noreferrer">✨ {t('Mit Claude erklären lassen')}</a>}
        </div>
        <p className="muted small">{activeKey(ai) ? `🤖 ${AI_MODELS.find((m) => m.id === ai.model)?.label}` : device ? `📱 ${t('Übersetzung auf dem Gerät')}${free ? ' / MyMemory' : ''}` : free ? `🌍 MyMemory (${t('kostenlos')})` : `⚪ ${t('Noch kein Übersetzungsdienst gewählt')}`} · {t('Wortanalyse offline')}</p>
      </div>

      {askFree && (
        <div className="card tr-fix">
          <p><b>{t('Kostenlos übersetzen?')}</b></p>
          <p className="small">{t('Dein Browser hat keinen eingebauten Übersetzer. Kostenlos geht es über den Dienst MyMemory (Translated srl, Italien): Dein Text wird dafür dorthin gesendet. Ohne Konto, ca. 5.000 Zeichen pro Tag, Qualität ähnlich wie Google – ohne Erklärungen.')}</p>
          <p className="small muted">{t('Für Übersetzungen mit Erklärungen ebenfalls kostenlos: „Mit Claude erklären lassen“ öffnet claude.ai mit fertigem Auftrag (kostenloses claude.ai-Konto nötig).')}</p>
          <div className="row">
            <button className="btn primary" onClick={() => { setFreeAllowed(true); setFree(true); setAskFree(false); void go(true); }}>{t('Erlauben & übersetzen')}</button>
            <button className="btn ghost" onClick={() => setAskFree(false)}>{t('Nein danke')}</button>
          </div>
        </div>
      )}
      {err && <p className="card" style={{ color: 'var(--bad)' }}>{err}</p>}

      {main && (
        <div className="card tr-out">
          <p className="eyebrow">{flag(to)}</p>
          <p className="tr-main" lang={to}>{main}</p>
          <div className="row">
            {to === 'es' && <SpeakButton text={main} />}
            <button className="chip" onClick={() => copy(main)}>{copied ? `✓ ${t('Kopiert')}` : `📋 ${t('Kopieren')}`}</button>
          </div>
          {quick && !res && <p className="muted small">{engine} · {t('ohne Erklärungen. Für Alternativen und Erklärungen: „Mit Claude erklären lassen“ (kostenlos) oder KI-Übersetzung einrichten.')}</p>}
        </div>
      )}

      {res && <AiDetails r={res} to={to} />}

      {words.some((w) => w.vocab.length || w.verbs.length) && (
        <div className="card">
          <p className="eyebrow">{t('Wörter im Text')} <small className="muted">· {t('aus dem App-Wortschatz')}</small></p>
          <ul className="tr-words">
            {words.filter((w) => w.vocab.length || w.verbs.length).map((w) => (
              <li key={w.word}>
                <b lang={from}>{w.word}</b>
                {w.vocab.slice(0, 2).map((v) => <span key={v.id}> {from === 'es' ? v.de : v.es} <small className="badge">{v.level}</small></span>)}
                {w.verbs.slice(0, 2).map((h, i) => <small key={i} className="tr-verb">🔁 <Link to={`/verbentrainer`}>{h.inf}</Link>{h.de && !h.de.startsWith('(in:') ? ` (${h.de})` : ''} · {h.tense}{h.person ? ` · ${h.person}` : ''}{h.irregular ? ' · ⚠️ ' + t('unregelmäßig') : ''}</small>)}
              </li>
            ))}
          </ul>
        </div>
      )}

      <details className="card" open={!activeKey(ai) || showKey || !!test}>
        <summary><b>🤖 {t('KI-Übersetzung einrichten')}</b> {activeKey(ai) ? <small className="muted">· {t('aktiv')}</small> : null}</summary>
        <div className="tabs">
          <button className={prov === 'anthropic' ? 'on' : ''} onClick={() => prov !== 'anthropic' && setModel('claude-opus-5-5')}>Claude (Anthropic)</button>
          <button className={prov === 'github' ? 'on' : ''} onClick={() => prov !== 'github' && setModel('gh:openai/gpt-4.1')}>GitHub Models</button>
        </div>
        {prov === 'anthropic' ? (<>
          <p className="small">{t('Die beste Qualität liefert die KI-Übersetzung mit Claude (Anthropic). Dafür brauchst du einen eigenen API-Schlüssel von console.anthropic.com – die Kosten pro Übersetzung liegen je nach Modell bei Bruchteilen eines Cents (Haiku) bis wenigen Cent (Opus) und werden über dein Anthropic-Konto abgerechnet.')}</p>
          <p className="small muted">{t('Dein Schlüssel bleibt nur in diesem Browser gespeichert – nicht im Backup und nicht im Sync. Übersetzte Texte gehen direkt an Anthropic, sonst an niemanden. Gib keine vertraulichen Daten ein.')} <Link to="/datenschutz">{t('Datenschutz')}</Link></p>
        </>) : (<>
          <p className="small">{t('Kostenlos mit deinem GitHub-Konto (mit Tageslimit, mit Copilot-Abo höher). Ein Copilot-Abo hat selbst keinen API-Schlüssel – du brauchst einen persönlichen GitHub-Token:')}</p>
          <ol className="small tr-steps">
            <li>{t('Auf github.com: Settings → Developer settings → Personal access tokens → Fine-grained tokens → „Generate new token“.')} <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener noreferrer">{t('Direkt öffnen')} ↗</a></li>
            <li>{t('Name z. B. „LoEntiendo“, Ablaufdatum setzen, „Repository access“: Public repositories (read-only).')}</li>
            <li>{t('Unter „Permissions“ → „Account permissions“ nur „Models“ auf „Read-only“ stellen – sonst nichts.')}</li>
            <li>{t('Token erzeugen, kopieren (beginnt mit github_pat_) und hier einfügen.')}</li>
          </ol>
          <p className="small muted">{t('Der Token bleibt nur in diesem Browser – nicht im Backup und nicht im Sync. Mit nur der Berechtigung „Models“ kann er nichts an deinem GitHub-Konto ändern. Übersetzte Texte gehen an GitHub (Microsoft, USA).')} <Link to="/datenschutz">{t('Datenschutz')}</Link></p>
        </>)}
        {activeKey(ai) && !showKey ? (
          <div className="row"><span className="badge">🔑 …{activeKey(ai).slice(-4)}</span><button className="chip" onClick={() => setShowKey(true)}>{t('Ändern')}</button><button className="chip" onClick={removeKey}>{t('Entfernen')}</button>{prov === 'github' && <button className="chip" onClick={() => void runTest()}>{t('Verbindung testen')}</button>}</div>
        ) : (
          <div className="row"><input className="input" type="password" autoComplete="off" value={keyDraft} onChange={(e) => setKeyDraft(e.target.value)} placeholder={prov === 'github' ? 'github_pat_…' : 'sk-ant-…'} /><button className="btn" disabled={!keyDraft.trim()} onClick={saveKey}>{t('Speichern')}</button></div>
        )}
        {test && <p className="small" role="status">{test}</p>}
        <div className="tabs">{AI_MODELS.filter((m) => m.provider === prov).map((m) => <button key={m.id} className={ai.model === m.id ? 'on' : ''} onClick={() => setModel(m.id)}>{m.label}<small> · {t(m.note)}</small></button>)}</div>
        <label className="irr-toggle"><input type="checkbox" checked={free} onChange={(e) => { setFreeAllowed(e.target.checked); setFree(e.target.checked); }} /> <span>{t('Kostenlose Online-Übersetzung (MyMemory) erlauben')}<small>{t('Wird ohne Schlüssel genutzt, wenn der Browser keinen eigenen Übersetzer hat. Text geht an Translated srl (Italien).')}</small></span></label>
      </details>

      {hist.length > 0 && (
        <details className="card">
          <summary><b>🕘 {t('Verlauf')}</b> <small className="muted">({hist.length})</small></summary>
          <ul className="tr-hist">{hist.map((h) => <li key={h.at}><button className="linklike" onClick={() => { setText(h.text); setDir(h.from === 'es' ? 'es-de' : 'de-es'); }}><span>{h.text}</span><small className="muted">→ {h.out}</small></button></li>)}</ul>
          <button className="chip" onClick={() => { setHist([]); localStorage.removeItem(HIST); }}>{t('Verlauf löschen')}</button>
        </details>
      )}
      {!text && !words.length && <p className="muted small">{t('Tipp: Strg/⌘ + Enter übersetzt sofort.')}</p>}
    </>
  );
}

function AiDetails({ r, to }: { r: AiResult; to: Lang }) {
  const t = useT();
  return (
    <>
      {r.correction.corrected && (
        <div className="card tr-fix">
          <p className="eyebrow">✍️ {t('Dein Spanisch – korrigiert')}</p>
          <p className="tr-main" lang="es">{r.correction.corrected}</p>
          <ul>{r.correction.explanations.map((x, i) => <li key={i}>{x}</li>)}</ul>
        </div>
      )}
      {(r.alternatives.length > 0 || r.variants.length > 0) && (
        <div className="card">
          {r.alternatives.length > 0 && <><p className="eyebrow">{t('Alternativen')}</p><ul className="tr-alt">{r.alternatives.map((a, i) => <li key={i}><b lang={to}>{a.text}</b>{to === 'es' && <SpeakButton text={a.text} />}<br /><small className="muted">{a.note}</small></li>)}</ul></>}
          {r.variants.length > 0 && <><p className="eyebrow mt">{t('Register & Regionen')}</p><ul className="tr-alt">{r.variants.map((v, i) => <li key={i}><small className="badge">{v.label}</small> <span lang={to}>{v.text}</span></li>)}</ul></>}
        </div>
      )}
      {(r.words.length > 0 || r.idioms.length > 0) && (
        <div className="card">
          {r.words.length > 0 && <><p className="eyebrow">{t('Wichtige Wörter')}</p><ul className="tr-words">{r.words.map((w, i) => <li key={i}><b>{w.source}</b> → {w.target}{w.note && <><br /><small className="muted">{w.note}</small></>}</li>)}</ul></>}
          {r.idioms.length > 0 && <><p className="eyebrow mt">{t('Redewendungen')}</p><ul className="tr-words">{r.idioms.map((w, i) => <li key={i}><b>{w.expression}</b> – {w.meaning}</li>)}</ul></>}
        </div>
      )}
      {(r.grammar.length > 0 || r.pitfalls.length > 0) && (
        <div className="card">
          {r.grammar.length > 0 && <><p className="eyebrow">📖 {t('Grammatik dahinter')}</p><ul className="tr-words">{r.grammar.map((g, i) => <li key={i}><b>{g.point}</b><br /><small>{g.explanation}</small></li>)}</ul><Link className="chip" to="/grammatik">{t('Zur Grammatik')} →</Link></>}
          {r.pitfalls.length > 0 && <><p className="eyebrow mt">⚠️ {t('Typische Fehler')}</p><ul>{r.pitfalls.map((x, i) => <li key={i}>{x}</li>)}</ul></>}
        </div>
      )}
    </>
  );
}
