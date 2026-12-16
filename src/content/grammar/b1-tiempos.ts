import type { GrammarTopic } from '../../types';
import { ch, gap, mt, ord, tr } from './a2-helpers';

const P = ['yo', 'tú', 'él/ella/usted', 'nosotros/-as', 'vosotros/-as', 'ellos/ellas/ustedes'];

export const futuroSimple: GrammarTopic = {
  id: 'b1-futuro-simple', level: 'B1', title: 'Futuro simple: Vorhersagen und Vermutungen',
  summary: 'Bildung (Infinitiv + Endung), unregelmäßige Stämme und die drei Hauptfunktionen: Zukunft, Vermutung, Versprechen.',
  related: ['a2-futuro-perifrastico', 'b1-condicional'],
  sections: [
    {
      heading: 'Bildung',
      body: '**Infinitiv + é, ás, á, emos, éis, án** (alle Verbgruppen gleich). Zwölf wichtige Unregelmäßige haben einen veränderten Stamm: **tener → tendr-**, **venir → vendr-**, **salir → saldr-**, **poner → pondr-**, **poder → podr-**, **saber → sabr-**, **haber → habr-**, **querer → querr-**, **caber → cabr-**, **hacer → har-**, **decir → dir-**, **valer → valdr-**.',
      table: { head: ['', 'hablar', 'tener', 'hacer'], rows: P.map((p, i) => [p, ['hablaré', 'hablarás', 'hablará', 'hablaremos', 'hablaréis', 'hablarán'][i], ['tendré', 'tendrás', 'tendrá', 'tendremos', 'tendréis', 'tendrán'][i], ['haré', 'harás', 'hará', 'haremos', 'haréis', 'harán'][i]]) },
    },
    {
      heading: 'Funktionen',
      body: '1. **Vorhersage / Prognose** (v. a. schriftlich und für ferne Zukunft): *En 2050 los coches serán eléctricos.* Zeitangaben: *dentro de veinte años, en el futuro, algún día, el año que viene.*\n2. **Vermutung über die Gegenwart:** *—¿Dónde está Pedro? —Estará en casa.* (wird wohl) · *Tendrá unos cuarenta años.*\n3. **Versprechen, Entscheidung, Drohung:** *Te llamaré mañana.* · *Lo haré, no te preocupes.*\n4. Nach **si** (reale Bedingung) steht im Hauptsatz oft Futur: *Si llueve, nos quedaremos en casa.* (im si-Satz Präsens!)\n\nIm Alltag ersetzt oft **ir a + Infinitiv** oder das Präsens das Futur; das Futur klingt formeller oder drückt Vermutung aus.',
      examples: [
        { es: 'Dentro de treinta años viviremos con robots.', de: 'In dreißig Jahren werden wir mit Robotern leben.' },
        { es: 'No contesta; estará durmiendo.', de: 'Er geht nicht ran; er schläft wohl.' },
        { es: 'Si estudias, aprobarás.', de: 'Wenn du lernst, wirst du bestehen.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-fs-1', 'En el futuro la gente ___ (viajar) a Marte.', [['viajará']]),
    gap('g-b1-fs-2', 'Mañana ___ (tener, yo) más tiempo.', [['tendré']]),
    gap('g-b1-fs-3', 'Nosotros ___ (hacer) la cena esta noche.', [['haremos']]),
    gap('g-b1-fs-4', '¿Qué hora es? – ___ (ser) las diez. (Vermutung)', [['Serán']]),
    gap('g-b1-fs-5', 'Si no estudias, no ___ (aprobar, tú).', [['aprobarás']]),
    gap('g-b1-fs-6', 'Vosotros ___ (poder) venir el domingo, ¿verdad?', [['podréis']]),
    gap('g-b1-fs-7', 'Ellos ___ (salir) en el próximo tren.', [['saldrán']]),
    ch('g-b1-fs-8', '„Er ist wohl krank.“ (Vermutung)', ['Está enfermo.', 'Estará enfermo.', 'Estuvo enfermo.', 'Estaba enfermo.'], 1),
    tr('g-b1-fs-9', 'In Zukunft werden wir weniger arbeiten.', ['En el futuro trabajaremos menos', 'En el futuro, trabajaremos menos', 'En el futuro vamos a trabajar menos']),
    mt('g-b1-fs-10', 'Ordne Infinitiv und Futurstamm zu.', [['tener', 'tendr-'], ['decir', 'dir-'], ['saber', 'sabr-'], ['poner', 'pondr-'], ['hacer', 'har-']]),
  ],
};

export const condicional: GrammarTopic = {
  id: 'b1-condicional', level: 'B1', title: 'Condicional simple: Ratschläge, Höflichkeit, Hypothesen',
  summary: 'Infinitiv + -ía: höflich bitten, Rat geben (yo que tú …), Vermutungen über die Vergangenheit und die „Zukunft in der Vergangenheit“.',
  related: ['b1-futuro-simple', 'a2-cortesia-deseos', 'b2-condicionales'],
  sections: [
    {
      heading: 'Bildung',
      body: '**Infinitiv + ía, ías, ía, íamos, íais, ían.** Die **unregelmäßigen Stämme sind dieselben wie im Futur**: tendr-, vendr-, saldr-, pondr-, podr-, sabr-, habr-, querr-, har-, dir-.',
      table: { head: ['', 'hablar', 'poder', 'hacer'], rows: P.map((p, i) => [p, ['hablaría', 'hablarías', 'hablaría', 'hablaríamos', 'hablaríais', 'hablarían'][i], ['podría', 'podrías', 'podría', 'podríamos', 'podríais', 'podrían'][i], ['haría', 'harías', 'haría', 'haríamos', 'haríais', 'harían'][i]]) },
    },
    {
      heading: 'Verwendung',
      body: '- **Höflichkeit:** *¿Podría abrir la ventana? · Me gustaría un café. · Querría hablar con usted.*\n- **Rat:** *Yo que tú, hablaría con ella. · Deberías descansar. · Yo en tu lugar no iría.*\n- **Wunsch / Vorstellung:** *Me encantaría vivir en el mar.*\n- **Vermutung über die Vergangenheit:** *Cuando lo conocí, tendría unos veinte años.* (er war wohl …)\n- **Zukunft in der Vergangenheit** (indirekte Rede): *Dijo que vendría a las ocho.* (Futur → Condicional)\n- Hypothese mit unwahrscheinlicher Bedingung kennst du ab B2 (*Si tuviera dinero, viajaría*).',
      examples: [
        { es: 'Yo que tú, aceptaría el trabajo.', de: 'An deiner Stelle würde ich den Job annehmen.' },
        { es: 'Me dijo que llamaría después.', de: 'Er sagte mir, dass er später anrufen würde.' },
        { es: '¿Podrías ayudarme con esto?', de: 'Könntest du mir dabei helfen?' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-co-1', 'Yo que tú, ___ (hablar) con el jefe.', [['hablaría']]),
    gap('g-b1-co-2', '¿___ (poder, usted) repetir la pregunta?', [['Podría']]),
    gap('g-b1-co-3', 'Me ___ (gustar) viajar por Sudamérica.', [['gustaría']]),
    gap('g-b1-co-4', 'Ella dijo que ___ (venir) a las nueve.', [['vendría']]),
    gap('g-b1-co-5', 'Tú ___ (deber) descansar más.', [['deberías']]),
    gap('g-b1-co-6', 'En aquella época él ___ (tener) unos treinta años. (Vermutung)', [['tendría']]),
    ch('g-b1-co-7', 'Welche Zeit steht in der indirekten Rede für „Ich werde kommen“ (Vergangenheit)?', ['Dijo que viene.', 'Dijo que vendrá.', 'Dijo que vendría.', 'Dijo que venga.'], 2),
    tr('g-b1-co-8', 'An deiner Stelle würde ich nicht gehen.', ['Yo en tu lugar no iría', 'Yo que tú no iría', 'En tu lugar no iría']),
  ],
};

export const pluscuamperfecto: GrammarTopic = {
  id: 'b1-pluscuamperfecto', level: 'B1', title: 'Pretérito pluscuamperfecto: die Vorvergangenheit',
  summary: 'había + Partizip: Eine Handlung, die vor einer anderen Handlung in der Vergangenheit schon abgeschlossen war.',
  related: ['a2-indefinido-vs-imperfecto', 'b1-indefinido-vs-imperfecto', 'a1-preterito-perfecto'],
  sections: [
    {
      heading: 'Bildung',
      body: '**Imperfecto von haber + Partizip**: *había, habías, había, habíamos, habíais, habían* + -ado / -ido. Unregelmäßige Partizipien wie im Perfecto: hecho, dicho, visto, escrito, abierto, puesto, vuelto, roto, muerto, resuelto. Pronomen stehen vor *haber*: *Ya me lo había dicho.*',
      table: { head: ['', 'Beispiel'], rows: P.map((p, i) => [p, ['había llegado', 'habías comido', 'había salido', 'habíamos visto', 'habíais hecho', 'habían vuelto'][i]]) },
    },
    {
      heading: 'Verwendung',
      body: 'Es zeigt, **was vorher schon passiert war**: *Cuando llegué a la estación, el tren ya había salido.* (erst Zug weg, dann ich da)\n- Signalwörter: **ya, todavía no, nunca, antes, hasta entonces, cuando**.\n- Erzählstruktur: Indefinido (Ereignis), Imperfecto (Hintergrund), Pluscuamperfecto (was davor geschah).\n- Statt Pluscuamperfecto steht oft Indefinido, wenn die Reihenfolge ohnehin klar ist (*Llegué y ya se fueron*), aber nur das Pluscuamperfecto betont das „bereits vorher“.',
      examples: [
        { es: 'No fui al cine porque ya había visto la película.', de: 'Ich ging nicht ins Kino, weil ich den Film schon gesehen hatte.' },
        { es: 'Nunca había comido paella hasta que viajé a Valencia.', de: 'Ich hatte nie Paella gegessen, bis ich nach Valencia reiste.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-pl-1', 'Cuando llegué, ellos ya ___ (salir).', [['habían salido']]),
    gap('g-b1-pl-2', 'Todavía no ___ (cenar, nosotros) cuando llamaste.', [['habíamos cenado']]),
    gap('g-b1-pl-3', 'Nunca ___ (ver, yo) el mar antes de ese viaje.', [['había visto']]),
    gap('g-b1-pl-4', 'Ella me dijo que ya ___ (hacer) los deberes.', [['había hecho']]),
    gap('g-b1-pl-5', 'Cuando abrí la puerta, el gato ya ___ (romper) el vaso.', [['había roto']]),
    ch('g-b1-pl-6', 'Welcher Satz drückt die Vorvergangenheit aus?', ['Cuando llegué, cenaban.', 'Cuando llegué, ya habían cenado.', 'Cuando llegué, ceno.', 'Cuando llegué, cenarán.'], 1),
    tr('g-b1-pl-7', 'Ich hatte ihn vorher noch nie gesehen.', ['No lo había visto nunca antes', 'Nunca lo había visto antes', 'Antes no lo había visto nunca']),
    ord('g-b1-pl-8', 'Als er ankam, hatte der Film schon begonnen.', ['Cuando', 'llegó,', 'la', 'película', 'ya', 'había', 'empezado']),
  ],
};

export const acentuacion: GrammarTopic = {
  id: 'b1-acentuacion', level: 'B1', title: 'Betonung und Akzente (Tilde)',
  summary: 'Die vier Betonungsklassen, wann die Tilde steht, die Fragewörter und die wichtigsten Wortpaare mit Tilde.',
  related: ['a1-aussprache', 'b1-imperativo'],
  sections: [
    {
      heading: 'Betonungsklassen',
      body: '- **Agudas** (letzte Silbe betont): Tilde, wenn sie auf **Vokal, -n oder -s** enden: *café, canción, además* – aber *hotel, ciudad, hablar* (ohne Tilde).\n- **Llanas / graves** (vorletzte Silbe, die häufigste): Tilde, wenn sie **nicht** auf Vokal, -n, -s enden: *fácil, árbol, lápiz* – aber *casa, hablan, jueves* (ohne).\n- **Esdrújulas** (drittletzte Silbe): **immer** Tilde: *teléfono, música, rápido.*\n- **Sobresdrújulas** (vor der drittletzten): immer Tilde: *dímelo, cómpraselo.*\n\nOhne Regelverstoß ändert die Tilde nie die Aussprache der Buchstaben, sondern markiert nur die betonte Silbe.',
    },
    {
      heading: 'Fragewörter, Hiato, Wortpaare',
      body: '- **Fragewörter und Ausrufe** immer mit Tilde: *qué, quién, cuál, cómo, cuándo, dónde, cuánto.* In Aussagen ohne: *Dime qué quieres. · Creo que sí.*\n- **Hiato:** starker + schwacher Vokal getrennt gesprochen → Tilde auf dem schwachen: *día, país, río, baúl, tío.*\n- **Diakritische Tilde** (zur Unterscheidung): *él* (er) / *el* (der) · *tú* / *tu* · *mí* / *mi* · *sí* (ja) / *si* (wenn) · *más* / *mas* · *té* (Tee) / *te* · *dé* (von dar) / *de* · *sé* (ich weiß) / *se* · *aún* (noch) / *aun* (sogar).\n- Verben mit Pronomen: Tilde, wenn sich die Betonung nach Anhängen ändert (*dime* / *dímelo*).',
      table: { head: ['Wort', 'Klasse', 'Tilde?'], rows: [['canción', 'aguda auf -n', 'ja'], ['hospital', 'aguda auf -l', 'nein'], ['árbol', 'llana auf -l', 'ja'], ['examen', 'llana auf -n', 'nein'], ['teléfono', 'esdrújula', 'immer'], ['país', 'Hiato', 'ja']] },
    },
    {
      heading: 'So findest du die Tilde in 3 Schritten',
      body: '1. **Silben trennen:** *a-ma-ri-llo, can-ción, ár-bol.* Zwei starke Vokale (a, e, o) bilden zwei Silben (*a-é-re-o*); schwacher + starker Vokal bilden meist einen **Diphthong** (*ciu-dad, bue-no, cau-sa*).\n2. **Betonte Silbe hören:** Sprich das Wort laut und klopfe den Rhythmus: *a-ma-RI-llo, can-CIÓN.*\n3. **Regel anwenden:** aguda → Tilde bei Vokal/-n/-s · llana → Tilde bei allen *anderen* Endungen · esdrújula/sobresdrújula → immer.\n\n**Merke:** Die Tilde steht immer auf dem **Vokal** der betonten Silbe; im Diphthong auf dem starken Vokal (*también, después, murciélago*), bei *ui/iu* auf dem zweiten (*construí, cuídate*).',
    },
    {
      heading: 'Einsilbige Wörter & neue Regeln (RAE 2010)',
      body: '- Einsilbige Wörter tragen **keine** Tilde: *fue, fui, dio, vio, ti, pie, bien, sol, mes, guion, truhan.* Ausnahme: die **diakritische Tilde** (*tú, él, mí, sí, sé, té, dé, más*).\n- ***solo*** (nur/allein) und die Demonstrativa ***este, ese, aquel*** werden heute **ohne** Tilde geschrieben (*Solo quiero esto.* · *Este es mi hermano.*). Die alten Formen *sólo/éste* sieht man noch in älteren Texten.\n- Die Konjunktion ***o*** zwischen Zahlen bekommt keine Tilde mehr: *3 o 4.*\n- **Großbuchstaben** behalten die Tilde: *África, Álvaro, ÉXITO.*',
      examples: [{ es: 'Fue a Madrid y vio a su tía.', de: 'Er fuhr nach Madrid und sah seine Tante. (fue, vio ohne Tilde)' }, { es: 'Solo tengo un hermano.', de: 'Ich habe nur einen Bruder.' }],
    },
    {
      heading: 'Wenn sich das Wort verändert',
      body: '- **Plural:** Die Betonung bleibt auf derselben Silbe – die Tilde kann deshalb **wegfallen oder dazukommen**: *canción → canciones, alemán → alemanes, inglés → ingleses* · *joven → jóvenes, examen → exámenes, origen → orígenes.* Ausnahmen mit Betonungswechsel: *carácter → caracteres, régimen → regímenes.*\n- **Adverbien auf -mente** behalten die Tilde des Adjektivs: *fácil → fácilmente, rápido → rápidamente* – aber *lento → lentamente.*\n- **Pronomen am Verb:** Nach dem Anhängen wird neu gezählt: *compra → cómpralo, di → dímelo, explicando → explicándoselo, levanta → levántate* – aber *dame, ponlo, hazlo* (bleiben llana bzw. einsilbig).\n- **Zusammensetzungen:** Nur der letzte Teil zählt: *décimo + séptimo → decimoséptimo, cien + pies → ciempiés.*',
      table: { head: ['Grundform', 'verändert', 'warum'], rows: [['canción', 'canciones', 'wird llana auf -s'], ['joven', 'jóvenes', 'wird esdrújula'], ['fácil', 'fácilmente', '-mente behält Tilde'], ['compra', 'cómpralo', 'wird esdrújula'], ['dime', 'dímelo', 'wird esdrújula']] },
    },
    {
      heading: 'por qué, porque, porqué, por que · aun, aún',
      body: '- **¿Por qué…?** = warum (Frage, auch indirekt): *No sé por qué llora.*\n- **porque** = weil: *Llora porque está triste.*\n- **el porqué** = der Grund (Nomen): *No entiendo el porqué.*\n- **por que** = für den/die (Präposition + Relativ): *Esa es la razón por (la) que vine.*\n- **aún** = noch (todavía): *Aún no ha llegado.* · **aun** = sogar (incluso): *Aun así, lo intentaré.*',
    },
  ],
  exercises: [
    ch('g-b1-ac-1', 'Welches Wort braucht eine Tilde?', ['hospital', 'cancion', 'ciudad', 'hablar'], 1, 'canción – aguda auf -n'),
    ch('g-b1-ac-2', 'Welches Wort ist korrekt geschrieben?', ['facil', 'fácil', 'fàcil', 'fácíl'], 1),
    ch('g-b1-ac-3', 'Welches Wort braucht keine Tilde?', ['musica', 'telefono', 'examen', 'rapido'], 2),
    gap('g-b1-ac-4', '___ (Wer) es ese chico? Dime ___ (wer) es.', [['¿Quién', 'Quién'], ['quién']], 'Fragewort vs. Relativ/indirekt: beide mit Tilde'),
    ch('g-b1-ac-5', '„Ich weiß es nicht.“', ['Se lo sé.', 'No sé.', 'No se.', 'No sé lo.'], 1),
    ch('g-b1-ac-6', 'Wähle: ___ amigo vive aquí. (der)', ['Él', 'El', 'Èl', 'Ël'], 1),
    ch('g-b1-ac-7', 'Wähle: Voy a la fiesta ___ tú vienes. (wenn)', ['sí', 'si', 'sì', 'Sí'], 1),
    mt('g-b1-ac-8', 'Ordne zu.', [['tú', 'du'], ['tu', 'dein'], ['té', 'Tee'], ['te', 'dich'], ['más', 'mehr']]),
    gap('g-b1-ac-9', 'Mit Tilde schreiben: la ___ (cancion) · las ___ (canciones)', [['canción'], ['canciones']], 'Plural: Betonung bleibt, Endung ändert sich', 'canción ist aguda auf -n → Tilde; canciones ist llana auf -s → keine Tilde.'),
    gap('g-b1-ac-10', 'Ein Student, zwei ___ (joven → Plural)', [['jóvenes']], undefined, 'jo-ven → jó-ve-nes: aus der llana wird eine esdrújula → immer Tilde.'),
    gap('g-b1-ac-11', 'Pronomen anhängen: (compra + lo) ___ · (di + me + lo) ___', [['cómpralo'], ['dímelo']], undefined, 'Beide werden esdrújulas → Tilde.'),
    gap('g-b1-ac-12', '¿___ no vienes? – ___ estoy cansado.', [['Por qué'], ['Porque']], 'Frage = warum; Antwort = weil'),
    ch('g-b1-ac-13', 'Welche Form ist nach den aktuellen Regeln korrekt?', ['Fué a casa.', 'Fue a casa.', 'Fúe a casa.', 'Fuë a casa.'], 1, 'Einsilbig → keine Tilde: fue, fui, dio, vio.'),
    gap('g-b1-ac-14', 'Lo hizo ___ (fácil + mente).', [['fácilmente']], undefined, '-mente behält die Tilde des Adjektivs.'),
    ch('g-b1-ac-15', '„Er ist noch nicht da.“', ['Aun no está.', 'Aún no está.', 'Aún no esta.', 'Aun no esta.'], 1, 'aún = todavía; está (Verb) mit Tilde.'),
    gap('g-b1-ac-16', 'Mi abuela vive en un ___ (pais) lejano y bebe ___ (te) por la tarde.', [['país'], ['té']], 'Hiato · diakritische Tilde'),
    ch('g-b1-ac-17', 'Welches Wort ist eine esdrújula?', ['examen', 'sábado', 'canción', 'reloj'], 1),
    gap('g-b1-ac-18', '¡___ (levantar, tú, Imperativ + te) ya, que es tarde!', [['Levántate']], undefined, 'levanta + te → le-VÁN-ta-te (esdrújula).'),
  ],
};
