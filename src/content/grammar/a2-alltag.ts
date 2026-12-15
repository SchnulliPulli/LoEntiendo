import type { GrammarTopic } from '../../types';
import { ch, gap, mt, ord, tr } from './a2-helpers';

export const cortesia: GrammarTopic = {
  id: 'a2-cortesia-deseos', level: 'A2', title: 'Höflich bitten & Wünsche äußern',
  summary: 'quería / quisiera / me gustaría, ¿podría…?, ¿te importa…? – freundlich fragen, bestellen und Wünsche ausdrücken.',
  related: ['a2-imperfecto', 'a1-saber-poder'],
  sections: [
    {
      heading: 'Höfliche Formen',
      body: '- **Quería + Nomen / Infinitiv** (Imperfecto der Höflichkeit): *Quería una habitación doble.* · *Quería preguntar una cosa.*\n- **Quisiera** (sehr höflich): *Quisiera reservar una mesa.*\n- **Me gustaría + Infinitiv** (Wunsch): *Me gustaría viajar a Argentina.*\n- **¿Podría(s) + Infinitiv?** (Bitte): *¿Podría ayudarme?* – *¿Podrías repetir, por favor?*\n- **¿Puede / Puedes + Infinitiv?** (normale Bitte)\n- **¿Te importa / le importa + Infinitiv?**: *¿Te importa cerrar la ventana?* – Antwort: *No, claro, no me importa.*',
    },
    {
      heading: 'Wünsche, Lust, Absichten',
      body: '- **querer + Infinitiv**: *Quiero aprender español.*\n- **tener ganas de + Infinitiv / Nomen**: *Tengo ganas de salir.*\n- **me encantaría / me apetece + Infinitiv**: *Me apetece un café.*\n- **Pläne**: *pensar + Infinitiv* (vorhaben), *esperar + Infinitiv* (hoffen).\n\nDie Form *-ría* (gustaría, podría, querría) ist das **Konditional** – im Kurs genügen dir die genannten Wendungen als feste Bausteine.',
      examples: [
        { es: 'Buenos días, quería información sobre el curso.', de: 'Guten Tag, ich hätte gern Informationen zum Kurs.' },
        { es: '¿Podría decirme dónde está la estación?', de: 'Könnten Sie mir sagen, wo der Bahnhof ist?' },
        { es: 'Me gustaría estudiar en Salamanca.', de: 'Ich würde gern in Salamanca studieren.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-cor-1', '___ una mesa para cuatro personas, por favor. (höflich, Imperfecto)', [['Quería', 'Quisiera']]),
    gap('g-a2-cor-2', '¿___ ayudarme con las maletas? (Bitte, Konditional von poder, usted)', [['Podría']]),
    gap('g-a2-cor-3', 'Me ___ visitar Colombia algún día.', [['gustaría']]),
    gap('g-a2-cor-4', 'Tengo ___ de ir a la playa.', [['ganas']]),
    ch('g-a2-cor-5', 'Welche Bitte ist am höflichsten?', ['Dame la cuenta.', 'Quiero la cuenta.', '¿Podría traerme la cuenta, por favor?', 'La cuenta.'], 2),
    tr('g-a2-cor-6', 'Ich möchte ein Zimmer für zwei Nächte reservieren.', ['Quería reservar una habitación para dos noches', 'Quisiera reservar una habitación para dos noches', 'Me gustaría reservar una habitación para dos noches']),
    ord('g-a2-cor-7', 'Könntest du das bitte wiederholen?', ['¿Podrías', 'repetir', 'eso,', 'por', 'favor?']),
  ],
};

export const imperativo: GrammarTopic = {
  id: 'a2-imperativo-recetas', level: 'A2', title: 'Imperativ (bejahend) & Rezepte',
  summary: 'Anweisungen und Rezepte: Imperativ für tú/usted, unregelmäßige Formen und das unpersönliche se.',
  related: ['a2-pronombres-od-oi', 'a1-pronombres-objeto'],
  sections: [
    {
      heading: 'Bejahter Imperativ',
      body: '- **tú**: Form der **3. Person Singular Präsens**: *habla, come, escribe, cierra (e→ie bleibt), vuelve*.\n- **vosotros**: Infinitiv, -r → **-d**: *hablad, comed, escribid.*\n- **usted / ustedes**: „gegenteiliger Vokal“: -ar → **-e / -en**, -er/-ir → **-a / -an**: *hable, hablen · coma, coman · escriba, escriban.*\n\n**8 unregelmäßige tú-Formen:** *decir → **di**, hacer → **haz**, ir → **ve**, poner → **pon**, salir → **sal**, ser → **sé**, tener → **ten**, venir → **ven**.',
      table: { head: ['Infinitiv', 'tú', 'usted'], rows: [['hablar', 'habla', 'hable'], ['comer', 'come', 'coma'], ['abrir', 'abre', 'abra'], ['hacer', 'haz', 'haga'], ['poner', 'pon', 'ponga'], ['venir', 'ven', 'venga']] },
    },
    {
      heading: 'Pronomen',
      body: 'Beim bejahten Imperativ werden Pronomen **angehängt** (Akzent wandert!): *Dímelo. · Ábrela. · Siéntate. · Levántate.* Bei Verneinung (no + Konjunktiv, *No lo abras*) – das lernst du auf B1.',
    },
    {
      heading: 'Rezepte: unpersönliches se',
      body: 'In Rezepten ist **se + 3. Person** üblich: *Se pelan las patatas y se cortan en trozos.* (Singular/Plural nach dem Objekt.) Alternativ der Infinitiv: *Cortar la cebolla.*\n**Mengen:** *200 gramos de harina, un kilo de tomates, una cucharada de aceite, una pizca de sal, un vaso de leche, un diente de ajo.* Beachte immer **de**.',
      examples: [
        { es: 'Pon el agua a hervir y añade la sal.', de: 'Stell das Wasser zum Kochen auf und gib das Salz dazu.' },
        { es: 'Se fríe la cebolla en aceite durante cinco minutos.', de: 'Die Zwiebel wird fünf Minuten in Öl angebraten.' },
        { es: 'Siéntese, por favor.', de: 'Setzen Sie sich bitte.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-imv-1', '___ (hablar, tú) más despacio, por favor.', [['Habla']]),
    gap('g-a2-imv-2', '___ (abrir, tú) la ventana.', [['Abre']]),
    gap('g-a2-imv-3', '___ (hacer, tú) los deberes ahora.', [['Haz']]),
    gap('g-a2-imv-4', '___ (venir, tú) aquí.', [['Ven']]),
    gap('g-a2-imv-5', '___ (poner, usted) la mesa, por favor.', [['Ponga']]),
    gap('g-a2-imv-6', 'Se ___ (cortar) las cebollas y se ___ (freír) en aceite.', [['cortan'], ['fríen']]),
    ch('g-a2-imv-7', 'Imperativ von „sentarse“ (tú):', ['Sienta te.', 'Siéntate.', 'Te sienta.', 'Sentarte.'], 1),
    mt('g-a2-imv-8', 'Ordne zu.', [['una pizca', 'eine Prise'], ['una cucharada', 'ein Esslöffel'], ['un diente de ajo', 'eine Knoblauchzehe'], ['un kilo', 'ein Kilo']]),
  ],
};

export const posicion: GrammarTopic = {
  id: 'a2-posicion-espacio', level: 'A2', title: 'Wohnung & Lage: hay, estar, tener und Ortspräpositionen',
  summary: 'Wohnungen und Räume beschreiben und sagen, wo etwas steht – mit den richtigen Verben und Ortsangaben.',
  related: ['a1-lugar-camino', 'a2-ser-vs-estar'],
  sections: [
    {
      heading: 'hay, estar, tener, ser',
      body: '- **hay** (Unbestimmtes, mit unbestimmtem Artikel/Zahl): *En mi piso hay tres habitaciones. Hay un sofá.*\n- **estar** (Bestimmtes, mit bestimmtem Artikel/Possessiv): *El sofá está en el salón.*\n- **tener** (Ausstattung): *Mi piso tiene dos baños y una terraza.*\n- **ser + Material / Eigenschaft**: *La mesa es de madera. El piso es luminoso.*\n- **estar + Zustand**: *La cocina está ordenada.*',
    },
    {
      heading: 'Ortspräpositionen',
      body: '**encima de / sobre** (auf, über) · **debajo de** (unter) · **delante de** (vor) · **detrás de** (hinter) · **al lado de** (neben) · **enfrente de** (gegenüber) · **entre** (zwischen) · **dentro de** (in) · **fuera de** (außerhalb) · **a la derecha / izquierda de** · **en el centro de** · **cerca de / lejos de**.\nBeachte: **de + el = del**, **a + el = al** (*al lado del sofá*).',
      examples: [
        { es: 'La lámpara está encima de la mesa, al lado de la ventana.', de: 'Die Lampe steht auf dem Tisch, neben dem Fenster.' },
        { es: 'Mi piso tiene un balcón, pero no tiene ascensor.', de: 'Meine Wohnung hat einen Balkon, aber keinen Aufzug.' },
        { es: 'Entre el sofá y la pared hay una estantería.', de: 'Zwischen dem Sofa und der Wand steht ein Regal.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-pos-1', 'En mi salón ___ un sofá y dos sillones.', [['hay']]),
    gap('g-a2-pos-2', 'El sofá ___ delante de la tele.', [['está']]),
    gap('g-a2-pos-3', 'Mi casa ___ tres dormitorios.', [['tiene']]),
    gap('g-a2-pos-4', 'La mesa es ___ madera.', [['de']]),
    gap('g-a2-pos-5', 'El gato está ___ la cama. (unter)', [['debajo de']]),
    gap('g-a2-pos-6', 'El baño está al lado ___ cocina.', [['de la']]),
    ch('g-a2-pos-7', '„Die Bücher stehen im Regal.“', ['Hay los libros en la estantería.', 'Los libros están en la estantería.', 'Los libros tienen en la estantería.', 'Los libros son en la estantería.'], 1, 'bestimmte Bücher → estar'),
    tr('g-a2-pos-8', 'Neben dem Fenster gibt es einen Schreibtisch.', ['Al lado de la ventana hay un escritorio', 'Junto a la ventana hay un escritorio', 'Al lado de la ventana hay una mesa de escritorio']),
  ],
};

export const salud: GrammarTopic = {
  id: 'a2-dolor-salud', level: 'A2', title: 'Gesundheit: doler, tener, estar & Ratschläge',
  summary: 'Beschwerden beschreiben und Ratschläge geben: me duele…, tengo…, estoy…, tienes que…, deberías…',
  related: ['a1-gustar', 'a2-ser-vs-estar'],
  sections: [
    {
      heading: 'Beschwerden ausdrücken',
      body: '- **doler (o→ue) wie gustar**: *Me duele la cabeza. · Me duelen los pies.* (Singular/Plural nach dem Körperteil)\n- **tener + Nomen**: *tengo fiebre / tos / gripe / dolor de cabeza / dolor de estómago / náuseas*\n- **estar + Adjektiv**: *estoy resfriado/-a, enfermo/-a, mareado/-a, cansado/-a*\n- **encontrarse (o→ue) bien/mal**: *Me encuentro mal.*\n- Frage: *¿Qué te pasa? · ¿Qué le duele? · ¿Desde cuándo?* – *Desde ayer / desde hace dos días.*',
    },
    {
      heading: 'Ratschläge geben',
      body: '- **tener que + Infinitiv** (Notwendigkeit): *Tienes que descansar.*\n- **deber + Infinitiv** (Pflicht, Ratschlag): *Debes beber mucha agua.*\n- **hay que + Infinitiv** (allgemein): *Hay que ir al médico.*\n- **lo mejor es + Infinitiv**: *Lo mejor es quedarse en casa.*\n- Imperativ: *Toma esta pastilla. Descansa.*\n\nBeim Arzt: *Tome este medicamento dos veces al día. – Necesito una receta / una cita.*',
      examples: [
        { es: '—¿Qué te pasa? —Me duele la garganta y tengo fiebre.', de: '– Was ist los mit dir? – Mir tut der Hals weh und ich habe Fieber.' },
        { es: 'Debes descansar y beber mucha agua.', de: 'Du solltest dich ausruhen und viel Wasser trinken.' },
        { es: 'Me duelen las piernas desde que corrí la maratón.', de: 'Mir tun die Beine weh, seit ich den Marathon gelaufen bin.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-sal-1', 'Me ___ la cabeza. (doler)', [['duele']]),
    gap('g-a2-sal-2', 'Me ___ los ojos. (doler)', [['duelen']]),
    gap('g-a2-sal-3', 'Tengo ___ y estoy muy cansado. (Fieber)', [['fiebre']]),
    gap('g-a2-sal-4', 'Tienes que ___ (descansar) un poco.', [['descansar']]),
    gap('g-a2-sal-5', '___ que ir al médico si no mejoras. (allgemein)', [['Hay']]),
    ch('g-a2-sal-6', 'Wie sagst du „Mir tut der Bauch weh“?', ['Tengo duele el estómago.', 'Me duele el estómago.', 'Me duelo el estómago.', 'Estoy dolor de estómago.'], 1),
    tr('g-a2-sal-7', 'Mir tun die Füße weh.', ['Me duelen los pies']),
    tr('g-a2-sal-8', 'Du solltest viel Wasser trinken.', ['Debes beber mucha agua', 'Tienes que beber mucha agua', 'Deberías beber mucha agua']),
  ],
};

export const opinion: GrammarTopic = {
  id: 'a2-opinion-valoracion', level: 'A2', title: 'Meinung & Bewertung: parecer, creer, estar de acuerdo',
  summary: 'Personen, Orte, Filme und Ereignisse bewerten und Meinungen vergleichen.',
  related: ['a1-gustar', 'a2-ser-vs-estar'],
  sections: [
    {
      heading: 'Meinungen ausdrücken',
      body: '- **me parece + Adjektiv** (parecer funktioniert wie gustar): *Me parece interesante. · Me parecen aburridos.*\n- **¿Qué te parece / te ha parecido…?**: *¿Qué te ha parecido la película?*\n- **creo / pienso / opino que + Indikativ**: *Creo que tienes razón.*\n- **para mí / en mi opinión / desde mi punto de vista**\n- **Zustimmung:** *(estoy) de acuerdo · tienes razón · exacto · claro.*\n- **Widerspruch:** *no estoy de acuerdo · no lo creo · no es verdad.*',
    },
    {
      heading: 'Bewerten & abstufen',
      body: '**Adjektive:** *genial, estupendo, fantástico, interesante, divertido ↔ aburrido, fatal, terrible, horrible, regular.*\n**Abstufung:** muy, bastante, un poco, nada (*no es nada caro*), demasiado.\n**ser vs. estar:** *Es bueno* (allgemein) – *Está bueno / rico* (schmeckt gut) · *Es aburrido* (langweilig an sich) – *Está aburrido* (gelangweilt).',
      examples: [
        { es: 'La película me ha parecido bastante aburrida.', de: 'Der Film kam mir ziemlich langweilig vor.' },
        { es: 'Creo que la ciudad es preciosa, pero demasiado cara.', de: 'Ich finde die Stadt wunderschön, aber zu teuer.' },
        { es: '—Esta sopa está muy rica. —Sí, estoy de acuerdo.', de: '– Diese Suppe ist sehr lecker. – Ja, da stimme ich zu.' },
      ],
    },
  ],
  exercises: [
    gap('g-a2-opi-1', '¿Qué te ___ el libro? (Perfekt von parecer)', [['ha parecido']]),
    gap('g-a2-opi-2', 'Me ___ muy interesantes estos museos.', [['parecen']]),
    gap('g-a2-opi-3', '___ que la clase es muy útil. (ich glaube)', [['Creo']]),
    gap('g-a2-opi-4', '—Esta pizza está riquísima. —Sí, estoy de ___.', [['acuerdo']]),
    ch('g-a2-opi-5', '„Ich finde den Film nicht gut.“', ['No me parece buena la película.', 'No me parece bueno la película.', 'No parezco la película buena.', 'La película no me parezco.'], 0),
    ch('g-a2-opi-6', 'Die Suppe schmeckt gut.', ['La sopa es rica.', 'La sopa está rica.', 'La sopa tiene rica.', 'La sopa hay rica.'], 1),
    tr('g-a2-opi-7', 'Ich bin nicht einverstanden.', ['No estoy de acuerdo', 'No estoy de acuerdo.']),
    tr('g-a2-opi-8', 'Ich glaube, dass er recht hat.', ['Creo que tiene razón', 'Creo que él tiene razón', 'Pienso que tiene razón']),
  ],
};
