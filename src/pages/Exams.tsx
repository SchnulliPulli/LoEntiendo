import { Link } from 'react-router-dom';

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
      <h1>Prüfungsvorbereitung</h1>
      <p className="lead">Offizielle Prüfungen: <b>DELE</b> (Instituto Cervantes, lebenslang gültig), <b>SIELE</b> (online, 5 Jahre gültig), <b>DELE Escolar</b>. Die Zeiten sind Richtwerte – bitte beim Anbieter prüfen.</p>
      <div className="tablewrap"><table><thead><tr><th>Niveau</th><th colSpan={4}>Teile (DELE)</th></tr></thead>
        <tbody>{DELE.map((d) => <tr key={d.level}><td><b>{d.level}</b></td>{d.parts.map((p) => <td key={p}>{p}</td>)}</tr>)}</tbody></table></div>
      <h2>Geplant</h2>
      <div className="card"><ul>
        <li>Zeitgesteuerte Modelltests pro Niveau (Leer/Escuchar/Escribir/Hablar)</li>
        <li>Bewertungsraster nach Cervantes-Kriterien für Schreiben & Sprechen</li>
        <li>Schwächenanalyse aus Fehlern → automatischer Wiederholungsplan</li>
      </ul><p className="muted">Bis dahin: <Link to="/lesen">Lesen</Link>, <Link to="/hoeren">Hören</Link>, <Link to="/schreiben">Schreiben</Link> und <Link to="/sprechen">Sprechen</Link> trainieren die Teile einzeln.</p></div>
    </>
  );
}
