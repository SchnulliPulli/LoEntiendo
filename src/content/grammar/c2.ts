import type { GrammarTopic } from '../../types';
import { ch, gap, mt, tr } from './a2-helpers';

export const epist: GrammarTopic = {
  id: 'c2-modalidad-epistemica', level: 'C2', title: 'Epistemische Modalität & Hedging',
  summary: 'Grade der Gewissheit ausdrücken und Aussagen abschwächen – zentrale Kompetenz in Wissenschaft, Diplomatie und Debatte.',
  related: ['b2-futuro-perfecto', 'c1-subjuntivo-matices', 'c2-ironia-pragmatica'],
  sections: [
    {
      heading: 'Skala der Gewissheit',
      body: '- **Sicher:** sin duda, a todas luces, es indudable que, consta que, está demostrado que\n- **Sehr wahrscheinlich:** con toda probabilidad, todo apunta a que, es de suponer que, debe de + Inf.\n- **Möglich:** puede (ser) que + Subj., es posible que, cabe la posibilidad de que, no es descartable que\n- **Unwahrscheinlich:** es poco probable que, difícilmente + Ind., dudo mucho que\n- **Ausgeschlossen:** de ningún modo, es impensable que\n\n**deber + Inf.** = Pflicht · **deber de + Inf.** = Vermutung (*Deben de ser las ocho*). Im Alltag vermischt, im gepflegten Stil getrennt.\n\n**Zeiten als Vermutung**: *Serán las ocho. · Habrá salido. · Tendría unos 30 años.*',
    },
    {
      heading: 'Hedging (Abschwächung)',
      body: '- Konditional: *Cabría pensar que … · Se diría que …* · Unpersönliches: *Se ha sugerido que …*\n- Einschränkende Adverbien: *en cierta medida, hasta cierto punto, aparentemente, presuntamente* (Presse/Recht!)\n- Meta-Kommentar: *si no me equivoco, a mi modo de ver, por lo que sé, que yo sepa* (+ Subj.)\n- Verben: *parecer, apuntar a, sugerir, indicar*',
      examples: [
        { es: 'Todo parece indicar que la crisis remitirá.', de: 'Alles deutet darauf hin, dass die Krise abklingen wird.' },
        { es: 'Que yo sepa, nadie ha protestado.', de: 'Soweit ich weiß, hat niemand protestiert.' },
        { es: 'El presunto autor del robo fue detenido.', de: 'Der mutmaßliche Täter des Diebstahls wurde festgenommen.' },
      ],
    },
  ],
  exercises: [
    gap('g-c2-ep-1', 'Que yo ___ (saber), la reunión sigue en pie.', [['sepa']]),
    gap('g-c2-ep-2', 'Puede que ___ (tener, ellos) razón.', [['tengan']]),
    gap('g-c2-ep-3', 'No contestan; ___ ___ salido. (Vermutung, futuro perfecto)', [['habrán'], ['salido']]),
    gap('g-c2-ep-4', 'Deben ___ ser las once.', [['de']]),
    ch('g-c2-ep-5', 'Welche Formulierung ist am vorsichtigsten?', ['Es evidente que el método falla.', 'Está demostrado que el método falla.', 'Cabría pensar que el método presenta ciertas limitaciones.', 'Sin duda el método falla.'], 2),
    mt('g-c2-ep-6', 'Ordne nach Gewissheit.', [['sicher', 'a todas luces'], ['wahrscheinlich', 'todo apunta a que'], ['möglich', 'no es descartable que'], ['unwahrscheinlich', 'dudo mucho que']]),
    tr('g-c2-ep-7', 'Er dürfte etwa fünfzig gewesen sein.', ['Tendría unos cincuenta años', 'Debía de tener unos cincuenta años', 'Tendría unos 50 años']),
  ],
};

