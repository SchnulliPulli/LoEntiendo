import type { GrammarTopic } from '../../types';
import { ch, gap, mt, ord, tr } from './a2-helpers';

const PERSONS = ['yo', 'tú', 'él/ella/usted', 'nosotros/-as', 'vosotros/-as', 'ellos/ellas/ustedes'];

export const indefinido: GrammarTopic = {
  id: 'a2-preterito-indefinido', level: 'A2', title: 'Pretérito indefinido: regelmäßige Formen & Gebrauch',
  summary: 'Die Zeit für abgeschlossene Handlungen zu einem bestimmten Zeitpunkt der Vergangenheit – Erzählung, Biografie, Handlungsabfolge.',
  related: ['a2-indefinido-irregular', 'a2-imperfecto', 'a2-indefinido-vs-imperfecto', 'a2-tiempo-hace-durante'],
  sections: [
    {
      heading: 'Bildung (regelmäßig)',
      body: 'Endung an den Stamm. **-ar** hat eigene Endungen, **-er** und **-ir** teilen sich dieselben. Beachte die Akzente bei *yo* und *él/ella*.\n- Bei -ar- und -er-Verben mit Stammwechsel im Präsens (pensar, volver) gibt es im Indefinido **keinen** Stammwechsel.\n- *nosotros* hat bei -ar und -ir dieselbe Form wie im Präsens (hablamos, vivimos) – der Zusammenhang zeigt die Zeit.',
      table: {
        head: ['', 'hablar', 'comer', 'vivir'],
        rows: [
          [PERSONS[0], 'hablé', 'comí', 'viví'], [PERSONS[1], 'hablaste', 'comiste', 'viviste'], [PERSONS[2], 'habló', 'comió', 'vivió'],
          [PERSONS[3], 'hablamos', 'comimos', 'vivimos'], [PERSONS[4], 'hablasteis', 'comisteis', 'vivisteis'], [PERSONS[5], 'hablaron', 'comieron', 'vivieron'],
        ],
      },
    },
    {
      heading: 'Rechtschreibung bei yo',
      body: 'Damit der Laut erhalten bleibt, ändert sich die Schreibung in der 1. Person Singular:\n- **-car → -qué**: buscar → *busqué*, sacar → *saqué*\n- **-gar → -gué**: llegar → *llegué*, jugar → *jugué*\n- **-zar → -cé**: empezar → *empecé*, organizar → *organicé*',
    },
    {
      heading: 'Wann Indefinido?',
      body: '- **Abgeschlossene Handlung** zu einem bestimmten Zeitpunkt: *Ayer me levanté a las siete.*\n- **Handlungsabfolge** (eins nach dem anderen): *Salí de clase, pasé por la biblioteca y volví a casa.*\n- **Biografien und Geschichte**: *Cervantes nació en 1547.*\n- **Abgeschlossener Zeitraum** mit Dauer: *Viví en Madrid durante tres años.*\n\n**Signalwörter:** ayer, anoche, anteayer, el lunes pasado, la semana pasada, el año pasado, el verano pasado, hace tres días, en 2019, primero / luego / por último.',
      examples: [
        { es: 'Ayer cené con mis padres y después vimos una película.', de: 'Gestern habe ich mit meinen Eltern zu Abend gegessen und danach haben wir einen Film gesehen.' },
        { es: 'El año pasado viajé a Perú.', de: 'Letztes Jahr bin ich nach Peru gereist.' },
        { es: 'Anoche estuve hablando con mi hermana casi una hora.', de: 'Gestern Abend habe ich fast eine Stunde mit meiner Schwester gesprochen.' },
      ],
    },
    {
      heading: 'Spanien vs. Lateinamerika',
      body: 'In Spanien nutzt man für „heute / diese Woche“ das *pretérito perfecto* (*Hoy he comido tarde*), für Abgeschlossenes mit Zeitmarker das Indefinido (*Ayer comí tarde*). In vielen Ländern Lateinamerikas steht auch bei „heute“ meist das Indefinido.',
    },
  ],
  exercises: [
    gap('g-a2-ind-1', 'Ayer yo ___ (trabajar) hasta las ocho.', [['trabajé']]),
    gap('g-a2-ind-2', 'El sábado pasado ellos ___ (comer) en un restaurante japonés.', [['comieron']]),
    gap('g-a2-ind-3', 'Anoche tú ___ (escribir) un correo muy largo.', [['escribiste']]),
    gap('g-a2-ind-4', 'Hace dos años nosotros ___ (vivir) en Valencia.', [['vivimos']]),
    gap('g-a2-ind-5', 'La semana pasada yo ___ (llegar) tarde a clase.', [['llegué']], 'Rechtschreibung bei yo!'),
    gap('g-a2-ind-6', 'Ayer yo ___ (empezar) el curso de español.', [['empecé']], 'Rechtschreibung bei yo!'),
    ch('g-a2-ind-7', 'Welcher Satz ist korrekt? („Gestern hat sie Spanisch gelernt.“)', ['Ayer aprende español.', 'Ayer aprendió español.', 'Ayer aprendía español.', 'Ayer aprenderá español.'], 1),
    tr('g-a2-ind-8', 'Letzten Sommer bin ich nach Spanien gereist.', ['El verano pasado viajé a España', 'El verano pasado viajé a España.']),
  ],
};

