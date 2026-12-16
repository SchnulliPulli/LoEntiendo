import type { GrammarTopic } from '../../types';
import { ch, gap, mt, tr } from './a2-helpers';

export const reduplicativas: GrammarTopic = {
  id: 'c2-subjuntivo-reduplicativo', level: 'C2', title: 'Pase lo que pase: reduplikative Strukturen & el hecho de que',
  summary: 'Feste Subjuntivo-Muster der Hochsprache: digan lo que digan, sea como sea, quieras o no; el hecho de que + Subjuntivo; Subjuntivo nach Hauptsatz-Thema.',
  related: ['c1-oraciones-concesivas', 'c1-subjuntivo-matices', 'c2-retorica'],
  sections: [
    {
      heading: 'Verb + Relativwort + gleiches Verb',
      body: 'Bedeutet „egal, was/wie/wo …“. Beide Verben stehen im **Subjuntivo** (Gegenwart/Zukunft: presente, Vergangenheit: imperfecto).\n- *Pase lo que pase*, seguiré adelante. (Egal, was passiert)\n- *Digan lo que digan*, no me importa. · *Sea como sea*, hay que decidir.\n- *Vayas donde vayas*, te encontraré. · *Haga el tiempo que haga*, salimos.\n- Vergangenheit: *Hiciera lo que hiciera, nunca estaba contento.*\n- Mit **o no**: *Quieras o no, tienes que ir.* · *Te guste o no, es así.*',
    },
    {
      heading: 'el hecho de que · que + Subjuntivo als Thema',
      body: '**el hecho de que** und ein vorangestelltes **que**-Satz-Subjekt stehen meist mit Subjuntivo, weil der Inhalt als bekannt gilt und nur bewertet wird:\n- *El hecho de que **sea** rico no le da derecho a todo.*\n- *Que **llegues** tarde no es lo peor; lo peor es que no avises.*\nMit Indikativ möglich, wenn die Tatsache betont neu ist – auf C2 entscheidet der Fokus.',
      examples: [
        { es: 'Llueva o no llueva, el partido se juega.', de: 'Ob es regnet oder nicht – das Spiel findet statt.' },
        { es: 'Fuera quien fuera, tenía la llave.', de: 'Wer auch immer es war, er hatte den Schlüssel.' },
        { es: 'El hecho de que no haya contestado ya dice mucho.', de: 'Dass sie nicht geantwortet hat, sagt schon viel.' },
      ],
    },
  ],
  exercises: [
    gap('g-c2-rd-1', 'Pase lo que ___, te apoyaré.', [['pase']]),
    gap('g-c2-rd-2', '___ (decir) lo que digan, yo confío en ti.', [['Digan']]),
    gap('g-c2-rd-3', 'Vayas donde ___, llévate el pasaporte.', [['vayas']]),
    gap('g-c2-rd-4', 'Hiciera lo que ___, su jefe nunca estaba satisfecho.', [['hiciera', 'hiciese']]),
    gap('g-c2-rd-5', 'Te ___ (gustar) o no, mañana madrugamos.', [['guste']]),
    gap('g-c2-rd-6', 'El hecho de que ___ (ser, tú) joven no significa que no tengas razón.', [['seas']]),
    ch('g-c2-rd-7', '___ como sea, tenemos que terminar hoy.', ['Es', 'Sea', 'Será', 'Fuera'], 1),
    ch('g-c2-rd-8', 'Que no me ___ no me molesta; que me mienta, sí.', ['llama', 'llame', 'llamará', 'llamaba'], 1),
    tr('g-c2-rd-9', 'Egal, was passiert: wir sehen uns morgen.', ['Pase lo que pase, nos vemos mañana']),
    tr('g-c2-rd-10', 'Ob du willst oder nicht, du musst es unterschreiben.', ['Quieras o no, tienes que firmarlo', 'Quieras o no, lo tienes que firmar', 'Quieras o no quieras, tienes que firmarlo']),
    mt('g-c2-rd-11', 'Verbinde.', [['pase lo que pase', 'egal, was passiert'], ['sea como sea', 'wie auch immer'], ['cueste lo que cueste', 'koste es, was es wolle'], ['caiga quien caiga', 'egal, wen es trifft']]),
  ],
};

