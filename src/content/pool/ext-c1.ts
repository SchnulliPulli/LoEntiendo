import type { ChoiceEx, Exercise, GapEx, MatchEx, OrderEx, TranslateEx } from '../../types';

/* ---------- Hilfsfunktionen ---------- */
const nn = (n: number) => String(n).padStart(2, '0');
/** Erzeugt Kurzschreibweisen, deren IDs dem Muster p-<lektionsid>-<nn> folgen. */
function topic(t: string) {
  const id = (n: number) => `p-${t}-${nn(n)}`;
  return {
    ch: (n: number, prompt: string, options: string[], answer: number, explanation?: string): ChoiceEx => ({ id: id(n), type: 'choice', prompt, options, answer, explanation }),
    gp: (n: number, text: string, answers: string[][], explanation?: string, hint?: string): GapEx => ({ id: id(n), type: 'gap', text, answers, explanation, hint }),
    tr: (n: number, prompt: string, answers: string[], explanation?: string, direction: 'de-es' | 'es-de' = 'de-es'): TranslateEx => ({ id: id(n), type: 'translate', direction, prompt, answers, explanation }),
    od: (n: number, prompt: string, words: string[], explanation?: string): OrderEx => ({ id: id(n), type: 'order', prompt, words, explanation }),
    mt: (n: number, prompt: string, pairs: [string, string][], explanation?: string): MatchEx => ({ id: id(n), type: 'match', prompt, pairs, explanation }),
  };
}
/** Varianten-Helfer: „{a/b/c}“ wird zu allen Kombinationen aufgefächert. */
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

/* ---------- c1-u6-propuestas ---------- */
const pro = topic('c1-u6-propuestas');
const PROPUESTAS: Exercise[] = [
  pro.ch(1, '„solventar un problema“ bedeutet …', ['ein Problem verursachen', 'ein Problem lösen', 'ein Problem verschweigen', 'ein Problem vergrößern'], 1, 'solventar = lösen, bereinigen (gehoben, auch: eine Schuld begleichen).'),
  pro.ch(2, 'Nominalisiere: „Es necesario que se revise el presupuesto.“', ['Es necesario la revisión del presupuesto.', 'Es necesaria la revisión del presupuesto.', 'Es necesaria revisar el presupuesto.', 'Es necesario el revisando del presupuesto.'], 1, 'Nominalstil: revisar → la revisión; das Adjektiv richtet sich nach dem Nomen (necesaria).'),
  pro.ch(3, 'Welches Verb passt? „Antes de decidir, conviene ___ los pros y los contras.“', ['subsanar', 'recabar', 'sopesar', 'agilizar'], 2, 'sopesar = abwägen (wörtlich: in der Hand wiegen).'),
  pro.ch(4, 'Welche Schlussformel passt in einen formellen Geschäftsbrief?', ['Venga, un abrazo y hablamos.', 'Sin otro particular, le saluda atentamente,', 'Besos y hasta pronto.', 'Bueno, ya me dices algo.'], 1, '„Sin otro particular“ = ohne weiteres Anliegen; „le saluda atentamente“ = mit freundlichen Grüßen.'),
  pro.gp(5, 'La dirección ha decidido ___ (verschieben) el lanzamiento hasta el próximo trimestre.', [['aplazar', 'posponer', 'postergar']], 'aplazar / posponer / postergar = verschieben, vertagen.'),
  pro.gp(6, 'Le ___ (rogar, yo) que ___ (tener, usted) en cuenta nuestra propuesta.', [['ruego'], ['tenga']], 'rogar (o → ue) que + Subjuntivo: formelle Bitte. tener en cuenta = berücksichtigen.'),
  pro.gp(7, 'La ___ (implantar → Substantiv) del teletrabajo ha reducido notablemente los costes.', [['implantación']], 'Nominalisierung auf -ción: implantar → la implantación (die Einführung).'),
  pro.gp(8, 'Es imprescindible que el equipo ___ (priorizar) las tareas y ___ (optimizar) los recursos.', [['priorice'], ['optimice']], 'es imprescindible que + Subjuntivo; Verben auf -zar/-car ändern die Schreibung: priorice, optimice.'),
  pro.tr(9, 'Wir schlagen vor, die Arbeitszeiten flexibler zu gestalten.', v(
    'Proponemos {flexibilizar/hacer más flexibles} los horarios {de trabajo/laborales}.',
    'Proponemos {flexibilizar/hacer más flexible} el horario {de trabajo/laboral}.',
    'Proponemos que se flexibilicen los horarios {de trabajo/laborales}.',
    'Proponemos que se flexibilice el horario {de trabajo/laboral}.',
  ), 'proponer + Infinitiv oder proponer que + Subjuntivo; flexibilizar = flexibler gestalten.'),
  pro.tr(10, 'Die Umsetzung des Plans erfordert die Unterstützung der Geschäftsleitung.', v(
    '{La implementación/La implantación/La puesta en marcha/La ejecución} del plan {requiere/exige/precisa} {el apoyo/el respaldo} de {la dirección/la gerencia}.',
  ), 'Nominalstil: la puesta en marcha / la implementación = die Umsetzung; el respaldo = die Rückendeckung.'),
  pro.od(11, 'Wir bitten um Ihre Zustimmung zu dem beigefügten Vorschlag.', ['Solicitamos', 'su', 'aprobación', 'de', 'la', 'propuesta', 'adjunta'], 'solicitar = erbitten (formell); adjunto/-a = beigefügt, angeglichen an la propuesta.'),
  pro.mt(12, 'Ordne Verb und Bedeutung zu.', [['acometer', 'in Angriff nehmen'], ['respaldar', 'unterstützen'], ['rentabilizar', 'rentabel machen'], ['consensuar', 'gemeinsam vereinbaren'], ['reforzar', 'verstärken']], 'Typische Verben des gehobenen Berufsregisters.'),
];

