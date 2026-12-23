export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;
export type Level = (typeof LEVELS)[number];

export const LEVEL_INFO: Record<Level, { name: string; desc: string }> = {
  A1: { name: 'Einsteiger', desc: 'Vertraute Alltagsausdrücke und einfache Sätze' },
  A2: { name: 'Grundlagen', desc: 'Routineaufgaben, einfache Beschreibungen, Vergangenheit' },
  B1: { name: 'Mittelstufe', desc: 'Meinungen, Erfahrungen, Pläne – Subjuntivo beginnt' },
  B2: { name: 'Gehobene Mittelstufe', desc: 'Komplexe Texte, Argumentation, spontane Gespräche' },
  C1: { name: 'Fortgeschritten', desc: 'Anspruchsvolle Texte, Register, Nuancen, Implizites' },
  C2: { name: 'Exzellenz', desc: 'Mühelose Beherrschung, Idiomatik, Stilistik, Varietäten' },
};

/** Fertigkeiten – entsprechen dem GER und den DELE/SIELE-Prüfungsteilen */
export type Skill = 'grammar' | 'vocab' | 'listening' | 'reading' | 'speaking' | 'writing';

// ---------- Übungen ----------
interface ExBase {
  id: string;
  explanation?: string; // wird nach der Antwort angezeigt (Deutsch)
  tags?: string[]; // z. B. ['subjuntivo','dudas']
}
export interface ChoiceEx extends ExBase {
  type: 'choice';
  prompt: string;
  options: string[];
  answer: number;
}
export interface GapEx extends ExBase {
  type: 'gap';
  /** Lücke mit ___ markieren. Mehrere Lücken → answers[i] je Lücke */
  text: string;
  answers: string[][]; // pro Lücke: alle akzeptierten Lösungen
  hint?: string;
}
export interface TranslateEx extends ExBase {
  type: 'translate';
  direction: 'de-es' | 'es-de';
  prompt: string;
  answers: string[];
}
export interface OrderEx extends ExBase {
  type: 'order';
  prompt: string; // deutsche Vorlage
  words: string[]; // korrekte Reihenfolge; wird gemischt
  distractors?: string[];
  /** weitere gültige Wortfolgen (z. B. Zeitangabe vorn/hinten) */
  alts?: string[][];
}
export interface MatchEx extends ExBase {
  type: 'match';
  prompt: string;
  pairs: [string, string][];
}
export interface ListenEx extends ExBase {
  type: 'listen';
  /** Text, der vorgelesen wird (TTS) oder `audio` (URL) */
  speak: string;
  audio?: string;
  mode: 'dictation' | 'choice';
  answers?: string[];
  question?: string;
  options?: string[];
  answer?: number;
}
export interface SpeakEx extends ExBase {
  type: 'speak';
  prompt: string; // Aufgabenstellung (de)
  target: string; // gesprochener Zielsatz
}
/** Satz nach Vorgabe umformen (Passiv, indirekte Rede, „sag es mit …“) */
export interface TransformEx extends ExBase {
  type: 'transform';
  prompt: string; // Aufgabe (de)
  source: string; // Ausgangssatz
  start?: string; // vorgegebener Satzanfang (steht auch in answers)
  answers: string[]; // ganze Sätze
}
/** Falsches Wort im Satz antippen und verbessern */
export interface ErrorEx extends ExBase {
  type: 'error';
  text: string; // Satz mit Fehler
  bad: number; // Nummer des falschen Wortes; -1 = Satz ist richtig
  fix: string; // Korrektur für die Anzeige („-“ = streichen)
  answers: string[]; // alle richtigen Fassungen des ganzen Satzes
}
export type Exercise = ChoiceEx | GapEx | TranslateEx | OrderEx | MatchEx | ListenEx | SpeakEx | TransformEx | ErrorEx;
export type AnswerResult = 'correct' | 'almost' | 'wrong';

// ---------- Inhalte ----------
export interface Lesson {
  id: string;
  level: Level;
  unit: number;
  title: string;
  objective: string; // „Ich kann …“
  grammarIds?: string[];
  vocabTopic?: string;
  exercises: Exercise[];
}