export const literario: GrammarTopic = {
  id: 'c2-estilo-literario', level: 'C2', title: 'Literarischer Stil & Tempora in der Erzählung',
  summary: 'Erzähltempora (presente histórico, imperfecto narrativo, -ra als Plusquamperfekt), erlebte Rede und Stilmittel.',
  related: ['c1-gerundio-participio', 'c2-retorica', 'b1-indefinido-vs-imperfecto'],
  sections: [
    {
      heading: 'Erzähltempora',
      body: '- **presente histórico**: macht Vergangenes lebendig: *En 1492 Colón llega a América.*\n- **imperfecto narrativo / de ruptura**: punktuelles Ereignis im Imperfekt, dramatisch oder journalistisch: *A las tres de la mañana, estallaba la bomba.*\n- **-ra mit Wert eines Pluscuamperfecto indicativo** (gehoben, Presse): *el que fuera presidente* = *que había sido presidente*.\n- **futuro de anticipación**: *Años más tarde, recordaría aquella tarde.*\n- **Pretérito anterior** (*hubo terminado*) – nur noch literarisch: *Apenas hubo terminado, salió.*',
    },
    {
      heading: 'Stimme und Stilmittel',
      body: '- **estilo indirecto libre** (erlebte Rede): Gedanken der Figur ohne Redeeinleitung, mit Zeitverschiebung: *Mañana se lo diría. ¿Cómo no se había dado cuenta antes?*\n- **Stilmittel:** metáfora, símil (*como*), hipérbole, personificación, anáfora, hipérbaton (*Del salón en el ángulo oscuro*), elipsis, sinestesia (*un grito amarillo*), oxímoron (*silencio atronador*).\n- **Adjektivstellung:** vorangestellt = subjektiv/poetisch (*la blanca nieve* – epíteto), nachgestellt = unterscheidend.',
      examples: [
        { es: 'La que fuera su casa es hoy un museo.', de: 'Das Haus, das einst ihres gewesen war, ist heute ein Museum.' },
        { es: 'Muchos años después, frente al espejo, recordaría aquella tarde.', de: 'Viele Jahre später, vor dem Spiegel, sollte er sich an jenen Nachmittag erinnern.' },
      ],
    },
  ],
  exercises: [
    ch('g-c2-li-1', '„el que fuera ministro“ bedeutet …', ['der Minister werden könnte', 'der Minister gewesen war', 'falls er Minister wäre', 'der Minister sein wird'], 1),
    ch('g-c2-li-2', '„un silencio ensordecedor“ ist ein …', ['Oxymoron', 'Símil', 'Hipérbaton', 'Anáfora'], 0),
    ch('g-c2-li-3', 'Welche Zeit ist „Apenas hubo salido, empezó a llover“?', ['Pluscuamperfecto', 'Pretérito anterior', 'Futuro perfecto', 'Condicional compuesto'], 1),
    gap('g-c2-li-4', 'Años después, ella ___ (descubrir, futuro de anticipación / Konditional) la verdad.', [['descubriría']]),
    mt('g-c2-li-5', 'Stilmittel zuordnen.', [['„Sus ojos eran dos luceros“', 'metáfora'], ['„Blanco como la nieve“', 'símil'], ['„Te lo he dicho mil veces“', 'hipérbole'], ['„El viento susurraba“', 'personificación']]),
    tr('g-c2-li-6', 'Morgen würde sie es ihm sagen. (erlebte Rede)', ['Mañana se lo diría', 'Se lo diría mañana']),
  ],
};