/* ---------- c1-u6b-negociar ---------- */
const neg = topic('c1-u6b-negociar');
const NEGOCIAR: Exercise[] = [
  neg.ch(1, '„regatear“ bedeutet …', ['nachgeben', 'kündigen', 'feilschen', 'unterschreiben'], 2, 'regatear = feilschen, handeln (um den Preis).'),
  neg.ch(2, '„Aceptaremos el pedido con tal de que lo ___ por adelantado.“', ['pagan', 'paguen', 'pagarán', 'pagaron'], 1, 'con tal de que (= sofern, wenn nur) verlangt den Subjuntivo.'),
  neg.ch(3, '„___ aceptar ustedes nuestras condiciones, firmaríamos mañana mismo.“ (= Falls Sie … akzeptieren würden)', ['Por', 'Al', 'De', 'Con tal'], 2, 'de + Infinitiv kann einen Bedingungssatz ersetzen: de aceptar = si aceptaran.'),
  neg.ch(4, 'Welche Konjunktion steht mit dem Indikativ?', ['excepto si', 'a condición de que', 'en el supuesto de que', 'con tal de que'], 0, 'excepto si / salvo si verhalten sich wie si: Indikativ (excepto si llueve). Die anderen verlangen den Subjuntivo.'),
  neg.gp(5, 'Bajaremos el precio a condición de que ___ (aumentar, ustedes) el volumen del pedido.', [['aumenten']], 'a condición de que + Subjuntivo = unter der Bedingung, dass …'),
  neg.gp(6, 'En el supuesto de que la mercancía ___ (llegar) dañada, el proveedor la ___ (sustituir – Futur).', [['llegue'], ['sustituirá']], 'en el supuesto de que (= für den Fall, dass) + Subjuntivo; Hauptsatz im Futur.'),
  neg.gp(7, 'De no ___ (sein) por su intervención, no habríamos cerrado el trato.', [['ser', 'haber sido']], 'de no ser por … / de no haber sido por … = wenn … nicht gewesen wäre.'),
  neg.gp(8, 'Si nos ___ (avisar, ustedes – Subj. Plusquamperfekt) antes, habríamos ajustado la oferta.', [['hubieran avisado', 'hubiesen avisado']], 'Irreale Bedingung der Vergangenheit: si + Subj. Plusquamperfekt, Hauptsatz im Condicional compuesto.'),
  neg.tr(9, 'Wir sind bereit nachzugeben, sofern Sie bar bezahlen.', v(
    'Estamos dispuestos a {ceder/hacer concesiones}, {siempre que/siempre y cuando/con tal de que/a condición de que} {paguen/nos paguen} {en efectivo/al contado}.',
  ), 'estar dispuesto a = bereit sein zu; Bedingungskonjunktionen + Subjuntivo.'),
  neg.tr(10, 'De lo contrario, tendremos que buscar otro proveedor.', v(
    '{Andernfalls/Anderenfalls/Ansonsten/Sonst} müssen wir (uns) einen anderen {Lieferanten/Anbieter/Zulieferer} suchen.',
    '{Andernfalls/Anderenfalls/Ansonsten/Sonst} werden wir (uns) einen anderen {Lieferanten/Anbieter/Zulieferer} suchen müssen.',
  ), 'de lo contrario = andernfalls, sonst.', 'es-de'),
  neg.od(11, 'Falls ein Problem auftritt, zögern Sie nicht, uns anzurufen.', ['En', 'caso', 'de', 'que', 'surja', 'algún', 'problema', 'no', 'duden', 'en', 'llamarnos'], 'en caso de que + Subjuntivo; no dudar en + Infinitiv = nicht zögern, zu …'),
  neg.mt(12, 'Ordne zu.', [['por consiguiente', 'folglich'], ['en cualquier caso', 'auf jeden Fall'], ['el margen de beneficio', 'die Gewinnspanne'], ['la penalización', 'die Vertragsstrafe'], ['el pedido', 'die Bestellung']], 'Diskursmarker und Wirtschaftswortschatz für Verhandlungen.'),
];

