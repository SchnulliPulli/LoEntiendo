import type { GrammarTopic } from '../../types';
import { ch, gap, mt, tr } from './a2-helpers';

export const matices: GrammarTopic = {
  id: 'c1-subjuntivo-matices', level: 'C1', title: 'Indicativo vs. subjuntivo: Nuancen',
  summary: 'Wo beide Modi möglich sind, ändert sich die Bedeutung: Relativsätze, el hecho de que, Wahrnehmungsverben, Fragen und Verneinung.',
  related: ['b1-indicativo-vs-subjuntivo', 'c1-oraciones-concesivas', 'b1-relativos'],
  sections: [
    {
      heading: 'Bedeutungsunterschiede',
      body: '- **Relativsatz:** bekannt → Ind. *Busco al chico que habla ruso* · unbekannt/hypothetisch → Subj. *Busco a alguien que hable ruso.*\n- **Verben des Sagens/Wahrnehmens** mit doppelter Bedeutung: *decir* (mitteilen → Ind., auffordern → Subj.): *Dice que viene / Dice que vengas.* · *sentir* (merken → Ind., bedauern → Subj.): *Siento que hace frío / Siento que estés enfermo.* · *comprender / entender* (verstehen → Ind., Verständnis haben → Subj.).\n- **el hecho de que / que am Satzanfang**: meist Subj., weil bekannte Information bewertet wird: *Que no lo sepas me sorprende.*\n- **Verneinte Meinungsverben**: *No creo que sea así* (Zweifel) vs. *No creo que es así* (selten, betonte Gewissheit). **Fragen** (*¿Crees que …?*) erlauben beide: Subj. = echter Zweifel.\n- **quizá(s) / tal vez / probablemente**: vor dem Verb beide Modi; Subj. = geringere Wahrscheinlichkeit. **a lo mejor** immer Ind.\n- **lo que + Subj.** = „was auch immer“: *Haz lo que quieras.*',
      examples: [
        { es: 'No hay nadie que lo sepa.', de: 'Es gibt niemanden, der es weiß.' },
        { es: 'Me dijo que lo llamara.', de: 'Er sagte mir, ich solle ihn anrufen.' },
        { es: 'Entiendo que estés molesto.', de: 'Ich verstehe, dass du verärgert bist.' },
      ],
    },
    {
      heading: 'Reduplikative Strukturen',
      body: '**Subj. + Relativ + Subj.** = „egal …“: *Digan lo que digan, lo haré.* · *Vayas donde vayas, te encontraré.* · *Sea como sea.* · *Pase lo que pase.*',
    },
  ],
  exercises: [
    gap('g-c1-m-1', 'Necesitamos un piso que ___ (tener) terraza.', [['tenga']]),
    gap('g-c1-m-2', 'Vivimos en un piso que ___ (tener) terraza.', [['tiene']]),
    gap('g-c1-m-3', 'El médico me dijo que ___ (descansar, yo) más. (Aufforderung)', [['descansara', 'descansase']]),
    gap('g-c1-m-4', 'El hecho de que no ___ (contestar, él) es preocupante.', [['conteste', 'haya contestado']]),
    gap('g-c1-m-5', '___ (pasar) lo que ___ (pasar), seguiremos adelante.', [['Pase'], ['pase']]),
    gap('g-c1-m-6', 'A lo mejor ___ (venir, ellos) mañana.', [['vienen', 'vendrán']]),
    ch('g-c1-m-7', '„Ich bedaure, dass du nicht kommen kannst.“', ['Siento que no puedes venir.', 'Siento que no puedas venir.', 'Siento no puedes venir.', 'Sentí que no pudieras venir.'], 1),
    ch('g-c1-m-8', 'Welcher Satz drückt Zweifel aus?', ['Creo que tiene razón.', 'Es evidente que tiene razón.', 'No está claro que tenga razón.', 'Sé que tiene razón.'], 2),
    tr('g-c1-m-9', 'Was auch immer sie sagen, ich gehe.', ['Digan lo que digan, me voy', 'Digan lo que digan, voy', 'Digan lo que digan, yo me voy']),
  ],
};

