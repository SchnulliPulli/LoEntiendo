import type { GrammarTopic } from '../../types';
import { ch, gap, mt, ord, tr } from './a2-helpers';

export const condAlt: GrammarTopic = {
  id: 'c1-condicionales-alternativas', level: 'C1', title: 'Bedingungen ohne si: de + Infinitiv, como, a no ser que …',
  summary: 'Auf C1 drückst du Bedingungen vielfältiger aus: de + Infinitiv, como + Subjuntivo (Drohung/Warnung), siempre que, con tal de que, a no ser que, en caso de que, salvo que – und mit dem Gerundio.',
  related: ['b2-condicionales', 'b2-subjuntivo-subordinadas', 'c1-subjuntivo-matices'],
  sections: [
    {
      heading: 'Statt si',
      body: '- **de + Infinitiv** (= si): *De haberlo sabido, no habría venido.* (= Si lo hubiera sabido …) · *De seguir así, suspenderás.*\n- **como + Subjuntivo**: Drohung oder Warnung: *Como no estudies, suspenderás.* · *Como vuelvas a llegar tarde, te quedas fuera.*\n- **Gerundio**: *Saliendo ahora, llegamos a tiempo.* (wenn wir jetzt losgehen)\n- **con + Infinitiv**: Minimalbedingung: *Con aprobar me conformo.*',
    },
    {
      heading: 'Konjunktionen + Subjuntivo',
      body: 'Alle folgenden stehen **immer mit Subjuntivo**:\n- **siempre que / siempre y cuando** (vorausgesetzt, dass): *Puedes salir siempre que vuelvas antes de las doce.*\n- **con tal (de) que** (Hauptsache): *Haré lo que sea con tal de que estés contenta.*\n- **a no ser que / a menos que / salvo que / excepto que** (es sei denn): *Iremos a la playa a no ser que llueva.*\n- **en caso de que** (falls): *En caso de que haya algún problema, llámame.*\n- **por si (acaso)** + Indikativ! (für den Fall, dass): *Llévate el paraguas por si llueve.*',
      examples: [
        { es: 'De ser cierto, sería un escándalo.', de: 'Wenn das stimmt, wäre es ein Skandal.' },
        { es: 'Te presto el coche siempre y cuando me lo devuelvas limpio.', de: 'Ich leihe dir das Auto, vorausgesetzt, du gibst es mir sauber zurück.' },
        { es: 'Como me mientas otra vez, se acabó.', de: 'Wenn du mich noch einmal anlügst, ist Schluss.' },
      ],
    },
  ],
  exercises: [
    gap('g-c1-ca-1', '___ haberlo sabido, te habría avisado.', [['De']], 'de + Infinitiv'),
    gap('g-c1-ca-2', 'Como no ___ (darse) prisa, perderemos el tren.', [['nos demos']]),
    gap('g-c1-ca-3', 'Iremos de excursión a no ser que ___ (hacer) mal tiempo.', [['haga']]),
    gap('g-c1-ca-4', 'Llévate una chaqueta por si ___ (refrescar).', [['refresca']], 'por si + Indikativ'),
    gap('g-c1-ca-5', 'En caso de que ___ (necesitar, tú) algo, avísame.', [['necesites']]),
    ch('g-c1-ca-6', 'Te dejo el libro siempre que me lo ___ el lunes.', ['devuelves', 'devuelvas', 'devolverás', 'devolvías'], 1),
    ch('g-c1-ca-7', 'De ___ así, no terminaremos nunca.', ['seguimos', 'sigamos', 'seguir', 'siguiendo'], 2),
    ch('g-c1-ca-8', '„Como no vengas …“ drückt meistens aus:', ['einen Grund', 'eine Drohung/Warnung', 'einen Vergleich', 'eine Zeitangabe'], 1),
    ch('g-c1-ca-9', 'Welche Konjunktion steht mit Indikativ?', ['a no ser que', 'en caso de que', 'por si', 'con tal de que'], 2),
    tr('g-c1-ca-10', 'Ich mache alles, Hauptsache du bist glücklich.', ['Hago lo que sea con tal de que seas feliz', 'Haré lo que sea con tal de que seas feliz', 'Hago cualquier cosa con tal de que seas feliz', 'Haré cualquier cosa con tal de que seas feliz']),
    tr('g-c1-ca-11', 'Wenn ich das gewusst hätte, wäre ich nicht gekommen.', ['De haberlo sabido, no habría venido', 'Si lo hubiera sabido, no habría venido', 'Si lo hubiera sabido, no hubiera venido', 'De haberlo sabido, no hubiera venido']),
    mt('g-c1-ca-12', 'Verbinde.', [['siempre que', 'vorausgesetzt, dass'], ['a menos que', 'es sei denn'], ['en caso de que', 'falls'], ['con tal de que', 'Hauptsache']]),
  ],
};

