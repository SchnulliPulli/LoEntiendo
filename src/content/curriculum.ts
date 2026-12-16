import type { CurriculumEntry } from '../types';

const e = (id: string, level: CurriculumEntry['level'], title: string, area: CurriculumEntry['area']): CurriculumEntry => ({ id, level, title, area });

/**
 * Gesamt-Lehrplan A1–C2. Themen, für die es in content/grammar/ eine Datei mit
 * gleicher id gibt, gelten als „fertig“. Alles andere ist „geplant“ und wartet auf Material.
 */
export const CURRICULUM: CurriculumEntry[] = [
  // A1
  e('a1-articulos', 'A1', 'Bestimmte & unbestimmte Artikel, Genus und Numerus', 'Nomen & Artikel'),
  e('a1-presente-regular', 'A1', 'Präsens: regelmäßige Verben (-ar/-er/-ir)', 'Verben'),
  e('a1-ser-estar-tener', 'A1', 'ser, estar, tener, hay', 'Verben'),
  e('a1-negacion-preguntas', 'A1', 'Verneinung und Fragewörter', 'Satzbau'),
  e('a1-posesivos-demostrativos', 'A1', 'Possessiv- und Demonstrativbegleiter', 'Pronomen'),
  e('a1-gustar', 'A1', 'gustar & Verben wie gustar', 'Verben'),
  e('a1-presente-irregular', 'A1', 'Präsens: Stammwechsler und unregelmäßige Verben', 'Verben'),
  e('a1-reflexivos', 'A1', 'Reflexive Verben & Tagesablauf', 'Verben'),
  e('a1-preterito-perfecto', 'A1', 'Pretérito perfecto', 'Verben'),
  e('a1-preposiciones', 'A1', 'Präpositionen (a, en, de, con, por, para, desde)', 'Satzbau'),
  e('a1-numeros', 'A1', 'Zahlen und Uhrzeit', 'Sonstiges'),
  e('a1-aussprache', 'A1', 'Aussprache & Betonung', 'Sonstiges'),
  e('a1-saber-poder', 'A1', 'saber vs. poder, querer, tener que', 'Verben'),
  e('a1-muy-mucho', 'A1', 'muy vs. mucho', 'Sonstiges'),
  e('a1-lugar-camino', 'A1', 'hay vs. estar, Orte & Wegbeschreibung', 'Satzbau'),
  e('a1-pronombres-objeto', 'A1', 'lo/la/los/las & unpersönliches se', 'Pronomen'),
  e('a1-que-cual', 'A1', '¿Qué? vs. ¿Cuál?', 'Pronomen'),
  e('a1-hora-frecuencia', 'A1', 'Uhrzeit, Häufigkeit & Zeitangaben', 'Sonstiges'),
  // A2
  
  e('a2-ser-vs-estar', 'A2', 'ser vs. estar', 'Verben'),
  
  
  e('a2-preterito-indefinido', 'A2', 'Pretérito indefinido', 'Verben'),
  e('a2-imperfecto', 'A2', 'Pretérito imperfecto', 'Verben'),
  e('a2-pronombres-od-oi', 'A2', 'Objektpronomen (OD/OI)', 'Pronomen'),
  e('a2-por-para', 'A2', 'por vs. para', 'Sonstiges'),
  e('a2-comparativos', 'A2', 'Vergleiche und Steigerung', 'Satzbau'),
  e('a2-futuro-perifrastico', 'A2', 'ir a + Infinitiv, Futur', 'Verben'),
  e('a2-indefinido-irregular', 'A2', 'Indefinido: unregelmäßige Verben', 'Verben'),
  e('a2-indefinido-vs-imperfecto', 'A2', 'Indefinido oder Imperfecto? Erzählen', 'Verben'),
  e('a2-gerundio', 'A2', 'Gerundio & estar + Gerundio', 'Verben'),
  e('a2-tiempo-hace-durante', 'A2', 'Zeitangaben: hace, durante, desde', 'Satzbau'),
  e('a2-cortesia-deseos', 'A2', 'Höflich bitten & Wünsche äußern', 'Register & Stil'),
  e('a2-imperativo-recetas', 'A2', 'Imperativ (bejahend) & Rezepte', 'Verben'),
  e('a2-posicion-espacio', 'A2', 'Wohnung & Lage: hay, estar, Ortspräpositionen', 'Satzbau'),
  e('a2-dolor-salud', 'A2', 'Gesundheit: doler, tener, Ratschläge', 'Verben'),
  e('a2-opinion-valoracion', 'A2', 'Meinung & Bewertung', 'Sonstiges'),
  e('a2-acentos-verbos', 'A2', 'Akzente in Verbformen', 'Verben'),
  // B1
  e('b1-indefinido-vs-imperfecto', 'B1', 'Indefinido vs. Imperfecto', 'Verben'),
  e('b1-subjuntivo-presente', 'B1', 'Subjuntivo Presente: Bildung und Grundgebrauch', 'Modus'),
  e('b1-indicativo-vs-subjuntivo', 'B1', 'Indicativo oder Subjuntivo? Meinung, Zweifel', 'Modus'),
  e('b1-subjuntivo-deseos-emocion', 'B1', 'Subjuntivo: Wunsch, Bitte, Gefühl, Wertung', 'Modus'),
  e('b1-subjuntivo-conectores', 'B1', 'Subjuntivo nach Konjunktionen', 'Modus'),
  e('b1-acentuacion', 'B1', 'Betonung und Akzente (Tilde)', 'Sonstiges'),
  e('b1-conectores', 'B1', 'Konnektoren & Zeitangaben (como, porque, desde que)', 'Satzbau'),
  e('b1-si-condiciones', 'B1', 'Reale Bedingungen (si + Präsens)', 'Satzbau'),
  e('b1-impersonal-se', 'B1', 'Unpersönliche Sätze mit se', 'Satzbau'),
  e('b1-verbos-sentimiento', 'B1', 'Gefühle ausdrücken (Verben wie gustar)', 'Verben'),
  e('b1-valoraciones', 'B1', 'Bewerten mit Subjuntivo; lo de', 'Modus'),
  e('b1-verbos-preposicion', 'B1', 'Verben mit Präposition', 'Verben'),
  e('b1-imperativo', 'B1', 'Imperativ (afirmativo/negativo)', 'Modus'),
  e('b1-condicional', 'B1', 'Condicional simple', 'Verben'),
  e('b1-futuro-simple', 'B1', 'Futuro simple (inkl. Vermutung)', 'Verben'),
  e('b1-pluscuamperfecto', 'B1', 'Pretérito pluscuamperfecto', 'Verben'),
  e('b1-pronombres-combinados', 'B1', 'Kombinierte Pronomen (se lo, me lo …)', 'Pronomen'),
  e('b1-relativos', 'B1', 'Relativsätze (que, quien, el cual)', 'Satzbau'),
  e('b1-perifrasis', 'B1', 'Verbalperiphrasen (seguir, acabar de, volver a …)', 'Verben'),
  e('b1-estilo-indirecto', 'B1', 'Indirekte Rede', 'Satzbau'),
  // B2
  e('b2-subjuntivo-imperfecto', 'B2', 'Subjuntivo Imperfecto', 'Modus'),
  e('b2-subjuntivo-perfecto', 'B2', 'Subjuntivo Perfecto & Pluscuamperfecto', 'Modus'),
  e('b2-condicionales', 'B2', 'Bedingungssätze (Typ I–III, gemischt)', 'Satzbau'),
  e('b2-subjuntivo-subordinadas', 'B2', 'Subjuntivo in Nebensätzen (Zweck, Zeit, Konzession)', 'Modus'),
  e('b2-pasiva', 'B2', 'Passiv: ser + Partizip, pasiva refleja, impersonal', 'Verben'),
  e('b2-futuro-perfecto', 'B2', 'Futuro perfecto & Condicional perfecto', 'Verben'),
  e('b2-conectores', 'B2', 'Konnektoren und Textgliederung', 'Register & Stil'),
  e('b2-ser-estar-avanzado', 'B2', 'ser/estar mit Adjektiven – Bedeutungswechsel', 'Verben'),
  e('b2-verbos-cambio', 'B2', 'Verben der Veränderung (ponerse, volverse, hacerse …)', 'Verben'),
  // C1
  e('c1-subjuntivo-matices', 'C1', 'Subjuntivo vs. Indicativo: Nuancen', 'Modus'),
  e('c1-oraciones-concesivas', 'C1', 'Konzessivsätze (aunque, por más que, a pesar de que)', 'Satzbau'),
  e('c1-perifrasis-avanzadas', 'C1', 'Fortgeschrittene Periphrasen & Aspekt', 'Verben'),
  e('c1-nominalizacion', 'C1', 'Nominalisierung und Informationsstruktur', 'Register & Stil'),
  e('c1-registro-formal', 'C1', 'Formelle Register: Verwaltung, Wissenschaft, Recht', 'Register & Stil'),
  e('c1-lo-neutro', 'C1', 'Lo neutro & Hervorhebung (cleft sentences)', 'Satzbau'),
  e('c1-gerundio-participio', 'C1', 'Gerundio, Participio, absolute Konstruktionen', 'Verben'),
  e('c1-leismo-laismo', 'C1', 'Leísmo, laísmo, loísmo', 'Pronomen'),
  // C2
  e('c2-modalidad-epistemica', 'C2', 'Epistemische Modalität & Hedging', 'Register & Stil'),
  e('c2-estilo-literario', 'C2', 'Literarischer Stil, Tempora in der Erzählung', 'Register & Stil'),
  e('c2-variedades', 'C2', 'Varietäten: Voseo, Seseo, Yeísmo, Americanismos', 'Sonstiges'),
  e('c2-modismos', 'C2', 'Redewendungen, Sprichwörter, Phraseologie', 'Sonstiges'),
  e('c2-ironia-pragmatica', 'C2', 'Ironie, Implikaturen, Pragmatik', 'Register & Stil'),
  e('c2-retorica', 'C2', 'Rhetorik und Argumentationsstrategien', 'Register & Stil'),
];