export const concesivas: GrammarTopic = {
  id: 'c1-oraciones-concesivas', level: 'C1', title: 'Konzessivsätze',
  summary: 'aunque, por más que, por mucho que, a pesar de que, si bien, aun + Gerundio – Moduswahl und Register.',
  related: ['b2-subjuntivo-subordinadas', 'c1-subjuntivo-matices'],
  sections: [
    {
      heading: 'Moduswahl',
      body: '- **aunque / a pesar de que / pese a que** + **Ind.**: neue Information, Tatsache · + **Subj. presente**: hypothetisch oder bekannt, aber irrelevant · + **Subj. imperfecto**: unwahrscheinlich/irreal · + **pluscuamperfecto**: irreal in der Vergangenheit.\n  *Aunque llueve, salgo* (es regnet tatsächlich). *Aunque llueva, saldré* (falls/auch wenn). *Aunque lloviera, saldría.* *Aunque hubiera llovido, habría salido.*\n- **por más / mucho / muy + Adj. + que**: Intensität, meist Subj.: *Por muy inteligente que sea, no lo sabe todo.*\n- **si bien** (formell) + Ind.: *Si bien es cierto que…, también …*\n- **aun + Gerundio / aun cuando + Subj.**: *Aun siendo caro, lo compró.*\n- **y eso que** (ugs., Ind.): *Suspendió, y eso que estudió mucho.*\n- **con lo que + Ind.** (Vorwurf): *¡Con lo que te quiero, y me haces esto!*',
      examples: [
        { es: 'Por mucho que lo intente, no lo consigue.', de: 'So sehr er es auch versucht, er schafft es nicht.' },
        { es: 'Si bien el plan es ambicioso, es realizable.', de: 'Zwar ist der Plan ehrgeizig, aber er ist umsetzbar.' },
        { es: 'Aun sabiendo la verdad, calló.', de: 'Obwohl er die Wahrheit kannte, schwieg er.' },
      ],
    },
  ],
  exercises: [
    gap('g-c1-co-1', 'Aunque ___ (estar, yo) agotado, terminé el trabajo. (Tatsache)', [['estaba']]),
    gap('g-c1-co-2', 'Aunque me lo ___ (pedir) el rey, no lo haría.', [['pidiera', 'pidiese']]),
    gap('g-c1-co-3', 'Por muy difícil que ___ (parecer), no es imposible.', [['parezca']]),
    gap('g-c1-co-4', 'Por más que ___ (correr, nosotros), no llegamos a tiempo.', [['corrimos', 'corramos']]),
    gap('g-c1-co-5', 'No aprobó, y eso que ___ (estudiar) toda la noche.', [['estudió', 'había estudiado']]),
    ch('g-c1-co-6', 'Welcher Konnektor gehört ins formelle Register?', ['y eso que', 'si bien', 'con lo que', 'aunque sea'], 1),
    ch('g-c1-co-7', 'Aunque ___ más dinero, no me habría comprado ese coche.', ['tuviera', 'hubiera tenido', 'tengo', 'tenía'], 1),
    tr('g-c1-co-8', 'Auch wenn du es nicht glaubst, es ist wahr.', ['Aunque no lo creas, es verdad', 'Aunque no lo creas, es cierto']),
  ],
};

