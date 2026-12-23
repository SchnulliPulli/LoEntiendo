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

Neue Lese- und Hörtexte stehen als Kurzschrift in `reading/texte/<niveau>.ts` (Aufbau: Kopf von `reading/parse.ts`). `r-` = Lesetext (auch unter „Hören“), `h-` = Hörtext mit Frauen- und Männerstimme (nur unter „Hören“). Zu jeder Frage gehört mit `>` die Textstelle; `validate:content` prüft, dass sie wörtlich im Text steht. Ids nie ändern, Fragen nur anhängen.
Eigene **Audiodateien**: in `public/audio/` ablegen und bei `listen`-Übungen `audio: './audio/datei.mp3'` setzen.

## Qualitätsregeln
- Eindeutige IDs (Präfix: Lektion/Thema), Lösungen mit allen gültigen Varianten (Akzente werden bis A2 tolerant geprüft, ab B1 streng – `strictAccentsFor` im Store; Korrektur mit Begründung aus `src/lib/accent.ts`).
- Erklärungen auf Deutsch, Beispiele auf Spanisch mit deutscher Übersetzung.
- Region/Register markieren (`region: 'LA'`, `register: 'coloquial'`).

## A2 (ELE.O A2, 8 Einheiten)
- Wortschatz: `scripts/import-glossary.ts` liest die Glossar-PDFs (per `pdftotext -layout`) → `src/content/vocab/a2-kurs.json` (1500 Einträge, Themen aus den Seitenköpfen).
- Grammatik (eigene Texte, Schwerpunkt der A2-Einheiten): `src/content/grammar/a2-*.ts` – Indefinido (regelmäßig/unregelmäßig), Imperfecto, Indefinido vs. Imperfecto, Gerundio, Zeitangaben, Vergleiche, Objektpronomen, por/para, Futur, Höflichkeit, Imperativ/Rezepte, Wohnung/Lage, Gesundheit, Meinung.
- Kursplan: `COURSE.A2` in `src/content/course.ts` (Titel und Grammatik-Zuordnung sind abgeleitet – mit dem echten Kursplan abgleichen).
- Verbentrainer: zusätzlich Indefinido und Imperfecto.

## B2, C1, C2 (eigene Inhalte)

Komplett selbst erstellt, keine Fremdmaterialien:

- **Grammatik:** `src/content/grammar/b2.ts` (8 Themen inkl. Verben der Veränderung), `c1.ts` (8 Themen), `c2.ts` (5 Themen) – damit sind alle 77 Themen des Curriculums ausgearbeitet.
- **Wortschatz:** `src/content/vocab/advanced.ts` – B2 (6 Themen), C1 (5 Themen), C2 (4 Themen), je ca. 25 Wörter.
- **Kursplan:** `COURSE.B2` (6 Einheiten), `COURSE.C1` (5), `COURSE.C2` (4) in `course.ts`.
- **Lektionen:** `b2-k1…k6`, `c1-k1…k5`, `c2-k1…k4` (Übungs-IDs `l-b2k*`, `l-c1k*`, `l-c2k*`).
- **Lesetexte:** `r-b2-ciencia`, `r-b2-pueblo`, `r-c1-bilinguismo`, `r-c1-consumo`, `r-c2-cartas`, `r-c2-ia`.
- **Schreibaufgaben:** `w-b2-pueblo`, `w-b2-informe`, `w-c1-solicitud`, `w-c1-debate`, `w-c2-relato`, `w-c2-discurso`.

## Spiele, Nachschlagen, Tipps

- **Spiele** (`src/games/`): 18 Lernspiele (`more.tsx`: Tilde-Jagd, ser/estar, por/para, falsche Freunde, Zeiten-Detektiv, Diktat – Sätze dort selbst geschrieben) (`index.ts` = Liste). Wortquellen kommen automatisch aus Wortschatz und Grammatik (`pool.ts`) – neue Inhalte erscheinen also auch in den Spielen. Rekorde stehen in `ProgressState.games`.
- **Nachschlagen** (`/nachschlagen`): Spickzettel in `src/content/reference.ts`, alle Grammatikthemen, Konjugator (`src/content/conjugate.ts`, getestet in `conjugate.test.ts`).
- **Tipps in Übungen:** gestuft automatisch erzeugt (Regel des Themas → konkreter Hinweis → 50:50). Eigener Tipp pro Lücke über `hint` in der Übung.
- **📖 in Übungen:** öffnet die Grammatik der aktuellen Lektion bzw. des Themas (über `grammarIds`) und eine Suche über alles.

