/**
 * Welches Grammatikthema gehört zu einer Aufgabe? Nur exakte Zuordnungen (Thema der Aufgabe,
 * Zeitform per ID) – keine Stichwortsuche, die z. B. „pretérito“ dem falschen Thema zuordnet.
 */
import { GRAMMAR } from '../content/grammar';
import { lessonById } from '../content/lessons';
import { tenseById } from '../content/tenses';
import { SE, PP } from '../content/quick';
import { EX_TOPIC } from '../content/exTopics';
import { topicOfExercise } from './mastery';
import type { Exercise } from '../types';

/** Grammatikthema zu einer Zeitform – nimmt eine Tense-ID („indef“) oder einen Namen („Pretérito indefinido“, „Subjuntivo presente“) */
export function tenseGrammar(tense: string): string[] {
  const n = (tenseById(tense)?.label ?? tense).toLowerCase();
  const has = (w: string) => n.includes(w);
  if (has('imperativo')) return has('negativo') ? ['b1-imperativo'] : ['a2-imperativo-recetas', 'b1-imperativo'];
  if (has('gerundio')) return ['a2-gerundio'];
  if (has('participio')) return ['a1-preterito-perfecto'];
  if (has('subjuntivo')) {
    if (has('futuro')) return [];
    if (has('imperfecto')) return ['b2-subjuntivo-imperfecto'];
    if (has('perfecto')) return ['b2-subjuntivo-perfecto']; // auch Plusquamperfekt
    return ['b1-subjuntivo-presente'];
  }
  if (has('futuro perfecto') || has('condicional perfecto') || has('condicional compuesto')) return ['b2-futuro-perfecto'];
  if (has('condicional')) return ['b1-condicional'];
  if (has('futuro')) return ['b1-futuro-simple'];
  if (has('pluscuamperfecto')) return ['b1-pluscuamperfecto'];
  if (has('indefinido')) return ['a2-preterito-indefinido'];
  if (has('imperfecto')) return ['a2-imperfecto'];
  if (has('perfecto')) return ['a1-preterito-perfecto'];
  if (has('presente')) return ['a1-presente-irregular', 'a1-presente-regular'];
  return [];
}

let byPrompt: Map<string, string> | null = null;
/** Grammatik-ID einer Auswahlaufgabe aus der Grammatik anhand ihres Wortlauts (Spiele loggen „gram:<prompt>“) */
const grammarOfPrompt = (prompt: string) => {
  if (!byPrompt) {
    byPrompt = new Map();
    for (const g of GRAMMAR) for (const e of g.exercises) if (e.type === 'choice' && !byPrompt.has(e.prompt)) byPrompt.set(e.prompt, g.id);
  }
  return byPrompt.get(prompt);
};

/** Grammatikthemen genau dieser Aufgabe (leer, wenn nicht eindeutig bestimmbar) */
export function grammarOfExercise(ex: Exercise): string[] {
  if (EX_TOPIC[ex.id]) return [EX_TOPIC[ex.id]];
  const topic = topicOfExercise(ex.id);
  if (topic) {
    const [kind, id] = topic.split(':');
    return kind === 'grammar' ? [id] : lessonById(id)?.grammarIds ?? [];
  }
  const [pre, ...rest] = ex.id.split(':');
  const tail = rest.join(':');
  switch (pre) {
    case 'verb': return tenseGrammar(tail.split('|')[1] ?? '');
    case 'form': return ex.type === 'choice' ? tenseGrammar(ex.options[ex.answer] ?? '') : [];
    case 'gram': {
      const g = grammarOfPrompt(tail);
      if (g) return [g];
      if (SE.some((x) => x[0] === tail)) return ['a2-ser-vs-estar', 'a1-ser-estar-tener'];
      if (PP.some((x) => x[0] === tail)) return ['a2-por-para'];
      return [];
    }
    case 'gender': return ['a1-articulos'];
    case 'tilde': return ['b1-acentuacion'];
    default: return [];
  }
}