/* ---------- c1-u7-emociones ---------- */
const emo = topic('c1-u7-emociones');
const EMOCIONES: Exercise[] = [
  emo.ch(1, '„Me da vergüenza ajena.“ bedeutet …', ['Ich bin eifersüchtig.', 'Ich fühle mich fremd.', 'Ich bin stolz auf ihn.', 'Ich schäme mich fremd.'], 3, 'la vergüenza ajena = Fremdscham.'),
  emo.ch(2, '„Me da rabia que siempre ___ tarde.“', ['llegue', 'llega', 'llegará', 'llegaba'], 0, 'dar rabia que (= wütend machen) ist ein Gefühlsausdruck → Subjuntivo.'),
  emo.ch(3, '„El hecho de que no te ___ llamado no significa que no le importes.“', ['ha', 'había', 'haya', 'habría'], 2, 'el hecho de que steht meist mit Subjuntivo, wenn die Tatsache bewertet oder kommentiert wird.'),
  emo.ch(4, '„No te imaginas ___ que me alegré de verte.“', ['lo cual', 'lo mucho', 'lo que mucho', 'cuanto lo'], 1, 'lo mucho que + Verb = wie sehr; lo neutro verstärkt die Intensität.'),
  emo.gp(5, 'Me hace mucha ilusión que ___ (venir, vosotros) a mi graduación.', [['vengáis']], 'hacer ilusión que + Subjuntivo = sich darauf freuen, dass …'),
  emo.gp(6, 'Me sorprendió ___ bien que ___ (reaccionar, ella – Indefinido) ante la noticia.', [['lo'], ['reaccionó']], 'lo + Adverb + que = wie (gut) …; nach lo … que steht der Indikativ.'),
  emo.gp(7, 'Temo que mis padres se ___ (llevar) una decepción cuando se enteren.', [['lleven']], 'temer que + Subjuntivo; llevarse una decepción = enttäuscht werden.'),
  emo.gp(8, 'Estoy ___ (es satt haben) de que nadie me ___ (escuchar).', [['harto', 'harta'], ['escuche']], 'estar harto/-a de que + Subjuntivo = es satthaben, dass …'),
  emo.tr(9, 'Es tut mir leid, dass du dich so allein fühlst.', v(
    '{Siento/Lamento/Me da pena/Me da lástima/Me apena/Me sabe mal} que te sientas tan {solo/sola}.',
  ), 'Gefühlsausdruck + que + Subjuntivo (te sientas).'),
  emo.tr(10, 'Wir wussten nicht, wie traurig er war.', v(
    'No {sabíamos/nos imaginábamos} lo triste que {estaba/se sentía}.',
    'No sabíamos {qué/cuán} triste {estaba/se sentía}.',
  ), 'lo + Adjektiv + que = wie (sehr) …'),
  emo.od(11, 'Es ärgert mich, dass er sich nie entschuldigt.', ['Me', 'fastidia', 'que', 'nunca', 'pida', 'perdón'], 'fastidiar que + Subjuntivo; pedir perdón = sich entschuldigen.'),
  emo.mt(12, 'Ordne Gefühl und Bedeutung zu.', [['la vergüenza', 'die Scham'], ['la envidia', 'der Neid'], ['el desasosiego', 'die innere Unruhe'], ['el orgullo', 'der Stolz'], ['la angustia', 'die Beklemmung']], 'Nuancierter Gefühlswortschatz.'),
];