## Lernpartnerin Lola, Gespräche, Lernnachweis
- **Lola** ist eine eigene Figur (comichafter Iberischer Luchs), prozedural mit three.js gebaut (`components/Buddy3D.tsx`, lazy geladen; ohne WebGL Emoji-Fallback). Sie spricht über die spanische Browserstimme (`lib/voice.ts`), Sprüche in `lib/buddy.ts`.
- **Gespräche** (`content/dialogues.ts`, Seite `/lernpartner`): Rollenspiele A1–C2. Jede Runde = Lolas Satz (es/de) + genau 3 Antworten mit `q` 2 (passt) / 1 (verständlich, aber Fehler) / 0 (passt nicht); bei `q < 2` muss `why` den Fehler erklären (Test: `dialogues.test.ts`). Neue Gespräche einfach anhängen.
- **Kompetenzprofil** (`content/competences.ts`): eigene, am GER orientierte Kann-Beschreibungen je Niveau und Bereich; Status wird aus Lektionen, Texten, Gesprächen und Grammatik berechnet (`pages/Progress.tsx → coverage`).
- **Lernnachweis**: Fortschritt → „🖨️ Lernnachweis“ druckt eine schlichte Übersicht (Name, Kurs, Statistik, Kompetenzprofil) oder speichert sie als PDF.
- **Stil**: Einstellungen → Darstellung: „Verspielt“ (Lola, Töne, Animationen) oder „Akademisch“ (Serifen, ruhig, ohne Animationen).
- **Witze** (`content/jokes.ts`): Aufbau + Pointe (es/de) + optionale Sprachnotiz. `tag`: tonto, gramatica (harmlos), morbido, picante (nur bei Einstellung „Frech (ab 18)“). Eigene Witze bzw. verbreitete Volkswitze, keine Verlagsinhalte.
- **Pfeile** (← → ↑ ↓ ↔ ⇒ …) kommen aus der Mini-Schrift `src/assets/arrows.woff2` (per `unicode-range`), damit sie überall groß und gleich aussehen. Neu erzeugen: `python3 scripts/make-arrow-font.py`.
- **Datenschutz** (`pages/Privacy.tsx`, Route `/datenschutz`): Angaben zur verantwortlichen Person in `src/content/legal.ts` eintragen (leere Felder werden auf der Seite gelb markiert). Vor der ersten Spracherkennung holt `lib/consent.ts` eine Einwilligung ein; „Nur Stimmen auf dem Gerät“ (`settings.localVoices`) nutzt ausschließlich lokale Stimmen.

## Akzente, Verbtrainer, Fertigkeiten
- **Akzent-Engine** `src/lib/accent.ts`: Silben, Betonung, Tilde-Begründung (`tildeReason`), Plural/Enklitika (`pluralize`, `attach`). Grammatik: `b1-acentuacion` und `a2-acentos-verbos`, Spickzettel `ref-acentos`.
- **Textprüfer** `src/lib/textcheck.ts` (offline): Wörterbuch aus Wortschatz, Lesetexten, Grammatikbeispielen und allen Verbformen; Regeln für Fragewörter, está, mí, al/del, ¿¡, Monate/Wochentage, RAE-2010-Tilden. `sure: false` = nur Hinweis. Neue Regeln immer mit Test in `textcheck.test.ts`.
- **Zeiten** `src/content/tenses.ts`: alle 20 Zeiten/Modi (Indikativ, Subjuntivo inkl. -ra/-se und Futur, Imperativ bejaht/verneint, Gerundio, Participio) mit Niveau. Verbtrainer und Konjugator nutzen diese Liste.
- **Fertigkeiten**: Hören (Training, Hörtexte aus den Lesetexten mit Tempo, Minimalpaare), Lesen (Vorlesen mit Markierung, Lesetempo, Lückentext, Glossar → Vokabeltrainer), Sprechen (Shadowing, Monolog mit Live-Transkript, Zungenbrecher), Schreiben (freies Schreiben, Entwurf-Autosave, Prüfungstimer, Textprüfer, Konnektoren-Statistik).

## Lernplan-Landkarte, Truhen, App-Sprache

