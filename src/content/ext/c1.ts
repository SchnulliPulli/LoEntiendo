import type { Lesson } from '../../types';
import type { CourseUnit } from '../course';

/**
 * Varianten-Helfer: „{a/b/c}“ wird zu allen Kombinationen aufgefächert.
 * Beispiel: v('{Compramos/Hemos comprado} las entradas.') → ['Compramos las entradas.', 'Hemos comprado las entradas.']
 * „(optional)“ und „ | “ bleiben unverändert und werden vom Antwort-Checker ausgewertet.
 */
function v(...templates: string[]): string[] {
  const out: string[] = [];
  const expand = (t: string) => {
    const m = /\{([^{}]*)\}/.exec(t);
    if (!m) { out.push(t); return; }
    for (const part of m[1].split('/')) expand(t.slice(0, m.index) + part + t.slice(m.index + m[0].length));
  };
  templates.forEach(expand);
  return [...new Set(out)];
}

/** Zusätzliche Kurseinheiten (C1): verlängern den Lernpfad. Jede Einheit hat 2 Lektionen (unit = CourseUnit.n). */
export const UNITS_C1: CourseUnit[] = [
  { n: 6, title: 'Beruf, Projekte & Verhandeln', topics: ['Verben (gehoben)', 'Wirtschaft & Globalisierung'], grammarIds: ['c1-registro-formal', 'c1-nominalizacion', 'c1-condicionales-alternativas'] },
  { n: 7, title: 'Gefühle, Konflikte & Zwischentöne', topics: ['Gefühle & Nuancen', 'Psychologie & Verhalten'], grammarIds: ['c1-subjuntivo-matices', 'c1-lo-neutro', 'c1-marcadores-discursivos'] },
  { n: 8, title: 'Rezensieren, Abwägen & präziser Stil', topics: ['Adjektive & Adverbien', 'matices', 'Redewendungen C1'], grammarIds: ['c1-relativos-avanzados', 'c1-gerundio-participio', 'c1-oraciones-concesivas'] },
];