export const perifC1: GrammarTopic = {
  id: 'c1-perifrasis-avanzadas', level: 'C1', title: 'Fortgeschrittene Periphrasen & Aspekt',
  summary: 'Verbalperiphrasen für Beginn, Verlauf, Ergebnis und Bewertung: echarse a, llevar + Ger., andar + Ger., venir a + Inf., tener + Part. u. a.',
  related: ['b1-perifrasis', 'c1-gerundio-participio'],
  sections: [
    {
      heading: 'Infinitiv-Periphrasen',
      body: '- **echarse / romper / ponerse a** + Inf.: plötzlicher Beginn (*Se echó a llorar. Rompió a reír.*)\n- **llegar a** + Inf.: Höhepunkt (*Llegó a pensar que era culpa suya.*)\n- **venir a** + Inf.: ungefähr (*Viene a costar 100 euros.*)\n- **acabar por** + Inf.: schließlich (*Acabó por aceptar.*)\n- **estar por** + Inf.: noch zu tun / kurz davor (*La casa está por limpiar.*)\n- **no tener por qué** + Inf.: nicht müssen (*No tienes por qué disculparte.*)',
    },
    {
      heading: 'Gerundium- und Partizip-Periphrasen',
      body: '- **llevar + Ger.** (+ Zeit): Dauer bis jetzt (*Llevo tres años viviendo aquí.*) · **llevar sin + Inf.**: *Llevo días sin dormir.*\n- **andar + Ger.**: wiederholt, oft abwertend (*Anda diciendo tonterías.*)\n- **ir + Ger.**: allmählich (*Va mejorando.*) · **venir + Ger.**: von früher bis jetzt (*Lo vengo diciendo desde hace meses.*)\n- **acabar / terminar + Ger.**: am Ende (*Acabó trabajando de camarero.*)\n- **tener + Part.** (angepasst): Ergebnis, Akkumulation (*Tengo escritas diez páginas.*)\n- **llevar + Part.**: bisheriger Stand (*Llevo leídos tres libros.*)\n- **dar por + Part.**: als erledigt betrachten (*Doy por terminada la reunión.*)',
      examples: [
        { es: 'Llevamos dos horas esperando.', de: 'Wir warten schon seit zwei Stunden.' },
        { es: 'Tengo corregidos la mitad de los exámenes.', de: 'Ich habe die Hälfte der Prüfungen korrigiert.' },
      ],
    },
  ],
  exercises: [
    gap('g-c1-pe-1', 'Al oír el chiste, todos se ___ a reír.', [['echaron', 'pusieron']]),
    gap('g-c1-pe-2', '___ (llevar, yo) seis meses estudiando para este examen.', [['Llevo']]),
    gap('g-c1-pe-3', 'Tengo ___ (preparar) ya todas las maletas.', [['preparadas']]),
    gap('g-c1-pe-4', 'No tienes por ___ darme explicaciones.', [['qué']]),
    gap('g-c1-pe-5', 'Al final ___ (acabar, él) aceptando la oferta.', [['acabó', 'terminó']]),
    mt('g-c1-pe-6', 'Ordne zu.', [['plötzlicher Beginn', 'romper a'], ['Annäherung', 'venir a'], ['bisherige Dauer', 'llevar + Ger.'], ['wiederholt, abwertend', 'andar + Ger.']]),
    tr('g-c1-pe-7', 'Ich habe seit Wochen nicht geschlafen.', ['Llevo semanas sin dormir', 'Llevo semanas sin dormir bien']),
  ],
};

export const nominal: GrammarTopic = {
  id: 'c1-nominalizacion', level: 'C1', title: 'Nominalisierung & Informationsstruktur',
  summary: 'Verben und Sätze in Nomen verwandeln – typisch für Presse, Wissenschaft und Verwaltung. Dazu: Thema/Rhema und Satzstellung.',
  related: ['c1-registro-formal', 'b2-pasiva'],
  sections: [
    {
      heading: 'Nominalisierung',
      body: 'Häufige Suffixe: **-ción/-sión** (reducir → reducción), **-miento** (crecer → crecimiento), **-dad/-tad** (libre → libertad), **-eza** (bello → belleza), **-ura** (abrir → apertura), **-aje** (aterrizar → aterrizaje), **-encia/-ancia** (preferir → preferencia), **Infinitiv mit Artikel** (*el fumar*).\n\n*El gobierno ha decidido bajar los impuestos* → *La decisión del gobierno de bajar los impuestos …* → *La bajada de impuestos decidida por el gobierno …*\n\nVorteil: dichter, unpersönlicher Stil. Gefahr: „Nominalstil“ wird schwerfällig – in Reden und E-Mails sparsam einsetzen.',
    },
    {
      heading: 'Informationsstruktur',
      body: '- Bekanntes (Thema) vorne, Neues (Rhema) hinten: *A María le regalaron un libro* vs. *El libro se lo regalaron a María.*\n- **Vorangestelltes Objekt wird mit Pronomen wiederaufgenommen**: *Esa película ya la he visto.*\n- **Subjektinversion** bei neuen Informationen: *Ha llamado tu hermana.* · *Llegaron los invitados.*',
      examples: [
        { es: 'El aumento de los precios preocupa a los consumidores.', de: 'Der Anstieg der Preise beunruhigt die Verbraucher.' },
        { es: 'La construcción del puente duró seis años.', de: 'Der Bau der Brücke dauerte sechs Jahre.' },
      ],
    },
  ],
  exercises: [
    gap('g-c1-no-1', 'crecer → el ___', [['crecimiento']]),
    gap('g-c1-no-2', 'reducir → la ___', [['reducción']]),
    gap('g-c1-no-3', 'abrir (una tienda) → la ___', [['apertura']]),
    gap('g-c1-no-4', 'pobre → la ___', [['pobreza']]),
    gap('g-c1-no-5', 'Esa novela ya ___ he leído.', [['la']]),
    mt('g-c1-no-6', 'Verb → Nomen', [['aterrizar', 'el aterrizaje'], ['preferir', 'la preferencia'], ['detener', 'la detención'], ['subir', 'la subida']]),
    ch('g-c1-no-7', 'Nominalisiere: „Se ha prohibido fumar en los bares.“', ['La prohibición de fumar en los bares', 'El prohibir de fumar en los bares', 'La prohibida fumar en bares', 'El prohibimiento de fumar'], 0),
    tr('g-c1-no-8', 'Die Einführung der neuen Regeln war umstritten.', ['La introducción de las nuevas normas fue polémica', 'La introducción de las nuevas reglas fue polémica', 'La introducción de las nuevas normas fue controvertida']),
  ],
};