export const indefinidoIrr: GrammarTopic = {
  id: 'a2-indefinido-irregular', level: 'A2', title: 'Indefinido: unregelmäßige Verben',
  summary: 'ser/ir, dar, ver, Verben mit eigenem Stamm (estuv-, tuv-, hic- …) und Stammwechsel e→i / o→u in der 3. Person.',
  related: ['a2-preterito-indefinido', 'a2-indefinido-vs-imperfecto'],
  sections: [
    {
      heading: 'ser und ir – identische Formen',
      body: '**ser** (sein) und **ir** (gehen) haben im Indefinido dieselben Formen. Der Zusammenhang klärt: *Fue médico* (er war Arzt) – *Fue al médico* (er ging zum Arzt).',
      table: { head: ['', 'ser / ir', 'dar', 'ver'], rows: [
        [PERSONS[0], 'fui', 'di', 'vi'], [PERSONS[1], 'fuiste', 'diste', 'viste'], [PERSONS[2], 'fue', 'dio', 'vio'],
        [PERSONS[3], 'fuimos', 'dimos', 'vimos'], [PERSONS[4], 'fuisteis', 'disteis', 'visteis'], [PERSONS[5], 'fueron', 'dieron', 'vieron'],
      ] },
    },
    {
      heading: 'Eigener Stamm, besondere Endungen',
      body: 'Diese Verben haben einen eigenen Stamm und **keine Akzente**. Endungen: **-e, -iste, -o, -imos, -isteis, -ieron**.\n- estar → **estuv-** · tener → **tuv-** · poder → **pud-** · poner → **pus-** · saber → **sup-**\n- hacer → **hic-** (*hizo* mit z!) · querer → **quis-** · venir → **vin-**\n- Stämme auf **-j-** (decir → **dij-**, traer → **traj-**, conducir → **conduj-**): 3. Person Plural endet auf **-eron**: *dijeron, trajeron*.',
      table: { head: ['', 'estar', 'tener', 'hacer', 'decir'], rows: [
        [PERSONS[0], 'estuve', 'tuve', 'hice', 'dije'], [PERSONS[1], 'estuviste', 'tuviste', 'hiciste', 'dijiste'], [PERSONS[2], 'estuvo', 'tuvo', 'hizo', 'dijo'],
        [PERSONS[3], 'estuvimos', 'tuvimos', 'hicimos', 'dijimos'], [PERSONS[4], 'estuvisteis', 'tuvisteis', 'hicisteis', 'dijisteis'], [PERSONS[5], 'estuvieron', 'tuvieron', 'hicieron', 'dijeron'],
      ] },
    },
    {
      heading: 'Stammwechsel nur bei -ir (3. Person)',
      body: '-ir-Verben mit Stammwechsel im Präsens ändern ihren Vokal in der **3. Person Singular und Plural**: **e→i** und **o→u**.\n- pedir → *pidió, pidieron* · repetir → *repitió* · seguir → *siguió* · preferir → *prefirió* · vestirse → *se vistió*\n- dormir → *durmió, durmieron* · morir → *murió*\n\n**Vokal + -ió/-ieron → y:** leer → *leyó, leyeron* · oír → *oyó* · construir → *construyó* · caer → *cayó*.',
      examples: [
        { es: 'Ayer tuve que trabajar y no pude ir a la fiesta.', de: 'Gestern musste ich arbeiten und konnte nicht zur Party gehen.' },
        { es: 'Mi madre pidió una paella y yo pedí una ensalada.', de: 'Meine Mutter bestellte eine Paella und ich einen Salat.' },
        { es: 'Los niños durmieron hasta las diez.', de: 'Die Kinder schliefen bis zehn.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-iir-1', 'El año pasado nosotros ___ (ir) a Cuba.', [['fuimos']]),
    gap('g-a2-iir-2', 'Ayer ella ___ (tener) mucho trabajo.', [['tuvo']]),
    gap('g-a2-iir-3', 'Anoche yo ___ (hacer) la cena.', [['hice']]),
    gap('g-a2-iir-4', 'El profesor ___ (decir) que el examen era fácil. Los alumnos no lo ___ (creer).', [['dijo'], ['creyeron']], undefined, 'creer → vokalischer Stamm: creyeron'),
    gap('g-a2-iir-5', 'Yo no ___ (poder) venir ayer.', [['pude']]),
    gap('g-a2-iir-6', 'Ellos ___ (pedir) una pizza y ___ (dormir) en el sofá.', [['pidieron'], ['durmieron']]),
    ch('g-a2-iir-7', '„Fue al banco.“ bedeutet …', ['Er war Bank.', 'Er ging zur Bank.', 'Er sah die Bank.', 'Er gab der Bank etwas.'], 1),
    mt('g-a2-iir-8', 'Ordne Infinitiv und 3. Person Singular zu.', [['estar', 'estuvo'], ['poner', 'puso'], ['venir', 'vino'], ['querer', 'quiso'], ['traer', 'trajo']]),
    tr('g-a2-iir-9', 'Gestern habe ich einen guten Film gesehen.', ['Ayer vi una buena película', 'Ayer vi una película buena', 'Vi una buena película ayer']),
  ],
};

export const imperfecto: GrammarTopic = {
  id: 'a2-imperfecto', level: 'A2', title: 'Pretérito imperfecto: Bildung & Gebrauch',
  summary: 'Die Zeit für Gewohnheiten, Beschreibungen, Hintergrund und nicht abgeschlossene Handlungen in der Vergangenheit.',
  related: ['a2-indefinido-vs-imperfecto', 'a2-preterito-indefinido', 'a2-gerundio'],
  sections: [
    {
      heading: 'Bildung',
      body: 'Sehr regelmäßig – es gibt nur **drei** unregelmäßige Verben: *ser, ir, ver*. Kein Stammwechsel! **-ar** → **-aba**, **-er/-ir** → **-ía**. Die 1. und 3. Person Singular sind gleich – nutze das Pronomen, wenn es unklar ist.',
      table: { head: ['', 'hablar', 'comer/vivir', 'ser', 'ir', 'ver'], rows: [
        [PERSONS[0], 'hablaba', 'comía', 'era', 'iba', 'veía'], [PERSONS[1], 'hablabas', 'comías', 'eras', 'ibas', 'veías'], [PERSONS[2], 'hablaba', 'comía', 'era', 'iba', 'veía'],
        [PERSONS[3], 'hablábamos', 'comíamos', 'éramos', 'íbamos', 'veíamos'], [PERSONS[4], 'hablabais', 'comíais', 'erais', 'ibais', 'veíais'], [PERSONS[5], 'hablaban', 'comían', 'eran', 'iban', 'veían'],
      ] },
    },
    {
      heading: 'Die fünf Verwendungen',
      body: '1. **Gewohnheiten** in der Vergangenheit („früher …“): *Cuando era niño, iba al pueblo cada verano.*\n2. **Beschreibung** (Person, Ort, Situation): *Mi abuela era muy fuerte. La casa tenía un jardín grande.*\n3. **Grund / Umstand** einer Handlung: *No fui al trabajo porque me encontraba mal.*\n4. **Handlung im Verlauf**, die von einer anderen unterbrochen wird: *Cuando salía de casa, empezó a llover.*\n5. **Höfliche Bitte**: *Quería una blusa blanca.* (statt „quiero“)\n\n**Signalwörter:** antes, de pequeño/-a, cuando era niño/-a, cuando tenía … años, siempre, todos los días / los domingos, a menudo, normalmente, mientras.',
      examples: [
        { es: 'Antes vivíamos en el centro y íbamos a todas partes a pie.', de: 'Früher wohnten wir im Zentrum und gingen überall zu Fuß hin.' },
        { es: 'Cuando tenía diez años, mi hermano jugaba al fútbol todos los días.', de: 'Als er zehn war, spielte mein Bruder jeden Tag Fußball.' },
        { es: 'Hacía frío y llovía, así que me quedé en casa.', de: 'Es war kalt und regnete, also blieb ich zu Hause.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-imp-1', 'Cuando yo ___ (ser) pequeño, ___ (vivir) en un pueblo.', [['era'], ['vivía']]),
    gap('g-a2-imp-2', 'Mis abuelos siempre ___ (comer) a las dos.', [['comían']]),
    gap('g-a2-imp-3', 'De niña, ella ___ (ir) a la playa cada verano.', [['iba']]),
    gap('g-a2-imp-4', 'Nosotros ___ (ver) la tele todas las noches.', [['veíamos']]),
    gap('g-a2-imp-5', 'Antes tú ___ (jugar) mucho al tenis.', [['jugabas']], 'Kein Stammwechsel im Imperfecto!'),
    gap('g-a2-imp-6', 'En aquella época nosotros ___ (ser) muy jóvenes y no ___ (tener) dinero.', [['éramos'], ['teníamos']]),
    ch('g-a2-imp-7', 'Welche Zeit passt? „Früher spielte ich jeden Tag draußen.“', ['Antes jugué fuera cada día.', 'Antes jugaba fuera todos los días.', 'Antes he jugado fuera.', 'Antes juego fuera.'], 1),
    ord('g-a2-imp-8', 'Als ich klein war, wohnte ich bei meiner Oma.', ['Cuando', 'era', 'pequeño,', 'vivía', 'con', 'mi', 'abuela']),
  ],
};

export const indefVsImp: GrammarTopic = {
  id: 'a2-indefinido-vs-imperfecto', level: 'A2', title: 'Indefinido oder Imperfecto? Erzählen in der Vergangenheit',
  summary: 'Der Kernkontrast beim Erzählen: Indefinido = Vordergrund (was geschah), Imperfecto = Hintergrund (wie es war, was gerade lief).',
  related: ['a2-preterito-indefinido', 'a2-imperfecto'],
  sections: [
    {
      heading: 'Bild: Vordergrund und Hintergrund',
      body: '- **Indefinido** treibt die Geschichte voran: Ereignisse, die nacheinander passieren und abgeschlossen sind.\n- **Imperfecto** malt die Kulisse: Wetter, Zeit, Alter, Gefühle, Gewohnheiten, Handlungen im Verlauf.\n\nFrag dich: *Passiert etwas (Ereignis) oder war etwas (Zustand/Verlauf)?*',
      table: { head: ['Frage', 'Indefinido', 'Imperfecto'], rows: [
        ['Abgeschlossen / einmalig?', 'Ayer fui al cine.', '–'],
        ['Gewohnheit?', '–', 'Iba al cine los viernes.'],
        ['Beschreibung / Zustand?', '–', 'Era tarde y hacía frío.'],
        ['Unterbrechung', 'Sonó el teléfono (unterbricht)', 'Cocinaba (wird unterbrochen)'],
        ['Zeitangabe', 'ayer, el lunes, de repente, una vez, en 2010', 'antes, siempre, todos los días, mientras, normalmente'],
      ] },
    },
    {
      heading: 'Typisches Muster',
      body: '**Imperfecto + Indefinido:** Während etwas lief (Imperf.), passierte plötzlich etwas anderes (Indef.).\n**Grund:** Der Zustand erklärt die Handlung: *Como estaba cansada, me acosté pronto.*\n**Wichtig:** Dasselbe Verb kann je nach Bedeutung in beiden Zeiten stehen: *Conocí a Ana en 2015* (kennengelernt – Ereignis) vs. *Conocía bien a Ana* (kannte sie gut – Zustand).',
      examples: [
        { es: 'Eran las ocho y llovía cuando llegué a casa.', de: 'Es war acht Uhr und es regnete, als ich nach Hause kam.' },
        { es: 'Mientras cenábamos, sonó el teléfono.', de: 'Während wir zu Abend aßen, klingelte das Telefon.' },
        { es: 'Ayer no salí porque estaba enfermo.', de: 'Gestern bin ich nicht ausgegangen, weil ich krank war.' },
        { es: 'De pequeño vivía en Sevilla, pero en 1998 nos mudamos a Madrid.', de: 'Als Kind wohnte ich in Sevilla, aber 1998 zogen wir nach Madrid um.' },
      ],
    },
  ],
  exercises: [
    ch('g-a2-ivi-1', 'Cuando ___ por la calle, vi a mi profesora.', ['paseé', 'paseaba', 'paseo', 'he paseado'], 1, 'Verlauf im Hintergrund → Imperfecto, danach das Ereignis (vi).'),
    ch('g-a2-ivi-2', 'Ayer ___ al cine con mis amigos.', ['iba', 'fui', 'voy', 'iré'], 1),
    ch('g-a2-ivi-3', 'Todos los veranos nosotros ___ a la playa.', ['fuimos', 'íbamos', 'vamos', 'fuéramos'], 1),
    gap('g-a2-ivi-4', 'Como ___ (hacer) mucho frío, ___ (quedarse, yo) en casa.', [['hacía'], ['me quedé']]),
    gap('g-a2-ivi-5', 'Mientras ella ___ (ducharse), sonó el teléfono. Ella no lo ___ (oír).', [['se duchaba'], ['oyó']]),
    gap('g-a2-ivi-6', 'Anoche ___ (ser) las once cuando ___ (llegar, nosotros) al hotel.', [['eran', 'era'], ['llegamos']], 'Uhrzeit in der Vergangenheit → Imperfecto.'),
    gap('g-a2-ivi-7', 'De niño yo ___ (tener) un perro, pero un día ___ (escapar) y no ___ (volver).', [['tenía'], ['escapó', 'se escapó'], ['volvió']]),
    tr('g-a2-ivi-8', 'Als ich in Berlin wohnte, habe ich viele Leute kennengelernt.', ['Cuando vivía en Berlín, conocí a mucha gente', 'Cuando vivía en Berlín conocí a mucha gente', 'Cuando vivía en Berlín, conocí a muchas personas']),
  ],
};

export const gerundio: GrammarTopic = {
  id: 'a2-gerundio', level: 'A2', title: 'Gerundio & estar + Gerundio',
  summary: 'Bildung des Gerundios und seine Verwendung für laufende Handlungen: estar, seguir, llevar, ir + Gerundio.',
  related: ['a2-imperfecto', 'a1-reflexivos'],
  sections: [
    {
      heading: 'Bildung',
      body: '- **-ar → -ando**: hablar → *hablando*\n- **-er / -ir → -iendo**: comer → *comiendo*, vivir → *viviendo*\n- Vokal vor der Endung → **-yendo**: leer → *leyendo*, ir → *yendo*, construir → *construyendo*\n- **-ir-Verben mit Stammwechsel**: e→i, o→u: pedir → *pidiendo*, decir → *diciendo*, venir → *viniendo*, dormir → *durmiendo*, poder → *pudiendo*',
    },
    {
      heading: 'Verwendung',
      body: '- **estar + Gerundio**: Handlung **gerade jetzt** (*Estoy estudiando*) oder in der Vergangenheit im Verlauf (*Estaba estudiando cuando llamaste*).\n- **seguir + Gerundio**: etwas **weiterhin** tun (*Sigo trabajando en el banco*).\n- **llevar + Zeit + Gerundio**: etwas **seit** einer Dauer tun (*Llevo dos años aprendiendo español*).\n- **ir + Gerundio**: etwas **nach und nach** tun (*Voy entendiendo más*).\n\n**Pronomen:** vor das konjugierte Verb **oder** angehängt (mit Akzent!): *Me estoy duchando* = *Estoy duchándome*. Objektpronomen genauso: *Lo estoy leyendo* = *Estoy leyéndolo*.',
      examples: [
        { es: '—¿Qué estás haciendo? —Estoy preparando la cena.', de: '– Was machst du gerade? – Ich bereite das Abendessen vor.' },
        { es: 'Llevo tres meses viviendo en Granada.', de: 'Ich wohne seit drei Monaten in Granada.' },
        { es: 'Mis padres siguen trabajando.', de: 'Meine Eltern arbeiten weiterhin.' },
      ],
    },
    { heading: 'Achtung', body: 'Spanisch nutzt **estar + Gerundio** nur für Handlungen, die wirklich *im Moment* laufen. Für Gewohnheiten gilt das Präsens: *Trabajo en un banco* (nicht „estoy trabajando“), außer es ist vorübergehend: *Estos días estoy trabajando mucho.* Verben wie *ir, venir, volver* werden fast nie mit estar + Gerundio genutzt.' },
  ],
  exercises: [
    gap('g-a2-ger-1', 'Ahora mismo yo ___ (leer) un libro.', [['estoy leyendo']]),
    gap('g-a2-ger-2', 'Mis amigos ___ (jugar) al fútbol en el parque.', [['están jugando']]),
    gap('g-a2-ger-3', 'Ella ___ (dormir) todavía.', [['está durmiendo']]),
    gap('g-a2-ger-4', 'Llevo dos años ___ (aprender) español.', [['aprendiendo']]),
    gap('g-a2-ger-5', '¿Qué ___ (hacer, tú) ahora? – ___ (pedir, yo) una pizza.', [['estás haciendo'], ['estoy pidiendo']]),
    ch('g-a2-ger-6', 'Welche Variante ist korrekt? („Ich dusche gerade.“)', ['Estoy me duchando.', 'Me estoy duchando.', 'Me estoy duchar.', 'Estoy ducho.'], 1),
    tr('g-a2-ger-7', 'Ich esse gerade.', ['Estoy comiendo', 'Estoy comiendo.']),
    tr('g-a2-ger-8', 'Sie arbeitet immer noch in Madrid.', ['Sigue trabajando en Madrid', 'Ella sigue trabajando en Madrid', 'Sigue trabajando en Madrid.']),
  ],
};
