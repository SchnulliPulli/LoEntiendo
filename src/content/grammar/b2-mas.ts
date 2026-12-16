import type { GrammarTopic } from '../../types';
import { ch, gap, mt, ord, tr } from './a2-helpers';

export const seAccidental: GrammarTopic = {
  id: 'b2-se-accidental', level: 'B2', title: 'Se accidental: „Mir ist … passiert“',
  summary: 'se + indirektes Objektpronomen + Verb: Etwas passiert dir „unabsichtlich“ – se me olvidó, se le cayó, se nos rompió. Das Ding ist grammatisch das Subjekt.',
  related: ['a1-pronombres-objeto', 'b2-pasiva', 'a1-reflexivos'],
  sections: [
    {
      heading: 'Bauplan',
      body: '**se + me/te/le/nos/os/les + Verb (3. Person) + Sache**\n- Das **Verb richtet sich nach der Sache**, nicht nach der Person: *Se me cayó **el vaso**.* · *Se me cayeron **las llaves**.*\n- Die Person steht im indirekten Objekt (me, te, le …). Zur Verdeutlichung: *A Pedro se le olvidó la cita.*\n- Wirkung: Es klingt wie „ist mir passiert“ – man schiebt die Schuld ein bisschen von sich weg.',
      table: { head: ['Absichtlich', 'Unabsichtlich (se accidental)'], rows: [['Olvidé las llaves.', 'Se me olvidaron las llaves.'], ['Rompí el plato.', 'Se me rompió el plato.'], ['Perdiste el móvil.', 'Se te perdió el móvil.'], ['Dejamos la puerta abierta.', 'Se nos quedó la puerta abierta.']] },
    },
    {
      heading: 'Typische Verben',
      body: '- **olvidarse** (vergessen) · **caerse** (herunterfallen) · **romperse** (kaputtgehen)\n- **perderse** (verloren gehen) · **acabarse** (ausgehen, alle werden) · **quemarse** (anbrennen)\n- **ocurrirse** (einfallen): *Se me ocurre una idea.* · **escaparse** (entwischen): *Se le escapó el perro / una sonrisa.*\n- **pasarse** (vergessen, übersehen; „verpassen“): *Se me pasó la fecha.* · **estropearse** (kaputtgehen)',
      examples: [
        { es: 'Se nos acabó la leche.', de: 'Uns ist die Milch ausgegangen.' },
        { es: '¿Se te ha ocurrido algo?', de: 'Ist dir etwas eingefallen?' },
        { es: 'A mi hermano se le perdieron los papeles.', de: 'Meinem Bruder sind die Unterlagen verloren gegangen.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-sa-1', 'Ayer ___ (olvidarse, a mí) el paraguas en el bar.', [['se me olvidó']], 'Sache: el paraguas → 3. Sg.'),
    gap('g-b2-sa-2', 'A Lucía ___ (caerse) las gafas al suelo.', [['se le cayeron']], 'las gafas → Plural'),
    gap('g-b2-sa-3', 'Perdona, ___ (romperse, a mí) tu taza favorita.', [['se me rompió', 'se me ha roto']]),
    gap('g-b2-sa-4', 'Nos quedamos sin cenar porque ___ (acabarse, a nosotros) el gas.', [['se nos acabó']]),
    ch('g-b2-sa-5', '¿Qué frase suena a accidente?', ['Rompí la ventana.', 'Se me rompió la ventana.', 'Me rompí la ventana.', 'La ventana rompió.'], 1),
    ch('g-b2-sa-6', 'Se ___ olvidaron las entradas (a vosotros).', ['os', 'les', 'nos', 'te'], 0),
    ch('g-b2-sa-7', 'A los niños se les ___ el perro.', ['escaparon', 'escapó', 'escaparan', 'escapamos'], 1, 'el perro ist das Subjekt → Singular'),
    tr('g-b2-sa-8', 'Mir ist eine gute Idee eingefallen.', ['Se me ha ocurrido una buena idea', 'Se me ocurrió una buena idea']),
    tr('g-b2-sa-9', 'Se le pasó el cumpleaños de su madre.', ['Er hat den Geburtstag seiner Mutter vergessen', 'Sie hat den Geburtstag ihrer Mutter vergessen', 'Er hat den Geburtstag seiner Mutter verpasst', 'Sie hat den Geburtstag ihrer Mutter verpasst'], 'es-de'),
    ord('g-b2-sa-10', 'Uns ist das Auto kaputtgegangen.', ['Se', 'nos', 'estropeó', 'el', 'coche']),
    mt('g-b2-sa-11', 'Verbinde.', [['se me cayó', 'mir ist heruntergefallen'], ['se me ocurrió', 'mir ist eingefallen'], ['se me acabó', 'mir ist ausgegangen'], ['se me perdió', 'mir ist verloren gegangen']]),
  ],
};

export const causales: GrammarTopic = {
  id: 'b2-causales-consecutivas', level: 'B2', title: 'Grund und Folge: ya que, como, de modo que, tan … que',
  summary: 'Gründe (porque, como, ya que, puesto que, dado que) und Folgen (así que, por lo tanto, de modo que, tan … que) – mit Position, Register und Modus.',
  related: ['b1-conectores', 'b2-conectores', 'b2-subjuntivo-subordinadas'],
  sections: [
    {
      heading: 'Grund (causales)',
      body: '- **porque**: neutral, steht meist **nach** dem Hauptsatz: *No vine porque estaba enfermo.*\n- **como**: steht **am Satzanfang**: *Como estaba enfermo, no vine.* (nie „Porque estaba enfermo, no vine“ als neutrale Variante)\n- **ya que / puesto que / dado que**: bekannter Grund, gehobener; vorne oder hinten.\n- **debido a (que) / a causa de**: eher schriftlich: *debido a la lluvia*.\n- **no porque + Subjuntivo**: Grund wird verneint: *Lo hago no porque me guste, sino porque es necesario.*',
    },
    {
      heading: 'Folge (consecutivas)',
      body: '- **así que / por eso / por lo tanto / por consiguiente** + Indikativ: *Llovía, así que nos quedamos en casa.*\n- **de modo que / de manera que**: + Indikativ = Folge; + **Subjuntivo = Zweck**: *Habla despacio, de modo que lo entiendan todos.*\n- **tan + Adj./Adv. + que** · **tanto/-a/-os/-as + Nomen + que** · **Verb + tanto que**: *Estaba tan cansada que se durmió en el sofá.*\n- Verneinter Hauptsatz → oft Subjuntivo: *No es tan difícil que no puedas hacerlo.*',
      examples: [
        { es: 'Como no había mesas libres, nos fuimos a otro sitio.', de: 'Da keine Tische frei waren, gingen wir woanders hin.' },
        { es: 'Ya que estás aquí, ayúdame con esto.', de: 'Wo du schon mal hier bist, hilf mir dabei.' },
        { es: 'Había tanta gente que no pudimos entrar.', de: 'Es waren so viele Leute da, dass wir nicht hineinkamen.' },
      ],
    },
  ],
  exercises: [
    ch('g-b2-cc-1', '___ no tenía dinero, no fui al concierto.', ['Porque', 'Como', 'Así que', 'Por eso'], 1, 'Am Satzanfang: como'),
    ch('g-b2-cc-2', 'Estaba lloviendo, ___ cogimos un taxi.', ['porque', 'como', 'así que', 'ya que'], 2),
    ch('g-b2-cc-3', 'Explícalo bien, de modo que todos lo ___.', ['entienden', 'entiendan', 'entenderán', 'entendían'], 1, 'Zweck → Subjuntivo'),
    ch('g-b2-cc-4', 'Lo explicó muy bien, de modo que todos lo ___.', ['entendieron', 'entendieran', 'entiendan', 'entender'], 0, 'Folge → Indikativ'),
    gap('g-b2-cc-5', 'La película era ___ aburrida ___ me dormí.', [['tan'], ['que']]),
    gap('g-b2-cc-6', 'Había ___ (so viel) tráfico que llegamos tarde.', [['tanto']]),
    gap('g-b2-cc-7', 'Estudio español no porque ___ (ser) obligatorio, sino porque me encanta.', [['sea']], 'no porque + Subj.'),
    ch('g-b2-cc-8', 'Welche Verbindung ist am formellsten?', ['porque', 'como', 'dado que', 'así que'], 2),
    tr('g-b2-cc-9', 'Da du schon mal hier bist, können wir anfangen.', ['Ya que estás aquí, podemos empezar', 'Como estás aquí, podemos empezar', 'Puesto que estás aquí, podemos empezar']),
    tr('g-b2-cc-10', 'Er hat so viel gearbeitet, dass er krank geworden ist.', ['Ha trabajado tanto que se ha puesto enfermo', 'Trabajó tanto que se puso enfermo', 'Ha trabajado tanto que se ha enfermado', 'Trabajó tanto que se enfermó']),
    mt('g-b2-cc-11', 'Grund oder Folge?', [['puesto que', 'Grund'], ['por consiguiente', 'Folge'], ['debido a que', 'Grund'], ['de manera que (+ Ind.)', 'Folge']]),
  ],
};

export const estiloIndAv: GrammarTopic = {
  id: 'b2-estilo-indirecto-avanzado', level: 'B2', title: 'Indirekte Rede in der Vergangenheit: Zeitverschiebung',
  summary: 'Dijo que …: Präsens wird Imperfecto, Futur wird Konditional, Indefinido wird Pluscuamperfecto, Imperativ und Subjuntivo presente werden Subjuntivo imperfecto – plus Orts- und Zeitangaben anpassen.',
  related: ['b1-estilo-indirecto', 'b2-subjuntivo-imperfecto', 'b1-pluscuamperfecto'],
  sections: [
    {
      heading: 'Zeitverschiebung',
      body: 'Steht das Einleitungsverb in der Vergangenheit (*dijo, explicó, comentó, me pidió*), rücken die Zeiten „eine Stufe zurück“. Ist die Aussage noch aktuell, darf man auch die Originalzeit behalten: *Dijo que **está** cansado* (er ist es immer noch).',
      table: { head: ['Direkt', 'Indirekt (dijo que …)'], rows: [['«Estoy cansado.»', 'estaba cansado'], ['«He terminado.»', 'había terminado'], ['«Terminé ayer.»', 'había terminado / terminó el día anterior'], ['«Lo haré.»', 'lo haría'], ['«Habré acabado.»', 'habría acabado'], ['«Ven.» (Imperativ)', 'que fuera (me pidió que fuera)'], ['«Quiero que vengas.»', 'quería que fuera']] },
    },
    {
      heading: 'Ort, Zeit und Personen anpassen',
      body: '- **hoy → aquel día · ayer → el día anterior · mañana → al día siguiente**\n- **ahora → entonces · aquí → allí · este → aquel/ese**\n- **venir → ir, traer → llevar** (je nach Standort)\n- Fragen: *«¿Dónde vives?» → Me preguntó **dónde vivía**.* · Ja/Nein-Fragen mit **si**: *Me preguntó **si** tenía tiempo.*',
      examples: [
        { es: '«Mañana vendré a verte.» → Me dijo que al día siguiente iría a verme.', de: 'Er sagte, er würde mich am nächsten Tag besuchen.' },
        { es: '«Cierra la puerta.» → Me pidió que cerrara la puerta.', de: 'Sie bat mich, die Tür zu schließen.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-ei-1', '«Tengo hambre.» → Dijo que ___ hambre.', [['tenía']]),
    gap('g-b2-ei-2', '«Lo haré mañana.» → Dijo que lo ___ al día siguiente.', [['haría']]),
    gap('g-b2-ei-3', '«He perdido el tren.» → Me contó que ___ el tren.', [['había perdido']]),
    gap('g-b2-ei-4', '«Llámame.» → Me pidió que lo ___.', [['llamara', 'llamase']]),
    gap('g-b2-ei-5', '«¿Vienes a la fiesta?» → Me preguntó ___ ___ a la fiesta.', [['si'], ['iba', 'venía']]),
    ch('g-b2-ei-6', '«Hoy estoy aquí.» → Dijo que aquel día ___ allí.', ['está', 'estaba', 'estuvo', 'estaría'], 1),
    ch('g-b2-ei-7', '«Quiero que me ayudes.» → Me dijo que quería que lo ___.', ['ayudo', 'ayude', 'ayudara', 'ayudaría'], 2),
    ch('g-b2-ei-8', '«Mañana» wird in der indirekten Rede (Vergangenheit) zu …', ['ayer', 'al día siguiente', 'el día anterior', 'hoy'], 1),
    tr('g-b2-ei-9', 'Sie fragte mich, wo ich arbeitete.', ['Me preguntó dónde trabajaba']),
    tr('g-b2-ei-10', 'Er sagte, er würde am nächsten Tag kommen.', ['Dijo que vendría al día siguiente', 'Dijo que iría al día siguiente']),
  ],
};

export const futProb: GrammarTopic = {
  id: 'b2-futuro-probabilidad', level: 'B2', title: 'Vermutungen: Futur und Konditional der Wahrscheinlichkeit',
  summary: 'Serán las diez = es ist wohl zehn. Habrá salido = er ist wohl gegangen. Estaría cansado = er war wohl müde. Die Zeit verschiebt sich um eine Stufe nach vorn.',
  related: ['b1-futuro-simple', 'b1-condicional', 'b2-futuro-perfecto'],
  sections: [
    {
      heading: 'Eine Zeitstufe „nach vorn“',
      body: 'Im Spanischen drückt man Vermutungen oft nur über die Verbform aus – ohne *quizás* oder *probablemente*.',
      table: { head: ['Gewissheit', 'Vermutung', 'Bedeutung'], rows: [['Son las diez.', 'Serán las diez.', 'Es ist wohl zehn.'], ['Ha salido.', 'Habrá salido.', 'Er ist wohl weggegangen.'], ['Estaba cansado. / Estuvo …', 'Estaría cansado.', 'Er war wohl müde.'], ['Había salido.', 'Habría salido.', 'Er war wohl schon weggegangen.']] },
    },
    {
      heading: 'Gebrauch',
      body: '- **Fragen ins Blaue**: *¿Dónde estará Ana?* (Wo mag Ana wohl sein?) · *¿Quién llamaría a estas horas?*\n- **Einräumen**: *Será muy listo, pero no sabe escuchar.* (Mag sein, dass er klug ist, aber …)\n- Achtung: *Serán las diez* ist **keine** Zukunft – der Kontext entscheidet.',
      examples: [
        { es: 'No contesta. Estará en el metro.', de: 'Er geht nicht ran. Er ist wohl in der U-Bahn.' },
        { es: 'Ayer no vino. Tendría mucho trabajo.', de: 'Gestern kam sie nicht. Sie hatte wohl viel Arbeit.' },
        { es: 'Las luces están apagadas: se habrán acostado ya.', de: 'Die Lichter sind aus: Sie sind wohl schon schlafen gegangen.' },
      ],
    },
  ],
  exercises: [
    gap('g-b2-pr-1', '–¿Qué hora es? –No sé, ___ (ser) las cinco.', [['serán']]),
    gap('g-b2-pr-2', 'Ana no ha llegado. ___ (perder, ella) el autobús.', [['habrá perdido']]),
    gap('g-b2-pr-3', 'Ayer Pablo no comió nada. ___ (estar) nervioso por el examen.', [['estaría']]),
    gap('g-b2-pr-4', 'Cuando llegamos, la tienda estaba cerrada. ___ (cerrar, ellos) antes por la fiesta.', [['habrían cerrado']]),
    ch('g-b2-pr-5', '¿Dónde ___ mis llaves? (Vermutung, jetzt)', ['están', 'estarán', 'estarían', 'estuvieron'], 1),
    ch('g-b2-pr-6', '„Er hatte wohl keine Zeit.“', ['No tendrá tiempo.', 'No tendría tiempo.', 'No tuvo tiempo.', 'No habrá tenido tiempo.'], 1),
    ch('g-b2-pr-7', '„Será muy rico, pero …“ bedeutet …', ['Er wird reich sein, aber …', 'Mag sein, dass er sehr reich ist, aber …', 'Er war reich, aber …', 'Wäre er reich …'], 1),
    tr('g-b2-pr-8', 'Er ist wohl krank.', ['Estará enfermo']),
    tr('g-b2-pr-9', '¿Quién habrá sido?', ['Wer ist das wohl gewesen?', 'Wer war das wohl?', 'Wer mag das gewesen sein?'], 'es-de'),
    mt('g-b2-pr-10', 'Gewissheit → Vermutung', [['Tiene 30 años.', 'Tendrá 30 años.'], ['Ha llovido.', 'Habrá llovido.'], ['Era tarde.', 'Sería tarde.'], ['Se había ido.', 'Se habría ido.']]),
  ],
};
