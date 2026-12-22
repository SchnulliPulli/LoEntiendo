import type { Level } from '../types';
import { LESSONS_A1, UNITS_A1 } from './ext/a1';
import { LESSONS_A2, UNITS_A2 } from './ext/a2';
import { LESSONS_B1, UNITS_B1 } from './ext/b1';
import { LESSONS_B2, UNITS_B2 } from './ext/b2';
import { LESSONS_C1, UNITS_C1 } from './ext/c1';
import { LESSONS_C2, UNITS_C2 } from './ext/c2';

export interface CourseUnit {
  n: number;
  title: string;
  /** Themen aus dem Kurs-Wortschatz (müssen mit VocabItem.topic übereinstimmen) */
  topics: string[];
  grammarIds: string[];
}

/**
 * Kursplan je Niveau. ACHTUNG: Titel und Grammatik-Zuordnung sind aus der Wortschatzliste abgeleitet –
 * bitte mit dem echten Kursplan abgleichen und hier anpassen.
 */
const BASE_COURSE: Partial<Record<Level, CourseUnit[]>> = {
  A1: [
    { n: 1, title: 'Persönliche Daten & Kurssprache', topics: ['Persönliche Daten', 'Wichtige Begriffe im Kurs', 'Zahlen', 'Essen und trinken'], grammarIds: ['a1-aussprache', 'a1-presente-regular', 'a1-numeros'] },
    { n: 2, title: 'Sich und andere vorstellen', topics: ['Berufe', 'Nationalität und Sprachen', 'Sich und eine andere Person vorstellen', 'Begründen'], grammarIds: ['a1-articulos', 'a1-ser-estar-tener', 'a1-negacion-preguntas'] },
    { n: 3, title: 'Menschen, Familie & Freizeit', topics: ['Charaktereigenschaften', 'Farben', 'Freizeitbeschäftigungen', 'Kleidung', 'Verwandschaftsbeziehungen', 'Wohnort'], grammarIds: ['a1-presente-irregular', 'a1-posesivos-demostrativos'] },
    { n: 4, title: 'Reisen, Urlaub & Wetter', topics: ['Nach Vorlieben fragen', 'Reiseerfahrungen', 'Unterkünfte beschreiben', 'Urlaub', 'Wetter'], grammarIds: ['a1-gustar', 'a1-muy-mucho'] },
    { n: 5, title: 'In der Stadt', topics: ['Einrichtungen und Orte in der Stadt', 'Stadtviertel, Städte, Länder', 'Stadtviertel, Städte, Länder (Adjektive)', 'Wegbeschreibungen'], grammarIds: ['a1-preposiciones', 'a1-lugar-camino'] },
    { n: 6, title: 'Einkaufen & Geschenke', topics: ['Geschäfte, Läden', 'Geschenke', 'Kleidungsstücke', 'Verschiedene Gegenstände'], grammarIds: ['a1-pronombres-objeto', 'a1-que-cual'] },
    { n: 7, title: 'Essen, Befinden & Tagesablauf', topics: ['Essen und Getränke', 'Restaurant', 'Stimmungslagen', 'Tagesablauf', 'Zubereitungen'], grammarIds: ['a1-reflexivos', 'a1-hora-frecuencia'] },
    { n: 8, title: 'Fähigkeiten & Vergangenes', topics: ['Über Fähigkeiten und Talente sprechen', 'Über Vergangenes erzählen'], grammarIds: ['a1-preterito-perfecto', 'a1-saber-poder'] },
  ],
  A2: [
    { n: 1, title: 'Sprachenlernen & Tagesablauf', topics: ['Aktivitäten zum Sprachenlernen', 'Sprachen und Länder', 'Tagesablauf', 'Verschiedenes'], grammarIds: ['a2-ser-vs-estar', 'a2-comparativos'] },
    { n: 2, title: 'Freizeit, Verabredungen & Stipendien', topics: ['Begrüßungen und Verabschiedungen', 'Freizeitaktivitäten', 'Freizeitaktivitäten – Orte', 'Freizeitaktivitäten – Verben', 'Stipendien'], grammarIds: ['a2-gerundio', 'a2-futuro-perifrastico'] },
    { n: 3, title: 'Biografien & Lebenslauf', topics: ['Biografien', 'Historische Ereignisse', 'Stellenangebot und Lebenslauf'], grammarIds: ['a2-preterito-indefinido', 'a2-indefinido-irregular', 'a2-acentos-verbos', 'a2-tiempo-hace-durante'] },
    { n: 4, title: 'Reisen, Wünsche & Bewertungen', topics: ['Höflichkeitsverben', 'Personen, Sachen und Ereignisse bewerten', 'Reisen und Erlebnisse der Vergangenheit', 'Wünsche'], grammarIds: ['a2-opinion-valoracion', 'a2-cortesia-deseos', 'a2-pronombres-od-oi'] },
    { n: 5, title: 'Früher & Argumentieren', topics: ['Argumentieren', 'Erfindungen und Entdeckungen', 'Gewohnheiten der Vergangenheit – Verben', 'Gewohnheiten der Vergangenheit', 'Historische Epochen'], grammarIds: ['a2-imperfecto', 'a2-por-para'] },
    { n: 6, title: 'Vergangenes erzählen & Gefühle', topics: ['Aus der Vergangenheit erzählen', 'Gefühle und Emotionen'], grammarIds: ['a2-indefinido-vs-imperfecto'] },
    { n: 7, title: 'Wohnen & Räume', topics: ['Haus- und Wohntypen', 'Materialien', 'Positionsbeschreibung im Raum', 'Teile und Möbel von Wohnungen', 'Wohnungsbeschreibung'], grammarIds: ['a2-posicion-espacio'] },
    { n: 8, title: 'Gesundheit, Körper & Rezepte', topics: ['Gemütszustände, Krankheiten und Symptome', 'Gewichte und Maßeinheiten', 'Körperteile', 'Nahrungsmittel', 'Rezepte'], grammarIds: ['a2-dolor-salud', 'a2-imperativo-recetas'] },
  ],
  B1: [
    { n: 1, title: 'Gewohnheiten & Erzählen', topics: ['Bildung & Lernen'], grammarIds: ['b1-perifrasis', 'b1-conectores', 'b1-indefinido-vs-imperfecto'] },
    { n: 2, title: 'Zukunft & Bedingungen', topics: ['Geografie & Umwelt'], grammarIds: ['b1-futuro-simple', 'b1-si-condiciones'] },
    { n: 3, title: 'Vergangenheit & Struktur', topics: ['Freundschaft & Beziehungen'], grammarIds: ['b1-pluscuamperfecto', 'b1-pronombres-combinados'] },
    { n: 4, title: 'Imperativ & Unpersönlichkeit', topics: ['Lebensphasen & Biografie'], grammarIds: ['b1-imperativo', 'b1-impersonal-se'] },
    { n: 5, title: 'Subjuntivo: Wünsche & Zeit', topics: ['Wünsche & Pläne'], grammarIds: ['b1-subjuntivo-presente', 'b1-subjuntivo-deseos-emocion', 'b1-subjuntivo-conectores'] },
    { n: 6, title: 'Meinung, Zweifel & indirekte Rede', topics: ['Medien & Meinung'], grammarIds: ['b1-indicativo-vs-subjuntivo', 'b1-estilo-indirecto'] },
    { n: 7, title: 'Gefühle & gesundes Leben', topics: ['Gesundes Leben'], grammarIds: ['b1-verbos-sentimiento', 'b1-verbos-preposicion'] },
    { n: 8, title: 'Konditional, Relativsätze & Technik', topics: ['Technologie'], grammarIds: ['b1-condicional', 'b1-relativos'] },
    { n: 9, title: 'Bewerten', topics: ['Gesellschaft & Bewertung'], grammarIds: ['b1-valoraciones', 'b1-acentuacion'] },
  ],
  B2: [
    { n: 1, title: 'Arbeitswelt & Wünsche', topics: ['Arbeit & Wirtschaft'], grammarIds: ['b2-subjuntivo-imperfecto', 'b2-se-accidental'] },
    { n: 2, title: 'Wissenschaft, Gesundheit & Rückblick', topics: ['Wissenschaft & Gesundheit'], grammarIds: ['b2-subjuntivo-perfecto', 'b2-futuro-perfecto', 'b2-futuro-probabilidad'] },
    { n: 3, title: 'Umwelt & Hypothesen', topics: ['Umwelt & Nachhaltigkeit'], grammarIds: ['b2-condicionales'] },
    { n: 4, title: 'Politik, Gesellschaft & Passiv', topics: ['Politik & Gesellschaft'], grammarIds: ['b2-pasiva', 'b2-subjuntivo-subordinadas', 'b2-estilo-indirecto-avanzado'] },
    { n: 5, title: 'Kultur, Kunst & Veränderung', topics: ['Kultur & Kunst'], grammarIds: ['b2-ser-estar-avanzado', 'b2-verbos-cambio'] },
    { n: 6, title: 'Medien & Argumentation', topics: ['Medien & Kommunikation'], grammarIds: ['b2-conectores', 'b2-causales-consecutivas'] },
  ],
  C1: [
    { n: 1, title: 'Recht, Verwaltung & formelles Schreiben', topics: ['Recht & Verwaltung'], grammarIds: ['c1-registro-formal', 'c1-nominalizacion', 'c1-relativos-avanzados'] },
    { n: 2, title: 'Psychologie & Moduswahl', topics: ['Psychologie & Verhalten'], grammarIds: ['c1-subjuntivo-matices', 'c1-leismo-laismo'] },
    { n: 3, title: 'Forschung & Verbalstil', topics: ['Wissenschaft & Forschung'], grammarIds: ['c1-perifrasis-avanzadas', 'c1-gerundio-participio'] },
    { n: 4, title: 'Globalisierung & Gegenargumente', topics: ['Wirtschaft & Globalisierung'], grammarIds: ['c1-oraciones-concesivas', 'c1-condicionales-alternativas'] },
    { n: 5, title: 'Sprache, Identität & Hervorhebung', topics: ['Sprache & Identität', 'Konnektoren C1'], grammarIds: ['c1-lo-neutro', 'c1-marcadores-discursivos'] },
  ],
  C2: [
    { n: 1, title: 'Literatur & Erzählkunst', topics: ['Literatur & Ästhetik', 'Adjektive C2'], grammarIds: ['c2-estilo-literario'] },
    { n: 2, title: 'Debatte & Denken', topics: ['Debatte & Denken', 'Konnektoren C2'], grammarIds: ['c2-modalidad-epistemica', 'c2-retorica', 'c2-subjuntivo-reduplicativo'] },
    { n: 3, title: 'Umgangssprache, Humor & Ironie', topics: ['Umgangssprache & Humor'], grammarIds: ['c2-modismos', 'c2-ironia-pragmatica'] },
    { n: 4, title: 'Die hispanische Welt', topics: ['Hispanidad & Varietäten'], grammarIds: ['c2-variedades', 'c2-preposiciones-regimen'] },
  ],
};

/** Kursplan inkl. Erweiterungs-Einheiten (src/content/ext/*.ts) */
export const COURSE: Partial<Record<Level, CourseUnit[]>> = {
  A1: [...(BASE_COURSE.A1 ?? []), ...UNITS_A1], A2: [...(BASE_COURSE.A2 ?? []), ...UNITS_A2], B1: [...(BASE_COURSE.B1 ?? []), ...UNITS_B1],
  B2: [...(BASE_COURSE.B2 ?? []), ...UNITS_B2], C1: [...(BASE_COURSE.C1 ?? []), ...UNITS_C1], C2: [...(BASE_COURSE.C2 ?? []), ...UNITS_C2],
};
/** Lektionen der Erweiterungs-Einheiten */
export const EXT_LESSONS = [...LESSONS_A1, ...LESSONS_A2, ...LESSONS_B1, ...LESSONS_B2, ...LESSONS_C1, ...LESSONS_C2];
