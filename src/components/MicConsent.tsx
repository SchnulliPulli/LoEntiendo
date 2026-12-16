import { Link } from 'react-router-dom';
import { answerMic, sttProvider, useMicRequest } from '../lib/consent';
import { tr } from '../lib/i18n';

export function MicConsent() {
  const open = useMicRequest();
  if (!open) return null;
  return (
    <div className="modal-wrap" role="dialog" aria-modal="true" aria-labelledby="mic-t">
      <div className="modal-scrim" onClick={() => answerMic(false)} />
      <div className="modal card">
        <h2 id="mic-t">{tr('🎤 Mikrofon & Spracherkennung')}</h2>
        <p>{tr('Die Spracherkennung übernimmt dein Browser, nicht LoEntiendo. Dabei wird deine Aufnahme in der Regel an')} <b>{sttProvider()}</b> {tr('gesendet, dort in Text umgewandelt und zurückgeschickt.')}</p>
        <ul className="small">
          <li>{tr('Aufgenommen wird nur, solange du die Mikrofon-Taste drückst bzw. bis du aufhörst zu sprechen.')}</li>
          <li>{tr('LoEntiendo speichert weder Aufnahme noch Text – nur, ob die Antwort richtig war.')}</li>
          <li>{tr('Du kannst die Einwilligung jederzeit in den Einstellungen widerrufen.')}</li>
        </ul>
        <p className="muted small">{tr('Mehr dazu in den')} <Link to="/datenschutz" onClick={() => answerMic(false)}>{tr('Datenschutzhinweisen')}</Link>.</p>
        <div className="row">
          <button className="btn primary" onClick={() => answerMic(true)}>{tr('Einverstanden')}</button>
          <button className="btn ghost" onClick={() => answerMic(false)}>{tr('Lieber nicht')}</button>
        </div>
      </div>
    </div>
  );
}