export const relAv: GrammarTopic = {
  id: 'c1-relativos-avanzados', level: 'C1', title: 'Relativsätze für Fortgeschrittene: cuyo, el cual, lo cual',
  summary: 'cuyo/-a/-os/-as (dessen/deren), Präposition + el/la cual/que, quien, lo cual/lo que für ganze Sätze und Relativsätze mit Subjuntivo.',
  related: ['b1-relativos', 'c1-registro-formal', 'c1-nominalizacion'],
  sections: [
    {
      heading: 'cuyo = dessen/deren',
      body: '**cuyo** richtet sich nach dem **Besitz** (nicht nach dem Besitzer!): *El autor, **cuya novela** leímos, viene mañana.* · *La empresa, **cuyos empleados** están en huelga …*\n- Kein Artikel nach cuyo: ~~cuyo el libro~~ → *cuyo libro*.\n- Gesprochen oft vermieden (*que su* gilt als fehlerhaft: ~~el chico que su padre~~).',
    },
    {
      heading: 'Präposition + Relativpronomen',
      body: '- Nach Präpositionen: **el/la/los/las que** oder **el/la/los/las cual(es)**: *la razón **por la cual** dimití* · *el edificio **en el que** trabajo*\n- Für Personen auch **quien/quienes**: *la persona **con quien** hablé*\n- **lo cual / lo que** bezieht sich auf einen ganzen Satz: *Llegó tarde, **lo cual** me molestó.*\n- **el cual** wirkt formeller und hilft bei Mehrdeutigkeit: *la hermana de Juan, **la cual** vive en Lima*.',
    },
    {
      heading: 'Relativsatz mit Subjuntivo',
      body: 'Ist das Bezugswort **unbekannt, gesucht oder verneint**, folgt Subjuntivo: *Busco un piso **que tenga** terraza.* · *No hay nadie **que lo sepa**.* · Bekannt → Indikativ: *Tengo un piso que **tiene** terraza.*',
      examples: [
        { es: 'Es una ciudad cuyas calles conozco de memoria.', de: 'Es ist eine Stadt, deren Straßen ich auswendig kenne.' },
        { es: 'Me dio varias razones, ninguna de las cuales me convenció.', de: 'Er nannte mir mehrere Gründe, von denen mich keiner überzeugte.' },
        { es: 'Quien mucho abarca, poco aprieta.', de: 'Wer zu viel auf einmal will, schafft nichts richtig.' },
      ],
    },
  ],
  exercises: [
    ch('g-c1-ra-1', 'La escritora, ___ libros se traducen a 30 idiomas, vive en Madrid.', ['cuyo', 'cuya', 'cuyos', 'cuyas'], 2, 'cuyo richtet sich nach libros'),
    ch('g-c1-ra-2', 'El país, ___ capital es Quito, se llama Ecuador.', ['cuyo', 'cuya', 'que su', 'del cual'], 1),
    gap('g-c1-ra-3', 'Esa es la razón por la ___ no vine.', [['cual']]),
    gap('g-c1-ra-4', 'Llegó dos horas tarde, lo ___ nos sorprendió a todos.', [['cual', 'que']]),
    gap('g-c1-ra-5', 'La persona con ___ hablé ayer es la directora.', [['quien', 'la que', 'la cual']]),
    gap('g-c1-ra-6', 'Necesitamos a alguien que ___ (hablar) chino.', [['hable']], 'unbekannte Person → Subj.'),
    gap('g-c1-ra-7', 'Conozco a alguien que ___ (hablar) chino.', [['habla']]),
    ch('g-c1-ra-8', 'Welcher Satz ist korrekt?', ['El vecino que su perro ladra …', 'El vecino cuyo perro ladra …', 'El vecino cuyo el perro ladra …', 'El vecino del cual perro ladra …'], 1),
    tr('g-c1-ra-9', 'Das ist das Haus, in dem ich geboren wurde.', ['Esta es la casa en la que nací', 'Esta es la casa en la cual nací', 'Esta es la casa donde nací', 'Esa es la casa en la que nací', 'Esa es la casa donde nací']),
    tr('g-c1-ra-10', 'Der Autor, dessen Roman ich lese, ist Chilene.', ['El autor cuya novela leo es chileno', 'El autor, cuya novela leo, es chileno', 'El autor cuya novela estoy leyendo es chileno', 'El autor, cuya novela estoy leyendo, es chileno']),
    ord('g-c1-ra-11', 'Es gibt niemanden, der das weiß.', ['No', 'hay', 'nadie', 'que', 'lo', 'sepa']),
  ],
};