export const formal: GrammarTopic = {
  id: 'c1-registro-formal', level: 'C1', title: 'Formelles Register: Verwaltung, Wissenschaft, Recht',
  summary: 'Typische Strukturen und Formeln förmlicher Texte – und ihre alltagssprachlichen Entsprechungen.',
  related: ['c1-nominalizacion', 'b2-conectores', 'b2-pasiva'],
  sections: [
    {
      heading: 'Merkmale',
      body: '- **usted/ustedes**, Konditional und *quisiera* zur Abschwächung: *Le agradecería que me enviara …*\n- **Passiv & se**: *Se ruega puntualidad. Queda prohibido …*\n- **Gelehrte Verben statt Alltagsverben**: hacer → *realizar / efectuar* · dar → *otorgar / conceder* · decir → *señalar / manifestar / afirmar* · empezar → *iniciar* · terminar → *concluir / finalizar* · poner → *establecer* · pedir → *solicitar* · mirar → *examinar* · tener → *disponer de / contar con*\n- **Feste Formeln**: *Por medio de la presente …* · *En relación con su escrito …* · *A la espera de su respuesta …* · *Sin otro particular, le saluda atentamente …*\n- **Präpositionalgruppen**: *con el fin de, en virtud de, a efectos de, de conformidad con, en lo que respecta a*\n- **Wissenschaft**: *cabe señalar que, se observa que, los resultados indican, en el presente trabajo*',
      table: { head: ['Alltag', 'formell'], rows: [['Quiero pedir una beca.', 'Me dirijo a ustedes para solicitar una beca.'], ['Os mando el papel.', 'Les adjunto el documento.'], ['Hay que pagar antes del día 5.', 'El abono deberá efectuarse antes del día 5.'], ['Ya no vale.', 'Ha quedado sin efecto.']] },
    },
  ],
  exercises: [
    ch('g-c1-rf-1', 'Formell für „pedir“:', ['solicitar', 'rogar a gritos', 'pillar', 'mandar'], 0),
    ch('g-c1-rf-2', 'Formeller Briefschluss:', ['¡Hasta luego!', 'Un besazo', 'Sin otro particular, le saluda atentamente', 'Nos vemos'], 2),
    gap('g-c1-rf-3', 'Le ___ (agradecer, yo) que me enviara la documentación. (Konditional)', [['agradecería']]),
    gap('g-c1-rf-4', 'La reunión se ___ (realizar / Präsens) en la sala B.', [['realiza', 'realizará']]),
    mt('g-c1-rf-5', 'Alltag → formell', [['hacer', 'efectuar'], ['empezar', 'iniciar'], ['decir', 'manifestar'], ['tener', 'disponer de']]),
    tr('g-c1-rf-6', 'Im Anhang sende ich Ihnen meinen Lebenslauf.', ['Le adjunto mi currículum', 'Adjunto le envío mi currículum', 'Le adjunto mi currículum vítae', 'Les adjunto mi currículum']),
  ],
};

