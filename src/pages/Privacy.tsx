import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { OPERATOR, PRIVACY_UPDATED } from '../content/legal';
import { sttProvider } from '../lib/consent';
import { spanishVoices, sttSupported, ttsSupported } from '../lib/speech';
import { wipeAll } from '../lib/wipe';
import { actions, useProgress } from '../store';

const Todo = ({ v, label }: { v: string; label: string }) => (v ? <>{v}</> : <span className="todo">[{label} – bitte ergänzen]</span>);

/** Zeigt, welche spanischen Stimmen dieser Browser hat und ob sie lokal laufen */
function VoiceList() {
  const [voices, setVoices] = useState(spanishVoices());
  useEffect(() => {
    if (!ttsSupported()) return;
    const f = () => setVoices(spanishVoices());
    window.speechSynthesis.addEventListener('voiceschanged', f);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', f);
  }, []);
  if (!ttsSupported()) return <p className="muted small">Dein Browser bietet keine Sprachausgabe an.</p>;
  if (!voices.length) return <p className="muted small">Dein Browser meldet (noch) keine spanische Stimme.</p>;
  return (
    <ul className="small">{voices.map((v) => <li key={v.voiceURI}>{v.name} ({v.lang}) – {v.localService ? '✓ läuft auf deinem Gerät' : '☁︎ Online-Stimme: Text wird an den Anbieter übertragen'}</li>)}</ul>
  );
}