- **Landkarte** (`/lernpfad`, `src/components/RoadMap.tsx`, Logik in `src/lib/plan.ts`): Jede Kurseinheit ist ein Halt auf einer Straße; jedes Niveau ist eine Region (A1 Salamanca … C2 Bogotá, `REGIONS`). Fortschritt einer Einheit = 80 % Übungen + 20 % Vokabeln. „Du bist hier“ = im Kurs gesetzte Einheit, sonst die erste unfertige. Kurzansicht auf dem Dashboard: `MiniRoad`.
- **Truhen** (`src/components/Chest.tsx`, `actions.claimChest`): Tagestruhe (alle 3 Missionen), Einheiten-Truhe (Einheit 100 %), Niveau-Truhe. Belohnung: XP, mit Glück Streak-Schutz. Einmal pro ID (`progress.chests`).
- **App-Sprache** (Einstellungen → 🇩🇪/🇪🇸): Oberfläche und Aufgabenstellungen auf Spanisch. Der deutsche Text ist der Schlüssel; Übersetzungen in `src/lib/i18n-es.ts`. In Komponenten `t('…')` (Hook `useT`) bzw. `tr('…')`, Platzhalter `{n}`. Wiederkehrende Aufgabenformeln aus Inhalten übersetzt `tp()` per Regex. Grammatik-Erklärungen und Übersetzungsaufgaben bleiben bewusst deutsch.
- Neuer UI-Text → in `i18n-es.ts` ergänzen. `npx tsx scripts/i18n-keys.ts missing` listet fehlende Schlüssel; der Test `i18n.test.ts` schlägt sonst fehl.

## App-Tour & Speicherhinweis

- **Tour** (`src/components/Tour.tsx`, Schritte in `tourSteps.ts`): erscheint beim ersten Öffnen (`settings.tourDone`), hebt echte Bedienelemente hervor (erstes sichtbares Element aus `sel`, sonst Karte in der Mitte). Enthält Sprach- und Niveauwahl und als letzten Schritt den Hinweis, dass Daten ohne Sync nur im Browser liegen. Neustart unter Einstellungen. Neue Schritte werden vom i18n-Test erfasst.
- **Speicherhinweis** (`StorageNote.tsx`): Dashboard-Karte, solange kein Sync-Ziel aktiv ist (ab 30 XP, wegklickbar für 14 Tage). Die Tour fragt außerdem `navigator.storage.persist()` an, damit der Browser die Daten nicht selbst aufräumt.

## Roter Faden & Verben-Mindmap

- **Reihenfolge**: `src/lib/sequence.ts` (`GRAMMAR_PATH`) ordnet alle Grammatikthemen nach Lernplan (Niveau → Einheit → Thema). Die Grammatikliste ist danach gegliedert; jede Themenseite zeigt „Einheit n · Thema k von m“, „Baut auf“ und „Als Nächstes“.
- **Lernleitfaden** (`src/content/guide.ts`): pro Thema `why` (Wozu?), `rule` (Merksatz), `pitfalls` (✗ falsch, ✓ richtig, Grund). Feste Seitenstruktur: Wozu → Erklärung → Merksatz → typische Fehler → Üben → Lernweg. Neues Thema = Eintrag in `course.ts` **und** `guide.ts` (Test `guide.test.ts` prüft beides).
- **Zusatzübungen** (`src/content/grammar/extra.ts`): werden an Themen angehängt; Schwerpunkt unregelmäßige Verbformen.
- **Verben-Mindmap** (`/verben-karte`, `src/pages/VerbMap.tsx`, Inhalte `src/content/verbmap.ts`): alle Zeiten/Modi aus `TENSES` plus Periphrasen; Desktop strahlenförmig, Handy als Baum. Detail: Gebrauch, Signalwörter, Bildung, unregelmäßige Formen, Live-Konjugation (Abweichungen vom Muster rot) und Absprung in den Verbtrainer (`/verbentrainer?t=<id>&irr=1`).

## Lola lugt herein

`src/components/LolaPeek.tsx`, Texte in `src/content/peek.ts` (Pools je Seite: verben, grammatik, kurs, spiele, vokabeln …, dazu idle, combo, struggle). Lola schaut von links, rechts oder kopfüber von oben herein: nach Seitenwechseln (40 %), nach 40 s Inaktivität, bei 5er/10er-Combos und nach zwei Fehlern in Folge (`lolaPeek('combo' | 'struggle')`). Mindestabstand 55 s, nie über offenen Dialogen, nur im verspielten Stil; abschaltbar in den Einstellungen (`settings.lolaPeek`).

## Fehlertraining & Zufallstraining