export const loNeutro: GrammarTopic = {
  id: 'c1-lo-neutro', level: 'C1', title: 'Lo neutro & Hervorhebung',
  summary: 'lo + Adjektiv, lo que, lo de, lo + Adj. + que und Spaltsätze (es … quien/donde/cuando) zur Betonung.',
  related: ['b1-relativos', 'c1-nominalizacion'],
  sections: [
    {
      heading: 'lo neutro',
      body: '- **lo + Adjektiv**: das …e (*Lo bueno es que …, lo malo, lo importante, lo mejor*)\n- **lo + Adj./Adv. + que** = wie (intensiv), Adj. passt sich an: *No sabes lo cansada que estoy. · Mira lo bien que canta.*\n- **lo que**: das, was (*Lo que más me gusta es …*)\n- **lo de + Nomen/Inf.**: die Sache mit (*¿Te has enterado de lo de Juan?*)\n- **a lo + Nomen**: nach Art von (*Se peina a lo Beatles.*)',
    },
    {
      heading: 'Spaltsätze (oraciones escindidas)',
      body: 'Ein Element wird mit **ser + Relativ** hervorgehoben; das Relativ richtet sich nach dem Element:\n- Person → **quien / el que**: *Fue Ana quien me lo dijo.*\n- Sache → **lo que / el que**: *Es la paciencia lo que te falta.*\n- Ort → **donde**: *Fue en Sevilla donde nos conocimos.*\n- Zeit → **cuando**: *Fue en 2010 cuando se mudaron.*\n- Art → **como**: *Es así como se hace.*\n\nZeitkongruenz: *ser* steht meist in derselben Zeit wie das Hauptverb.',
      examples: [
        { es: 'Lo peor fue que nadie nos avisó.', de: 'Das Schlimmste war, dass uns niemand Bescheid sagte.' },
        { es: 'No te imaginas lo difícil que fue.', de: 'Du kannst dir nicht vorstellen, wie schwierig es war.' },
        { es: 'Fue mi abuela quien me enseñó a cocinar.', de: 'Es war meine Großmutter, die mir das Kochen beibrachte.' },
      ],
    },
  ],
  exercises: [
    gap('g-c1-lo-1', '___ más difícil del español es el subjuntivo.', [['Lo']]),
    gap('g-c1-lo-2', 'No sabes lo ___ (contento) que están mis padres.', [['contentos']]),
    gap('g-c1-lo-3', 'Fue en Granada ___ conocí a mi pareja.', [['donde']]),
    gap('g-c1-lo-4', 'Fueron mis hermanos ___ organizaron la fiesta.', [['quienes', 'los que']]),
    gap('g-c1-lo-5', '¿Ya sabes ___ ___ la reunión de mañana? (die Sache mit)', [['lo'], ['de']]),
    ch('g-c1-lo-6', 'Es la falta de tiempo ___ me preocupa.', ['quien', 'lo que', 'donde', 'cuando'], 1),
    tr('g-c1-lo-7', 'Das Wichtigste ist, dass du gesund bist.', ['Lo más importante es que estés sano', 'Lo más importante es que estés sana', 'Lo importante es que estés bien']),
  ],
};