/* ---------- c1-u7b-conflictos ---------- */
const con = topic('c1-u7b-conflictos');
const CONFLICTOS: Exercise[] = [
  con.ch(1, '„dar el brazo a torcer“ bedeutet …', ['sich durchsetzen', 'nachgeben', 'jemanden verletzen', 'handgreiflich werden'], 1, 'dar el brazo a torcer = nachgeben, klein beigeben (meist verneint: no da su brazo a torcer).'),
  con.ch(2, '„Me habla como si yo ___ la culpa de todo.“', ['tengo', 'tenga', 'tuviera', 'tendré'], 2, 'como si + Subjuntivo Imperfecto (oder Plusquamperfekt) = als ob.'),
  con.ch(3, '„___ yo sepa, nadie le ha pedido explicaciones.“', ['Que', 'Lo que', 'Como', 'Según que'], 0, 'que yo sepa = soweit ich weiß (feste Wendung mit Subjuntivo).'),
  con.ch(4, 'Welcher Marker verstärkt ein Argument? „No me apetece verlo; ___, ni siquiera sé si quiero volver a hablarle.“', ['en cambio', 'sin embargo', 'por cierto', 'es más'], 3, 'es más = mehr noch, ja sogar – steigert das vorherige Argument.'),
  con.gp(5, 'Digas lo que ___ (decir, tú), no pienso cambiar de opinión.', [['digas']], 'Reduplikation: digas lo que digas = egal, was du sagst.'),
  con.gp(6, 'Deberíamos sentarnos a hablar para limar ___ (Unstimmigkeiten).', [['asperezas']], 'limar asperezas = Unstimmigkeiten ausräumen (wörtlich: Rauheiten abfeilen).'),
  con.gp(7, 'Todo fue un ___ (Missverständnis); ___ (anders gesagt), nadie quiso ofenderte.', [['malentendido'], ['dicho de otro modo', 'dicho de otra manera', 'en otras palabras', 'es decir', 'o sea']], 'el malentendido = das Missverständnis; dicho de otro modo / en otras palabras = anders gesagt.'),
  con.gp(8, 'Quizás ___ (exagerar, yo – Subj. Perfekt) un poco, pero me sentí ignorada.', [['haya exagerado']], 'quizás / tal vez + Subjuntivo betont den Zweifel; mit Indikativ klingt es sicherer.'),
  con.tr(9, 'Er hegt keinen Groll gegen seine Schwester.', v(
    'No {le guarda/guarda/le tiene} rencor a su hermana.',
    'No {siente/guarda} rencor hacia su hermana.',
  ), 'guardar / tener rencor a alguien = jemandem grollen.'),
  con.tr(10, 'Wir sollten diese Diskussion ein für alle Mal beenden.', v(
    '{Deberíamos/Tendríamos que} {zanjar/poner fin a/acabar con/terminar} {esta/esa} discusión de una vez {por todas/para siempre}.',
  ), 'zanjar una discusión = einen Streit beilegen, beenden; de una vez por todas = ein für alle Mal.'),
  con.od(11, 'Sie tut so, als ob nichts passiert wäre.', ['Hace', 'como', 'si', 'no', 'hubiera', 'pasado', 'nada'], 'hacer como si + Subj. Plusquamperfekt = so tun, als ob … gewesen wäre.'),
  con.mt(12, 'Ordne zu.', [['sacar de quicio', 'auf die Palme bringen'], ['mediar', 'vermitteln'], ['reconciliarse', 'sich versöhnen'], ['la tirantez', 'die Spannung'], ['pelearse', 'sich streiten']], 'Wortschatz rund um Streit und Versöhnung.'),
];

