import type { GrammarTopic } from '../../types';
import { ch, gap, mt, ord, tr } from './a2-helpers';

export const tiempo: GrammarTopic = {
  id: 'a2-tiempo-hace-durante', level: 'A2', title: 'Zeitangaben: hace, durante, desde, a los … días',
  summary: 'Wann, wie lange, seit wann? Die wichtigsten Zeitausdrücke für Biografien und Erzählungen.',
  related: ['a2-preterito-indefinido', 'a2-gerundio'],
  sections: [
    {
      heading: 'Die Ausdrücke im Überblick',
      body: '- **hace + Zeitraum** = *vor* (+ Indefinido): *Llegué hace una hora.*\n- **hace + Zeitraum + que + Präsens** = *seit*: *Hace tres años que vivo aquí.*\n- **desde hace + Zeitraum** (Präsens) = *seit*: *Vivo aquí desde hace tres años.*\n- **desde + Zeitpunkt** = *seit*: *Vivo aquí desde 2021 / desde enero / desde el lunes.*\n- **durante + Zeitraum** = *während, ... lang* (Indefinido): *Estudié durante cinco años.*\n- **de … a / desde … hasta** = *von … bis*: *Trabajé de 2010 a 2015.*\n- **a los tres días / tres días más tarde / al cabo de una semana** = *nach … (danach)*: *A los dos días me llamó.*\n- **en + Jahr / Monat**: *Nació en 1990. En julio fui a Cádiz.*',
      table: { head: ['Deutsch', 'Spanisch'], rows: [
        ['vor drei Tagen', 'hace tres días'], ['seit drei Tagen', 'desde hace tres días / hace tres días que …'], ['drei Tage lang', 'durante tres días'],
        ['seit Montag', 'desde el lunes'], ['von 2010 bis 2015', 'de 2010 a 2015 / desde 2010 hasta 2015'], ['drei Tage später', 'tres días más tarde / a los tres días'],
      ] },
    },
    {
      heading: 'Reihenfolge erzählen',
      body: 'Verbindungswörter für Abfolgen: **primero, después / luego, más tarde, entonces, al final, por último, de repente**. Gleichzeitigkeit: **mientras, a la vez**.',
      examples: [
        { es: 'Nací en 1995 y a los seis años empecé el colegio.', de: 'Ich wurde 1995 geboren und mit sechs Jahren begann ich die Schule.' },
        { es: 'Estuvo en Chile durante dos años y luego volvió a España.', de: 'Er war zwei Jahre in Chile und kehrte dann nach Spanien zurück.' },
        { es: 'Hace cinco años que trabaja en esta empresa.', de: 'Sie arbeitet seit fünf Jahren in dieser Firma.' },
      ],
    },
  ],
  exercises: [
    ch('g-a2-tie-1', '„Ich bin vor zwei Stunden angekommen.“', ['Llegué desde dos horas.', 'Llegué hace dos horas.', 'Llegué durante dos horas.', 'Llego hace dos horas.'], 1),
    gap('g-a2-tie-2', 'Vivo en Berlín ___ 2019.', [['desde']]),
    gap('g-a2-tie-3', 'Estudió medicina ___ seis años.', [['durante']]),
    gap('g-a2-tie-4', 'Aprendo español desde ___ un año.', [['hace']]),
    gap('g-a2-tie-5', 'Trabajó en Madrid ___ 2008 ___ 2012.', [['de', 'desde'], ['a', 'hasta']]),
    ch('g-a2-tie-6', 'Hace tres años que ___ en esta ciudad.', ['viví', 'vivo', 'vivía', 'viviré'], 1, 'hace … que + Präsens = seit'),
    tr('g-a2-tie-7', 'Ich habe drei Jahre lang in Italien gelebt.', ['Viví en Italia durante tres años', 'Viví tres años en Italia', 'Viví durante tres años en Italia']),
    ord('g-a2-tie-8', 'Zwei Tage später rief sie mich an.', ['A', 'los', 'dos', 'días', 'me', 'llamó']),
  ],
};

