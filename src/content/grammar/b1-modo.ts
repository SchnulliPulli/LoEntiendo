import type { GrammarTopic } from '../../types';
import { ch, gap, mt, ord, tr } from './a2-helpers';

export const imperativo: GrammarTopic = {
  id: 'b1-imperativo', level: 'B1', title: 'Imperativ: bejahend, verneint, mit Pronomen',
  summary: 'Alle Formen des Imperativs, die Verneinung mit dem Subjuntivo und die Stellung und Betonung der Pronomen.',
  related: ['a2-imperativo-recetas', 'b1-pronombres-combinados', 'b1-subjuntivo-presente'],
  sections: [
    {
      heading: 'Übersicht',
      body: '- **tú** bejaht: 3. Person Präsens (*habla, come, escribe*) · verneint: Subjuntivo (*no hables, no comas, no escribas*).\n- **vosotros** bejaht: Infinitiv mit -d (*hablad, comed, escribid*) · verneint: Subjuntivo (*no habléis, no comáis*).\n- **usted / ustedes** und **nosotros**: immer Subjuntivo, bejaht wie verneint (*hable / hablen / hablemos*).\n- **nosotros** bedeutet „lasst uns …“: *Comamos. · Vayamos* (oder *Vamos* bejaht).\n\n**Unregelmäßige tú-Formen (bejaht):** di, haz, ve, pon, sal, sé, ten, ven. Verneint folgen sie dem Subjuntivo: *no digas, no hagas, no vayas, no pongas, no salgas, no seas, no tengas, no vengas.*',
      table: { head: ['', 'bejaht', 'verneint'], rows: [
        ['tú', 'abre', 'no abras'], ['vosotros', 'abrid', 'no abráis'], ['usted', 'abra', 'no abra'], ['ustedes', 'abran', 'no abran'], ['nosotros', 'abramos', 'no abramos'],
      ] },
    },
    {
      heading: 'Pronomen: bejaht dran, verneint davor',
      body: '- **Bejaht:** Pronomen werden **angehängt**: *Díselo. · Cómpralo. · Siéntate.* Die Betonung bleibt auf derselben Silbe – deshalb braucht das Wort oft eine **Tilde** (*dime* ohne, *dímelo* mit).\n- **Verneint:** Pronomen stehen **vor** dem Verb: *No me lo digas. · No se lo expliquen.*\n- Reihenfolge: **reflexiv/OI vor OD** (*me lo, se lo*), *le/les + lo → se lo*.\n- **Reflexiv bejaht:** *vosotros* verliert das **-d**: *levantaos, sentaos* (Ausnahme: *idos*). *nosotros* verliert das **-s**: *levantémonos, sentémonos.*',
      examples: [
        { es: 'Dímelo ya, pero no se lo digas a nadie.', de: 'Sag es mir jetzt, aber sag es niemandem.' },
        { es: 'Levantaos, que es tarde.', de: 'Steht auf, es ist spät.' },
        { es: 'No me lo cuentes ahora, cuéntamelo mañana.', de: 'Erzähl es mir nicht jetzt, erzähl es mir morgen.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-imv-1', 'No ___ (hablar, tú) tan rápido.', [['hables']]),
    gap('g-b1-imv-2', '___ (decir, tú) la verdad. Pero no se la ___ (decir, tú) a todos.', [['Di'], ['digas']]),
    gap('g-b1-imv-3', 'No ___ (salir, vosotros) sin chaqueta.', [['salgáis']]),
    gap('g-b1-imv-4', '___ (sentarse, vosotros), por favor.', [['Sentaos']]),
    gap('g-b1-imv-5', 'Das Buch: ¡___ (dar, tú, me, lo) hoy!', [['Dámelo']], 'Akzent beachten.'),
    gap('g-b1-imv-6', 'No ___ ___ (se, lo, explicar, ustedes) todavía.', [['se'], ['lo expliquen']]),
    ch('g-b1-imv-7', 'Verneinter Imperativ von „hacer“ (tú):', ['No haz', 'No hagas', 'No hace', 'No hagáis'], 1),
    ch('g-b1-imv-8', 'Welche Form ist richtig? „Bring es uns!“ (tú)', ['Tráenoslo', 'Tráenoslo.', 'Nos lo trae', 'Trae nos lo'], 0, 'Tráenoslo – angehängt, Tilde auf der betonten Silbe.'),
    mt('g-b1-imv-9', 'Ordne bejahten und verneinten Imperativ (tú) zu.', [['ven', 'no vengas'], ['pon', 'no pongas'], ['sal', 'no salgas'], ['sé', 'no seas'], ['ve', 'no vayas']]),
    tr('g-b1-imv-10', 'Sag es ihm nicht!', ['No se lo digas', 'No se lo digas.']),
  ],
};

export const pronombresComb: GrammarTopic = {
  id: 'b1-pronombres-combinados', level: 'B1', title: 'Kombinierte Pronomen: se lo, me lo, te la …',
  summary: 'Zwei Objektpronomen nebeneinander: Reihenfolge, se statt le/les, Stellung und Tilde.',
  related: ['a2-pronombres-od-oi', 'b1-imperativo'],
  sections: [
    {
      heading: 'Reihenfolge und se',
      body: '- Reihenfolge: **reflexiv/se → 2. Person (te/os) → 1. Person (me/nos) → 3. Person (lo/la/…)**. Praktisch: *indirekt vor direkt* (*me lo, te la, nos los*).\n- **le/les → se**, wenn danach lo/la/los/las folgt: *Le doy el libro → Se lo doy.*\n- Das *se* kann *le* oder *les* sein: bei Unklarheit mit **a + Person** präzisieren: *Se lo doy **a ella** / **a ustedes**.*\n- Reflexiv + direktes Objekt: *Me lavo las manos → Me las lavo.*',
      table: { head: ['Satz', 'Mit zwei Pronomen'], rows: [
        ['Mi madre me compró el regalo.', 'Mi madre **me lo** compró.'],
        ['Te traigo la maleta.', '**Te la** traigo.'],
        ['Le escribo la carta a Pedro.', '**Se la** escribo.'],
        ['Les explico los ejercicios.', '**Se los** explico.'],
      ] },
    },
    {
      heading: 'Stellung',
      body: '- Vor konjugierter Verbform: *Me lo ha dicho.*\n- Am **Infinitiv/Gerundio angehängt** (oder davor): *Quiero decírtelo* = *Te lo quiero decir. · Estoy escribiéndosela* = *Se la estoy escribiendo.* (Tilde wegen der Betonung!)\n- **Bejahter Imperativ:** angehängt (*Cómpramelo*); **verneint** davor (*No me lo compres*).',
    },
  ],
  exercises: [
    gap('g-b1-pc-1', '¿Me prestas tu coche? – Sí, ahora ___ ___ presto.', [['te'], ['lo']]),
    gap('g-b1-pc-2', 'Le mando el paquete a Ana mañana. → Mañana ___ ___ mando.', [['se'], ['lo']]),
    gap('g-b1-pc-3', 'Les doy las llaves a mis padres. → ___ ___ doy.', [['Se'], ['las']]),
    gap('g-b1-pc-4', 'Quiero contarte el secreto. → Quiero contár___.', [['telo']]),
    gap('g-b1-pc-5', 'Se lava los dientes. → ___ ___ lava.', [['Se'], ['los']]),
    ch('g-b1-pc-6', 'Welche Reihenfolge stimmt? „Er gibt sie mir.“', ['Lo me da.', 'Me lo da.', 'Me la da.', 'Se me la da.'], 2, 'la = die Sache (feminin), me vor la → Me la da.'),
    tr('g-b1-pc-7', 'Ich schicke es ihnen morgen.', ['Se lo envío mañana', 'Mañana se lo envío', 'Se lo mando mañana', 'Mañana se lo mando']),
    ord('g-b1-pc-8', 'Erkläre es mir bitte noch einmal!', ['Explícamelo', 'otra', 'vez,', 'por', 'favor']),
  ],
};

export const indSubjOpinion: GrammarTopic = {
  id: 'b1-indicativo-vs-subjuntivo', level: 'B1', title: 'Indicativo oder Subjuntivo? Meinung, Zweifel, Wahrscheinlichkeit',
  summary: 'Sicherheit → Indikativ, Zweifel und Unsicherheit → Subjuntivo. Dazu die Ausdrücke für Wahrscheinlichkeit, Hypothese und Wunsch.',
  related: ['b1-subjuntivo-presente', 'b1-subjuntivo-deseos-emocion', 'a2-opinion-valoracion'],
  sections: [
    {
      heading: 'Grundregel',
      body: 'Gibst du die Information als **Tatsache oder sichere Meinung**, nimmst du den **Indikativ**. Äußerst du **Zweifel, Ablehnung, Möglichkeit oder Wunsch**, nimmst du den **Subjuntivo**.',
      table: { head: ['Indikativ (sicher)', 'Subjuntivo (unsicher / verneint)'], rows: [
        ['Creo que viene.', 'No creo que venga.'],
        ['Me parece que tiene razón.', 'No me parece que tenga razón.'],
        ['Pienso que es verdad.', 'No pienso que sea verdad.'],
        ['Estoy seguro de que lo sabe.', 'No estoy seguro de que lo sepa.'],
        ['Es verdad / Está claro que llueve.', 'No es verdad que llueva.'],
        ['Supongo / Me imagino que llegan tarde.', 'Dudo que lleguen a tiempo.'],
        ['No dudo que es bueno.', 'Dudo que sea bueno.'],
        ['Parece que está enfermo.', 'No parece que esté enfermo.'],
      ] },
    },
    {
      heading: 'Wahrscheinlichkeit und Hypothese',
      body: '- **Immer Subjuntivo:** *es probable que, es posible que, puede (ser) que, es imposible que, ojalá (que), lo más probable es que.*\n- **Immer Indikativ:** *a lo mejor, seguro que, está claro que, es evidente que.*\n- **Beides möglich:** *quizás, quizá, tal vez, probablemente, posiblemente, seguramente* – mit **Indikativ** wirkt es **wahrscheinlicher**, mit **Subjuntivo** **unsicherer**.\n- **ojalá** drückt einen Wunsch aus: *Ojalá apruebe el examen.*',
      examples: [
        { es: 'A lo mejor vamos al cine esta noche.', de: 'Vielleicht gehen wir heute Abend ins Kino.' },
        { es: 'Es probable que llueva mañana.', de: 'Es wird wahrscheinlich morgen regnen.' },
        { es: 'Quizás tiene razón. / Quizás tenga razón.', de: 'Vielleicht hat er recht. (wahrscheinlicher / unsicherer)' },
        { es: 'No creo que el examen sea difícil.', de: 'Ich glaube nicht, dass die Prüfung schwer ist.' },
      ],
    },
    {
      heading: 'Achtung: Subjektgleichheit',
      body: 'Bei Ausdrücken der Meinung bleibt es bei **que + Verb**. Nur bei Wunsch/Einfluss gilt: gleiches Subjekt → Infinitiv (*Quiero salir*), verschiedenes → *que* + Subjuntivo (*Quiero que salgas*).',
    },
  ],
  exercises: [
    gap('g-b1-ivs-1', 'Creo que Marta ___ (tener) razón.', [['tiene']]),
    gap('g-b1-ivs-2', 'No creo que Marta ___ (tener) razón.', [['tenga']]),
    gap('g-b1-ivs-3', 'A lo mejor mañana ___ (hacer) sol.', [['hace', 'hará']]),
    gap('g-b1-ivs-4', 'Es probable que ellos ___ (llegar) tarde.', [['lleguen']]),
    gap('g-b1-ivs-5', 'Ojalá ___ (poder, tú) venir a la fiesta.', [['puedas']]),
    gap('g-b1-ivs-6', 'Dudo que ___ (ser) verdad.', [['sea']]),
    gap('g-b1-ivs-7', 'Está claro que nosotros ___ (necesitar) más tiempo.', [['necesitamos']]),
    ch('g-b1-ivs-8', 'Welcher Satz ist korrekt?', ['A lo mejor venga mañana.', 'A lo mejor viene mañana.', 'Es probable que viene mañana.', 'No creo que viene mañana.'], 1),
    tr('g-b1-ivs-9', 'Ich glaube nicht, dass er kommt.', ['No creo que venga', 'No creo que él venga']),
    tr('g-b1-ivs-10', 'Vielleicht regnet es morgen.', ['Quizás llueva mañana', 'Quizás llueve mañana', 'A lo mejor llueve mañana', 'Tal vez llueva mañana', 'Tal vez llueve mañana', 'Quizá llueva mañana', 'Quizá llueve mañana']),
  ],
};

export const subjDeseos: GrammarTopic = {
  id: 'b1-subjuntivo-deseos-emocion', level: 'B1', title: 'Subjuntivo: Wunsch, Bitte, Gefühl und Wertung',
  summary: 'Nach Verben des Wollens, Bittens und Fühlens sowie nach Wertungen wie „es importante que“ steht der Subjuntivo.',
  related: ['b1-indicativo-vs-subjuntivo', 'b1-subjuntivo-presente', 'b1-subjuntivo-conectores'],
  sections: [
    {
      heading: 'Einfluss: ich will, dass du …',
      body: '**querer, preferir, necesitar, pedir, recomendar, aconsejar, sugerir, prohibir, permitir, dejar, exigir + que + Subjuntivo** – wenn das Subjekt des Hauptsatzes ein **anderes** ist als im Nebensatz.\n- *Quiero que vengas.* (ich – du)\n- *Mi madre me pide que ayude en casa.*\n- Gleiches Subjekt → **Infinitiv**: *Quiero venir.* · *Te recomiendo descansar* (Hauptsatz-Subjekt gibt Rat, OI = Empfänger).\n- Bei *decir, escribir, pedir*: Information → Indikativ (*Dice que viene*), Aufforderung → Subjuntivo (*Dice que vengas*).',
    },
    {
      heading: 'Gefühle und Wertungen',
      body: '- **Gefühl:** *me alegro de que, me gusta que, me molesta que, me da pena que, lamento que, siento que, tengo miedo de que, espero que.*\n- **Wertung:** *es importante / necesario / bueno / malo / raro / normal / una pena / increíble que + Subjuntivo*\n- **Aber Indikativ**, wenn es um Wahrheit geht: *es verdad / es obvio / es evidente / está claro que + Indikativ.*\n- **Wunsch:** *¡Que descanses! · ¡Que tengas suerte! · Ojalá que sí.*',
      examples: [
        { es: 'Me alegro de que estés aquí.', de: 'Ich freue mich, dass du hier bist.' },
        { es: 'Es importante que hables con él.', de: 'Es ist wichtig, dass du mit ihm sprichst.' },
        { es: 'Mis padres quieren que estudie medicina.', de: 'Meine Eltern wollen, dass ich Medizin studiere.' },
        { es: 'Es verdad que hace mucho calor.', de: 'Es stimmt, dass es sehr heiß ist.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-sd-1', 'Quiero que tú ___ (venir) conmigo.', [['vengas']]),
    gap('g-b1-sd-2', 'Mi jefe prefiere que nosotros ___ (trabajar) por la mañana.', [['trabajemos']]),
    gap('g-b1-sd-3', 'Te recomiendo que ___ (leer) este libro.', [['leas']]),
    gap('g-b1-sd-4', 'Me alegro de que ellos ___ (estar) bien.', [['estén']]),
    gap('g-b1-sd-5', 'Es necesario que yo ___ (hacer) la compra.', [['haga']]),
    gap('g-b1-sd-6', 'Es verdad que ella ___ (cocinar) muy bien.', [['cocina']]),
    ch('g-b1-sd-7', '„Ich will gehen.“ (gleiches Subjekt)', ['Quiero que voy.', 'Quiero ir.', 'Quiero que ir.', 'Quiero que vaya.'], 1),
    ch('g-b1-sd-8', 'Wähle: Mi madre dice que ___ (du sollst) más.', ['comes', 'comas', 'comer', 'comiste'], 1, 'dice que + Subjuntivo = Aufforderung'),
    tr('g-b1-sd-9', 'Ich möchte, dass du mir hilfst.', ['Quiero que me ayudes', 'Quiero que tú me ayudes']),
    tr('g-b1-sd-10', 'Es ist schade, dass du nicht kommst.', ['Es una pena que no vengas']),
  ],
};

export const subjConectores: GrammarTopic = {
  id: 'b1-subjuntivo-conectores', level: 'B1', title: 'Subjuntivo nach Konjunktionen: para que, cuando, aunque …',
  summary: 'Wann Konjunktionen den Subjuntivo verlangen: Zweck, Zukunft, Bedingung, Unbekanntes.',
  related: ['b1-subjuntivo-presente', 'b1-indicativo-vs-subjuntivo', 'b2-subjuntivo-subordinadas'],
  sections: [
    {
      heading: 'Immer Subjuntivo',
      body: '- **para que** (damit): *Te llamo para que me ayudes.* (Gleiches Subjekt: *para + Infinitiv* – *Estudio para aprobar.*)\n- **antes de que** (bevor), **sin que** (ohne dass): *Llámame antes de que salgas.*\n- **a no ser que, con tal de que, siempre y cuando** (Bedingung): *Voy, con tal de que no llueva.*',
    },
    {
      heading: 'Zeitpunkt: Zukunft → Subjuntivo, sonst Indikativ',
      body: '**cuando, en cuanto, hasta que, después de que, mientras, siempre que** + **Subjuntivo**, wenn es um die **Zukunft** geht; sonst **Indikativ**.\n- Zukunft: *Cuando llegues, llámame.* · *Espera hasta que termine.*\n- Gewohnheit: *Cuando llego, siempre saludo.*\n- Vergangenheit: *Cuando llegué, ya estaban allí.*',
      table: { head: ['Zeitbezug', 'Modus', 'Beispiel'], rows: [
        ['Zukunft', 'Subjuntivo', 'En cuanto lo sepa, te aviso.'],
        ['Gewohnheit', 'Indikativ', 'En cuanto lo sé, te aviso.'],
        ['Vergangenheit', 'Indikativ', 'En cuanto lo supe, te avisé.'],
      ] },
    },
    {
      heading: 'aunque und unbekannte Dinge',
      body: '- **aunque + Indikativ** = bekannte Tatsache („obwohl“): *Aunque llueve, salgo.*\n- **aunque + Subjuntivo** = Möglichkeit / egal ob: *Aunque llueva, saldré.*\n- **Relativsatz mit unbekanntem Bezug** → Subjuntivo: *Busco un piso que tenga terraza.* (irgendeines) vs. *Tengo un piso que tiene terraza.* (konkret)',
      examples: [
        { es: 'Cuando tengas tiempo, escríbeme.', de: 'Wenn du Zeit hast, schreib mir.' },
        { es: 'Necesito una persona que hable alemán.', de: 'Ich brauche jemanden, der Deutsch spricht.' },
        { es: 'Te lo explico para que lo entiendas.', de: 'Ich erkläre es dir, damit du es verstehst.' },
      ],
    },
  ],
  exercises: [
    gap('g-b1-sc-1', 'Te lo explico para que lo ___ (entender, tú).', [['entiendas']]),
    gap('g-b1-sc-2', 'Cuando ___ (llegar, tú) a casa, llámame.', [['llegues']]),
    gap('g-b1-sc-3', 'Siempre que ___ (tener, yo) tiempo, voy al gimnasio. (Gewohnheit)', [['tengo']]),
    gap('g-b1-sc-4', 'Espera aquí hasta que ___ (volver, yo).', [['vuelva']]),
    gap('g-b1-sc-5', 'Voy a la fiesta, a no ser que ___ (estar, yo) enfermo.', [['esté']]),
    gap('g-b1-sc-6', 'Busco un hotel que ___ (tener) piscina.', [['tenga']]),
    ch('g-b1-sc-7', '„Ruf mich an, bevor du gehst.“', ['Llámame antes de que te vas.', 'Llámame antes de que te vayas.', 'Llámame antes de irse.', 'Llámame antes que vas.'], 1),
    ch('g-b1-sc-8', 'Aunque ___ (llover), saldremos. (Möglichkeit)', ['llueve', 'llueva', 'lloverá', 'llovía'], 1),
    tr('g-b1-sc-9', 'Sobald ich es weiß, sage ich es dir.', ['En cuanto lo sepa, te lo digo', 'En cuanto lo sepa te lo digo', 'En cuanto lo sepa, te aviso']),
    tr('g-b1-sc-10', 'Ich lerne, um die Prüfung zu bestehen.', ['Estudio para aprobar el examen', 'Estudio para aprobar']),
  ],
};