export default function Privacy() {
  const { settings } = useProgress();
  const [wiping, setWiping] = useState(false);
  const wipe = async () => {
    if (!confirm('Wirklich ALLE Daten dieser App auf diesem Gerät löschen (Fortschritt, Texte, Sync-Einstellungen, Offline-Speicher)? Das kann nicht rückgängig gemacht werden. Tipp: vorher unter „Sync & Backup“ eine Sicherung exportieren.')) return;
    setWiping(true); await wipeAll(); window.location.replace(window.location.pathname);
  };
  return (
    <article className="legal">
      <h1>Datenschutzhinweise</h1>
      <p className="lead"><b>Kurz gesagt:</b> LoEntiendo hat keinen eigenen Server, kein Konto, keine Cookies, kein Tracking und keine Werbung. Dein Lernstand bleibt auf deinem Gerät. Daten verlassen dein Gerät nur, wenn du Funktionen nutzt, die dein <b>Browser</b> oder ein von <b>dir</b> gewählter Speicherdienst bereitstellt – vor allem die <b>Spracherkennung</b> und ggf. <b>Online-Stimmen</b>.</p>

      <div className="card">
        <h3>Auf einen Blick</h3>
        <div className="tablewrap"><table><thead><tr><th>Funktion</th><th>Was passiert</th><th>Wohin?</th></tr></thead><tbody>
          <tr><td>Lernstand, Einstellungen, Texte</td><td>Speicherung im Browser (localStorage/IndexedDB)</td><td>nur dein Gerät</td></tr>
          <tr><td>Aufruf der Website</td><td>technische Server-Logs (z. B. IP-Adresse)</td><td>GitHub (Hosting)</td></tr>
          <tr><td>🎤 Spracherkennung</td><td>Audioaufnahme → Text</td><td>je nach Browser: Google, Microsoft, Apple</td></tr>
          <tr><td>🔊 Sprachausgabe / Lola</td><td>Text → Stimme</td><td>Gerät oder – bei Online-Stimmen – Browser-Anbieter</td></tr>
          <tr><td>Sync: lokaler Ordner</td><td>Sicherungsdatei schreiben</td><td>nur dein Gerät</td></tr>
          <tr><td>Sync: NAS / WebDAV</td><td>Sicherungsdatei übertragen</td><td>dein eigener Server</td></tr>
          <tr><td>Sync: Google Drive</td><td>Sicherungsdatei übertragen</td><td>dein Google-Konto</td></tr>
          <tr><td>🌐 Übersetzer: KI (optional)</td><td>eingegebener Text → Übersetzung</td><td>Anthropic (USA), nur mit deinem eigenen API-Schlüssel</td></tr>
          <tr><td>🌐 Übersetzer: Gerät / Wortanalyse</td><td>Übersetzung bzw. Wortsuche</td><td>nur dein Gerät</td></tr>
          <tr><td>🌐 Übersetzer: GitHub Models (optional)</td><td>eingegebener Text → Übersetzung</td><td>GitHub Inc. / Microsoft (USA), nur mit deinem eigenen GitHub-Token</td></tr>
          <tr><td>🌐 Übersetzer: kostenlos online (optional)</td><td>eingegebener Text → Übersetzung</td><td>Translated srl (Italien, Dienst MyMemory), nur nach deiner Zustimmung</td></tr>
        </tbody></table></div>
      </div>

      <h2>1. Verantwortlich</h2>
      <p>Verantwortlich im Sinne der Datenschutz-Grundverordnung (DSGVO) für diese Website ist:<br />
        <Todo v={OPERATOR.name} label="Name" /><br /><Todo v={OPERATOR.street} label="Straße, Nr." /><br /><Todo v={OPERATOR.city} label="PLZ, Ort" /><br />
        E-Mail: <Todo v={OPERATOR.email} label="E-Mail" /></p>
      <p>Die verantwortliche Person erhält von der App selbst <b>keine</b> personenbezogenen Daten – es gibt keinen Server, an den die App Daten schickt.</p>

      <h2>2. Hosting (GitHub Pages)</h2>
      <p>Die Website wird über GitHub Pages ausgeliefert (GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA; Tochter der Microsoft Corp.). Beim Aufruf verarbeitet GitHub technisch notwendige Daten wie IP-Adresse, Zeitpunkt, aufgerufene Datei und Browserkennung, u. a. zur Auslieferung und zur Abwehr von Angriffen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer sicheren, stabilen Bereitstellung). GitHub ist unter dem EU-US Data Privacy Framework zertifiziert; Details in der Datenschutzerklärung von GitHub (GitHub General Privacy Statement). Die Verbindung ist per HTTPS verschlüsselt.</p>

      <h2>3. Speicherung auf deinem Gerät</h2>
      <p>Fortschritt, Karteikarten, Ergebnisse, geschriebene Texte, Einstellungen (inkl. optional deines Vornamens) und Sync-Einstellungen speichert die App im lokalen Speicher deines Browsers (localStorage, IndexedDB). Für den Offline-Betrieb legt ein Service Worker eine Kopie der App-Dateien im Browser-Cache ab. Diese Daten werden nicht übertragen. Es werden keine Cookies gesetzt und keine Analyse- oder Tracking-Dienste eingebunden; Schriften und Programmbibliotheken werden von der eigenen Domain geladen, nicht von Drittanbietern.</p>
      <p>Hinweis: Wenn du NAS/WebDAV einrichtest, werden Adresse, Benutzername und Passwort unverschlüsselt im Browser-Speicher dieses Geräts abgelegt. Nutze dafür am besten ein eigenes App-Passwort und keine geteilten Geräte.</p>

      <h2>4. Spracherkennung (Mikrofon) 🎤</h2>
      <p>Für Sprechübungen und Gespräche mit Lola nutzt die App die Spracherkennung deines Browsers (Web Speech API). <b>LoEntiendo selbst erhält und speichert keine Audiodaten und keine erkannten Texte</b> – ausgewertet wird nur im Browser, ob deine Antwort passt.</p>
      <ul>
        <li><b>Was übertragen wird:</b> Die meisten Browser senden die Aufnahme zur Umwandlung in Text an Server des Browser-Herstellers: Chrome an Google, Edge an Microsoft, Safari an Apple (teilweise auch Verarbeitung auf dem Gerät). Firefox unterstützt die Funktion derzeit meist nicht. Bei dir ist das voraussichtlich: <b>{sttSupported() ? sttProvider() : 'keine Spracherkennung verfügbar'}</b>.</li>
        <li><b>Wann:</b> Nur nachdem du auf die Mikrofon-Taste tippst – und nur bis du aufhörst zu sprechen bzw. stoppst. Der Browser fragt außerdem selbst nach der Mikrofon-Berechtigung.</li>
        <li><b>Was mit den Daten beim Anbieter passiert</b>, regeln dessen Datenschutzbestimmungen; darauf hat LoEntiendo keinen Einfluss. Sprich deshalb nur Übungssätze ein, keine vertraulichen Inhalte.</li>
        <li><b>Rechtsgrundlage:</b> deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die die App vor der ersten Nutzung einholt. Du kannst sie jederzeit widerrufen (siehe unten); bereits erfolgte Verarbeitungen bleiben davon unberührt.</li>
        <li><b>Ohne Mikrofon geht alles:</b> Jede Sprechübung und jedes Gespräch lässt sich auch per Antippen/Tippen lösen.</li>
      </ul>
      <p>Status: Einwilligung {settings.micConsent ? <b>erteilt</b> : <b>nicht erteilt</b>}.</p>

      <h2>5. Sprachausgabe & Lernpartnerin Lola 🔊</h2>
      <p>Vorlesen und Lolas Stimme nutzen die Sprachausgabe deines Browsers bzw. Betriebssystems. Viele Stimmen laufen vollständig auf deinem Gerät. Manche Browser bieten zusätzlich <b>Online-Stimmen</b> an (z. B. „Google español“ in Chrome oder „Online (Natural)“-Stimmen in Edge); dabei wird der vorzulesende Text an den Anbieter übertragen. Das sind in der Regel nur Lerninhalte – falls du deinen Namen eingetragen hast, kann aber auch Lolas Begrüßung mit deinem Namen dabei sein.</p>
      <p>Mit der Einstellung <b>„Nur Stimmen auf dem Gerät“</b> verwendet die App ausschließlich lokale Stimmen; gibt es keine, bleibt sie stumm. Diese spanischen Stimmen meldet dein Browser:</p>
      <VoiceList />
      <p>Lolas 3D-Figur, Töne und Animationen werden komplett in deinem Browser berechnet.</p>

      <h2>6. Synchronisierung & Backup (optional)</h2>
      <ul>
        <li><b>Lokaler Ordner:</b> Die App schreibt eine Sicherungsdatei in einen Ordner, den du auswählst. Es wird nichts übertragen.</li>
        <li><b>NAS / WebDAV:</b> Die Sicherungsdatei wird direkt an den von dir angegebenen Server (z. B. Nextcloud, Synology) gesendet. Verantwortlich für diesen Server bist du bzw. dein Anbieter.</li>
        <li><b>Google Drive:</b> Erst wenn du die Verbindung einrichtest, wird die Anmeldebibliothek von Google (accounts.google.com) geladen. Die App erhält nur Zugriff auf einen versteckten App-Ordner in deinem eigenen Drive (Berechtigung „drive.appdata“), nicht auf deine übrigen Dateien. Es gelten die Datenschutzbestimmungen von Google. Rechtsgrundlage: Art. 6 Abs. 1 lit. a/b DSGVO (deine Entscheidung, den Dienst zu nutzen).</li>
      </ul>

      <h2>6a. Übersetzer 🌐</h2>
      <ul>
        <li><b>Wortanalyse:</b> läuft komplett auf deinem Gerät mit dem Wortschatz der App.</li>
        <li><b>Übersetzung auf dem Gerät:</b> Bietet dein Browser eine eingebaute Übersetzung an (z. B. neuere Chrome-Versionen), wird das Sprachmodell einmalig vom Browser-Anbieter heruntergeladen; die Übersetzung selbst läuft dann lokal.</li>
        <li><b>KI-Übersetzung (optional):</b> Nur wenn du einen eigenen API-Schlüssel von Anthropic hinterlegst, wird der eingegebene Text – zusammen mit Ton, Region, deinem Niveau und der optionalen Situationsangabe – direkt von deinem Browser an die Anthropic PBC (USA) gesendet und dort übersetzt. Es gelten die Bedingungen deines Anthropic-Kontos. Der Schlüssel wird nur in diesem Browser gespeichert, nicht im Backup und nicht im Sync; du kannst ihn jederzeit entfernen. Gib keine vertraulichen oder personenbezogenen Daten Dritter ein. Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO (deine Entscheidung, die Funktion zu nutzen); Übermittlung in die USA auf Grundlage deiner Einwilligung bzw. des Vertrags mit Anthropic.</li>
        <li><b>KI-Übersetzung über GitHub Models (optional):</b> Hinterlegst du einen eigenen GitHub-Token, sendet dein Browser den Text mit denselben Angaben wie oben direkt an GitHub Models (GitHub Inc., Tochter der Microsoft Corp., USA); es gelten die Bedingungen deines GitHub-Kontos. Der Token wird nur in diesem Browser gespeichert, nicht im Backup und nicht im Sync. Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO; Übermittlung in die USA auf Grundlage deiner Einwilligung bzw. des Vertrags mit GitHub.</li>
        <li><b>Kostenlose Online-Übersetzung (optional):</b> Hat dein Browser keinen eigenen Übersetzer und hast du keinen Schlüssel hinterlegt, kannst du die kostenlose Übersetzung über den Dienst MyMemory der Translated srl (Rom, Italien) erlauben. Dann sendet dein Browser den eingegebenen Text (in Stücken bis 450 Zeichen) und das Sprachpaar direkt dorthin; dabei werden wie bei jedem Abruf deine IP-Adresse und Browserdaten übertragen. Die App sendet keine E-Mail-Adresse und keine Kennung. Die Zustimmung kannst du im Übersetzer jederzeit wieder abwählen. Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO.</li>
        <li><b>„Mit Claude erklären lassen“:</b> Dieser Knopf öffnet nur einen Link zu claude.ai mit deinem Text als vorbereitetem Auftrag. Erst dort, mit deinem eigenen Konto und nach den Bedingungen von Anthropic, wird etwas verarbeitet.</li>
        <li><b>Verlauf:</b> Die letzten 30 Übersetzungen speichert die App nur auf deinem Gerät; du kannst sie im Übersetzer löschen.</li>
      </ul>

      <h2>7. Deine Rechte</h2>
      <p>Du hast das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21 DSGVO) sowie auf Widerruf erteilter Einwilligungen (Art. 7 Abs. 3). Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO). Da deine Lerndaten nur auf deinem Gerät liegen, kannst du die meisten Rechte direkt selbst ausüben:</p>
      <div className="card">
        <h3>Meine Daten</h3>
        <div className="row">
          <Link className="btn" to="/sync">📦 Daten exportieren (Backup)</Link>
          {settings.micConsent && <button className="btn" onClick={() => actions.setSettings({ micConsent: false })}>🎤 Einwilligung Spracherkennung widerrufen</button>}
          <button className={`btn ${settings.localVoices ? 'primary' : ''}`} onClick={() => actions.setSettings({ localVoices: !settings.localVoices })}>{settings.localVoices ? '✓ Nur Stimmen auf dem Gerät' : '🔒 Nur Stimmen auf dem Gerät'}</button>
          <button className="btn danger" disabled={wiping} onClick={wipe}>🗑️ Alle Daten auf diesem Gerät löschen</button>
        </div>
        <p className="muted small">Bei Google Drive oder WebDAV gespeicherte Sicherungen löschst du dort (Google: Drive → Einstellungen → Apps verwalten → LoEntiendo → „Ausgeblendete App-Daten löschen“). Daten, die Browser-Anbieter bei Spracherkennung oder Online-Stimmen verarbeiten, verwaltest du in deinem Google-, Microsoft- oder Apple-Konto.</p>
      </div>

      <h2>8. Inhalte von Lola</h2>
      <p>Lolas Witze können – je nach Einstellung – schwarzen Humor und zweideutige Anspielungen enthalten („Frech (ab 18)“). Unter Einstellungen → Darstellung lässt sich das auf „Harmlos“ oder „Keine“ umstellen.</p>

      <p className="muted small">Stand: {PRIVACY_UPDATED}</p>
    </article>
  );
}
