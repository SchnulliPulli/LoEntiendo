# Inhalte hinzufügen

Alles lebt in `src/content/`. Nach jeder Änderung: `npm run validate:content`.

## Lektion (`lessons/index.ts`)
```ts
{ id: 'b1-u2-viajes', level: 'B1', unit: 2, title: '…', objective: 'Ich kann …',
  grammarIds: ['b1-condicional'], vocabTopic: 'viajes', exercises: [ /* siehe unten */ ] }
```

## Übungstypen (`src/types/index.ts`)
| type | Pflichtfelder |
|---|---|
| `choice` | `prompt`, `options[]`, `answer` (Index) |
| `gap` | `text` mit `___`, `answers: string[][]` (je Lücke alle akzeptierten Varianten) |
| `translate` | `direction` (`de-es`/`es-de`), `prompt`, `answers[]` |
| `order` | `prompt`, `words[]` in korrekter Reihenfolge, optional `distractors[]` |
| `match` | `prompt`, `pairs: [links, rechts][]` |
| `listen` | `speak` (TTS-Text) und/oder `audio` (URL), `mode: 'dictation'` + `answers[]` oder `mode: 'choice'` + `question/options/answer` |
| `speak` | `prompt`, `target` |

Alle Übungen: optional `explanation` (wird nach der Antwort gezeigt) und `tags`.

## Grammatikthema
1. Eintrag in `curriculum.ts` (existiert für A1–C2 bereits – id wiederverwenden).
2. Neue Datei `grammar/<id>.ts` (Vorlage: `b1-subjuntivo-presente.ts`) und in `grammar/index.ts` eintragen.
   Abschnitt-`body` unterstützt `**fett**`, `*kursiv*`, `- Listen`, Leerzeile = Absatz.

## Wortschatz
`vocab/index.ts` – Helfer `mk(level, topic, rows)`. Felder: `es`, `de`, Beispielsatz, `pos`, `gender`, `region`, `register`.
Größere Listen: CSV → JSON konvertieren (Skript folgt) und per `import` einbinden.

## Lesetexte, Schreibaufgaben, Einstufungstest
`reading/`, `writing/`, `placement/` – Beispiele in den jeweiligen `index.ts`.
Eigene **Audiodateien**: in `public/audio/` ablegen und bei `listen`-Übungen `audio: './audio/datei.mp3'` setzen.

## Qualitätsregeln
- Eindeutige IDs (Präfix: Lektion/Thema), Lösungen mit allen gültigen Varianten (Akzente werden standardmäßig tolerant geprüft).
- Erklärungen auf Deutsch, Beispiele auf Spanisch mit deutscher Übersetzung.
- Region/Register markieren (`region: 'LA'`, `register: 'coloquial'`).