- **Fehlertraining (`/fehler`)**: Jede falsch beantwortete Aufgabe (ExercisePlayer, Vokabel- und Verbtrainer) landet als Kopie in `progress.mistakes` (`logMistake`). Zweimal hintereinander richtig → `healed` (`healStep`). Einstufungstest: `track={false}`. Seiten geben über `source` die Herkunft an; `vocab:`/`verb:`-ids werden automatisch „Vokabeln“/„Verben“ zugeordnet. Höchstens 400 Einträge, Sync führt pro Eintrag den neueren Stand zusammen.
- **Generator (`src/lib/generate.ts`)**: `vocabExercise` (6 Aufgabentypen pro Wort), `verbExercise`/`randomVerbExercise` (alle Zeiten bis zum Niveau), `mixSet` (gemischte Runde aus handgeschriebenen + generierten Aufgaben). Kürzlich gesehene ids (300, `loentiendo:recent`) kommen nach hinten.
- **Zufallstraining (`/mix`)**: Endlosrunden à 12 Aufgaben, Filter Niveau/Bereich, optional niedrigere Niveaus zur Wiederholung.
- **Satzwerkstatt (`/satzwerkstatt`)**: Umformen (`transform`) und Fehler finden (`error`), Filter Niveau/Art/Thema. Inhalte in `src/content/pool/satz/<niveau>.ts` in Kurzschrift (Erklärung in `build.ts`): `@ thema`, `> Aufgabe # Satz # Anfang ^ Lösung # Erklärung`, `! Satz mit *Fehler* # Korrektur # Erklärung`, `= fehlerfreier Satz # Erklärung`. Die Aufgaben liegen im Themenpool und kommen deshalb auch in Grammatik, Tagesrunde, Wiederholen und Zufallstraining vor. ids entstehen aus der Reihenfolge → nur hinten anhängen. Neue Aufgabenstellungen brauchen einen Eintrag in `i18n-es.ts` (prüft `validate:content`). Prüflogik: `src/lib/satz.ts`.
- Vokabeltrainer: Standard „alle Einheiten“, Aufgabentyp pro Wort zufällig, Wortauswahl mit „frisch zuerst“; Grammatikübungen werden pro Durchgang gemischt.

## Wortschatz-Erweiterung

`src/content/vocab/more.ts` ergänzt B1–C2 mit eigenen id-Präfixen (`b1x`, `b2y` …), damit bestehende SRS-Stände gültig bleiben. Wörter, die es (normalisiert, ohne Artikel) schon gibt, werden in `vocab/index.ts` automatisch übersprungen.

## Wörter zum Antippen (`components/TapText.tsx`)
Spanische Texte außerhalb von Aufgaben (Lolas Sprüche, Witze, Gespräche, Lesetexte, Hörtranskript, Beispielsätze, Grammatikbeispiele) werden mit `<TapText text=… />` ausgegeben: Antippen zeigt Übersetzung, Grundform und Zeit. Aufgabentexte und Antwortoptionen bleiben normaler Text.
- Nachschlagen: `lib/wordlook.ts` (offline, eigener Chunk, lädt beim ersten Antippen). Reihenfolge: Glossar des Textes → `content/wordbook.ts` → Wortschatz und Verbformen (`lib/morph.ts`) → Mehrzahl/weiblich → angehängte Pronomen. Feste Wendungen erscheinen zusätzlich.
- Neue Lola-Texte, Gespräche und Lesetexte: `wordlook.test.ts` verlangt, dass jedes Wort gefunden wird. Fehlt eins, in `content/wordbook.ts` ergänzen (`wort|deutsch`, Verben mit Stammwechsel `inf|deutsch|e>ie`).

## Übersetzer (`/uebersetzer`)

- **KI-Übersetzung** (`src/lib/translate.ts`): Claude über das offizielle SDK direkt aus dem Browser (`dangerouslyAllowBrowser`), mit dem **eigenen API-Schlüssel** der Nutzerin/des Nutzers. Schlüssel und Modellwahl liegen in `localStorage['loentiendo:ai']` – bewusst **nicht** im Lernstand, damit sie nie in Backup/Sync landen. Antwort als strukturiertes JSON (`output_config.format`): Übersetzung, Alternativen, Register-/Regionalvarianten, Schlüsselwörter, Grammatik, Redewendungen, typische Fehler, Korrektur des eigenen Spanisch. Standardmodell Claude Opus 5.5 (Effort `medium`), wählbar Sonnet 5.5 / Haiku 5.5; bei Opus/Sonnet serverseitiger Fallback bei Ablehnungen.
- **Gerät**: Chrome-Translator-API, wenn vorhanden (ohne Erklärungen).
- **Kostenlos online** (opt-in, `localStorage['loentiendo:free-mt']`): MyMemory-API, wenn kein Schlüssel und keine Geräte-Übersetzung da sind; Text in Stücken ≤ 450 Zeichen, **ohne** `de=`-E-Mail-Parameter.
- **„Mit Claude erklären lassen“**: Link `claude.ai/new?q=…` mit fertigem Auftrag (Niveau, Region, Ton, Situation) – kostenlos mit eigenem claude.ai-Konto.
- **Offline-Wortanalyse** (`src/lib/analyze.ts`): Wörter und Wendungen aus dem App-Wortschatz, konjugierte Formen → Infinitiv, Zeit, Person (alle Verben des Wortschatzes, regelmäßig gebildet).
- Datenschutz-Seite, Abschnitt 6a, beschreibt die Datenflüsse.