export const regimen: GrammarTopic = {
  id: 'c2-preposiciones-regimen', level: 'C2', title: 'Verben mit fester Präposition & feine Bedeutungsunterschiede',
  summary: 'Viele Verben ändern mit der Präposition ihre Bedeutung: acabar de/por/con, dar con/a/por, quedar en/con/por, contar con, tratarse de. Dazu typische Fehler wie Dequeísmo.',
  related: ['b1-verbos-preposicion', 'a2-por-para', 'c2-modismos'],
  sections: [
    {
      heading: 'Ein Verb – viele Bedeutungen',
      table: { head: ['Verb', 'Bedeutung', 'Beispiel'], rows: [['acabar de + Inf.', 'gerade etwas getan haben', 'Acabo de llegar.'], ['acabar por + Inf.', 'schließlich etwas tun', 'Acabó por aceptar.'], ['acabar con', 'Schluss machen mit, vernichten', 'Hay que acabar con la corrupción.'], ['dar con', '(zufällig) finden', 'Por fin di con la solución.'], ['dar a', 'hinausgehen auf', 'La ventana da al patio.'], ['dar por + Partizip', 'als … betrachten', 'Lo doy por perdido.'], ['quedar en', 'vereinbaren', 'Quedamos en vernos a las ocho.'], ['quedar con', 'sich verabreden mit', 'He quedado con Ana.'], ['contar con', 'rechnen mit, verfügen über', 'Cuenta conmigo.'], ['tratarse de', 'sich handeln um', 'Se trata de un error.']] },
      body: 'Präpositionen lernt man **mit dem Verb zusammen** – nie einzeln übersetzen.',
    },
    {
      heading: 'Dequeísmo und Queísmo',
      body: '- **Dequeísmo** (Fehler): überflüssiges *de*: ~~Pienso de que~~ → *Pienso que* · ~~Me dijo de que~~ → *Me dijo que*.\n- **Queísmo** (Fehler): *de* fehlt, wo das Verb es verlangt: ~~Me acuerdo que~~ → *Me acuerdo **de** que* · ~~Estoy seguro que~~ → *Estoy seguro **de** que* · *Me alegro **de** que*.\n- **Test**: Ersetze den Nebensatz durch *eso*: *Pienso eso* (kein de) · *Me acuerdo **de** eso* (mit de).',
      examples: [
        { es: 'Se trata de que todos participen.', de: 'Es geht darum, dass alle teilnehmen.' },
        { es: 'Después de mucho discutir, acabaron por ponerse de acuerdo.', de: 'Nach langem Streit einigten sie sich schließlich.' },
      ],
    },
  ],
  exercises: [
    ch('g-c2-pr-1', 'Acabo ___ terminar el informe, ¿te lo mando?', ['de', 'por', 'con', 'en'], 0),
    ch('g-c2-pr-2', 'Al final acabó ___ dimitir.', ['de', 'por', 'con', 'a'], 1),
    ch('g-c2-pr-3', 'Mi habitación da ___ un parque precioso.', ['con', 'a', 'por', 'en'], 1),
    ch('g-c2-pr-4', 'Quedamos ___ hablarlo el lunes.', ['con', 'en', 'de', 'para'], 1),
    ch('g-c2-pr-5', 'Welcher Satz ist korrekt?', ['Pienso de que tienes razón.', 'Me acuerdo que tienes razón.', 'Estoy seguro de que tienes razón.', 'Me alegro que tengas razón.'], 2),
    gap('g-c2-pr-6', 'No te preocupes, puedes contar ___ nosotros.', [['con']]),
    gap('g-c2-pr-7', 'No sé de qué se ___: ¿me lo explicas?', [['trata']]),
    gap('g-c2-pr-8', 'Después de buscar toda la tarde, por fin ___ con el problema. (dar, Indefinido, yo)', [['di']]),
    gap('g-c2-pr-9', 'Me alegro ___ que hayas venido.', [['de']]),
    tr('g-c2-pr-10', 'Ich betrachte das Thema als erledigt.', ['Doy el tema por zanjado', 'Doy el tema por terminado', 'Doy el asunto por zanjado', 'Doy el asunto por terminado', 'Doy por zanjado el tema', 'Doy por terminado el tema']),
    mt('g-c2-pr-11', 'Verbinde.', [['dar con', 'finden'], ['acabar con', 'beenden, vernichten'], ['quedar con', 'sich verabreden mit'], ['contar con', 'rechnen mit']]),
  ],
};
