import type { GrammarTopic } from '../../types';
import { ch, gap, mt, tr } from './a2-helpers';

export const perifrasis: GrammarTopic = {
  id: 'b1-perifrasis', level: 'B1', title: 'Verbalperiphrasen: volver a, acabar de, dejar de, soler …',
  summary: 'Verb + (Präposition) + Infinitiv/Gerundio: Wiederholung, Abschluss, Beginn, Gewohnheit, Dauer.',
  related: ['a2-gerundio', 'c1-perifrasis-avanzadas'],
  sections: [
    {
      heading: 'Mit Infinitiv',
      body: '- **volver a** + Inf. = etwas **wieder** tun: *No vuelvas a llegar tarde.*\n- **acabar de** + Inf. = etwas **gerade eben** getan haben: *Carlos acaba de salir.*\n- **dejar de** + Inf. = mit etwas **aufhören**: *Quiero dejar de fumar.*\n- **empezar a / ponerse a** + Inf. = **anfangen** (ponerse a: plötzlich): *Se puso a llorar.*\n- **soler** (o→ue) + Inf. = etwas **normalerweise / gewöhnlich** tun: *Los domingos suelo levantarme tarde.* (Im Imperfecto: *solía* = früher pflegte ich)\n- **tener que / deber / hay que** + Inf. = Pflicht, Rat, allgemeine Notwendigkeit\n- **estar a punto de** + Inf. = **kurz davor sein**: *Estoy a punto de terminar.*',
    },
    {
      heading: 'Mit Gerundio',
      body: '- **seguir / continuar** + Ger. = **weiterhin**: *Sigue lloviendo.*\n- **llevar** + Zeit + Ger. = **seit** (Dauer bis jetzt): *Llevo un año estudiando aquí.* Verneint: **llevar + Zeit + sin + Inf.**: *Llevo dos días sin dormir.*\n- **ir** + Ger. = **nach und nach**: *Voy mejorando.*\n- **acabar** + Ger. = **schließlich**: *Acabó aceptando la oferta.*',
      examples: [
        { es: 'Acabo de llegar a casa; todavía no he cenado.', de: 'Ich bin gerade nach Hause gekommen; ich habe noch nicht gegessen.' },
        { es: 'De niño solía pasar los veranos en el pueblo.', de: 'Als Kind verbrachte ich die Sommer gewöhnlich im Dorf.' },
        { es: 'Llevo tres semanas sin ver a mis amigos.', de: 'Ich habe meine Freunde seit drei Wochen nicht gesehen.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-pe-1', 'Mi hermano ___ ___ fumar el año pasado. (aufhören)', [['dejó'], ['de']]),
    gap('g-b1-pe-2', '¡No ___ ___ hacerlo nunca más! (wieder, tú)', [['vuelvas'], ['a']]),
    gap('g-b1-pe-3', 'El tren ___ ___ salir; lo hemos perdido por un minuto. (gerade eben)', [['acaba'], ['de']]),
    gap('g-b1-pe-4', 'Los sábados ___ (soler, yo) ir al mercado.', [['suelo']]),
    gap('g-b1-pe-5', '___ dos horas esperando el autobús. (llevar, nosotros)', [['Llevamos']]),
    gap('g-b1-pe-6', 'A pesar de la lluvia, los niños ___ jugando en el parque. (weiterhin)', [['siguen', 'continúan']]),
    ch('g-b1-pe-7', '„Ich habe seit drei Tagen nicht geschlafen.“', ['Llevo tres días sin dormir.', 'Llevo tres días durmiendo.', 'Dejo tres días de dormir.', 'Acabo de dormir tres días.'], 0),
    mt('g-b1-pe-8', 'Ordne zu.', [['volver a', 'wieder tun'], ['acabar de', 'gerade getan haben'], ['dejar de', 'aufhören'], ['soler', 'gewöhnlich tun'], ['ponerse a', 'plötzlich anfangen']]),
    tr('g-b1-pe-9', 'Ich bin gerade angekommen.', ['Acabo de llegar']),
  ],
};

export const conectores: GrammarTopic = {
  id: 'b1-conectores', level: 'B1', title: 'Konnektoren & Zeitangaben: como, porque, aunque, así que, desde que …',
  summary: 'Gründe, Folgen, Gegensätze und Zeitbezüge verbinden – die Werkzeuge für zusammenhängendes Erzählen.',
  related: ['a2-tiempo-hace-durante', 'b2-conectores', 'b1-subjuntivo-conectores'],
  sections: [
    {
      heading: 'Grund, Folge, Gegensatz',
      body: '- **porque** (weil) steht meist in der Satzmitte: *No voy porque estoy cansado.*\n- **como** (da) steht **am Satzanfang**: *Como estoy cansado, no voy.*\n- **es que** (Entschuldigung, mündlich): *—¿Por qué no viniste? —Es que estaba enfermo.*\n- **así que / de modo que / por eso / por lo tanto** = Folge: *Estaba enfermo, así que no fui a clase.*\n- **aunque** (obwohl), **sin embargo / no obstante** (jedoch), **pero / sino** (aber / sondern): *No es caro, sino barato.*',
    },
    {
      heading: 'Zeitbezüge',
      body: '- **desde** + Zeitpunkt: *desde 2010* · **desde hace** + Zeitraum: *desde hace dos años* · **desde que** + Verb: *desde que volvió*\n- Erzählen: **entonces, luego, más tarde, al final, de repente, en ese momento, mientras**\n- Rückblick/Erzählung in der Vergangenheit: **aquel día, la semana anterior, el día siguiente, a la mañana siguiente, dos días antes / después**',
      examples: [
        { es: 'Como no tenía dinero, no fui de vacaciones.', de: 'Da ich kein Geld hatte, fuhr ich nicht in Urlaub.' },
        { es: 'No lo he visto desde que se mudó.', de: 'Ich habe ihn nicht gesehen, seit er umgezogen ist.' },
        { es: 'Llovía mucho; sin embargo, salimos a pasear.', de: 'Es regnete stark; trotzdem gingen wir spazieren.' },
      ],
    },
  ],
  exercises: [
    ch('g-b1-cn-1', '___ no tenía tiempo, no te llamé.', ['Porque', 'Como', 'Así que', 'Sin embargo'], 1, 'Am Satzanfang: como.'),
    gap('g-b1-cn-2', 'Perdí el autobús, ___ ___ llegué tarde. (also)', [['así'], ['que']]),
    gap('g-b1-cn-3', 'Vivo en Madrid ___ 2018.', [['desde']]),
    gap('g-b1-cn-4', 'No he vuelto a verla ___ ___ terminamos el curso.', [['desde'], ['que']]),
    gap('g-b1-cn-5', 'Toco el piano ___ ___ diez años.', [['desde'], ['hace']]),
    ch('g-b1-cn-6', 'No es alemán, ___ austriaco.', ['pero', 'sino', 'aunque', 'como'], 1),
    ch('g-b1-cn-7', 'Estudió mucho; ___, no aprobó.', ['por eso', 'sin embargo', 'como', 'así que'], 1),
    tr('g-b1-cn-8', 'Da es regnete, blieben wir zu Hause.', ['Como llovía, nos quedamos en casa', 'Como llovía nos quedamos en casa']),
  ],
};

export const siCondiciones: GrammarTopic = {
  id: 'b1-si-condiciones', level: 'B1', title: 'Reale Bedingungen: si + Präsens, depende de si, cuando + Subjuntivo',
  summary: 'Was passiert, wenn …? Reale Bedingungen mit si und die Abgrenzung zu cuando.',
  related: ['b1-futuro-simple', 'b2-condicionales', 'b1-subjuntivo-conectores'],
  sections: [
    {
      heading: 'si + Präsens',
      body: '**Si + Präsens Indikativ**, Hauptsatz im **Präsens, Futur oder Imperativ**.\n- *Si tengo tiempo, voy al cine.* (allgemein/Gewohnheit)\n- *Si llueve, no saldré.* (Zukunft)\n- *Si tienes hambre, come algo.* (Rat)\n\n**Nie Futur oder Subjuntivo Präsens nach si!** Falsch: *~~Si lloverá~~ / ~~Si llueva~~*.\n**depende de si** = es hängt davon ab, ob: *—¿Vienes? —Depende de si termino pronto.*\n**si** als indirekte Frage („ob“): *No sé si viene.*',
    },
    {
      heading: 'si oder cuando?',
      body: '- **si** = falls (unsicher, ob es passiert): *Si me llama, se lo digo.*\n- **cuando** = wenn/sobald (sicher, nur die Zeit ist offen) + **Subjuntivo** für Zukunft: *Cuando me llame, se lo diré.*',
      examples: [
        { es: 'Si no cambiamos nuestros hábitos, desaparecerán muchas especies.', de: 'Wenn wir unsere Gewohnheiten nicht ändern, werden viele Arten verschwinden.' },
        { es: 'Cuando tenga tiempo, iré a verte.', de: 'Wenn ich Zeit habe, komme ich dich besuchen.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-si-1', 'Si ___ (llover) mañana, no iremos a la playa.', [['llueve']]),
    gap('g-b1-si-2', 'Si tienes frío, ___ (ponerse, tú) la chaqueta.', [['ponte']]),
    gap('g-b1-si-3', 'Si estudias, ___ (aprobar, tú) el examen.', [['aprobarás', 'apruebas']]),
    gap('g-b1-si-4', 'Cuando ___ (terminar, yo) la carrera, viajaré por Asia.', [['termine']]),
    ch('g-b1-si-5', 'Welcher Satz ist falsch?', ['Si viene, la llamo.', 'Si vendrá, la llamo.', 'Cuando venga, la llamo.', 'Si viene, la llamaré.'], 1),
    ch('g-b1-si-6', '—¿Vas a la fiesta? —___ si me encuentro mejor.', ['Depende de', 'Depende', 'Cuando', 'Aunque'], 0),
    tr('g-b1-si-7', 'Wenn du Zeit hast, ruf mich an.', ['Si tienes tiempo, llámame', 'Si tienes tiempo llámame', 'Cuando tengas tiempo, llámame']),
  ],
};

export const impersonal: GrammarTopic = {
  id: 'b1-impersonal-se', level: 'B1', title: 'Unpersönliche Sätze: se, la gente, todo el mundo, la mayoría',
  summary: 'Das deutsche „man“: se + 3. Person, die 3. Person Plural und Mengenausdrücke mit der richtigen Verbform.',
  related: ['b2-pasiva', 'a2-imperativo-recetas'],
  sections: [
    {
      heading: 'Möglichkeiten für „man“',
      body: '- **se + Verb (3. Person):** *En España se cena tarde.* Mit Objekt richtet sich das Verb nach ihm: *Se vende piso. · Se venden pisos.* (pasiva refleja)\n- **3. Person Plural** ohne Subjekt (unbestimmte „sie“): *Dicen que mañana nevará. · Llaman a la puerta.*\n- **uno / una** (bei reflexiven Verben, da „se se“ unmöglich ist): *Uno se acostumbra a todo.*\n- **la gente + Singular**: *La gente come mucho pan.*\n- **tú** generisch (mündlich): *Si estudias, aprendes.*',
    },
    {
      heading: 'Mengenausdrücke',
      body: '- **todo el mundo** (alle) + **Singular**: *Todo el mundo tiene móvil.*\n- **la mayoría de + Plural** → Verb im Singular oder Plural möglich: *La mayoría de mis amigos vive / viven en Madrid.*\n- **cada uno** + Singular, **nadie** + Singular, **ninguno de** + Singular: *Ninguno de nosotros lo sabe.*\n- Prozent: *El 60 % de los españoles vive en ciudades.*',
      examples: [
        { es: 'En este restaurante se come muy bien.', de: 'In diesem Restaurant isst man sehr gut.' },
        { es: 'Se buscan camareros con experiencia.', de: 'Kellner mit Erfahrung gesucht.' },
        { es: 'Dicen que el examen será difícil.', de: 'Man sagt, die Prüfung wird schwer.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-im-1', 'En Alemania ___ (comer) pronto. (man)', [['se come']]),
    gap('g-b1-im-2', '___ ___ (alquilar) habitaciones. (Schild, Plural)', [['Se'], ['alquilan']]),
    gap('g-b1-im-3', 'Todo el mundo ___ (saber) que es verdad.', [['sabe']]),
    gap('g-b1-im-4', '___ (decir) que va a llover. (man sagt)', [['Dicen']]),
    gap('g-b1-im-5', 'En verano ___ ___ (levantarse) temprano. (man, reflexiv)', [['uno'], ['se levanta']]),
    ch('g-b1-im-6', 'Welcher Satz ist korrekt?', ['Se vende coches.', 'Se venden coches.', 'Se vendemos coches.', 'Venden se coches.'], 1),
    tr('g-b1-im-7', 'Hier spricht man Spanisch.', ['Aquí se habla español', 'Se habla español aquí']),
  ],
};

export const estiloIndirecto: GrammarTopic = {
  id: 'b1-estilo-indirecto', level: 'B1', title: 'Indirekte Rede: Aussagen, Fragen, Aufforderungen',
  summary: 'Was jemand gesagt hat, wiedergeben – mit Zeitverschiebung, Pronomenwechsel und Subjuntivo bei Aufforderungen.',
  related: ['b1-condicional', 'b1-pluscuamperfecto', 'b1-subjuntivo-deseos-emocion'],
  sections: [
    {
      heading: 'Einleitungsverb im Präsens oder Perfekt',
      body: 'Wenn das Einleitungsverb im **Präsens oder Perfekt** steht (*dice que, ha dicho que*), bleiben die Zeiten **gleich** – nur Personen, Pronomen und Ortsangaben ändern sich.\n- „Voy al cine.“ → *Dice que va al cine.*\n- **Fragen:** Ja/Nein-Frage → **si**: „¿Vienes?“ → *Me pregunta si voy.* · W-Frage → Fragewort bleibt: „¿Dónde vives?“ → *Me pregunta dónde vivo.*\n- **Aufforderungen (Imperativ) → que + Subjuntivo**: „¡Estudia!“ → *Me dice que estudie.*',
    },
    {
      heading: 'Einleitungsverb in der Vergangenheit',
      body: 'Mit *dijo / decía / había dicho* verschieben sich die Zeiten (wenn die Aussage nicht mehr aktuell ist):',
      table: { head: ['Direkte Rede', 'Indirekte Rede (dijo que …)'], rows: [
        ['Präsens: „Estoy cansada.“', 'Imperfecto: estaba cansada'],
        ['Perfecto / Indefinido: „He / Hice …“', 'Pluscuamperfecto: había hecho'],
        ['Futur: „Iré.“', 'Condicional: iría'],
        ['ir a: „Voy a llamar.“', 'iba a llamar'],
        ['Imperativ: „¡Ven!“', 'que + Subj. Imperfecto: que fuera (B2) – im Kurs oft: me pidió que viniera'],
        ['Imperfecto / Pluscuamperfecto / Condicional', 'bleiben gleich'],
      ] },
    },
    {
      heading: 'Weitere Änderungen',
      body: '- Pronomen & Possessiva: *yo → él/ella, mi → su, te → me*\n- Zeit/Ort: *hoy → aquel día, mañana → al día siguiente, ayer → el día anterior, aquí → allí, este → ese/aquel*\n- Verben: *venir ↔ ir, traer ↔ llevar* je nach Perspektive.\n- Statt *decir* abwechseln: *explicar, contar, comentar, preguntar, pedir, aconsejar, recomendar.*',
      examples: [
        { es: 'Ana: «Mañana te llamo». → Ana dijo que me llamaría al día siguiente.', de: 'Ana sagte, sie würde mich am nächsten Tag anrufen.' },
        { es: 'Mi madre: «¡Ordena tu cuarto!» → Mi madre me ha dicho que ordene mi cuarto.', de: 'Meine Mutter hat mir gesagt, ich solle mein Zimmer aufräumen.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-ei-1', '„Estoy cansado.“ → Dice que ___ cansado.', [['está']]),
    gap('g-b1-ei-2', '„¿Tienes hambre?“ → Me pregunta ___ tengo hambre.', [['si']]),
    gap('g-b1-ei-3', '„¡Cierra la puerta!“ → Me dice que ___ la puerta.', [['cierre']]),
    gap('g-b1-ei-4', '„Estoy cansada.“ → Dijo que ___ cansada.', [['estaba']]),
    gap('g-b1-ei-5', '„Iré a la fiesta.“ → Dijo que ___ a la fiesta.', [['iría']]),
    gap('g-b1-ei-6', '„He perdido las llaves.“ → Dijo que ___ ___ las llaves.', [['había'], ['perdido']]),
    gap('g-b1-ei-7', '„¿Dónde vives?“ → Me preguntó dónde ___.', [['vivía']]),
    ch('g-b1-ei-8', '„Mañana vengo.“ (gestern gesagt) → Dijo que …', ['mañana viene', 'al día siguiente vendría', 'mañana vendrá', 'al día siguiente viene'], 1),
    tr('g-b1-ei-9', 'Er hat gesagt, dass er keine Zeit hat.', ['Ha dicho que no tiene tiempo', 'Dice que no tiene tiempo']),
  ],
};

export const sentimiento: GrammarTopic = {
  id: 'b1-verbos-sentimiento', level: 'B1', title: 'Gefühle ausdrücken: Verben wie gustar + Infinitiv / que + Subjuntivo',
  summary: 'me molesta, me preocupa, me pone nervioso, me hace ilusión … – mit Nomen, Infinitiv oder que + Subjuntivo.',
  related: ['a1-gustar', 'b1-subjuntivo-deseos-emocion'],
  sections: [
    {
      heading: 'Drei Muster',
      body: 'Verben wie **gustar**: das Gefühl ist „Subjekt“, die Person steht als indirektes Objekt (me/te/le …).\n1. **+ Nomen** (Verb passt sich an): *Me molesta el ruido. · Me encantan los gatos.*\n2. **+ Infinitiv** (gleiche Person / allgemein): *Me hace ilusión ir al concierto.*\n3. **+ que + Subjuntivo** (andere Person): *Me molesta que llegues tarde. · Me pone nerviosa que me mire.*\n\nWeitere: *me preocupa, me da miedo, me da pena, me da vergüenza, me sorprende, me fastidia, me aburre, me alegra, me pone triste/contento, me importa, me interesa, me da igual.*',
    },
    {
      heading: 'Reflexive Gefühlsverben',
      body: 'Mit **alegrarse de, preocuparse por, enfadarse con / por, sorprenderse de, quejarse de, avergonzarse de**: Person = Subjekt.\n- *Me alegro de verte.* (gleiche Person) · *Me alegro de que estés aquí.* (andere Person)',
      examples: [
        { es: 'Me preocupa que no duermas bien.', de: 'Es macht mir Sorgen, dass du nicht gut schläfst.' },
        { es: 'A mi padre le pone de mal humor esperar.', de: 'Warten macht meinen Vater schlecht gelaunt.' },
        { es: 'Nos sorprende que no haya nadie.', de: 'Es überrascht uns, dass niemand da ist.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-vs-1', 'Me ___ (molestar) los ruidos por la noche.', [['molestan']]),
    gap('g-b1-vs-2', 'Me preocupa que mi hermano no ___ (comer) bien.', [['coma']]),
    gap('g-b1-vs-3', 'Me hace ilusión ___ (viajar) a México.', [['viajar']]),
    gap('g-b1-vs-4', 'A Laura le da miedo que sus hijos ___ (salir) solos.', [['salgan']]),
    gap('g-b1-vs-5', 'Me alegro de que ___ (venir, vosotros).', [['vengáis']]),
    ch('g-b1-vs-6', '„Es nervt mich, dass du immer zu spät kommst.“', ['Me molesta que siempre llegas tarde.', 'Me molesta que siempre llegues tarde.', 'Me molesto que siempre llegues tarde.', 'Molesta me llegar tarde.'], 1),
    tr('g-b1-vs-7', 'Mir ist es peinlich, Spanisch zu sprechen.', ['Me da vergüenza hablar español', 'Me da vergüenza hablar en español']),
  ],
};

export const relativos: GrammarTopic = {
  id: 'b1-relativos', level: 'B1', title: 'Relativsätze: que, donde, lo que, el que – Indikativ oder Subjuntivo',
  summary: 'Relativpronomen, Präposition + Artikel + que, und der Moduswechsel bei bekanntem vs. unbekanntem Bezug.',
  related: ['b1-subjuntivo-conectores', 'b2-conectores'],
  sections: [
    {
      heading: 'Die Pronomen',
      body: '- **que**: das häufigste, für Personen und Sachen: *El libro que leo. · La chica que vive aquí.*\n- **Präposition + el/la/los/las + que**: *La ciudad en la que nací. · El amigo con el que viajé.*\n- **quien(es)**: Personen, nach Präposition: *La persona con quien hablé.*\n- **donde**: Ort: *El barrio donde vivo.*\n- **lo que** = „was“ (Sachverhalt): *No entiendo lo que dices. · Lo que más me gusta es …*\n- **cuyo/-a/-os/-as** (dessen, deren, formell): *El autor cuya novela leí.*',
    },
    {
      heading: 'Indikativ oder Subjuntivo?',
      body: '- **Indikativ**: Der Bezug ist **bekannt / existiert**: *Busco al chico que habla chino.* (einen bestimmten)\n- **Subjuntivo**: Der Bezug ist **unbekannt, hypothetisch oder existiert nicht**: *Busco un chico que hable chino.* (irgendeinen) · *No hay nadie que lo sepa.* · *Haz lo que quieras.*',
      examples: [
        { es: 'Tengo un compañero que cocina muy bien.', de: 'Ich habe einen Mitbewohner, der sehr gut kocht.' },
        { es: 'Quiero un piso que tenga balcón.', de: 'Ich möchte eine Wohnung, die einen Balkon hat.' },
        { es: 'Esa es la empresa para la que trabajo.', de: 'Das ist die Firma, für die ich arbeite.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-re-1', 'Este es el pueblo ___ nació mi madre. (wo)', [['donde', 'en el que']]),
    gap('g-b1-re-2', 'No entiendo ___ ___ quieres decir.', [['lo'], ['que']]),
    gap('g-b1-re-3', 'Busco una persona que ___ (saber) programar.', [['sepa']]),
    gap('g-b1-re-4', 'Conozco a una persona que ___ (saber) programar.', [['sabe']]),
    gap('g-b1-re-5', 'La amiga con ___ ___ viajé se llama Inés.', [['la'], ['que']]),
    gap('g-b1-re-6', 'No hay nadie que ___ (querer) trabajar el domingo.', [['quiera']]),
    ch('g-b1-re-7', 'Haz ___ quieras.', ['que', 'lo que', 'el que', 'cual'], 1),
    tr('g-b1-re-8', 'Ich suche ein Hotel, das nicht teuer ist.', ['Busco un hotel que no sea caro']),
  ],
};

export const valoraciones: GrammarTopic = {
  id: 'b1-valoraciones', level: 'B1', title: 'Bewerten: es lógico que, está mal que, me parece … que + Subjuntivo; lo de',
  summary: 'Wertende Ausdrücke mit ser/estar/parecer verlangen den Subjuntivo – Tatsachenaussagen den Indikativ.',
  related: ['b1-subjuntivo-deseos-emocion', 'a2-opinion-valoracion', 'c1-lo-neutro'],
  sections: [
    {
      heading: 'Wertung + que + Subjuntivo',
      body: '- **es + Adjektiv/Nomen + que**: *Es lógico / normal / raro / una pena / injusto que …*\n- **está bien / mal que**: *Está mal que mientas.*\n- **me parece + Adjektiv/Nomen + que**: *Me parece fatal / genial / un horror que haya tanta basura.*\n- Gleiche Person oder allgemein → **Infinitiv**: *Es importante dormir bien.*\n- **Tatsachen** (es verdad / cierto / evidente / obvio / está claro que) → **Indikativ**; verneint → Subjuntivo: *No es verdad que sea caro.*',
    },
    {
      heading: 'lo de / lo que',
      body: '- **lo de + Nomen/Infinitiv** = „die Sache mit …“: *¿Sabes lo de Ana? · Lo de ir al cine, ¿sigue en pie?*\n- **lo + Adjektiv** = „das …e“: *Lo bueno es que … · Lo peor fue el viaje.*',
      examples: [
        { es: 'Es lógico que estés cansado después de tanto trabajo.', de: 'Es ist logisch, dass du nach so viel Arbeit müde bist.' },
        { es: 'Me parece genial que hayáis venido.', de: 'Ich finde es toll, dass ihr gekommen seid.' },
        { es: 'Lo malo es que no tenemos tiempo.', de: 'Das Schlechte ist, dass wir keine Zeit haben.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-va-1', 'Es normal que ___ (estar, tú) nervioso antes del examen.', [['estés']]),
    gap('g-b1-va-2', 'Está mal que la gente ___ (tirar) basura al suelo.', [['tire']]),
    gap('g-b1-va-3', 'Me parece injusto que no nos ___ (pagar, ellos) más.', [['paguen']]),
    gap('g-b1-va-4', 'Es evidente que el clima ___ (cambiar).', [['cambia', 'está cambiando']]),
    gap('g-b1-va-5', 'Es importante ___ (beber) mucha agua. (allgemein)', [['beber']]),
    ch('g-b1-va-6', '¿Te has enterado de ___ Pedro? ¡Se ha casado!', ['lo de', 'lo que', 'el de', 'que'], 0),
    tr('g-b1-va-7', 'Das Beste ist, dass wir zusammen sind.', ['Lo mejor es que estamos juntos']),
  ],
};

export const verbosPrep: GrammarTopic = {
  id: 'b1-verbos-preposicion', level: 'B1', title: 'Verben mit Präposition: pensar en, soñar con, depender de …',
  summary: 'Viele Verben verlangen eine feste Präposition – oft eine andere als im Deutschen.',
  related: ['a1-preposiciones', 'a2-por-para'],
  sections: [
    {
      heading: 'Die wichtigsten',
      body: '- **a**: *empezar a, aprender a, ayudar a, invitar a, acostumbrarse a, atreverse a, negarse a, oler a (riechen nach)*\n- **de**: *acordarse de, olvidarse de, depender de, enamorarse de, darse cuenta de, tratar de (versuchen), quejarse de, alegrarse de, despedirse de, cansarse de*\n- **en**: *pensar en, confiar en, consistir en, insistir en, fijarse en, quedar en (vereinbaren), tardar … en*\n- **con**: *soñar con, casarse con, contar con, quedar con (sich treffen), enfadarse con, encontrarse con*\n- **por**: *preocuparse por, interesarse por, preguntar por, luchar por*\n- Vor **que** bleibt die Präposition: *Me alegro **de que** vengas.* · *Confío **en que** todo salga bien.*',
      table: { head: ['Spanisch', 'Deutsch', 'Achtung'], rows: [
        ['pensar en', 'denken an', '≠ pensar de = halten von'], ['soñar con', 'träumen von', ''], ['casarse con', 'heiraten (jdn.)', ''], ['depender de', 'abhängen von', ''],
        ['quedar con', 'sich verabreden mit', 'quedar en = vereinbaren'], ['tardar … en', '… brauchen, um', 'Tardo una hora en llegar.'],
      ] },
    },
  ],
  exercises: [
    gap('g-b1-vp-1', 'Siempre pienso ___ ti.', [['en']]),
    gap('g-b1-vp-2', 'Anoche soñé ___ mi abuela.', [['con']]),
    gap('g-b1-vp-3', 'Todo depende ___ tiempo que haga. (de + el)', [['del']]),
    gap('g-b1-vp-4', '¿Te acuerdas ___ nuestro primer viaje?', [['de']]),
    gap('g-b1-vp-5', 'Ana se casó ___ un italiano.', [['con']]),
    gap('g-b1-vp-6', 'Tardo media hora ___ llegar al trabajo.', [['en']]),
    gap('g-b1-vp-7', 'Me preocupo mucho ___ mis notas.', [['por']]),
    mt('g-b1-vp-8', 'Ordne zu.', [['confiar en', 'vertrauen auf'], ['darse cuenta de', 'bemerken'], ['tratar de', 'versuchen'], ['contar con', 'rechnen mit'], ['oler a', 'riechen nach']]),
  ],
};