## Seitenleiste

Auf PC/Tablet (> 760 px) lässt sich die linke Navigation mit « / » zu einer Symbolleiste einklappen; die Wahl liegt geräteweise in `localStorage['loentiendo:side']`.

## Layout-Pflege (Dezember)

- Gucklola von oben: Die Seitenklasse heißt `above` (nicht `top`) – `top` ist die Kopfzeile der App und gab Lola deren dunklen, unscharfen Hintergrund. Auf dem WebGL-Canvas keine CSS-`filter` verwenden (schwarzer Hintergrund auf manchen Handys).
- Größere Tippflächen (Pills, Checkboxen, `summary`), Wortlisten gehören zu „Lernen“, Roadmap-Beschriftung hat Abstand zum aktuellen Knoten.

## Texteingabe am Handy

- Eingabefelder werden nach dem Prüfen **nicht** mehr auf `readonly` gesetzt (das schließt die Handytastatur). Stattdessen `aria-readonly` plus ignorierendes `onChange`.
- Bestätigen-Knopf (✓, danach →) steht direkt neben dem Feld (`.inrow` / `.ok-btn`) und nimmt dem Feld per `keepFocus` den Fokus nicht.
- Auf dem Handy sind Auswahlreihen (Tabs, Chips, Zwischenüberschriften) kompakter (`@media(max-width:760px)` am Ende von `styles.css`).

## Fokus-Modus (Spiele & Training)

- `src/lib/immersive.ts` (`useImmersive(theme, on)`) + `src/components/Immersive.tsx`: Solange eine Übung, ein Spiel, die Vokabel- oder Verb-Runde läuft, blendet das Layout Navigation und Kopfzeile aus (`.shell.imm`), zeigt eine schwebende ✕/⛶-Leiste und – im verspielten Stil – einen Themen-Hintergrund mit schwebenden Emojis (pro Bereich eigene Farben), Fortschritts-Pfötchen, leuchtende/wackelnde Antwortkarte.
- Echtes Vollbild (`requestFullscreen`) automatisch nur auf Touch-Geräten und wenn `settings.fullscreen !== false`; am Computer per ⛶-Knopf. iPhone-Safari kennt die Vollbild-API nicht – dort bleibt es beim Fokus-Layout (installiert als App ist sie ohnehin ohne Browserleiste).
- Niveau-Auswahl (`LevelTabs`) ist ein gleich breites Segment (`.lvlseg`), nicht mehr scrollbar/abgeschnitten.

## Effekte (verspielter Stil)

- `src/lib/fx.ts` (`fx('ok'|'bad'|'combo'|'star'|'win', {text?})`) + `src/components/FxLayer.tsx`: Partikel-Explosionen an der Tippstelle, schwebende „+N“, kurzes Aufleuchten am Rand. Ausgelöst in Übungen, Vokabel-/Verbtrainer, allen Spielen (über `Hud`: Punkte steigen / Leben sinken) und am Rundenende (Rekord-Feuerwerk, hochzählende Punkte).
- Weitere Animationen: Seiten gleiten herein, Spiele-Kacheln wippen, Start-Symbole schweben, Flamme in der Kopfzeile flackert, Fortschrittsbalken schimmert im Fokus-Modus.
- Aus bei „Akademisch“ und bei `prefers-reduced-motion`.
- Vollbild-/Schließen-Symbole sind SVG (Unicode-Zeichen wie ⛶/🗗 fehlen in vielen Handy-Schriften).

## Design „Aurora“ & Maskottchen

- Standard-Optik `look: 'aurora'` (Glas, Farbverläufe, schwebende Tab-Leiste am Handy); `classic` = altes Layout. Alles steht im Block „Aurora“ am Ende von `src/styles.css` und hängt an `[data-look=aurora]`.
- Maskottchen: Lola (3D) oder 2D-Figuren Ajo, Pipo, Mochi, Bambú (`src/components/Buddy2D.tsx`, selbst gezeichnete SVGs, alle Stimmungen). Auswahl in den Einstellungen (`buddyKind`).
- „Neue Version geladen“-Hinweis: `src/main.tsx` (Service-Worker `controllerchange`, wartet bis kein Fokus-Modus aktiv ist).

