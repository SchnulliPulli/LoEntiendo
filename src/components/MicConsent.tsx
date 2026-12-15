import { Link } from 'react-router-dom';
import { answerMic, sttProvider, useMicRequest } from '../lib/consent';

export function MicConsent() {
  const open = useMicRequest();
  if (!open) return null;
  return (
    <div className="modal-wrap" role="dialog" aria-modal="true" aria-labelledby="mic-t">
      <div className="modal-scrim" onClick={() => answerMic(false)} />
      <div className="modal card">
        <h2 id="mic-t">🎤 Mikrofon & Spracherkennung</h2>
        <p>Die Spracherkennung übernimmt dein Browser, nicht LoEntiendo. Dabei wird deine Aufnahme in der Regel an <b>{sttProvider()}</b> gesendet, dort in Text umgewandelt und zurückgeschickt.</p>
        <ul className="small">
          <li>Aufgenommen wird nur, solange du die Mikrofon-Taste drückst bzw. bis du aufhörst zu sprechen.</li>
          <li>LoEntiendo speichert weder Aufnahme noch Text – nur, ob die Antwort richtig war.</li>
          <li>Du kannst die Einwilligung jederzeit in den Einstellungen widerrufen.</li>
        </ul>
        <p className="muted small">Mehr dazu in den <Link to="/datenschutz" onClick={() => answerMic(false)}>Datenschutzhinweisen</Link>.</p>
        <div className="row">
          <button className="btn primary" onClick={() => answerMic(true)}>Einverstanden</button>
          <button className="btn ghost" onClick={() => answerMic(false)}>Lieber nicht</button>
        </div>
      </div>
    </div>
  );
}
