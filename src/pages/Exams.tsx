import { Link } from 'react-router-dom';
import { tr } from '../lib/i18n';

const DELE = [
  { level: 'A1', parts: ['Leer 45 min', 'Escuchar 20 min', 'Escribir 25 min', 'Hablar 15 min'] },
  { level: 'A2', parts: ['Leer 60 min', 'Escuchar 35 min', 'Escribir 50 min', 'Hablar 12 min'] },
  { level: 'B1', parts: ['Leer 70 min', 'Escuchar 40 min', 'Escribir 60 min', 'Hablar 15 min'] },
  { level: 'B2', parts: ['Leer 70 min', 'Escuchar 40 min', 'Escribir 80 min', 'Hablar 20 min'] },
  { level: 'C1', parts: ['Leer/Gramática 110 min', 'Escuchar 50 min', 'Escribir 80 min', 'Hablar 20 min'] },
  { level: 'C2', parts: ['Uso de la lengua / Leer 105 min', 'Escuchar 50 min', 'Escribir 80 min', 'Hablar 20 min'] },
];

export default function Exams() {
  return (
    <>
      <h1>{tr('Prüfungsvorbereitung')}</h1>
      <p className="lead">{tr('Offizielle Prüfungen:')} <b>DELE</b> {tr('(Instituto Cervantes, lebenslang gültig),')} <b>SIELE</b> {tr('(online, 5 Jahre gültig),')} <b>{tr('DELE Escolar')}</b>{tr('. Die Zeiten sind Richtwerte – bitte beim Anbieter prüfen.')}</p>
      <div className="tablewrap"><table><thead><tr><th>{tr('Niveau')}</th><th colSpan={4}>{tr('Teile (DELE)')}</th></tr></thead>
        <tbody>{DELE.map((d) => <tr key={d.level}><td><b>{d.level}</b></td>{d.parts.map((p) => <td key={p}>{p}</td>)}</tr>)}</tbody></table></div>
      <h2>{tr('Geplant')}</h2>
      <div className="card"><ul>
        <li>{tr('Zeitgesteuerte Modelltests pro Niveau (Leer/Escuchar/Escribir/Hablar)')}</li>
        <li>{tr('Bewertungsraster nach Cervantes-Kriterien für Schreiben & Sprechen')}</li>
        <li>{tr('Schwächenanalyse aus Fehlern → automatischer Wiederholungsplan')}</li>
      </ul><p className="muted">{tr('Bis dahin:')} <Link to="/lesen">{tr('Lesen')}</Link>, <Link to="/hoeren">{tr('Hören')}</Link>, <Link to="/schreiben">{tr('Schreiben')}</Link> {tr('und')} <Link to="/sprechen">{tr('Sprechen')}</Link> {tr('trainieren die Teile einzeln.')}</p></div>
    </>
  );
}