export interface GrammarSection {
  heading: string;
  body: string; // einfaches Markdown: **fett**, *kursiv*, Zeilen mit "- " als Liste
  table?: { head: string[]; rows: string[][] };
  examples?: { es: string; de: string }[];
}
export interface GrammarTopic {
  id: string;
  level: Level;
  title: string;
  summary: string;
  sections: GrammarSection[];
  exercises: Exercise[];
  related?: string[];
}
/** Gesamtlehrplan (auch noch nicht geschriebene Themen) */
export interface CurriculumEntry {
  id: string;
  level: Level;
  title: string;
  area: 'Verben' | 'Satzbau' | 'Nomen & Artikel' | 'Pronomen' | 'Modus' | 'Register & Stil' | 'Sonstiges';
}

export interface VocabItem {
  id: string;
  es: string;
  de: string;
  level: Level;
  topic: string;
  pos?: 'n' | 'v' | 'adj' | 'adv' | 'exp' | 'prep' | 'conj';
  gender?: 'm' | 'f';
  example?: string;
  exampleDe?: string;
  /** Beispielsatz mit *markiertem* Zielwort (für Lückensätze) */
  marked?: string;
  /** Kurs-Einheiten, in denen das Wort vorkommt (z. B. [1, 5]) */
  units?: number[];
  region?: string; // z. B. 'MX', 'AR', 'ES'
  register?: 'neutral' | 'coloquial' | 'formal' | 'vulgar';
}

export interface ReadingText {
  id: string;
  level: Level;
  title: string;
  source?: string;
  paragraphs: string[];
  voices?: ('M' | 'H')[]; // Hörtext: Stimme je Absatz (Frau / Mann)
  glossary?: Record<string, string>;
  questions: Exercise[];
}

export interface WritingTask {
  id: string;
  level: Level;
  title: string;
  prompt: string;
  type: 'email' | 'ensayo' | 'carta formal' | 'reseña' | 'informe' | 'narración' | 'opinión';
  minWords: number;
  maxWords: number;
  checklist: string[];
  usefulPhrases?: string[];
}

export interface PlacementQuestion {
  id: string;
  level: Level;
  prompt: string;
  options: string[];
  answer: number;
}

