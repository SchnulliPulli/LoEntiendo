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
  // A2
  e('a2-presente-irregular', 'A2', 'Präsens: Stammwechsler und unregelmäßige Verben', 'Verben'),
  e('a2-ser-vs-estar', 'A2', 'ser vs. estar', 'Verben'),
  e('a2-reflexivos', 'A2', 'Reflexive Verben', 'Verben'),
  e('a2-preterito-perfecto', 'A2', 'Pretérito perfecto', 'Verben'),
  e('a2-preterito-indefinido', 'A2', 'Pretérito indefinido', 'Verben'),
  e('a2-imperfecto', 'A2', 'Pretérito imperfecto', 'Verben'),
  e('a2-pronombres-od-oi', 'A2', 'Objektpronomen (OD/OI)', 'Pronomen'),
  e('a2-por-para', 'A2', 'por vs. para', 'Sonstiges'),
  e('a2-comparativos', 'A2', 'Vergleiche und Steigerung', 'Satzbau'),
  e('a2-futuro-perifrastico', 'A2', 'ir a + Infinitiv, Futur', 'Verben'),
  // B1
  e('b1-indefinido-vs-imperfecto', 'B1', 'Indefinido vs. Imperfecto', 'Verben'),
  e('b1-subjuntivo-presente', 'B1', 'Subjuntivo Presente: Bildung und Grundgebrauch', 'Modus'),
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
