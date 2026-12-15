import type { Level } from '../types';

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
export const COURSE: Partial<Record<Level, CourseUnit[]>> = {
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
};