// ---------- Fortschritt ----------
export interface SrsCard {
  ease: number;
  interval: number; // Tage
  reps: number;
  lapses: number;
  due: number; // ms epoch
  at?: number; // letzte Wiederholung (für Sync-Merge)
}
export interface VerbStat { ok: number; fail: number; at: number }
export interface WritingEntry {
  id: string;
  taskId: string;
  text: string;
  words: number;
  at: number;
}
/** Ergebnis einer Probeprüfung; pts null = nicht gewertet */
export interface ExamPart { key: string; got: number; total: number; pts: number | null; max: number; group: number; self?: boolean; nv?: boolean; sec: number; weak?: string[] }
export interface ExamResult { id: string; level: Level; set?: number; at: number; parts: ExamPart[] }
export interface Settings {
  dialect: 'es-ES' | 'es-MX' | 'es-AR';
  lastReviewAt?: number; // letzte Wiederholungsrunde
  skipSpeak?: boolean; // Sprechaufgaben automatisch auslassen
  strictness?: 'auto' | 'strict'; // Bewertungsstrenge bei Texteingaben
  quickOrder?: string[]; // (alt) Reihenfolge der Dashboard-Kacheln
  warmupDay?: string; // Tag des letzten Tages-Aufwärmens
  roundMin?: 10 | 20 | 40; // Länge der Tagesrunde in Minuten
  roundFocus?: 'practice' | 'new'; // Schwerpunkt der letzten 10-Minuten-Runde (wechselt sich ab)
  confidence?: boolean; // vor jeder Antwort die eigene Sicherheit einschätzen
  pretest?: boolean; // Vortest vor neuen Themen (Standard an)
  dashLayout?: string[]; // sichtbare Startseiten-Widgets in Reihenfolge
  voiceName?: string; // bevorzugte Stimme der Sprachausgabe
  ttsRate: number;
  dailyGoalXp: number;
  strictAccents: boolean;
  showDe: boolean;
  theme: 'auto' | 'light' | 'dark';
  /** Niveau des laufenden Spanischkurses – vom Nutzer gewählt */
  courseLevel: Level | null;
  /** Freitext, z. B. „VHS B1.2, Dienstag“ */
  courseName: string;
  /** Aktuelle Einheit im Kurs (Wortschatz/Üben richtet sich danach) */
  courseUnit: number | null;
  /** Darstellung: verspielt (Lernpartnerin, Animationen) oder akademisch (schlicht) */
  style: 'playful' | 'academic';
  /** Optik: „aurora“ = modernes Glas-Design, „classic“ = bisheriges Layout */
  look?: 'aurora' | 'classic';
  /** Maskottchen: Lola (3D) oder eine der süßen 2D-Figuren */
  buddyKind?: 'lola' | 'ajo' | 'pipo' | 'mochi' | 'bambu';
  sounds: boolean;
  /** Lernpartnerin in Übungen anzeigen */
  buddy: boolean;
  /** Name für den Lernnachweis */
  learnerName: string;
  jokes: 'off' | 'clean' | 'adult'; // Lolas Witze
  micConsent: boolean; // Einwilligung Spracherkennung
  localVoices: boolean; // nur auf dem Gerät erzeugte Stimmen verwenden
  /** Sprache der Oberfläche und der Aufgabenstellungen */
  uiLang: 'de' | 'es';
  /** App-Tour beim ersten Öffnen gesehen */
  tourDone: boolean;
  /** Lola lugt ab und zu vom Bildschirmrand herein */
  lolaPeek: boolean;
  /** Echtes Vollbild bei Spielen & Training (Touch-Geräte) */
  fullscreen?: boolean;
}
/** Ein falsch gelöster Inhalt fürs Fehlertraining (Übung als Schnappschuss, damit sie immer wieder spielbar ist) */
export interface Mistake {
  ex: Exercise;
  src: string; // Herkunft, z. B. Grammatik, Lektion, Vokabeln, Verben
  n: number; // wie oft falsch
  ok: number; // richtig seit dem letzten Fehler (2 = geheilt)
  at: number; // letzte Änderung
  healed?: number; // Zeitpunkt der Heilung
}
/** Kompetenzmodell je Thema: Sicherheit m (0–1), Anzahl Antworten n, Stabilität s (Tage bis ~90 % Abrufwahrscheinlichkeit), letzter Zeitpunkt */
/** Schwaches Thema aus einer Probeprüfung: since = Prüfung, n = Fehler, ok = Tage mit bestandener Übung, last = zuletzt geübt */
export interface ExamTopic { since: number; n: number; ok: string[]; last?: string }
export interface Mastery { m: number; n: number; s: number; at: number }

export interface ProgressState {
  version: number; // Schema-Version (aktuell 2)
  updatedAt: number; // letzte lokale Änderung (ms)
  xp: number;
  streak: number;
  bestStreak: number;
  lastDay: string | null;
  dayXp: Record<string, number>;
  cards: Record<string, SrsCard>;
  lessons: Record<string, { best: number; done: number }>;
  grammar: Record<string, { best: number }>;
  reading: Record<string, { best: number }>;
  writing: WritingEntry[];
  skillXp: Record<Skill, number>;
  placement?: { level: Level; at: number };
  verbs: Record<string, VerbStat>; // Verbentrainer: Schlüssel `infinitiv|zeit`
  achievements: Record<string, number>; // Erfolg-ID → Zeitpunkt der Freischaltung
  dayCount: Record<string, { cards: number; verbs: number }>; // Tagesaufgaben-Zähler
  freezes: number; // Streak-Schutz (max. 2)
  games: Record<string, { best: number; plays: number }>; // Spiele: Rekord & Anzahl
  dialogues: Record<string, { best: number }>; // Gespräche mit der Lernpartnerin
  chests: Record<string, number>;
  mistakes: Record<string, Mistake>; // geöffnete Schatztruhen (ID → Zeitpunkt)
  settings: Settings;
  notes?: Record<string, { t: string; at: number }>; // eigene Eselsbrücken je Vokabel-ID
  calib?: Record<'guess' | 'mid' | 'sure', [number, number]>; // Selbsteinschätzung: [richtig, gesamt]
  examTopics?: Record<string, ExamTopic>; // Grammatik-ID → offen, bis es sitzt
  exams?: ExamResult[]; // Probeprüfungen, neueste zuerst
  mastery?: Record<string, Mastery>; // Schlüssel wie bei Wiederholungs-Themen: lesson:<id> / grammar:<id>
}
