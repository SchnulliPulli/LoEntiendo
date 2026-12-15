import type { Level } from '../types';

/** Eigene, am GER orientierte Kann-Beschreibungen (sinngemäß, nicht wörtlich aus dem Referenzrahmen). */
export type Area = 'hoeren' | 'lesen' | 'sprechen' | 'schreiben' | 'sprachmittel';
export const AREA_LABEL: Record<Area, string> = { hoeren: 'Hören', lesen: 'Lesen', sprechen: 'Sprechen', schreiben: 'Schreiben', sprachmittel: 'Grammatik & Wortschatz' };

export const CAN_DO: Record<Level, Record<Area, string>> = {
  A1: {
    hoeren: 'Ich verstehe langsam und deutlich gesprochene Fragen zu meiner Person, Zahlen, Preise und Uhrzeiten.',
    lesen: 'Ich verstehe kurze Notizen, Schilder, Speisekarten und einfache Steckbriefe.',
    sprechen: 'Ich kann mich vorstellen, einfache Fragen stellen und beantworten und im Café bestellen.',
    schreiben: 'Ich kann ein Formular ausfüllen und eine kurze Nachricht über mich schreiben.',
    sprachmittel: 'Ich beherrsche Präsens, ser/estar/hay, Artikel, Genus und Grundwortschatz zu Alltag und Familie.',
  },
  A2: {
    hoeren: 'Ich verstehe das Wesentliche kurzer, klarer Durchsagen und Gespräche über vertraute Themen.',
    lesen: 'Ich finde gezielt Informationen in Anzeigen, Fahrplänen und einfachen persönlichen Briefen.',
    sprechen: 'Ich kann über Erlebnisse, Wochenende und Gesundheit sprechen und einfache Routinegespräche führen.',
    schreiben: 'Ich kann eine einfache E-Mail über vergangene Ereignisse und Pläne schreiben.',
    sprachmittel: 'Ich unterscheide Pretérito perfecto, Indefinido und Imperfecto in einfachen Kontexten und nutze Objektpronomen.',
  },
  B1: {
    hoeren: 'Ich verstehe die Hauptpunkte von Gesprächen, Radio- und Videobeiträgen zu bekannten Themen.',
    lesen: 'Ich verstehe Sachtexte und Erfahrungsberichte und erkenne Meinungen und Gefühle.',
    sprechen: 'Ich kann Erfahrungen, Wünsche und Ratschläge äußern und Meinungen kurz begründen.',
    schreiben: 'Ich kann zusammenhängende Texte zu persönlichen Themen und kurze Stellungnahmen verfassen.',
    sprachmittel: 'Ich setze den Subjuntivo nach Wunsch, Rat, Gefühl und Zeitkonjunktionen sowie Futur und Konditional ein.',
  },
  B2: {
    hoeren: 'Ich verstehe längere Vorträge und Diskussionen, sofern das Thema einigermaßen vertraut ist.',
    lesen: 'Ich verstehe Zeitungsartikel und Berichte, in denen Autor:innen bestimmte Standpunkte vertreten.',
    sprechen: 'Ich kann in Diskussionen und Sprechstunden differenziert argumentieren und auf Einwände reagieren.',
    schreiben: 'Ich kann Erörterungen, Berichte und formelle Mails klar gegliedert und mit Konnektoren schreiben.',
    sprachmittel: 'Ich beherrsche Konditionalsätze aller Typen, Imperfecto de subjuntivo, Passiv und Relativsätze.',
  },
  C1: {
    hoeren: 'Ich verstehe längere Redebeiträge auch bei unklarer Struktur sowie implizite Bedeutungen.',
    lesen: 'Ich verstehe lange, komplexe Fach- und literarische Texte und bemerke stilistische Unterschiede.',
    sprechen: 'Ich kann mich in Bewerbung, Seminar und Referat flüssig, präzise und registergerecht ausdrücken.',
    schreiben: 'Ich kann akademische und berufliche Texte mit angemessener Abschwächung und Struktur verfassen.',
    sprachmittel: 'Ich nutze konzessive Strukturen, Nominalisierung, Periphrasen und den Subjuntivo in komplexen Gefügen sicher.',
  },
  C2: {
    hoeren: 'Ich verstehe gesprochene Sprache jeder Art mühelos, auch Ironie, Anspielungen und Varietäten.',
    lesen: 'Ich lese abstrakte, sprachlich komplexe Texte – auch literarische – und erfasse feine Nuancen.',
    sprechen: 'Ich kann mit Idiomatik, Ironie und feinen Bedeutungsunterschieden spielen und mühelos debattieren.',
    schreiben: 'Ich kann stilistisch anspruchsvolle Texte, Essays und Reden verfassen und gezielt Wirkung erzeugen.',
    sprachmittel: 'Ich beherrsche Grammatik und Wortschatz auf muttersprachenähnlichem Niveau, inkl. Stilistik und Varietäten.',
  },
};
