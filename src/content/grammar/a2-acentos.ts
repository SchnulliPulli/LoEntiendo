import type { GrammarTopic } from '../../types';
import { ch, gap, mt } from './a2-helpers';

/** Akzente in Verbformen – die häufigste Fehlerquelle beim Schreiben. */
export const acentosVerbos: GrammarTopic = {
  id: 'a2-acentos-verbos', level: 'A2', title: 'Akzente in Verbformen',
  summary: 'Wo Verbformen eine Tilde tragen – und wo nicht: Indefinido (hablo/habló), Imperfecto auf -ía, Futur, vosotros-Formen und angehängte Pronomen.',
  related: ['a1-aussprache', 'b1-acentuacion', 'a2-preterito-indefinido'],
  sections: [
    {
      heading: 'Indefinido: Die Tilde ändert die Bedeutung',
      body: 'Bei regelmäßigen Verben tragen **yo** und **él/ella/usted** im Indefinido eine Tilde – sonst wird es eine andere Form!\n- *hablo* (ich spreche) ↔ *habló* (er sprach)\n- *hable* (Subjuntivo/Imperativ) ↔ *hablé* (ich sprach)\n- *comí, comió · viví, vivió*\n\n**Unregelmäßige Indefinido-Formen** mit eigenem Stamm haben **keine** Tilde: *tuve, tuvo · hice, hizo · puse, puso · dije, dijo · vine, vino · quise, quiso.* Einsilbige auch nicht: *fui, fue, di, dio, vi, vio.*',
      table: { head: ['', 'hablar', 'comer', 'tener'], rows: [['yo', 'hablé', 'comí', 'tuve'], ['tú', 'hablaste', 'comiste', 'tuviste'], ['él/ella', 'habló', 'comió', 'tuvo'], ['nosotros', 'hablamos', 'comimos', 'tuvimos'], ['vosotros', 'hablasteis', 'comisteis', 'tuvisteis'], ['ellos', 'hablaron', 'comieron', 'tuvieron']] },
      examples: [{ es: 'Hablo con mi madre todos los días.', de: 'Ich spreche jeden Tag mit meiner Mutter.' }, { es: 'Ayer habló con su madre.', de: 'Gestern sprach er mit seiner Mutter.' }],
    },
    {
      heading: 'Imperfecto, Futur und Konditional',
      body: '- **Imperfecto -er/-ir:** *-ía* ist immer ein **Hiato** → Tilde in allen Personen: *comía, comías, comíamos, vivían.*\n- **Imperfecto -ar:** nur **nosotros**: *hablábamos* (esdrújula). Sonst *hablaba, hablabas, hablaban.*\n- **Futur:** alle Formen außer **nosotros**: *hablaré, hablarás, hablará, hablaremos, hablaréis, hablarán.*\n- **Konditional:** wieder *-ía* → immer Tilde: *hablaría, tendríamos, dirían.*\n- **Subjuntivo imperfecto:** nur **nosotros**: *habláramos, tuviéramos.*',
      table: { head: ['Zeit', 'mit Tilde', 'ohne Tilde'], rows: [['Imperfecto -ar', 'hablábamos', 'hablaba, hablabas, hablaban'], ['Imperfecto -er/-ir', 'comía, comías, comíamos, comían', '–'], ['Futuro', 'hablaré, hablarás, hablará, hablaréis, hablarán', 'hablaremos'], ['Condicional', 'alle: hablaría …', '–']] },
    },
    {
      heading: 'vosotros und Präsens',
      body: '- **vosotros** im Präsens: *habláis, coméis, vivís* (agudas auf -s → Tilde). Im Subjuntivo: *habléis, comáis.*\n- Verben auf **-iar/-uar** mit Hiato: *envío, envías, envía* · *continúo, continúas* – aber *cambio, estudio* (Diphthong, keine Tilde).\n- **estar**: *estoy, estás, está, están* (Tilde!) – aber *esta* = diese.\n- **dar/saber**: *dé* (Subjuntivo) ↔ *de* (Präposition) · *sé* (ich weiß / sei!) ↔ *se* (Pronomen).',
    },
    {
      heading: 'Pronomen anhängen',
      body: 'Hängt man Pronomen an Imperativ, Infinitiv oder Gerundio, rutscht die betonte Silbe weiter nach vorn – oft wird das Wort zur esdrújula und braucht eine Tilde:\n- *compra → cómpralo · cómpraselo*\n- *explica → explícame*\n- *mirando → mirándote*\n- *dar + se + lo → dárselo*\n\nKeine Tilde, wenn das Wort llana bleibt: *dame, ponlo, hazlo, decirlo, verte.*',
      examples: [{ es: '¡Cómpratelo, que te queda genial!', de: 'Kauf es dir, es steht dir super!' }, { es: 'Estoy explicándotelo otra vez.', de: 'Ich erkläre es dir gerade noch einmal.' }],
    },
  ],
  exercises: [
    gap('g-a2-acv-1', 'Ayer mi hermano ___ (llamar) a las ocho.', [['llamó']], 'él, Indefinido', 'llamó: aguda auf Vokal → Tilde. „llamo“ wäre „ich rufe an“.'),
    gap('g-a2-acv-2', 'Ayer yo ___ (trabajar) mucho.', [['trabajé']], 'yo, Indefinido'),
    gap('g-a2-acv-3', 'El año pasado ___ (tener, ella) un accidente.', [['tuvo']], undefined, 'Unregelmäßige Indefinido-Stämme haben keine Tilde.'),
    gap('g-a2-acv-4', 'De niños ___ (vivir, nosotros) en el campo.', [['vivíamos']], 'Imperfecto'),
    gap('g-a2-acv-5', 'Antes siempre ___ (jugar, nosotros) en la calle.', [['jugábamos']], 'Imperfecto -ar, nosotros'),
    gap('g-a2-acv-6', 'Mañana ___ (hablar, yo) con el profesor.', [['hablaré']], 'Futuro'),
    gap('g-a2-acv-7', '¿Vosotros ___ (comer) aquí?', [['coméis']]),
    ch('g-a2-acv-8', 'Welche Form ist richtig? „Er ging nach Hause.“', ['Fué a casa.', 'Fue a casa.', 'Fuí a casa.', 'Fúe a casa.'], 1, 'Einsilbig → keine Tilde.'),
    gap('g-a2-acv-9', '¿Dónde ___ (estar) mis llaves?', [['están']]),
    gap('g-a2-acv-10', 'El libro es caro, pero ___ (comprar, tú + lo)!', [['cómpralo']], 'Imperativ + Pronomen'),
    gap('g-a2-acv-11', 'No entiendo. ¿Me lo ___ (explicar, tú + me + lo)?', [['explicas']], 'Hier ohne Anhängen: Pronomen stehen davor.'),
    ch('g-a2-acv-12', 'Welche Form braucht eine Tilde?', ['hablaba', 'hablabamos', 'hablaban', 'hablabas'], 1, 'hablábamos ist esdrújula.'),
    mt('g-a2-acv-13', 'Ordne zu.', [['hablo', 'ich spreche'], ['habló', 'er sprach'], ['hable', 'er spreche (Subj.)'], ['hablé', 'ich sprach']]),
    gap('g-a2-acv-14', 'Si tuviera dinero, ___ (viajar, yo) por todo el mundo.', [['viajaría']], 'Condicional'),
  ],
};