export const modismos: GrammarTopic = {
  id: 'c2-modismos', level: 'C2', title: 'Redewendungen, Sprichwörter & Phraseologie',
  summary: 'Feste Wendungen mit ihrer Bedeutung, ihrem Register und ihrer grammatischen Struktur.',
  related: ['c2-ironia-pragmatica', 'c2-variedades'],
  sections: [
    {
      heading: 'Häufige Redewendungen',
      body: 'Redewendungen sind feste Einheiten: Wörter nicht austauschen, aber Verb und Pronomen konjugieren (*me tomó el pelo, metiste la pata*).',
      table: { head: ['Wendung', 'Bedeutung'], rows: [
        ['tomar el pelo a alguien', 'jdn. auf den Arm nehmen'], ['meter la pata', 'ins Fettnäpfchen treten'], ['estar en las nubes', 'geistesabwesend sein'], ['costar un ojo de la cara', 'ein Vermögen kosten'],
        ['no tener pelos en la lengua', 'kein Blatt vor den Mund nehmen'], ['ponerse las pilas', 'sich ranhalten'], ['dar gato por liebre', 'jdn. übers Ohr hauen'], ['tirar la toalla', 'aufgeben'],
        ['ser pan comido', 'ein Kinderspiel sein'], ['echar leña al fuego', 'Öl ins Feuer gießen'], ['estar hasta las narices', 'die Nase voll haben'], ['hacer la vista gorda', 'ein Auge zudrücken'],
        ['llover a cántaros', 'in Strömen regnen'], ['quedarse de piedra', 'wie versteinert sein'], ['buscarle tres pies al gato', 'ein Haar in der Suppe suchen'], ['no dar pie con bola', 'nichts richtig machen'],
      ] },
    },
    {
      heading: 'Sprichwörter & Struktur',
      body: '- *Más vale tarde que nunca.* · *A caballo regalado no le mires el diente.* · *Quien mucho abarca, poco aprieta.* · *En boca cerrada no entran moscas.* · *Dime con quién andas y te diré quién eres.* · *No hay mal que por bien no venga.*\n- Sprichwörter werden oft **nur angedeutet**: *Ya sabes, a caballo regalado…*\n- Viele Wendungen sind **fest im Pronomen**: *pasarlo bien, dársele bien algo a alguien, tenerla tomada con alguien, arreglárselas*.\n- Register beachten: *estar hasta las narices* (ugs.) vs. *estar harto* (neutral).',
    },
  ],
  exercises: [
    ch('g-c2-mo-1', '„No te creas nada, te está tomando ___.“', ['la mano', 'el pelo', 'la pata', 'el ojo'], 1),
    ch('g-c2-mo-2', '„Ese examen fue pan ___.“', ['duro', 'comido', 'caliente', 'tostado'], 1),
    ch('g-c2-mo-3', '„Meter la pata“ heißt …', ['sich beeilen', 'einen Fehler machen', 'tanzen', 'sich verlaufen'], 1),
    gap('g-c2-mo-4', 'Más vale tarde que ___.', [['nunca']]),
    gap('g-c2-mo-5', 'No hay mal que por bien no ___.', [['venga']]),
    mt('g-c2-mo-6', 'Wendung → Bedeutung', [['tirar la toalla', 'aufgeben'], ['hacer la vista gorda', 'ein Auge zudrücken'], ['echar leña al fuego', 'Öl ins Feuer gießen'], ['estar en las nubes', 'geistesabwesend sein']]),
    tr('g-c2-mo-7', 'Es regnet in Strömen.', ['Llueve a cántaros', 'Está lloviendo a cántaros']),
  ],
};

export const ironia: GrammarTopic = {
  id: 'c2-ironia-pragmatica', level: 'C2', title: 'Ironie, Implikaturen & Pragmatik',
  summary: 'Was gemeint ist, aber nicht gesagt wird: Ironie, Höflichkeitsstrategien, Diskursmarker und Intonation.',
  related: ['c2-modalidad-epistemica', 'c2-modismos'],
  sections: [
    {
      heading: 'Ironie und Implikatur',
      body: '- **Ironie** durch Übertreibung oder Gegenteil, oft mit Markern: *¡Qué bien, otra reunión! · ¡Menudo día llevo! · Pues sí que estamos buenos.* · *menudo / vaya + Nomen* sind fast immer ironisch-negativ.\n- **Implikatur**: *—¿Vienes a la fiesta? —Mañana tengo examen.* (= nein).\n- **Litotes** (Untertreibung durch Verneinung): *No está nada mal* (= sehr gut). *No es precisamente barato* (= teuer).',
    },
    {
      heading: 'Höflichkeit und Diskursmarker',
      body: '- **Abschwächung**: Imperfecto de cortesía (*Venía a preguntar …*), Diminutiv (*un momentito*), *¿te importaría …?*, *si no es mucha molestia*.\n- **Zustimmung abschwächen / widersprechen**: *Ya, pero … · Sí, bueno … · Hombre, tanto como eso …*\n- **Diskursmarker**: *pues* (Reaktion), *bueno* (Übergang/Einschränkung), *vamos* (Präzisierung: *Es caro, vamos, carísimo*), *o sea*, *en fin* (Resignation/Abschluss), *anda* (Überraschung), *mira* (Aufmerksamkeit), *venga* (Aufforderung/Abschluss).',
      examples: [
        { es: '¡Vaya, qué puntual! (bei einer Stunde Verspätung)', de: 'Na, wie pünktlich! (ironisch)' },
        { es: 'Hombre, tanto como genial… no sé.', de: 'Naja, gleich genial … ich weiß nicht.' },
      ],
    },
  ],
  exercises: [
    ch('g-c2-ir-1', '„No es precisamente un genio.“ bedeutet …', ['Er ist sehr klug.', 'Er ist nicht besonders klug.', 'Er ist genau ein Genie.', 'Er ist kein Mensch.'], 1),
    ch('g-c2-ir-2', '—¿Te ayudo con la mudanza? —Pues no me vendría nada mal. Bedeutung:', ['Nein danke.', 'Ja, gern.', 'Vielleicht später.', 'Das ist schlecht.'], 1),
    ch('g-c2-ir-3', 'Welcher Ausruf ist (meist) ironisch?', ['¡Muchas gracias!', '¡Menudo regalito!', '¡Qué alegría verte!', '¡Enhorabuena!'], 1),
    ch('g-c2-ir-4', '„Venía a preguntarle si …“ – das Imperfecto ist …', ['Vergangenheit', 'Höflichkeit', 'Ironie', 'Befehl'], 1),
    mt('g-c2-ir-5', 'Diskursmarker → Funktion', [['vamos', 'Präzisierung'], ['en fin', 'Resignation'], ['anda', 'Überraschung'], ['hombre, …', 'Widerspruch abschwächen']]),
    gap('g-c2-ir-6', 'No está ___ mal este vino. (Litotes = sehr gut)', [['nada']]),
  ],
};