export const marcadores: GrammarTopic = {
  id: 'c1-marcadores-discursivos', level: 'C1', title: 'Diskursmarker: o sea, de hecho, en cambio, a fin de cuentas',
  summary: 'Kleine Wörter mit großer Wirkung: umformulieren, präzisieren, entgegensetzen, abschwächen, zusammenfassen – mündlich wie schriftlich.',
  related: ['b2-conectores', 'c1-registro-formal', 'c2-ironia-pragmatica'],
  sections: [
    {
      heading: 'Funktionen',
      table: { head: ['Funktion', 'Marker', 'Beispiel'], rows: [['umformulieren', 'es decir, o sea, mejor dicho', 'Vuelvo el lunes, o sea, dentro de tres días.'], ['verstärken', 'de hecho, en realidad, es más', 'No me gusta el café; es más, lo odio.'], ['entgegensetzen', 'en cambio, sin embargo, no obstante', 'Él es tímido; su hermana, en cambio, no.'], ['nebenbei', 'por cierto, a propósito', 'Por cierto, ¿viste el partido?'], ['zusammenfassen', 'en definitiva, a fin de cuentas, en resumen', 'A fin de cuentas, lo importante es la salud.'], ['einschränken', 'en todo caso, de todos modos, al menos', 'No sé si vendrá; en todo caso, te aviso.']] },
      body: 'Diskursmarker stehen meist **zwischen Kommas** und verändern nicht den Inhalt, sondern zeigen, **wie** der Satz zum vorigen steht.',
    },
    {
      heading: 'Feine Unterschiede',
      body: '- **sin embargo / no obstante** (Gegensatz zum Erwarteten) ≠ **en cambio** (Vergleich zweier Dinge).\n- **es más** steigert: „ja sogar“. **de hecho** belegt: „tatsächlich“.\n- **o sea** ist mündlich, **es decir** neutral, **esto es** schriftlich.\n- **pues** am Satzanfang (mündlich) leitet eine Reaktion ein: *–¿Vienes? –Pues no sé.*',
    },
  ],
  exercises: [
    ch('g-c1-md-1', 'Mi hermano es muy ordenado; yo, ___, soy un desastre.', ['es decir', 'en cambio', 'es más', 'por cierto'], 1),
    ch('g-c1-md-2', 'No me apetece salir; ___, estoy agotada.', ['de hecho', 'en cambio', 'no obstante', 'a propósito'], 0),
    ch('g-c1-md-3', 'Llegaré pasado mañana, ___, el jueves.', ['o sea', 'sin embargo', 'por cierto', 'en cambio'], 0),
    ch('g-c1-md-4', 'El proyecto era caro; ___, lo aprobaron.', ['es decir', 'no obstante', 'es más', 'o sea'], 1),
    ch('g-c1-md-5', '___, ¿sabes algo de Marta?', ['Es decir', 'Por cierto', 'En cambio', 'Por consiguiente'], 1),
    ch('g-c1-md-6', 'No es buena idea; ___, es una locura.', ['es más', 'en cambio', 'por cierto', 'en todo caso'], 0),
    mt('g-c1-md-7', 'Ordne die Funktion zu.', [['es decir', 'umformulieren'], ['en definitiva', 'zusammenfassen'], ['a propósito', 'Themenwechsel'], ['en cambio', 'Gegenüberstellung']]),
    tr('g-c1-md-8', 'Letzten Endes zählt nur, dass wir gesund sind.', ['A fin de cuentas, lo único que importa es que estamos sanos', 'Al fin y al cabo, lo único que importa es que estamos sanos', 'En definitiva, lo único que importa es que estamos sanos', 'A fin de cuentas, lo único que cuenta es que estamos sanos']),
    tr('g-c1-md-9', 'No sé si podré ir; en todo caso, te llamo.', ['Ich weiß nicht, ob ich kommen kann; auf jeden Fall rufe ich dich an', 'Ich weiß nicht, ob ich gehen kann; jedenfalls rufe ich dich an', 'Ich weiß nicht, ob ich kommen kann; jedenfalls rufe ich dich an'], 'es-de'),
    gap('g-c1-md-10', 'Ganó la mayoría de los votos, ___ decir, el 52 %.', [['es']]),
  ],
};