export const gerPart: GrammarTopic = {
  id: 'c1-gerundio-participio', level: 'C1', title: 'Gerundio, participio & absolute Konstruktionen',
  summary: 'Satzverkürzungen mit Gerundium und Partizip – und die typischen Fehler (Gerundio de posterioridad, Gerundium als Attribut).',
  related: ['a2-gerundio', 'c1-perifrasis-avanzadas', 'c2-estilo-literario'],
  sections: [
    {
      heading: 'Gerundio als Adverbial',
      body: 'Gleichzeitig oder unmittelbar vorher, mit Bedeutung:\n- Art: *Entró corriendo.* · Mittel: *Aprendí estudiando.* · Grund: *Siendo tarde, nos fuimos.* · Bedingung: *Saliendo ahora, llegamos.* · Konzession: *Aun teniendo dinero, vive modestamente.*\n- **Absolut** mit eigenem Subjekt (nachgestellt): *Estando tú aquí, no hay problema.*\n\n**Fehler:** ✗ *Se cayó, rompiéndose la pierna* (Nachzeitigkeit – besser: *y se rompió*). ✗ *Una caja conteniendo libros* (Gerundium als Attribut – besser: *que contiene*).',
    },
    {
      heading: 'Participio absoluto',
      body: 'Partizip + Nomen (Kongruenz!) = abgeschlossene Vorhandlung: *Terminada la reunión, todos se fueron.* · *Una vez aprobada la ley, …* · *Dicho esto, …* · *Visto lo visto, …*\n\nAuch: *Nada más / Recién + Partizip*.',
      examples: [
        { es: 'Pensándolo bien, tienes razón.', de: 'Wenn ich es mir recht überlege, hast du recht.' },
        { es: 'Firmado el contrato, empezaron las obras.', de: 'Nachdem der Vertrag unterschrieben war, begannen die Bauarbeiten.' },
      ],
    },
  ],
  exercises: [
    gap('g-c1-gp-1', '___ (terminar) las clases, nos fuimos de vacaciones.', [['Terminadas']]),
    gap('g-c1-gp-2', '___ (llegar) tarde, perdimos el principio. (Grund, Gerundium)', [['Llegando']]),
    gap('g-c1-gp-3', '___ (decir) esto, pasemos al siguiente punto.', [['Dicho']]),
    gap('g-c1-gp-4', 'Una vez ___ (aprobar) los presupuestos, empezarán las obras.', [['aprobados']]),
    ch('g-c1-gp-5', 'Welcher Satz ist normgerecht?', ['Recibí un paquete conteniendo libros.', 'Se cayó, rompiéndose el brazo dos días después.', 'Pensándolo bien, prefiero quedarme.', 'Llegó a casa, cenando después.'], 2),
    tr('g-c1-gp-6', 'Nachdem das Problem gelöst war, gingen wir essen.', ['Resuelto el problema, fuimos a comer', 'Una vez resuelto el problema, fuimos a comer', 'Solucionado el problema, fuimos a comer']),
  ],
};

export const leismo: GrammarTopic = {
  id: 'c1-leismo-laismo', level: 'C1', title: 'Leísmo, laísmo, loísmo',
  summary: 'Norm und regionaler Gebrauch der Objektpronomen – was akzeptiert ist und was als Fehler gilt.',
  related: ['a2-pronombres-od-oi', 'b1-pronombres-combinados'],
  sections: [
    {
      heading: 'Die Norm',
      body: '**OD:** lo, la, los, las · **OI:** le, les.\n- **Leísmo** = *le* als direktes Objekt: *A Juan le vi ayer.* Bei **männlichen Personen im Singular** von der RAE **akzeptiert** (verbreitet in Zentral- und Nordspanien). *les* für männliche Personen im Plural und *le* für Sachen gelten als Fehler.\n- **Laísmo** = *la* als indirektes Objekt: ✗ *La dije la verdad* → *Le dije la verdad.* Nicht normgerecht.\n- **Loísmo** = *lo* als indirektes Objekt: ✗ *Lo di un regalo* → *Le di un regalo.* Stark stigmatisiert.\n- **Leísmo de cortesía**: *le / les* bei *usted* auch als OD verbreitet: *¿Le acompaño?*\n\nVerben mit wechselnder Rektion: *ayudar, llamar, obedecer, avisar* – in Amerika meist OD (*la ayudé*), in Spanien oft *le*.',
    },
  ],
  exercises: [
    gap('g-c1-le-1', 'A María ___ regalé flores. (OI)', [['le']]),
    gap('g-c1-le-2', 'A María ___ vi en el metro. (OD)', [['la']]),
    gap('g-c1-le-3', 'El libro ___ compré ayer. (OD)', [['lo']]),
    ch('g-c1-le-4', 'Welcher Satz ist normgerecht?', ['La dije que viniera.', 'Lo di las gracias.', 'Le dije que viniera.', 'Les vi los niños.'], 2),
    ch('g-c1-le-5', '„A Pedro le conozco desde niño.“ ist …', ['ein von der RAE akzeptierter Leísmo', 'Laísmo', 'Loísmo', 'grammatisch unmöglich'], 0),
    ch('g-c1-le-6', 'Korrigiere: „A mi hermana la gusta el cine.“', ['A mi hermana lo gusta el cine.', 'A mi hermana le gusta el cine.', 'A mi hermana gusta el cine.', 'A mi hermana la gustan el cine.'], 1),
    tr('g-c1-le-7', 'Ich habe ihr (der Chefin) die Wahrheit gesagt.', ['Le dije la verdad', 'Le dije la verdad a la jefa', 'A la jefa le dije la verdad']),
  ],
};