export const comparativos: GrammarTopic = {
  id: 'a2-comparativos', level: 'A2', title: 'Vergleiche und Steigerung',
  summary: 'más … que, menos … que, tan … como, tanto … como, mejor/peor, der Superlativ und -ísimo.',
  related: ['a1-muy-mucho'],
  sections: [
    {
      heading: 'Vergleichen',
      body: '- **Ungleichheit:** más / menos + Adjektiv/Adverb/Nomen **+ que**: *Madrid es más grande que Granada.*\n- **Gleichheit (Adjektiv/Adverb):** **tan + Adj. + como**: *Ana es tan alta como Pablo.*\n- **Gleichheit (Nomen/Verb):** **tanto/-a/-os/-as + Nomen + como** (passt sich an das Nomen an): *Tengo tantos libros como tú.* – *Trabajo tanto como él.*\n- Vor **Zahlen**: más **de** / menos **de**: *Hay más de veinte personas.*',
    },
    {
      heading: 'Unregelmäßige Formen',
      body: '**bueno → mejor** · **malo → peor** · **grande → mayor** (älter / größer im Rang) · **pequeño → menor** · **bien → mejor** · **mal → peor**. Nach ihnen nie „más“: *Este hotel es mejor que el otro.* Für Größe sagt man meist *más grande / más pequeño*.',
    },
    {
      heading: 'Superlativ',
      body: '**el / la / los / las + más/menos + Adjektiv + de**: *Es la ciudad más bonita de España.* Mit mejor/peor: *el mejor restaurante del barrio.*\n**-ísimo** hebt stark hervor: *muy rico → riquísimo, muy caro → carísimo, muy largo → larguísimo.*',
      examples: [
        { es: 'Mi hermana es mayor que yo, pero yo soy más alto.', de: 'Meine Schwester ist älter als ich, aber ich bin größer.' },
        { es: 'Este mes gasto tanto dinero como el mes pasado.', de: 'Diesen Monat gebe ich so viel Geld aus wie letzten Monat.' },
        { es: 'Es el museo más famoso de la ciudad.', de: 'Es ist das berühmteste Museum der Stadt.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-com-1', 'El tren es ___ rápido ___ el autobús.', [['más'], ['que']]),
    gap('g-a2-com-2', 'Mi casa es ___ grande ___ la tuya. (gleich)', [['tan'], ['como']]),
    gap('g-a2-com-3', 'En mi clase hay ___ chicas ___ chicos. (gleich viele)', [['tantas'], ['como']]),
    gap('g-a2-com-4', 'Este restaurante es ___ que el otro. (besser)', [['mejor']]),
    gap('g-a2-com-5', 'Vinieron más ___ cien personas.', [['de']]),
    ch('g-a2-com-6', 'Wie sagt man „das beste Hotel der Stadt“?', ['el hotel más bueno de la ciudad', 'el mejor hotel de la ciudad', 'el hotel mejor que la ciudad', 'el hotel más mejor'], 1),
    tr('g-a2-com-7', 'Sevilla ist wärmer als Berlin.', ['Sevilla es más cálida que Berlín', 'Sevilla es más caliente que Berlín', 'En Sevilla hace más calor que en Berlín']),
    tr('g-a2-com-8', 'Er ist der jüngste Schüler der Klasse.', ['Es el alumno más joven de la clase', 'Es el estudiante más joven de la clase', 'Es el alumno menor de la clase']),
  ],
};

export const pronombres: GrammarTopic = {
  id: 'a2-pronombres-od-oi', level: 'A2', title: 'Objektpronomen: direktes (OD) und indirektes (OI)',
  summary: 'lo/la/los/las, me/te/le/nos/os/les, die Kombination (se lo) und die richtige Stellung.',
  related: ['a1-pronombres-objeto', 'a1-gustar'],
  sections: [
    {
      heading: 'Die Formen',
      body: 'Das **direkte Objekt (OD)** beantwortet „wen / was?“, das **indirekte (OI)** „wem?“.',
      table: { head: ['', 'OD (wen/was)', 'OI (wem)'], rows: [
        ['yo', 'me', 'me'], ['tú', 'te', 'te'], ['él / ella / usted', 'lo / la', 'le'], ['nosotros/-as', 'nos', 'nos'], ['vosotros/-as', 'os', 'os'], ['ellos / ellas / ustedes', 'los / las', 'les'],
      ] },
    },
    {
      heading: 'Stellung',
      body: '- Vor dem **konjugierten Verb**: *Lo compro.* · *Le doy el libro.*\n- Beim **Infinitiv oder Gerundio** angehängt **oder** davor: *Voy a comprarlo* = *Lo voy a comprar*. *Estoy leyéndolo* = *Lo estoy leyendo.*\n- Beim **Imperativ (bejaht)** angehängt: *Cómpralo.*\n- Bei **zusammengesetzten Zeiten** vor haber: *Lo he visto.*',
    },
    {
      heading: 'OI + OD zusammen: le/les → se',
      body: 'Stehen beide, steht **OI vor OD**. Vor **lo/la/los/las** wird *le/les* zu **se**: *Le doy el libro → **Se lo** doy.*\n**Verdoppelung:** Das OI wird oft zusätzlich genannt: *A Pedro **le** gusta el café.* – *Le regalé flores **a mi madre**.*',
      examples: [
        { es: '—¿Tienes el libro? —Sí, lo tengo en casa.', de: '– Hast du das Buch? – Ja, ich habe es zu Hause.' },
        { es: 'Mi madre me compró un regalo. Me lo dio ayer.', de: 'Meine Mutter hat mir ein Geschenk gekauft. Sie hat es mir gestern gegeben.' },
        { es: '¿Les has dicho la verdad? Sí, se la he dicho.', de: 'Hast du ihnen die Wahrheit gesagt? Ja, ich habe sie ihnen gesagt.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-pro-1', '¿Ves a María? – Sí, ___ veo.', [['la']]),
    gap('g-a2-pro-2', '¿Compras el pan? – Sí, ___ compro ahora.', [['lo']]),
    gap('g-a2-pro-3', 'Voy a llamar a mis padres. Voy a llamar___ esta tarde.', [['los']]),
    gap('g-a2-pro-4', 'Ana ___ regaló un libro a su hermano. (ihm)', [['le']]),
    gap('g-a2-pro-5', '¿Me das el libro? – Sí, ahora ___ ___ doy.', [['te'], ['lo']]),
    gap('g-a2-pro-6', 'Le doy el regalo a Juan. → ___ ___ doy.', [['Se'], ['lo']]),
    ch('g-a2-pro-7', 'Welche Variante ist richtig? „Ich habe sie (die Tasche) ihm gegeben.“', ['Le la he dado.', 'Se la he dado.', 'Se lo he dado.', 'La se he dado.'], 1),
    tr('g-a2-pro-8', 'Ich sehe ihn jeden Tag.', ['Lo veo todos los días', 'Lo veo cada día']),
  ],
};

export const porPara: GrammarTopic = {
  id: 'a2-por-para', level: 'A2', title: 'por vs. para',
  summary: 'para = Ziel und Zweck, por = Ursache und Weg. Die wichtigsten Verwendungen mit Merkhilfen.',
  related: ['a1-preposiciones'],
  sections: [
    {
      heading: 'para – wohin / wozu / bis wann',
      body: '- **Zweck** („um … zu“): *Estudio para aprender.*\n- **Empfänger**: *Un regalo para ti.*\n- **Richtung/Ziel**: *Salgo para Madrid.*\n- **Frist**: *Para el lunes.*\n- **Meinung**: *Para mí, es difícil.*\n- **Eignung/Vergleich**: *Es alto para su edad.*',
    },
    {
      heading: 'por – warum / wodurch / wie lange',
      body: '- **Grund, Ursache**: *Lo hice por ti.* · *por eso* (deshalb) · *¿por qué?*\n- **Mittel, Weg**: *por teléfono, por correo, por la ventana, por el parque*\n- **Tageszeit / ungefähre Dauer**: *por la mañana, por la noche*\n- **Austausch / Preis**: *Pagué 20 euros por la camiseta.*\n- **Häufigkeit / Verteilung**: *dos veces por semana, 50 km por hora*\n- **Feste Wendungen**: *por favor, por ejemplo, por fin, por supuesto*',
      examples: [
        { es: 'Voy a la biblioteca para estudiar y vuelvo por el parque.', de: 'Ich gehe in die Bibliothek, um zu lernen, und komme durch den Park zurück.' },
        { es: 'Este regalo es para ti. Lo compré por tu cumpleaños.', de: 'Das Geschenk ist für dich. Ich habe es zu deinem Geburtstag gekauft.' },
      ],
    },
    { heading: 'Merkhilfe', body: '**para** schaut nach **vorn** (Ziel, Zweck, Termin). **por** schaut **zurück/dazwischen** (Grund, Weg, Mittel).' },
  ],
  exercises: [
    gap('g-a2-pp-1', 'Estudio español ___ viajar a Colombia.', [['para']]),
    gap('g-a2-pp-2', 'Te llamo ___ teléfono esta noche.', [['por']]),
    gap('g-a2-pp-3', 'Esta carta es ___ ti.', [['para']]),
    gap('g-a2-pp-4', 'No fui a clase ___ estar enfermo.', [['por']]),
    gap('g-a2-pp-5', 'Necesito el trabajo ___ el viernes.', [['para']]),
    gap('g-a2-pp-6', 'Salimos ___ la mañana ___ Valencia.', [['por'], ['para']]),
    ch('g-a2-pp-7', 'Gracias ___ tu ayuda.', ['para', 'por', 'a', 'de'], 1),
    mt('g-a2-pp-8', 'Ordne zu.', [['Ich arbeite für eine Bank.', 'Trabajo para un banco.'], ['Danke für alles!', '¡Gracias por todo!'], ['zweimal pro Woche', 'dos veces por semana'], ['um besser zu sprechen', 'para hablar mejor']]),
  ],
};

export const futuro: GrammarTopic = {
  id: 'a2-futuro-perifrastico', level: 'A2', title: 'Zukunft: ir a + Infinitiv und Futur',
  summary: 'Pläne mit ir a + Infinitiv, Vorhersagen und Vermutungen mit dem Futur.',
  related: ['a1-presente-irregular'],
  sections: [
    {
      heading: 'ir a + Infinitiv (Plan, nahe Zukunft)',
      body: 'Die häufigste Form für Pläne und Absichten: **ir (Präsens) + a + Infinitiv**.',
      table: { head: ['', 'ir a + Infinitiv'], rows: [['yo', 'voy a viajar'], ['tú', 'vas a comer'], ['él/ella', 'va a vivir'], ['nosotros', 'vamos a salir'], ['vosotros', 'vais a hacer'], ['ellos', 'van a venir']] },
    },
    {
      heading: 'Futur (futuro simple)',
      body: 'Infinitiv + **-é, -ás, -á, -emos, -éis, -án** (für alle drei Gruppen): *hablaré, comerás, vivirá.* Unregelmäßige Stämme (gleiche Endungen): **tendr-** (tener), **vendr-** (venir), **saldr-** (salir), **pondr-** (poner), **podr-** (poder), **sabr-** (saber), **habr-** (haber), **har-** (hacer), **dir-** (decir), **querr-** (querer).\nVerwendung: **Vorhersagen** (*Mañana lloverá*), **Versprechen**, **Vermutungen über die Gegenwart** (*—¿Dónde está Pedro? —Estará en casa.* = wird wohl …).\n**Zeitangaben:** mañana, la semana que viene, el año próximo, dentro de dos días, el próximo mes.',
      examples: [
        { es: 'Este verano voy a visitar a mis abuelos.', de: 'Diesen Sommer werde ich meine Großeltern besuchen.' },
        { es: 'El año que viene tendré más tiempo.', de: 'Nächstes Jahr werde ich mehr Zeit haben.' },
        { es: 'Serán las tres.', de: 'Es wird wohl drei Uhr sein.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-fut-1', 'Mañana yo ___ ___ (ir a, estudiar) en la biblioteca.', [['voy'], ['a estudiar']]),
    gap('g-a2-fut-2', 'Mañana ___ (llover).', [['lloverá']]),
    gap('g-a2-fut-3', 'El año que viene nosotros ___ (viajar) a Chile.', [['viajaremos']]),
    gap('g-a2-fut-4', 'Ellos ___ (venir) el sábado.', [['vendrán']]),
    gap('g-a2-fut-5', 'Yo ___ (tener) tiempo la semana próxima.', [['tendré']]),
    gap('g-a2-fut-6', '¿Qué ___ (hacer, tú) este fin de semana?', [['vas a hacer', 'harás']]),
    ch('g-a2-fut-7', '„Er wird wohl zu Hause sein.“', ['Estaba en casa.', 'Estará en casa.', 'Estuvo en casa.', 'Está yendo a casa.'], 1),
    tr('g-a2-fut-8', 'Nächste Woche werde ich Spanisch lernen.', ['La semana que viene voy a aprender español', 'La semana próxima aprenderé español', 'La semana que viene aprenderé español', 'La próxima semana voy a aprender español']),
  ],
};
