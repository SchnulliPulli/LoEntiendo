# ¡LoEntiendo!

Fortgeschrittene Spanisch-Lernapp (für Deutschsprachige) von **A1 bis C2** – als Web-App/PWA.
Inspiriert von Plattformen wie Indorado, mit Fokus auf alle vier Fertigkeiten plus Grammatik und Wortschatz.

## Funktionen (Grundgerüst)

| Bereich | Stand |
|---|---|
| **Lernpfad** A1–C2 mit Lektionen & Lernzielen („Ich kann …“) | ✅ Struktur + 6 Beispiel-Lektionen |
| **Übungstypen**: Multiple Choice, Lückentext (mehrere Lücken), Übersetzen, Satzbau, Zuordnen, Diktat/Hörverstehen, Nachsprechen | ✅ |
| **Grammatik**: Lehrplan mit 48 Themen A1–C2, Erklärungen, Tabellen, Beispiele, Übungen | ✅ 6 Themen geschrieben, 42 „geplant“ |
| **Wortschatz** mit Spaced Repetition (SM-2), beide Richtungen, Region/Register-Tags | ✅ |
| **Hören**: Diktat & Hörverstehen (Sprachausgabe oder eigene Audiodateien) | ✅ |
| **Lesen**: Texte mit Glossar (Tippen auf Wort) und Verständnisfragen | ✅ |
| **Sprechen**: Shadowing mit Spracherkennung + Wort-Feedback, Monolog-Aufnahme | ✅ |
| **Schreiben**: Aufgaben je Niveau, Wortzähler, Selbstcheck-Liste, Textarchiv | ✅ |
| **Einstufungstest**, **Prüfungs-Hub** (DELE/SIELE-Struktur) | ✅ / 🟡 Modelltests geplant |
| **Gamification**: XP, Serie, Tagesziel, Stufen, Fertigkeitsstatistik | ✅ |
| Varietäten (es-ES / es-MX / es-AR) für Sprachausgabe & Erkennung | ✅ |
| Daten-Export/-Import, Dark Mode, mobil-optimiert | ✅ |

Siehe [`docs/ROADMAP.md`](docs/ROADMAP.md) für alles, was als Nächstes kommt.

## Starten

```bash
npm install
npm run dev            # http://localhost:5173
npm test               # Unit-Tests (SRS, Textvergleich)
npm run validate:content   # Inhalte auf Konsistenz prüfen
npm run build          # Produktions-Build nach dist/
```

Deployment: GitHub Actions (`.github/workflows/ci.yml`) baut bei jedem Push auf `main` und veröffentlicht via GitHub Pages
(in den Repo-Einstellungen unter *Pages → Source: GitHub Actions* aktivieren).

## Eigene Materialien einbinden

Alle Inhalte liegen als typisierte TypeScript-Daten in `src/content/` – siehe [`docs/CONTENT.md`](docs/CONTENT.md).
`npm run validate:content` meldet doppelte IDs, falsche Referenzen und kaputte Übungen.

## Architektur

```
src/
  types/        Datenmodell (Level, Übungen, Lektionen, Grammatik, Fortschritt)
  content/      Lehrplan & Inhalte (lessons, grammar, vocab, reading, writing, placement)
  lib/          SRS (SM-2), Textnormalisierung, Sprachausgabe/-erkennung, XP
  store/        Fortschrittsspeicher (localStorage, useSyncExternalStore)
  components/   ExercisePlayer (alle Übungstypen), Layout, Tabs, Ergebnis
  pages/        Dashboard, Lernpfad, Lektion, Grammatik, Wortschatz, Hören, Lesen, Sprechen, Schreiben, …
```

Stack: React 18 · TypeScript · Vite · React Router (HashRouter) · Vitest. Keine Backend-Abhängigkeit.