## Aufgabenpool (`src/content/pool/`)

- Jede Lektion und jedes Grammatikthema hat neben den Basis-Übungen einen **Zusatzpool**: `pool/<a1…c2>.ts` (`POOL_X: Record<string, Exercise[]>`, Schlüssel = Lektions- bzw. Grammatik-ID). Für die Erweiterungseinheiten (s. u.) gibt es `pool/ext-<a1…c2>.ts` (`POOL_EXT_X`, Schlüssel = Lektions-ID). `pool/index.ts` führt alles zu `POOL_BY_LEVEL`/`POOL`/`poolOf` zusammen.
- Pro Thema 12 Zusatzaufgaben mit IDs `p-<themaid>-01 … -12` (Mischung ca. 4–5 choice, 3–4 gap, 2 translate, 1 order, 1 match; keine listen/speak). `npm run validate:content` prüft doppelte IDs, Antwortbereiche und ob jeder Schlüssel eine existierende Lektion/ein Grammatikthema ist.
- **Ziehen** (`src/lib/pool.ts`): `fullPool(id, basis)` = Basis + Pool; `drawSet(pool, n, extra, mastery?)` zieht 10 Aufgaben pro Durchgang – „frisch zuerst“, nie dreimal derselbe Typ hintereinander, und (mit Kompetenzwert) nach Zielzone: unsichere Themen bekommen zuerst leichtere Typen (choice/match), sichere zuerst Lücken/Übersetzungen. `lessonVocab` ergänzt Wortschatzaufgaben zum Lektionsthema.
- Alle Lösungsvarianten stehen im `answers`-Array (Synonyme, Spanien/Lateinamerika, mit/ohne Pronomen). `(optional)` kennzeichnet weglassbare Teile, ` | ` trennt **ganze** Antworten (nie Satzteile). Lösungen mit Akzenten/Großschreibung/¿¡ korrekt schreiben – die Prüfung wird nach Niveau strenger (A1–A2 locker, Akzente ab B1, Groß-/Kleinschreibung ab B2, Satzzeichen ab C1; `src/lib/normalize.ts`).
- `order`-Aufgaben akzeptieren nur die hinterlegte Wortfolge – Sätze mit eindeutiger Stellung wählen.

## Erweiterungseinheiten (`src/content/ext/`)

- Zusätzliche Einheiten für den Lernpfad: `ext/<a1…c2>.ts` exportiert `UNITS_X: CourseUnit[]` und `LESSONS_X: Lesson[]`. `course.ts` führt sie mit `BASE_COURSE` zu `COURSE` zusammen, `lessons/index.ts` mit den Basis-Lektionen zu `LESSONS`.
- Stand: A1 +4 (Einheiten 9–12), A2 +4 (9–12), B1 +4 (10–13), B2 +3 (7–9), C1 +3 (6–8), C2 +2 (5–6). Jede Einheit = 2 Lektionen mit je 16 Übungen; IDs `<lvl>-u<n>-<slug>` / `<lvl>-u<n>b-<slug>`, Übungs-IDs `l-<lvl>u<n>-<k>` / `l-<lvl>u<n>b-<k>`.
- Vokabelthemen (`topics`) und Grammatik-IDs (`grammarIds`) müssen bereits existieren. Einheitentitel gehören in `src/lib/i18n-es.ts` (Test `i18n.test.ts` schlägt sonst an; fehlende Schlüssel: `npx tsx scripts/i18n-keys.ts missing`).

## Kompetenzmodell (`src/lib/mastery.ts`)

- Nach jeder Antwort in ExercisePlayer (Lektion, Grammatik, Wiederholung, Förderrunde; nicht im Vortest/Einstufungstest) schreibt `actions.recordAnswer(exId, res)` dem Thema Punkte gut. Aufgabe → Thema über `topicOfExercise` (Index aus Lektionen, Grammatik und Pool; Schlüssel `lesson:<id>` / `grammar:<id>`). Zustand: `progress.mastery[key] = { m, n, s, at }`.
- **Sicherheit `m`** (0–1): gleitender Mittelwert (richtig 1, fast 0,6, falsch 0; anfangs schnelle Anpassung, später ≥ 0,12). **Stabilität `s`** (Tage): wächst bei richtig nach ≥ 4 h Abstand (×1,5–2,3), kaum bei Dauerfeuer, halbiert sich bei Fehlern. **Gedächtnis** `R = 0,9^(Tage/s)`, **Stärke** `m·R`. Ein Thema „verblasst“ ab 3 Antworten und `R < 0,85`.
- Genutzt in: Aufgabenauswahl (`drawSet`, Zielzone), Wiederholungsmodus (Gewichtung schwächerer Themen, „Nur Schwächeres“), `nextUp` (Weiter lernen), Fortschritt-Seite (Panel „Wie sicher bist du?“, `components/MasteryPanel.tsx`), Mein Weg. Sync: `mastery` wird per `at` pro Schlüssel zusammengeführt (`sync/format.ts`). Tests: `mastery.test.ts`.