export const LESSONS_C1: Lesson[] = [
  // ===== Einheit 6: Beruf, Projekte & Verhandeln =====
  {
    id: 'c1-u6-propuestas', level: 'C1', unit: 6, title: 'Propuestas y proyectos en el trabajo',
    objective: 'Ich kann im Berufsalltag Vorschläge präzise formulieren und gehobene Verben wie fomentar, agilizar oder subsanar sicher einsetzen.',
    grammarIds: ['c1-registro-formal', 'c1-nominalizacion'], vocabTopic: 'Verben (gehoben)',
    exercises: [
      { id: 'l-c1u6-1', type: 'choice', prompt: '„agilizar los trámites“ bedeutet …', options: ['die Formalitäten beschleunigen', 'die Formalitäten abschaffen', 'die Formalitäten verteuern', 'die Formalitäten prüfen'], answer: 0, explanation: 'agilizar = beschleunigen, flüssiger machen (von ágil = flink).' },
      { id: 'l-c1u6-2', type: 'match', prompt: 'Ordne Verb und Bedeutung zu.', pairs: [['fomentar', 'fördern'], ['subsanar', 'beheben'], ['recabar', 'einholen (Daten)'], ['paliar', 'lindern'], ['conllevar', 'mit sich bringen']] },
      { id: 'l-c1u6-3', type: 'gap', text: 'Debemos ___ (beheben) los errores del informe antes del viernes.', answers: [['subsanar', 'corregir']], explanation: 'subsanar un error / una deficiencia = einen Fehler / Mangel beheben – typisch für formelle Texte.' },
      { id: 'l-c1u6-4', type: 'choice', prompt: 'Welches Verb passt? „La nueva normativa ___ un aumento de costes para las pymes.“', options: ['conlleva', 'recaba', 'subsana', 'palía'], answer: 0, explanation: 'conllevar = mit sich bringen, zur Folge haben (wie acarrear).' },
      { id: 'l-c1u6-5', type: 'gap', text: 'El objetivo del programa es ___ (fördern) el trabajo en equipo.', answers: [['fomentar', 'impulsar', 'promover', 'potenciar']], explanation: 'fomentar / impulsar / promover – alle drei passen für „fördern, vorantreiben“.' },
      { id: 'l-c1u6-6', type: 'choice', prompt: 'Du sprichst in einer E-Mail an die Geschäftsleitung ein Problem an. Welche Formulierung passt?', options: ['Quisiera plantearles una cuestión relativa al presupuesto.', 'Oye, que tengo un lío con la pasta.', 'Les escribo por lo de la pasta, ¿vale?', 'Tengo un problemilla con el dinero, ¿eh?'], answer: 0, explanation: 'plantear una cuestión = ein Anliegen vorbringen; „relativo a“ ist typisch für formelles Register.' },
      { id: 'l-c1u6-7', type: 'gap', text: 'Le ___ (agradecer, yo – Konditional) que me ___ (enviar, usted) el informe a la mayor brevedad.', answers: [['agradecería'], ['enviara', 'enviase']], explanation: 'agradecería que + Subjuntivo imperfecto: höfliche Bitte. „a la mayor brevedad“ = schnellstmöglich.' },
      { id: 'l-c1u6-8', type: 'choice', prompt: 'Nominalisiere: „Cuando se implantó el nuevo sistema, aumentó la productividad.“', options: ['Tras la implantación del nuevo sistema, aumentó la productividad.', 'Tras implantando el nuevo sistema, aumentó la productividad.', 'Al implantado el nuevo sistema, aumentó la productividad.', 'Tras el implantar sistema nuevo, aumentó la productividad.'], answer: 0, explanation: 'Nominalstil: tras + Substantiv (la implantación) statt eines Nebensatzes.' },
      { id: 'l-c1u6-9', type: 'translate', direction: 'de-es', prompt: 'Wir müssen die Daten der Kunden einholen.', answers: v('{Tenemos que/Debemos/Hay que} recabar los datos de los clientes.', '{Tenemos que/Debemos/Hay que} recabar los datos de la clientela.'), explanation: 'recabar datos / información = Daten einholen, sammeln.' },
      { id: 'l-c1u6-10', type: 'gap', text: 'La crisis ___ (auslösen, Indefinido) una ola de despidos.', answers: [['desencadenó', 'provocó']], explanation: 'desencadenar = auslösen (wörtlich: entketten).' },
      { id: 'l-c1u6-11', type: 'order', prompt: 'Die Maßnahme soll die Folgen der Krise lindern.', words: ['La', 'medida', 'pretende', 'paliar', 'las', 'consecuencias', 'de', 'la', 'crisis'], explanation: 'pretender = beabsichtigen (nicht „vorgeben“!); paliar = lindern.' },
      { id: 'l-c1u6-12', type: 'listen', mode: 'dictation', speak: 'Esta propuesta podría agilizar notablemente la toma de decisiones.', answers: ['Esta propuesta podría agilizar notablemente la toma de decisiones.'], explanation: 'la toma de decisiones = die Entscheidungsfindung.' },
      { id: 'l-c1u6-13', type: 'translate', direction: 'de-es', prompt: 'Diese Entscheidung bringt viele Risiken mit sich.', answers: v('{Esta/Esa} decisión {conlleva/acarrea/implica/entraña} muchos riesgos.'), explanation: 'conllevar, acarrear, entrañar = mit sich bringen (gehoben); implicar ist neutraler.' },
      { id: 'l-c1u6-14', type: 'choice', prompt: 'Was bedeutet „mermar la confianza de los inversores“?', options: ['das Vertrauen der Investoren schmälern', 'das Vertrauen der Investoren stärken', 'das Vertrauen der Investoren gewinnen', 'das Vertrauen der Investoren prüfen'], answer: 0, explanation: 'mermar = schmälern, verringern.' },
      { id: 'l-c1u6-15', type: 'translate', direction: 'de-es', prompt: 'Das Projekt wirft mehrere Fragen auf, die wir angehen müssen.', answers: v('El proyecto {plantea/suscita} {varias/diversas} {cuestiones/preguntas} que {tenemos que/debemos/hay que} abordar.'), explanation: 'plantear / suscitar una cuestión = eine Frage aufwerfen; abordar = angehen, behandeln.' },
      { id: 'l-c1u6-16', type: 'speak', prompt: 'Sprich nach.', target: 'Propongo que impulsemos un plan de formación para toda la plantilla.', explanation: 'proponer que + Subjuntivo; la plantilla = die Belegschaft.' },
    ],
  },
  {
    id: 'c1-u6b-negociar', level: 'C1', unit: 6, title: 'Negociar y llegar a acuerdos',
    objective: 'Ich kann in Verhandlungen Bedingungen stellen, Kompromisse anbieten und Einwände höflich entkräften.',
    grammarIds: ['c1-condicionales-alternativas', 'c1-marcadores-discursivos'], vocabTopic: 'Wirtschaft & Globalisierung',
    exercises: [
      { id: 'l-c1u6b-1', type: 'choice', prompt: '„llegar a un acuerdo“ bedeutet …', options: ['eine Einigung erzielen', 'einen Vertrag kündigen', 'eine Frist verlängern', 'ein Angebot ablehnen'], answer: 0 },
      { id: 'l-c1u6b-2', type: 'gap', text: 'Firmaremos hoy mismo, siempre que ustedes ___ (reducir) el precio.', answers: [['reduzcan', 'rebajen']], explanation: 'siempre que / siempre y cuando (= vorausgesetzt, dass) verlangt den Subjuntivo.' },
      { id: 'l-c1u6b-3', type: 'choice', prompt: '„De ___ sabido sus condiciones, no habríamos venido.“', options: ['haber', 'habiendo', 'haya', 'hubiera'], answer: 0, explanation: 'de + Infinitiv Perfekt = irreale Bedingung in der Vergangenheit (= si hubiéramos sabido …).' },
      { id: 'l-c1u6b-4', type: 'gap', text: 'No aceptaremos el acuerdo a no ser que ___ (incluir, ellos) una cláusula de rescisión.', answers: [['incluyan']], explanation: 'a no ser que / a menos que (= es sei denn) + Subjuntivo.' },
      { id: 'l-c1u6b-5', type: 'choice', prompt: '„Como no cumplan los plazos, rescindiremos el contrato.“ – Was drückt como + Subjuntivo hier aus?', options: ['eine Drohung / Warnung (falls … nicht)', 'einen Grund (da)', 'einen Vergleich (wie)', 'eine Zeitangabe (als)'], answer: 0, explanation: 'como + Subjuntivo am Satzanfang = Bedingung, meist als Warnung oder Drohung.' },
      { id: 'l-c1u6b-6', type: 'match', prompt: 'Ordne zu.', pairs: [['el arancel', 'der Zoll'], ['la contraoferta', 'das Gegenangebot'], ['la cadena de suministro', 'die Lieferkette'], ['la cláusula', 'die Klausel'], ['ceder', 'nachgeben']] },
      { id: 'l-c1u6b-7', type: 'gap', text: 'En caso de que el proveedor no ___ (cumplir) el plazo, ___ (tener, él – Futur) que pagar una penalización.', answers: [['cumpla'], ['tendrá']], explanation: 'en caso de que + Subjuntivo; im Hauptsatz steht das Futur.' },
      { id: 'l-c1u6b-8', type: 'choice', prompt: 'Welcher Marker leitet ein Fazit ein? „___, ambas partes salimos ganando.“', options: ['A fin de cuentas', 'En cambio', 'Por el contrario', 'Sin embargo'], answer: 0, explanation: 'a fin de cuentas / al fin y al cabo = letztlich, schließlich.' },
      { id: 'l-c1u6b-9', type: 'translate', direction: 'de-es', prompt: 'Wenn Sie uns einen Rabatt geben, unterschreiben wir heute.', answers: v('Si nos {hace/hacen/da/dan/concede/conceden} un descuento, {firmamos/firmaremos} hoy (mismo).'), explanation: 'Reale Bedingung: si + Presente, Hauptsatz im Presente oder Futur.' },
      { id: 'l-c1u6b-10', type: 'order', prompt: 'Sofern die Qualität gut ist, akzeptieren wir den Preis.', words: ['Siempre', 'que', 'la', 'calidad', 'sea', 'buena', 'aceptamos', 'el', 'precio'], explanation: 'siempre que + Subjuntivo = sofern, vorausgesetzt dass.' },
      { id: 'l-c1u6b-11', type: 'listen', mode: 'choice', speak: 'Estamos dispuestos a ceder en el precio, siempre y cuando el plazo de entrega se reduzca a dos semanas.', question: '¿Qué condición ponen?', options: ['Que la entrega sea más rápida', 'Que el precio suba', 'Que se cancele el contrato'], answer: 0, explanation: 'ceder en el precio = beim Preis nachgeben; Bedingung: kürzere Lieferfrist.' },
      { id: 'l-c1u6b-12', type: 'translate', direction: 'de-es', prompt: 'Wir lehnen ab, es sei denn, sie verbessern ihr Angebot.', answers: v('{Rechazamos/Rechazaremos/Diremos que no/Lo rechazamos/Lo rechazaremos}, {a no ser que/a menos que/salvo que} {mejoren/nos mejoren} su oferta.'), explanation: 'a no ser que / a menos que / salvo que + Subjuntivo.' },
      { id: 'l-c1u6b-13', type: 'choice', prompt: '„___ las circunstancias, aplazamos la reunión.“ (= Angesichts der Umstände)', options: ['Dadas', 'Dado', 'Dando', 'Dar'], answer: 0, explanation: 'Absolute Partizipialkonstruktion: Das Partizip richtet sich nach dem Nomen (las circunstancias → dadas).' },
      { id: 'l-c1u6b-14', type: 'gap', text: 'Con ___ (bajar, ustedes) un poco el precio, ya cerraríamos el trato.', answers: [['bajar', 'que bajen', 'rebajar', 'que rebajen']], explanation: 'con + Infinitiv / con que + Subjuntivo = es genügt, wenn …' },
      { id: 'l-c1u6b-15', type: 'listen', mode: 'dictation', speak: 'A no ser que surja algún imprevisto, cerraremos el trato esta semana.', answers: ['A no ser que surja algún imprevisto, cerraremos el trato esta semana.'], explanation: 'surgir un imprevisto = etwas Unvorhergesehenes tritt ein.' },
      { id: 'l-c1u6b-16', type: 'translate', direction: 'de-es', prompt: 'Letztlich profitieren beide Seiten von dem Abkommen.', answers: v('{A fin de cuentas/Al fin y al cabo/En definitiva/Al final}, {ambas partes/las dos partes} {se benefician del acuerdo/salen beneficiadas del acuerdo/salen ganando con el acuerdo}.'), explanation: 'a fin de cuentas / al fin y al cabo = letztlich; beneficiarse de algo = von etwas profitieren.' },
    ],
  },

  // ===== Einheit 7: Gefühle, Konflikte & Zwischentöne =====
  {
    id: 'c1-u7-emociones', level: 'C1', unit: 7, title: 'Emociones con matices',
    objective: 'Ich kann Gefühle differenziert benennen und sie mit dem passenden Modus ausdrücken.',
    grammarIds: ['c1-subjuntivo-matices', 'c1-lo-neutro'], vocabTopic: 'Gefühle & Nuancen',
    exercises: [
      { id: 'l-c1u7-1', type: 'choice', prompt: '„Me siento aliviado.“ bedeutet …', options: ['Ich bin erleichtert.', 'Ich bin empört.', 'Ich bin verwirrt.', 'Ich bin gerührt.'], answer: 0 },
      { id: 'l-c1u7-2', type: 'match', prompt: 'Ordne Gefühl und Bedeutung zu.', pairs: [['la añoranza', 'die Sehnsucht'], ['el rencor', 'der Groll'], ['la desazón', 'das Unbehagen'], ['la ternura', 'die Zärtlichkeit'], ['el desdén', 'die Verachtung']] },
      { id: 'l-c1u7-3', type: 'choice', prompt: 'Jemand ist „indignado“. Wie fühlt er sich?', options: ['empört', 'gelangweilt', 'glücklich', 'müde'], answer: 0, explanation: 'indignado = empört; la indignación = die Empörung.' },
      { id: 'l-c1u7-4', type: 'gap', text: 'Me alegra que por fin ___ (encontrar, tú) un trabajo que te ilusione.', answers: [['hayas encontrado']], explanation: 'Gefühlsverb + que → Subjuntivo; abgeschlossene Handlung → Subjuntivo perfecto.' },
      { id: 'l-c1u7-5', type: 'gap', text: 'Me conmovió ___ agradecida que estaba la abuela. (wie sehr)', answers: [['lo']], explanation: 'lo + Adjektiv + que = wie (sehr) …; das Adjektiv richtet sich nach dem Nomen (agradecida).' },
      { id: 'l-c1u7-6', type: 'choice', prompt: '„Que no ___ venido a la boda me parece una falta de respeto.“', options: ['haya', 'ha', 'había', 'habrá'], answer: 0, explanation: 'Ein mit que eingeleiteter Subjektsatz, der bewertet wird, steht im Subjuntivo – auch wenn es eine Tatsache ist.' },
      { id: 'l-c1u7-7', type: 'gap', text: 'No es que ___ (estar, yo) enfadado, es que ___ (sentirse, yo) decepcionado.', answers: [['esté'], ['me siento']], explanation: 'no es que + Subjuntivo (zurückgewiesener Grund), es que + Indikativ (wahrer Grund).' },
      { id: 'l-c1u7-8', type: 'choice', prompt: 'Welches Adjektiv passt? „Después de tantas malas noticias, ya está ___: no espera nada.“', options: ['resignado', 'eufórico', 'ilusionado', 'aliviado'], answer: 0, explanation: 'resignado = resigniert, hat sich abgefunden.' },
      { id: 'l-c1u7-9', type: 'translate', direction: 'de-es', prompt: 'Ich bin überwältigt von so viel Zuneigung.', answers: v('{Estoy/Me siento} {abrumado/abrumada} {por/con/ante} tanto {cariño/afecto}.'), explanation: 'abrumado = überwältigt (positiv wie negativ möglich).' },
      { id: 'l-c1u7-10', type: 'gap', text: 'Siento una profunda ___ (Sehnsucht) por mi tierra.', answers: [['añoranza', 'nostalgia']], explanation: 'la añoranza / la nostalgia = Sehnsucht nach etwas Fernem oder Vergangenem.' },
      { id: 'l-c1u7-11', type: 'order', prompt: 'Du weißt nicht, wie sehr ich mich darauf freue.', words: ['No', 'sabes', 'lo', 'ilusionado', 'que', 'estoy'], explanation: 'lo + Adjektiv + que verstärkt: „wie sehr“.' },
      { id: 'l-c1u7-12', type: 'choice', prompt: 'Welche Reaktion klingt apathisch (teilnahmslos)?', options: ['Me da igual, la verdad.', '¡Qué ilusión!', 'Me ha dejado sin palabras.', '¡No me lo puedo creer!'], answer: 0, explanation: 'apático = teilnahmslos; „me da igual“ = es ist mir egal.' },
      { id: 'l-c1u7-13', type: 'listen', mode: 'dictation', speak: 'Lo que más me desconcierta es que no me haya dicho nada.', answers: ['Lo que más me desconcierta es que no me haya dicho nada.'], explanation: 'desconcertar = verwirren, irritieren; Bewertung + que → Subjuntivo.' },
      { id: 'l-c1u7-14', type: 'translate', direction: 'de-es', prompt: 'Es überrascht mich, dass du so reagiert hast.', answers: v('Me sorprende que {hayas reaccionado/reaccionaras/reaccionases} {así/de esa manera/de esa forma/de ese modo}.', 'Me extraña que {hayas reaccionado/reaccionaras/reaccionases} {así/de esa manera/de esa forma/de ese modo}.'), explanation: 'sorprender / extrañar que + Subjuntivo.' },
      { id: 'l-c1u7-15', type: 'translate', direction: 'de-es', prompt: 'Das Schlimmste ist der Groll, der bleibt.', answers: v('Lo peor es el rencor que {queda/se queda/permanece}.'), explanation: 'lo peor = das Schlimmste (lo neutro + Superlativ).' },
      { id: 'l-c1u7-16', type: 'speak', prompt: 'Sprich nach.', target: 'Me emociona que hayáis venido desde tan lejos.', explanation: 'emocionar que + Subjuntivo perfecto.' },
    ],
  },
  {
    id: 'c1-u7b-conflictos', level: 'C1', unit: 7, title: 'Conflictos y reconciliaciones',
    objective: 'Ich kann Konflikte ansprechen, Verhalten einordnen und eine Versöhnung diplomatisch einleiten.',
    grammarIds: ['c1-subjuntivo-matices', 'c1-marcadores-discursivos'], vocabTopic: 'Psychologie & Verhalten',
    exercises: [
      { id: 'l-c1u7b-1', type: 'choice', prompt: '„hacer las paces“ bedeutet …', options: ['sich versöhnen', 'sich streiten', 'sich trennen', 'sich rächen'], answer: 0 },
      { id: 'l-c1u7b-2', type: 'match', prompt: 'Ordne zu.', pairs: [['desahogarse', 'sich Luft machen'], ['el remordimiento', 'die Reue'], ['reprochar', 'vorwerfen'], ['la autoestima', 'das Selbstwertgefühl'], ['poner límites', 'Grenzen setzen']] },
      { id: 'l-c1u7b-3', type: 'gap', text: 'Necesito ___ (mich Luft machen): ¿tienes un momento?', answers: [['desahogarme']], explanation: 'desahogarse ist reflexiv: necesito desahogarme.' },
      { id: 'l-c1u7b-4', type: 'choice', prompt: '„Puede que ___ razón, pero no me gustan las formas.“', options: ['tengas', 'tienes', 'tendrás', 'tuviste'], answer: 0, explanation: 'puede que (= vielleicht) verlangt immer den Subjuntivo.' },
      { id: 'l-c1u7b-5', type: 'gap', text: 'Aunque ___ (pedir, él) perdón mañana, no pienso perdonarlo. (hypothetisch)', answers: [['pida']], explanation: 'aunque + Subjuntivo = selbst wenn (hypothetisch); + Indikativ = obwohl (Tatsache).' },
      { id: 'l-c1u7b-6', type: 'choice', prompt: 'Welcher Satz ist normgerecht (kein Laísmo)?', options: ['Le dije a Marta que lo sentía.', 'La dije a Marta que lo sentía.', 'Lo dije a Marta que lo sentía.', 'Se dije a Marta que lo sentía.'], answer: 0, explanation: 'decir algo a alguien → indirektes Objekt → le, auch bei Frauen.' },
      { id: 'l-c1u7b-7', type: 'gap', text: 'Me molesta que siempre me ___ (echar, tú) en cara lo que pasó. ___ (Tatsächlich), ya te pedí perdón hace meses.', answers: [['eches'], ['De hecho', 'En realidad']], explanation: 'molestar que + Subjuntivo; echar en cara = vorhalten. de hecho = tatsächlich, ja sogar.' },
      { id: 'l-c1u7b-8', type: 'choice', prompt: 'Welcher Marker erklärt das Gesagte genauer? „No quiero hablar con él; ___, necesito tiempo para mí.“', options: ['o sea', 'en cambio', 'no obstante', 'por el contrario'], answer: 0, explanation: 'o sea / es decir = das heißt (Reformulierung).' },
      { id: 'l-c1u7b-9', type: 'translate', direction: 'de-es', prompt: 'Ich glaube nicht, dass er es absichtlich getan hat.', answers: v('No creo que lo {haya hecho/hiciera/hiciese} {a propósito/adrede/aposta/queriendo/intencionadamente}.'), explanation: 'no creer que + Subjuntivo.' },
      { id: 'l-c1u7b-10', type: 'gap', text: 'Sus críticas constantes han minado su ___ (Selbstwertgefühl).', answers: [['autoestima']], explanation: 'la autoestima ist feminin; minar = untergraben.' },
      { id: 'l-c1u7b-11', type: 'choice', prompt: '„Creo que ___ razón, pero me cuesta admitirlo.“', options: ['tiene', 'tenga', 'tuviera', 'haya tenido'], answer: 0, explanation: 'creer que (bejaht) → Indikativ; nur verneint (no creo que) folgt Subjuntivo.' },
      { id: 'l-c1u7b-12', type: 'order', prompt: 'Was mich am meisten stört, ist seine Gleichgültigkeit.', words: ['Lo', 'que', 'más', 'me', 'molesta', 'es', 'su', 'indiferencia'], explanation: 'lo que más … es … – Hervorhebung mit lo neutro.' },
      { id: 'l-c1u7b-13', type: 'listen', mode: 'choice', speak: 'Mira, no es que no te quiera perdonar, es que todavía estoy dolida. Dame unos días.', question: '¿Qué pide la persona?', options: ['Tiempo antes de reconciliarse', 'Una disculpa por escrito', 'Romper la amistad para siempre'], answer: 0, explanation: 'dolido/-a = gekränkt; „dame unos días“ = gib mir ein paar Tage.' },
      { id: 'l-c1u7b-14', type: 'translate', direction: 'de-es', prompt: 'Es tut mir leid, dass ich dich verletzt habe.', answers: v('{Siento/Lamento} haberte {hecho daño/herido}.', '{Siento/Lamento} {haberte hecho daño/haberte herido} (con mis palabras).'), explanation: 'Gleiches Subjekt → sentir / lamentar + Infinitiv Perfekt.' },
      { id: 'l-c1u7b-15', type: 'listen', mode: 'dictation', speak: 'Por mucho que me cueste, tengo que reconocer que me equivoqué.', answers: ['Por mucho que me cueste, tengo que reconocer que me equivoqué.'], explanation: 'por mucho que + Subjuntivo = so sehr auch …' },
      { id: 'l-c1u7b-16', type: 'translate', direction: 'es-de', prompt: 'Pase lo que pase, seguiremos siendo amigos.', answers: v('{Was auch immer passiert/Egal was passiert/Was auch passiert/Komme was wolle/Was auch immer geschieht}, {wir bleiben Freunde/wir werden Freunde bleiben/bleiben wir Freunde}.'), explanation: 'Reduplikation mit Subjuntivo: pase lo que pase = was auch passiert.' },
    ],
  },

  // ===== Einheit 8: Rezensieren, Abwägen & präziser Stil =====
  {
    id: 'c1-u8-resenas', level: 'C1', unit: 8, title: 'Reseñas con criterio',
    objective: 'Ich kann Bücher, Filme und Aufführungen präzise und nuanciert bewerten.',
    grammarIds: ['c1-relativos-avanzados', 'c1-gerundio-participio'], vocabTopic: 'Adjektive & Adverbien',
    exercises: [
      { id: 'l-c1u8-1', type: 'choice', prompt: '„una crítica escueta“ ist …', options: ['eine knappe Kritik', 'eine vernichtende Kritik', 'eine ausführliche Kritik', 'eine positive Kritik'], answer: 0, explanation: 'escueto = knapp, kurz gefasst; Gegenteil: exhaustivo, detallado.' },
      { id: 'l-c1u8-2', type: 'match', prompt: 'Ordne zu.', pairs: [['exhaustivo', 'gründlich, erschöpfend'], ['efímero', 'vergänglich'], ['contundente', 'überzeugend, schlagend'], ['controvertido', 'umstritten'], ['ambiguo', 'mehrdeutig']] },
      { id: 'l-c1u8-3', type: 'gap', text: 'La directora, ___ última película ganó en Cannes, presenta ahora una serie.', answers: [['cuya']], explanation: 'cuyo/cuya richtet sich nach dem Besitz (la película), nicht nach dem Besitzer.' },
      { id: 'l-c1u8-4', type: 'choice', prompt: '„El final de la novela es ___: cada lector lo interpreta a su manera.“', options: ['ambiguo', 'escueto', 'exhaustivo', 'paulatino'], answer: 0, explanation: 'ambiguo = mehrdeutig.' },
      { id: 'l-c1u8-5', type: 'gap', text: 'El actor, ___ (gerührt) por los aplausos, no pudo contener las lágrimas.', answers: [['conmovido', 'emocionado']], explanation: 'Partizip als Einschub: conmovido por … = gerührt von …' },
      { id: 'l-c1u8-6', type: 'choice', prompt: '„La segunda temporada supera ___ a la primera.“ (= bei Weitem)', options: ['con creces', 'a duras penas', 'de antemano', 'a ciencia cierta'], answer: 0, explanation: 'con creces = bei Weitem, mehr als genug.' },
      { id: 'l-c1u8-7', type: 'gap', text: 'El teatro en ___ ___ se estrenó la obra fue construido en 1890.', answers: [['el'], ['que', 'cual']], explanation: 'Präposition + el que / el cual; das Relativpronomen richtet sich nach el teatro.' },
      { id: 'l-c1u8-8', type: 'choice', prompt: 'Welches Adverb passt? „La trama avanza ___, casi sin que el espectador se dé cuenta.“', options: ['paulatinamente', 'sumamente', 'cabalmente', 'de antemano'], answer: 0, explanation: 'paulatinamente = allmählich, nach und nach.' },
      { id: 'l-c1u8-9', type: 'translate', direction: 'de-es', prompt: 'Der Film ist äußerst unterhaltsam, aber das Ende ist vorhersehbar.', answers: v('La película es {sumamente/extremadamente/muy} {entretenida/amena}, pero el final es {predecible/previsible}.'), explanation: 'sumamente = äußerst (gehoben); previsible / predecible = vorhersehbar.' },
      { id: 'l-c1u8-10', type: 'gap', text: 'No sabemos a ___ ___ si habrá una segunda parte. (mit Sicherheit)', answers: [['ciencia'], ['cierta']], explanation: 'a ciencia cierta = mit Sicherheit, ganz genau.' },
      { id: 'l-c1u8-11', type: 'order', prompt: 'In groben Zügen erzählt der Roman die Geschichte einer Familie.', words: ['A', 'grandes', 'rasgos', 'la', 'novela', 'narra', 'la', 'historia', 'de', 'una', 'familia'], explanation: 'a grandes rasgos = in groben Zügen.' },
      { id: 'l-c1u8-12', type: 'choice', prompt: '„___ la función, el público salió a la calle.“ (= Nachdem die Vorstellung beendet war)', options: ['Terminada', 'Terminando', 'Terminado', 'Terminar'], answer: 0, explanation: 'Absolutes Partizip: es richtet sich nach la función → terminada.' },
      { id: 'l-c1u8-13', type: 'translate', direction: 'de-es', prompt: 'Es ist eine umstrittene Ausstellung, die viele Diskussionen ausgelöst hat.', answers: v('Es una exposición {controvertida/polémica} que ha {suscitado/desencadenado/provocado/generado} {muchas discusiones/mucho debate/muchos debates/mucha polémica}.'), explanation: 'controvertido = umstritten; suscitar = hervorrufen.' },
      { id: 'l-c1u8-14', type: 'listen', mode: 'dictation', speak: 'Se trata de una novela breve pero contundente, cuyo final no deja indiferente a nadie.', answers: ['Se trata de una novela breve pero contundente, cuyo final no deja indiferente a nadie.'], explanation: 'no dejar indiferente a nadie = niemanden kaltlassen.' },
      { id: 'l-c1u8-15', type: 'translate', direction: 'de-es', prompt: 'Wir haben die Karten im Voraus gekauft.', answers: v('{Compramos/Hemos comprado/Sacamos/Hemos sacado} las entradas {de antemano/con antelación/por adelantado}.'), explanation: 'de antemano / con antelación = im Voraus; Karten für Kino/Theater = las entradas.' },
      { id: 'l-c1u8-16', type: 'speak', prompt: 'Sprich nach.', target: 'A grandes rasgos, la obra me ha parecido sumamente original.' },
    ],
  },
  {
    id: 'c1-u8b-matizar', level: 'C1', unit: 8, title: 'Matizar, rebatir y concluir',
    objective: 'Ich kann Aussagen abschwächen, Einwände formulieren und eine Diskussion strukturiert zusammenfassen.',
    grammarIds: ['c1-marcadores-discursivos', 'c1-oraciones-concesivas'], vocabTopic: 'matices',
    exercises: [
      { id: 'l-c1u8b-1', type: 'choice', prompt: '„a regañadientes“ bedeutet …', options: ['widerwillig', 'begeistert', 'heimlich', 'sofort'], answer: 0 },
      { id: 'l-c1u8b-2', type: 'match', prompt: 'Ordne zu.', pairs: [['a todas luces', 'offensichtlich'], ['menoscabar', 'schmälern'], ['desvelar', 'enthüllen'], ['ahora bien', 'allerdings'], ['en cambio', 'hingegen']] },
      { id: 'l-c1u8b-3', type: 'choice', prompt: 'Welche Formulierung schwächt eine Aussage ab?', options: ['Hasta cierto punto, tienes razón.', 'Tienes toda la razón.', 'Es absolutamente cierto.', 'Sin lugar a dudas.'], answer: 0, explanation: 'hasta cierto punto = bis zu einem gewissen Grad.' },
      { id: 'l-c1u8b-4', type: 'gap', text: 'El informe ___ (enthüllen, Indefinido) irregularidades en la gestión.', answers: [['desveló', 'reveló', 'destapó']], explanation: 'desvelar = enthüllen, aufdecken (auch: wach halten).' },
      { id: 'l-c1u8b-5', type: 'choice', prompt: '„___ no comparto tu conclusión, reconozco que tus argumentos son sólidos.“', options: ['Si bien', 'Por lo tanto', 'Es decir', 'De ahí que'], answer: 0, explanation: 'si bien = obwohl, wenngleich (gehoben) + Indikativ.' },
      { id: 'l-c1u8b-6', type: 'gap', text: 'Por más que lo ___ (intentar, ellos), no lograron convencer al jurado.', answers: [['intentaron', 'intentaran', 'intentasen']], explanation: 'por más que + Indikativ betont die Tatsache, + Subjuntivo die Vergeblichkeit – beides ist möglich.' },
      { id: 'l-c1u8b-7', type: 'gap', text: 'Fue, a todas ___, una decisión precipitada; ___ (dennoch), nadie dimitió.', answers: [['luces'], ['sin embargo', 'no obstante', 'aun así']], explanation: 'a todas luces = offensichtlich; sin embargo / no obstante = dennoch.' },
      { id: 'l-c1u8b-8', type: 'choice', prompt: 'Welcher Marker leitet eine Schlussfolgerung ein?', options: ['En definitiva', 'En cambio', 'Ahora bien', 'Por cierto'], answer: 0, explanation: 'en definitiva = letztendlich, kurz gesagt. „Por cierto“ = übrigens (Themenwechsel).' },
      { id: 'l-c1u8b-9', type: 'translate', direction: 'de-es', prompt: 'Das schmälert keineswegs den Wert ihrer Arbeit.', answers: v('{Eso/Esto/Ello} no menoscaba en absoluto el valor de su trabajo.', '{Eso/Esto/Ello} {de ningún modo/de ninguna manera/en modo alguno} menoscaba el valor de su trabajo.', '{Eso/Esto/Ello} no {resta/quita} {en absoluto/ningún} valor a su trabajo.'), explanation: 'menoscabar = schmälern, beeinträchtigen.' },
      { id: 'l-c1u8b-10', type: 'gap', text: 'Aceptó la propuesta a ___ (widerwillig).', answers: [['regañadientes']], explanation: 'a regañadientes = widerwillig, zähneknirschend.' },
      { id: 'l-c1u8b-11', type: 'choice', prompt: '„Ahora bien, …“ leitet ein …', options: ['einen Einwand / eine Einschränkung', 'ein Beispiel', 'eine Aufzählung', 'eine Wiederholung'], answer: 0, explanation: 'ahora bien = allerdings, jedoch.' },
      { id: 'l-c1u8b-12', type: 'order', prompt: 'Das heißt nicht, dass du unrecht hast.', words: ['Eso', 'no', 'significa', 'que', 'no', 'tengas', 'razón'], explanation: 'no significa que + Subjuntivo.' },
      { id: 'l-c1u8b-13', type: 'translate', direction: 'de-es', prompt: 'Offensichtlich hat niemand den Bericht gelesen.', answers: v('{A todas luces/Evidentemente/Obviamente/Está claro que/Es evidente que} nadie {ha leído/leyó} el informe.'), explanation: 'a todas luces = offensichtlich (gehoben).' },
      { id: 'l-c1u8b-14', type: 'listen', mode: 'choice', speak: 'Es cierto que el plan tiene ventajas; ahora bien, sus costes son tan elevados que, a mi juicio, no compensa.', question: '¿Qué opina la persona del plan?', options: ['Que no merece la pena porque es demasiado caro', 'Que es perfecto', 'Que es barato pero inútil'], answer: 0, explanation: 'no compensa = es lohnt sich nicht; a mi juicio = meiner Meinung nach.' },
      { id: 'l-c1u8b-15', type: 'listen', mode: 'dictation', speak: 'En definitiva, no se trata de quién tiene razón, sino de encontrar una solución.', answers: ['En definitiva, no se trata de quién tiene razón, sino de encontrar una solución.'], explanation: 'no se trata de … sino de … = es geht nicht um …, sondern um …' },
      { id: 'l-c1u8b-16', type: 'translate', direction: 'de-es', prompt: 'Im Gegensatz zu dir glaube ich, dass es nicht so einfach ist.', answers: v('{A diferencia de ti/Al contrario que tú/Al contrario de ti}, {creo/pienso/yo creo/yo pienso} que no es tan {fácil/sencillo}.'), explanation: 'a diferencia de / al contrario que = im Gegensatz zu.' },
    ],
  },
];