export const retorica: GrammarTopic = {
  id: 'c2-retorica', level: 'C2', title: 'Rhetorik & Argumentationsstrategien',
  summary: 'Thesen aufbauen, Gegenargumente einbinden und widerlegen, Publikum überzeugen – Strukturen für Essay, Rede und Debatte.',
  related: ['b2-conectores', 'c1-registro-formal', 'c2-modalidad-epistemica'],
  sections: [
    {
      heading: 'Argumentationsschritte',
      body: '- **These:** *Sostengo que … · Mi tesis es que … · Parto de la premisa de que …*\n- **Konzession + Widerlegung** (stärkstes Muster): *Es cierto que …; ahora bien, … · Nadie niega que + Subj.; sin embargo, … · Si bien …, no es menos cierto que …*\n- **Argument durch Autorität/Daten:** *Según datos del INE … · Como señala …*\n- **Reductio ad absurdum:** *Si siguiéramos esa lógica, tendríamos que …*\n- **Rhetorische Frage:** *¿Acaso no merecemos …?*\n- **Steigerung:** *no solo … sino (también/además) … · es más, … · por no hablar de …*\n- **Schluss:** *En definitiva, … · Todo ello lleva a concluir que …*',
    },
    {
      heading: 'Stilmittel der Rede',
      body: 'Anapher (*Queremos … queremos … queremos …*), Trikolon (drei Glieder), Antithese (*no es un gasto, es una inversión*), Chiasmus (*comer para vivir, no vivir para comer*), Apelación al público (*Piensen ustedes …*).',
      examples: [
        { es: 'Nadie niega que la tecnología tenga ventajas; ahora bien, sus riesgos son evidentes.', de: 'Niemand bestreitet, dass die Technik Vorteile hat; allerdings sind ihre Risiken offensichtlich.' },
        { es: 'No es un gasto, es una inversión.', de: 'Das ist keine Ausgabe, das ist eine Investition.' },
      ],
    },
  ],
  exercises: [
    gap('g-c2-re-1', 'Nadie niega que la medida ___ (ser) necesaria; ahora bien, llega tarde.', [['sea']]),
    gap('g-c2-re-2', 'No solo es caro, ___ también ineficaz.', [['sino']]),
    ch('g-c2-re-3', 'Welche Struktur leitet eine Widerlegung nach einer Konzession ein?', ['Por ejemplo', 'Ahora bien', 'En primer lugar', 'Es decir'], 1),
    ch('g-c2-re-4', '„Comer para vivir, no vivir para comer“ ist ein …', ['Chiasmus', 'Trikolon', 'Euphemismus', 'Oxymoron'], 0),
    mt('g-c2-re-5', 'Schritt → Formulierung', [['These', 'Sostengo que'], ['Konzession', 'Es cierto que'], ['Steigerung', 'es más'], ['Schluss', 'En definitiva']]),
    tr('g-c2-re-6', 'Wenn wir dieser Logik folgten, müssten wir alle Schulen schließen.', ['Si siguiéramos esa lógica, tendríamos que cerrar todos los colegios', 'Si siguiéramos esta lógica, tendríamos que cerrar todas las escuelas', 'Si siguiéramos esa lógica, tendríamos que cerrar todas las escuelas']),
  ],
};