## Lerntechniken im Kurs

- **Vortest (Abrufen vor Erklären)**: `components/PreTest.tsx`. Neue Grammatikthemen/Lektionen (nicht abgeschlossen, kein Kompetenzwert) starten mit 4 Fragen; falsche Versuche zählen nicht (`track={false}`). ≥ 75 % → „Als gelernt übernehmen“ (`actions.testOut`: Thema abgeschlossen, Kompetenz ≥ 0,8). Abschaltbar in den Einstellungen (`settings.pretest`).
- **Mein Weg (`/mein-weg`, `src/lib/weg.ts`)**: `dailyPlan(p)` baut bis zu 6 Schritte: Aufwärmen → Fördern (n ≥ 5, m < 0,5) → Auffrischen (verblassend) → Fällige Karten → Problemwörter (≥ 3 Karten mit ≥ 3 Patzern) → Fehlertraining → nächstes neues Thema (mit Vortest) → am seltensten geübte Fertigkeit. „Weiter lernen“ auf der Startseite nimmt Fördern/Auffrischen zuerst.
- **Förder-Lektionen (`/foerdern?key=…`)**: Regel/Merksatz/typische Fehler kurz erneut, dann 12 Aufgaben (leichtere Typen zuerst). Im Fahrplan als 🩹-Station (Karte, Listenansicht, Einheiten-Sheet) via `fixStations(p)` (höchstens eine je Einheit, insgesamt vier).
- **Aufwärmen (`/aufwaermen`)**: täglich 6 Abruffragen aus allem Gelernten, gewichtet nach Schwäche (`settings.warmupDay`).
- **Successive Relearning** (ExercisePlayer): falsch beantwortete Aufgaben kommen im selben Durchgang nach ~3 anderen einmal wieder („Gleich nochmal“, zählt nicht in die Wertung, wirkt aber auf Kompetenz und Fehlerheilung).
- **Wiederholungsmodus (`/wiederholen`)**: alle gelernten Themen wählbar, Stationen ♻️ im Fahrplan, Aufwärmaufgaben am Anfang von Lektionen/Grammatik (`review.ts`: `learnedTopics`, `reviewSet`, `warmups`).
- **Bewertung nach Niveau**: s. Pool; Einstellung „Immer streng“ möglich. Mehrere richtige Antworten bei Freitext (`expandAnswers`).
- **Startseite**: Widgets frei anordnen/entfernen/hinzufügen (`settings.dashLayout`), Standard passt auf ein Handy-Hochkant-Display ohne Scrollen.
- **Selbsteinschätzung** (Einstellungen → „Selbsteinschätzung vor jeder Antwort“, Standard aus): vor jeder Aufgabe optional 🎲 geraten / 🤔 ziemlich / 😎 sicher. „Sicher“ + falsch = überzeugter Fehler (Hyperkorrektur-Effekt): Wiederholung schon nach ~1 Aufgabe. „Geraten“ + richtig zählt im Kompetenzmodell nur als „fast“. Trefferquoten je Stufe in `progress.calib`, Anzeige im Panel „Wie sicher bist du?“.
- **Merkhilfen für Problemwörter** (`components/Merkhilfe.tsx`): ab 2 Patzern zeigt der Vokabeltrainer Technik-Tipp (Bild-/Klangbrücke/eigener Satz), Artikel-Hinweis, Wortfamilie und ein Feld für die eigene Eselsbrücke (`progress.notes[vocabId]`, wird synchronisiert und immer angezeigt).
- **Ordnen-Aufgaben**: gültig sind die hinterlegte Folge, optionale `alts: string[][]` und – automatisch – eine Zeitangabe (hoy, mañana, ayer, ahora …) am Satzanfang oder -ende (`lib/order.ts`). Groß-/Kleinschreibung und Satzzeichen zählen nicht.