/* ---------- c1-u8-resenas ---------- */
const res = topic('c1-u8-resenas');
const RESENAS: Exercise[] = [
  res.ch(1, '„una película soporífera“ ist …', ['ein spannender Film', 'ein umstrittener Film', 'ein einschläfernder Film', 'ein preisgekrönter Film'], 2, 'soporífero = einschläfernd, sterbenslangweilig.'),
  res.ch(2, '„El protagonista se enamora de su vecina, ___ desencadena una serie de malentendidos.“', ['la cual', 'lo cual', 'el cual', 'cuyo'], 1, 'lo cual / lo que bezieht sich auf den ganzen vorherigen Satz, nicht auf ein einzelnes Nomen.'),
  res.ch(3, '„Los actores, ___ interpretaciones son magistrales, salvan la película.“', ['cuyos', 'cuya', 'cuyas', 'de quienes'], 2, 'cuyo richtet sich nach dem Besitz (las interpretaciones → cuyas).'),
  res.ch(4, '„___ leído la novela, la adaptación me decepcionó.“ (= Da ich den Roman gelesen hatte)', ['Habiendo', 'Habido', 'Haber', 'Habiendo sido'], 0, 'Gerundio compuesto (habiendo + Partizip): vorzeitige Handlung, oft mit kausaler Bedeutung.'),
  res.gp(5, 'Los críticos, con ___ (mit denen – Personen) hablé después del estreno, coincidían en que el desenlace era flojo.', [['quienes', 'los que', 'los cuales']], 'Nach Präposition für Personen: quienes / los que / los cuales.'),
  res.gp(6, 'La trama es ___ (rasant, fesselnd) y el ___ (Ausgang, Schluss) resulta del todo inesperado.', [['trepidante', 'apasionante', 'absorbente', 'emocionante'], ['desenlace', 'final']], 'trepidante = rasant; el desenlace = die Auflösung, der Ausgang einer Handlung.'),
  res.gp(7, 'Es un ensayo ___ (nichtssagend): no aporta nada nuevo.', [['anodino', 'insulso', 'insustancial']], 'anodino = nichtssagend, belanglos.'),
  res.gp(8, 'La obra, ___ (basieren → Partizip) en hechos reales, retrata la posguerra con crudeza.', [['basada', 'inspirada']], 'Partizip als Einschub, angeglichen an la obra: basada en = basierend auf.'),
  res.tr(9, 'Das Buch, auf dem die Serie basiert, ist viel besser.', v(
    'El libro en {el que/el cual/que} se basa la serie es mucho mejor.',
    'El libro en {el que/el cual} está basada la serie es mucho mejor.',
  ), 'Präposition + el que / el cual: basarse en algo → el libro en el que se basa …'),
  res.tr(10, 'Die Besetzung ist hervorragend, aber das Drehbuch ist ungleichmäßig.', v(
    '{El reparto/El elenco} es {excelente/magnífico/extraordinario/magistral/espléndido}, pero el {guion/guión} es {desigual/irregular}.',
  ), 'el reparto / el elenco = die Besetzung; desigual = ungleichmäßig, mit Höhen und Tiefen.'),
  res.od(11, 'Ich habe die Rezension gelesen, laut der der Film ein Meisterwerk ist.', ['He', 'leído', 'la', 'reseña', 'según', 'la', 'cual', 'la', 'película', 'es', 'una', 'obra', 'maestra'], 'según la cual = laut der, der zufolge; nach mehrsilbigen Präpositionen steht meist el/la cual.'),
  res.mt(12, 'Ordne zu.', [['verosímil', 'glaubwürdig'], ['sobrecogedor', 'ergreifend'], ['pretencioso', 'prätentiös'], ['la banda sonora', 'der Soundtrack'], ['la puesta en escena', 'die Inszenierung']], 'Bewertender Wortschatz für Rezensionen.'),
];

