import { EX_TOPICS_1 } from './part1';
import { EX_TOPICS_2 } from './part2';
import { EX_TOPICS_3 } from './part3';

/** Aufgaben-ID → Grammatikthema, für Lektionen mit mehreren Themen (damit „Grammatik dazu“ das richtige zeigt). Nicht eindeutige Aufgaben fehlen bewusst. */
export const EX_TOPIC: Record<string, string> = { ...EX_TOPICS_1, ...EX_TOPICS_2, ...EX_TOPICS_3 };