## B1-Ausbau (`src/content/vocab/b1-plus.ts`)
- id-Präfix `b1z-u<Einheit>-<Position>`: nur hinten anhängen, nie einfügen oder umsortieren (sonst gehen Lernstände verloren). Sätze mit gleicher Nummer in `examples/b1-plus.ts`.
- `units` kommt für alle Niveaus aus dem Kursplan (`topics` in `course.ts`), siehe `vocab/index.ts`. B1-Einheiten brauchen mindestens 40 Wörter (validate-content).

## B2-Ausbau (`src/content/vocab/b2-plus.ts`)
- Wie B1, id-Präfix `b2z-u<Nummer>-<Position>`. Nummer 1–9 = Einheit, 10 = „Redewendungen B2“ (Einheit 7), 11 = „Verben & Adverbien B2“ (Einheit 8). Nur hinten anhängen. Sätze in `examples/b2-plus.ts`, ältere B2-Wörter in `examples/b2-basis.ts`. Mindestens 40 Wörter je Einheit (validate-content).

## C1-Ausbau (`src/content/vocab/c1-plus.ts`)
- Wie B2, id-Präfix `c1z-u<Nummer>-<Position>`. Nummer 1–8 = Einheit, 9 = „Redewendungen C1“ (Einheit 8), 10 = „Konnektoren C1“ (Einheit 5). Nur hinten anhängen. Sätze in `examples/c1-plus.ts`, ältere C1-Wörter in `examples/c1-basis.ts`.

## C2-Ausbau (`src/content/vocab/c2-plus.ts`)
- Wie C1, id-Präfix `c2z-u<Nummer>-<Position>`. Nummer 1–6 = Einheit, 7 = „Redewendungen C2“ (Einheit 6), 8 = „Konnektoren C2“ (Einheit 2), 9 = „Adjektive C2“ (Einheit 1). Nur hinten anhängen. Sätze in `examples/c2-plus.ts`, ältere C2-Wörter in `examples/c2-basis.ts`.

## Beispielsätze (`src/content/vocab/examples/`)
- Je Stapel eine Datei; Zeile = `Nummer|Satz mit *Zielwort*|Übersetzung`. Die Nummer ist die laufende Nummer aus der id (`a1-kurs-0012-…`). Eigene Sätze, passend zum Niveau, Zielwort in natürlicher Form markiert.
- Genau eine Markierung → Lückensatz im Vokabeltrainer. Zwei Markierungen (getrennte Ausdrücke) → nur Beispiel, kein Lückensatz.
- Stand: A1 bis C2 vollständig. Zahlen haben keine Sätze.
- Das Modul wird nur von Seiten importiert, die Sätze brauchen (nicht im Startpaket). Listen-Diktat und Shadowing nutzen die Sätze mit.

## Probeprüfungen (`src/content/exams`)

Eine Datei je Niveau und Fassung (`b1.ts`, `b1-2.ts`; in `FILES` in `parse.ts` eintragen), wird erst auf der Prüfungsseite geladen. Eigene Texte und Aufgaben, keine Übernahmen aus Prüfungen oder Lehrwerken. Kurzschrift (Parser: `parse.ts`):
`# leer|escuchar|escribir|hablar`, `## mc|match|gap ; Anweisung` (Schreiben: `## t ; Anweisung ; min-max`; Sprechen: `## Titel`), `o` Auswahltext A, B, C …, `=` Textblock oder Hörclip (`= ·` ohne Titel), `-` Absatz oder Hörzeile (`M:`/`H:`/`N:` für Frau, Mann, neutral), `? Frage # richtig # falsch # falsch` (Reihenfolge wird beim Laden fest gemischt) oder `? Frage @B`, `>` wörtlicher Beleg, `~` deutsche Erklärung, `*` Stichpunkt, `a` Hörtext zu einer Schreibaufgabe.
`g <Grammatik-ID>` nach Beleg oder Erklärung ordnet einer Frage von Hand das Thema zu, das die Auswertung bei einem Fehler zum Üben vorschlägt. Nur setzen, wenn das Thema die Lösung wirklich entscheidet; ohne `g` zählt der Fehler als Text- oder Hörverständnis. Die Themen stehen danach in `examTopics` und kommen in die Tagesrunde (`lib/examTopics.ts`), bis an zwei Tagen 80 % geschafft sind.
Zeiten und Aufgabenzahlen der echten Prüfung stehen in `FORMAT`; bei voller Fragenzahl gilt die echte Zeit, sonst wird sie anteilig gekürzt. Ändert sich die Fragenzahl, verfällt ein angefangener Versuch. `validate:content` prüft Belege, Lücken, Lösungen und ob die Hörtexte in die Zeit passen.