/* ---------- c1-u8b-matizar ---------- */
const mat = topic('c1-u8b-matizar');
const MATIZAR: Exercise[] = [
  mat.ch(1, '„rebatir un argumento“ bedeutet …', ['ein Argument wiederholen', 'ein Argument widerlegen', 'ein Argument übernehmen', 'ein Argument abschwächen'], 1, 'rebatir = widerlegen, entkräften.'),
  mat.ch(2, '„Por muy convincente que ___, no me fío de sus datos.“', ['parece', 'pareció', 'parecerá', 'parezca'], 3, 'por muy + Adjektiv + que + Subjuntivo = so … auch immer.'),
  mat.ch(3, '„No pienso disculparme, ___ me lo pidan de rodillas.“ (= und wenn sie mich auf Knien darum bitten)', ['así', 'si bien', 'ya que', 'puesto que'], 0, 'así + Subjuntivo = selbst wenn (gehoben, nachdrücklich).'),
  mat.ch(4, 'Welcher Ausdruck fasst eine Diskussion zusammen?', ['Pese a ello', 'Por si acaso', 'En resumidas cuentas', 'Por cierto'], 2, 'en resumidas cuentas = kurz und gut, alles in allem.'),
  mat.gp(5, 'Pese a que el estudio ___ (presentar) algunas lagunas, sus conclusiones son válidas.', [['presenta', 'presente']], 'pese a que / a pesar de que + Indikativ (Tatsache) oder Subjuntivo (bekannt bzw. unwichtig) – beides ist möglich.'),
  mat.gp(6, 'Quisiera ___ (präzisieren) mi postura: no ___ (ablehnen, yo) la idea, solo su planteamiento.', [['matizar', 'puntualizar', 'precisar'], ['rechazo']], 'matizar / puntualizar = präzisieren, nuancieren.'),
  mat.gp(7, 'Aun cuando ___ (tener, tú) razón, deberías decirlo con más tacto.', [['tengas', 'tuvieras', 'tuvieses']], 'aun cuando + Subjuntivo = selbst wenn (gehoben).'),
  mat.gp(8, 'Con ___ que ___ (trabajar, él), y aún no le han subido el sueldo.', [['lo'], ['trabaja']], 'con lo que + Indikativ = obwohl er doch so viel …; konzessiv mit Vorwurf oder Erstaunen.'),
  mat.tr(9, 'Ich bin anderer Meinung, auch wenn ich deine Argumente respektiere.', v(
    '{Discrepo/No estoy de acuerdo/Pienso de otra manera/Pienso de otro modo/Opino distinto/Tengo otra opinión}, {aunque/si bien} respeto tus argumentos.',
  ), 'discrepar = anderer Meinung sein; aunque / si bien + Indikativ bei einer Tatsache.'),
  mat.tr(10, 'Trotzdem muss man betonen, dass die Ergebnisse vorläufig sind.', v(
    '{Aun así/Con todo/No obstante/Sin embargo/De todos modos/Pese a ello/A pesar de ello}, {hay que/cabe/conviene} {recalcar/subrayar/destacar/señalar/insistir en} que los resultados son {provisionales/preliminares}.',
  ), 'con todo / aun así = dennoch; recalcar = betonen; cabe + Infinitiv = man muss / sollte.'),
  mat.od(11, 'Wie dem auch sei, wir müssen eine Entscheidung treffen.', ['Sea', 'como', 'sea', 'tenemos', 'que', 'tomar', 'una', 'decisión'], 'sea como sea = wie dem auch sei (Reduplikation mit Subjuntivo).'),
  mat.mt(12, 'Ordne zu.', [['mal que le pese', 'ob es ihm passt oder nicht'], ['objetar', 'einwenden'], ['con todo', 'dennoch'], ['en suma', 'kurzum'], ['a mi entender', 'meines Erachtens']], 'Konzessive Wendungen und Marker zum Abwägen.'),
];

/** Zusatz-Aufgaben für die Erweiterungs-Einheiten (src/content/ext/c1.ts); Schlüssel = Lektions-ID */
export const POOL_EXT_C1: Record<string, Exercise[]> = {
  'c1-u6-propuestas': PROPUESTAS,
  'c1-u6b-negociar': NEGOCIAR,
  'c1-u7-emociones': EMOCIONES,
  'c1-u7b-conflictos': CONFLICTOS,
  'c1-u8-resenas': RESENAS,
  'c1-u8b-matizar': MATIZAR,
};
