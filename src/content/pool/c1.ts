import type { ChoiceEx, Exercise, GapEx, MatchEx, OrderEx, TranslateEx } from '../../types';

/* ---------- Hilfsfunktionen ---------- */
const nn = (n: number) => String(n).padStart(2, '0');
/** Erzeugt Kurzschreibweisen, deren IDs dem Muster p-<themaid>-<nn> folgen. */
function topic(t: string) {
  const id = (n: number) => `p-${t}-${nn(n)}`;
  return {
    ch: (n: number, prompt: string, options: string[], answer: number, explanation?: string): ChoiceEx => ({ id: id(n), type: 'choice', prompt, options, answer, explanation }),
    gp: (n: number, text: string, answers: string[][], explanation?: string, hint?: string): GapEx => ({ id: id(n), type: 'gap', text, answers, explanation, hint }),
    tr: (n: number, prompt: string, answers: string[], explanation?: string, direction: 'de-es' | 'es-de' = 'de-es'): TranslateEx => ({ id: id(n), type: 'translate', direction, prompt, answers, explanation }),
    od: (n: number, prompt: string, words: string[], explanation?: string): OrderEx => ({ id: id(n), type: 'order', prompt, words, explanation }),
    mt: (n: number, prompt: string, pairs: [string, string][], explanation?: string): MatchEx => ({ id: id(n), type: 'match', prompt, pairs, explanation }),
  };
}
/** Kreuzprodukt von Satzbausteinen (mit Leerzeichen verbunden) → alle zulässigen Varianten */
const x = (...parts: string[][]): string[] => parts.reduce<string[]>((acc, p) => acc.flatMap((a) => p.map((b) => (a ? `${a} ${b}` : b))), ['']);

/* ---------- c1-u1-registro ---------- */
const reg = topic('c1-u1-registro');
const REGISTRO: Exercise[] = [
  reg.ch(1, 'Welche Bitte ist gegenüber einer unbekannten Person am höflichsten?', ['Pásame la grapadora.', '¿Me pasas la grapadora?', '¿Sería tan amable de pasarme la grapadora?', 'Dame la grapadora, anda.'], 2, '„¿Sería tan amable de …?“ – Konditional + Höflichkeitsformel: deutlich distanzierter und höflicher als Imperativ oder Präsensfrage.'),
  reg.ch(2, 'Welches Verb passt ins gehobene Register? „Las medidas pretenden ___ los efectos de la crisis.“', ['paliar', 'apañar', 'arreglar un poco', 'tapar'], 0, 'paliar = lindern, abmildern (gehoben). apañar ist umgangssprachlich.'),
  reg.ch(3, '„Me mola un montón tu piso nuevo.“ – Welches Register ist das?', ['formell', 'neutral-schriftlich', 'umgangssprachlich (Spanien)', 'juristisch'], 2, 'molar und un montón sind typisch für die spanische Umgangssprache.'),
  reg.ch(4, '„No me lo dijo directamente, pero me lo insinuó.“ – insinuar bedeutet …', ['andeuten', 'befehlen', 'leugnen', 'wiederholen'], 0, 'insinuar = andeuten, durchblicken lassen.'),
  reg.gp(5, 'Le ruego que me ___ (disculpar) por las molestias ocasionadas.', [['disculpe']], 'rogar que + Subjuntivo; die Person ist usted → disculpe.'),
  reg.gp(6, 'Quedo a la ___ de sus noticias.', [['espera']], 'Feste Schlussformel: „Quedo a la espera de sus noticias“ = Ich freue mich auf Ihre Nachricht.'),
  reg.gp(7, 'Aunque no lo ___ (reconocer, él) en público, ___ (saber, él) perfectamente que se equivocó.', [['reconozca'], ['sabe']], 'aunque + Subj.: bekannte, aber für die Aussage unwichtige Tatsache; der Hauptsatz stellt eine Tatsache fest → Indikativ.'),
  reg.gp(8, 'Me felicitó, pero se notaba que lo decía con la boca ___.', [['pequeña']], 'decir algo con la boca pequeña = etwas halbherzig, nicht ernst gemeint sagen.'),
  reg.tr(9, 'Könnten Sie mir bitte sagen, wo sich das Sekretariat befindet?', [
    ...x(['¿Podría decirme', '¿Podría indicarme', '¿Me podría decir', '¿Me podría indicar'], ['dónde se encuentra la secretaría(, por favor)?', 'dónde está la secretaría(, por favor)?']),
  ], 'Höfliche indirekte Frage: Konditional „podría“ + Fragewort mit Akzent (dónde).'),
  reg.tr(10, 'Der Bericht ist, gelinde gesagt, unvollständig.', x(['El informe es,'], ['por decirlo suavemente,', 'por decirlo con suavidad,', 'por decirlo de algún modo,', 'cuando menos,', 'como mínimo,'], ['incompleto']), '„gelinde gesagt“ lässt sich mit por decirlo suavemente oder cuando menos wiedergeben.'),
  reg.od(11, 'Ich wende mich an Sie, um eine Auskunft zu erbitten.', ['Me', 'dirijo', 'a', 'usted', 'para', 'solicitar', 'información'], 'dirigirse a alguien = sich an jemanden wenden; solicitar = erbitten (formell für pedir).'),
  reg.mt(12, 'Ordne dem umgangssprachlichen Ausdruck die gehobene Entsprechung zu.', [['pillar', 'conseguir'], ['flipar', 'asombrarse'], ['un pastón', 'una gran suma de dinero'], ['mogollón de', 'una gran cantidad de']]),
];

/* ---------- c1-k1-administracion ---------- */
const adm = topic('c1-k1-administracion');
const ADMINISTRACION: Exercise[] = [
  adm.ch(1, '„el empadronamiento“ ist …', ['die Anmeldung beim Einwohnermeldeamt', 'die Steuererklärung', 'die Kündigung', 'die Vollmacht'], 0, 'empadronarse = sich (beim Rathaus) als Einwohner anmelden; el padrón = das Einwohnerverzeichnis.'),
  adm.ch(2, 'Welche Formulierung passt in einen Widerspruch an eine Behörde?', ['Estoy hasta las narices de esperar.', 'Por la presente manifiesto mi disconformidad con la resolución.', 'Esto es un rollo, de verdad.', 'Me da igual lo que digan.'], 1, 'manifestar su disconformidad = seine Ablehnung zum Ausdruck bringen; la resolución = der Bescheid.'),
  adm.ch(3, '„El contrato quedará ___ si no se firma antes del día 15.“', ['sin efecto', 'en efectivo', 'con efecto', 'de efecto'], 0, 'quedar sin efecto = unwirksam werden. en efectivo = in bar.'),
  adm.ch(4, 'Was ist ein „poder notarial“?', ['eine notarielle Vollmacht', 'die Notarkammer', 'eine Gerichtsgebühr', 'ein Gerichtsvollzieher'], 0, 'el poder = die Vollmacht; otorgar un poder = eine Vollmacht erteilen.'),
  adm.gp(5, 'El abajo ___ (firmar → „der Unterzeichnende“) declara que los datos son ciertos.', [['firmante']], 'Feste Formel in Erklärungen: „El abajo firmante …“ = Der Unterzeichnende …'),
  adm.gp(6, 'Adjunto a la presente le ___ (remitir, yo) copia del contrato.', [['remito']], 'remitir = übersenden (formell für enviar/mandar).'),
  adm.gp(7, 'En ___ de lo dispuesto en el artículo 5, se ___ (denegar) la solicitud.', [['virtud'], ['deniega']], 'en virtud de = kraft, aufgrund von. denegar (e → ie): se deniega = wird abgelehnt.'),
  adm.gp(8, 'La solicitud debe presentarse ___ (persönlich) en la oficina de extranjería.', [['personalmente', 'en persona']], 'personalmente / en persona = persönlich.'),
  adm.tr(9, 'Hiermit beantrage ich die Verlängerung meiner Aufenthaltsgenehmigung.', x(['Por (medio de) la presente', 'Mediante la presente'], ['solicito'], ['la prórroga', 'la renovación'], ['de mi permiso de residencia']), 'la prórroga = die Verlängerung (einer Frist/Genehmigung); el permiso de residencia = die Aufenthaltsgenehmigung.'),
  adm.tr(10, 'Das Urteil ist noch nicht rechtskräftig.', ['La sentencia todavía no es firme', 'La sentencia aún no es firme', 'La sentencia no es firme todavía', 'La sentencia no es firme aún', 'La sentencia aún no ha adquirido firmeza'], 'Eine sentencia firme ist ein rechtskräftiges Urteil, gegen das kein Rechtsmittel mehr möglich ist.'),
  adm.od(11, 'Die Unterlagen müssen innerhalb der festgesetzten Frist eingereicht werden.', ['La', 'documentación', 'deberá', 'presentarse', 'dentro', 'del', 'plazo', 'establecido'], 'Verwaltungsstil: Futur „deberá“ + Passiv-se (presentarse).'),
  adm.mt(12, 'Ordne zu.', [['el recurso', 'der Widerspruch, das Rechtsmittel'], ['el expediente', 'die Akte, der Vorgang'], ['la multa', 'das Bußgeld'], ['el trámite', 'der Behördenschritt']]),
];

/* ---------- c1-k2-psicologia ---------- */
const psi = topic('c1-k2-psicologia');
const PSICOLOGIA: Exercise[] = [
  psi.ch(1, '„Comprendo que ___ nervioso antes del examen.“ (Verständnis zeigen)', ['estás', 'estés', 'estarás', 'estabas'], 1, 'comprender que im Sinne von „Verständnis haben“ → Subjuntivo.'),
  psi.ch(2, 'Welcher Satz ist normgerecht?', ['A los pacientes les atendió una psicóloga.', 'A los pacientes los atendió una psicóloga.', 'A los pacientes las atendió una psicóloga.', 'A los pacientes lo atendió una psicóloga.'], 1, 'Direktes Objekt, männlich Plural → los. „les“ für Personen im Plural gilt nicht als akzeptierter Leísmo.'),
  psi.ch(3, '„Es muy rencoroso.“ bedeutet …', ['Er ist sehr nachtragend.', 'Er ist sehr großzügig.', 'Er ist sehr ängstlich.', 'Er ist sehr ehrgeizig.'], 0, 'el rencor = der Groll; rencoroso = nachtragend.'),
  psi.ch(4, '„No es que ___ triste, es que estoy agotado.“', ['estoy', 'esté', 'estaré', 'estaba'], 1, '„No es que + Subjuntivo“ weist eine Erklärung zurück; danach folgt mit „es que + Indikativ“ der wahre Grund.'),
  psi.gp(5, 'Le molesta que la gente no ___ (respetar) sus límites.', [['respete']], 'Gefühlsäußerung (molestar que) → Subjuntivo.'),
  psi.gp(6, 'Me sorprende que ___ (superar, tú) tan rápido la ruptura.', [['hayas superado', 'superaras', 'superases']], 'Bewertung einer abgeschlossenen Handlung: Subj. Perfekt (hayas superado); auch Subj. Imperfekt ist möglich.'),
  psi.gp(7, 'Cuando ___ (sentirse, tú) agobiado, intenta ___ (desahogarse) con alguien de confianza.', [['te sientas'], ['desahogarte']], 'cuando mit Zukunftsbezug → Subjuntivo; nach intentar folgt der Infinitiv mit angehängtem Pronomen.'),
  psi.gp(8, 'Ojalá ___ (aprender, yo) antes a poner límites.', [['hubiera aprendido', 'hubiese aprendido']], 'Unerfüllbarer Wunsch über die Vergangenheit: ojalá + Subj. Plusquamperfekt.'),
  psi.tr(9, 'Es ist nicht so, dass ich dir nicht vertraue.', ['No es que no confíe en ti', 'No es que no me fíe de ti', 'No es que yo no confíe en ti', 'No es que yo no me fíe de ti'], 'No es que + Subjuntivo. confiar en / fiarse de = vertrauen.'),
  psi.tr(10, 'Sie hat ein geringes Selbstwertgefühl.', ['Tiene la autoestima baja', 'Tiene baja autoestima', 'Tiene una autoestima baja', 'Tiene poca autoestima', 'Su autoestima es baja'], 'la autoestima = das Selbstwertgefühl.'),
  psi.od(11, 'Ich habe Gewissensbisse, weil ich ihn angelogen habe.', ['Tengo', 'remordimientos', 'por', 'haberle', 'mentido'], 'mentir a alguien → indirektes Objekt le; por + Infinitiv Perfekt = weil ich … habe.'),
  psi.mt(12, 'Ordne zu.', [['la ansiedad', 'die Angst, Angststörung'], ['agobiarse', 'sich überfordert fühlen'], ['la resiliencia', 'die Widerstandsfähigkeit'], ['el apego', 'die Bindung']]),
];

/* ---------- c1-k3-investigacion ---------- */
const inv = topic('c1-k3-investigacion');
const INVESTIGACION: Exercise[] = [
  inv.ch(1, '„La hipótesis ___ refutada por el nuevo experimento.“', ['quedó', 'dio', 'echó', 'llevó'], 0, 'quedar + Partizip = Ergebnis/Zustand: „wurde (endgültig) widerlegt“.'),
  inv.ch(2, 'Welche Formulierung passt am besten in einen wissenschaftlichen Text?', ['Los datos dicen que funciona.', 'Los datos sugieren que el tratamiento resulta eficaz.', 'Parece que funciona y ya está.', 'Está clarísimo que va bien.'], 1, 'Wissenschaftlicher Stil: vorsichtig (sugieren) und präzise (resultar eficaz).'),
  inv.ch(3, '„Una vez ___ los datos, se procedió al análisis estadístico.“', ['recogidos', 'recogiendo', 'recoger', 'recogidas'], 0, 'Participio absoluto: Das Partizip richtet sich nach „los datos“ (m. Pl.).'),
  inv.ch(4, '„El equipo lleva ___ más de mil muestras.“', ['analizadas', 'analizando', 'analizado', 'analizar'], 0, 'llevar + Partizip (angeglichen an muestras): bisheriger Stand.'),
  inv.gp(5, 'Los investigadores ___ (venir) advirtiendo de este riesgo desde hace años.', [['vienen']], 'venir + Gerundio: Handlung, die von früher bis jetzt andauert.', 'venir + Gerundio'),
  inv.gp(6, 'La semana pasada ___ (dar, nosotros) por concluido el estudio.', [['dimos']], 'dar por + Partizip = als … betrachten: „Wir haben die Studie für abgeschlossen erklärt.“'),
  inv.gp(7, '___ (analizar) los resultados, ___ (llegar, nosotros) a una conclusión sorprendente.', [['Analizados'], ['llegamos']], 'Participio absoluto (Analizados los resultados = nachdem die Ergebnisse analysiert waren) + Indefinido.'),
  inv.gp(8, 'Tras varios fracasos, el doctorando ___ (acabar) por abandonar la tesis.', [['acabó', 'terminó']], 'acabar / terminar por + Infinitiv = schließlich etwas tun.'),
  inv.tr(9, 'Wir haben bereits drei Artikel geschrieben.', ['(Ya) tenemos escritos tres artículos', '(Ya) llevamos escritos tres artículos', '(Ya) hemos escrito tres artículos', 'Hemos escrito ya tres artículos', 'Tenemos ya escritos tres artículos'], 'tener / llevar + angeglichenes Partizip betont das bisher erreichte Ergebnis.'),
  inv.tr(10, 'Die Studie wurde von Fachkollegen begutachtet.', ['El estudio fue revisado por pares', 'El estudio ha sido revisado por pares', 'El estudio fue evaluado por pares', 'El estudio ha sido evaluado por pares', 'El estudio se sometió a revisión por pares', 'El estudio fue sometido a revisión por pares'], 'la revisión por pares = das Peer-Review.'),
  inv.od(11, 'Nach Abschluss der Messungen wurden die Daten ausgewertet.', ['Terminadas', 'las', 'mediciones,', 'se', 'analizaron', 'los', 'datos'], 'Participio absoluto am Satzanfang, danach Passiv mit se.'),
  inv.mt(12, 'Ordne zu.', [['la muestra', 'die Stichprobe'], ['el hallazgo', 'der Befund, die Entdeckung'], ['la financiación', 'die Finanzierung'], ['el grupo de control', 'die Kontrollgruppe']]),
];

/* ---------- c1-k4-globalizacion ---------- */
const glo = topic('c1-k4-globalizacion');
const GLOBALIZACION: Exercise[] = [
  glo.ch(1, '„Pese a que las exportaciones ___ el año pasado, el déficit sigue siendo alto.“ (Tatsache)', ['crecieron', 'crecieran', 'crezcan', 'crecerían'], 0, 'pese a que + Indikativ, wenn eine Tatsache mitgeteilt wird.'),
  glo.ch(2, '„la deuda externa“ bedeutet …', ['die Auslandsverschuldung', 'der Außenhandel', 'die Außenpolitik', 'das Handelsdefizit'], 0, 'la deuda = die Schuld(en); externo = Auslands-.'),
  glo.ch(3, 'Welcher Satz formuliert einen Einwand im gehobenen Register korrekt?', ['Si bien la apertura comercial ha generado empleo, también ha precarizado muchos puestos.', 'Ha generado empleo, y eso que ha precarizado muchos puestos.', 'Aunque sea que ha generado empleo, precariza.', 'Con lo que ha generado empleo, precariza.'], 0, 'si bien (formell) + Indikativ räumt einen Punkt ein, bevor das Gegenargument folgt.'),
  glo.ch(4, '„Aunque ___ los aranceles, la empresa no trasladaría su producción.“ (unwahrscheinlich)', ['subieran', 'suben', 'subieron', 'suban'], 0, 'Unwahrscheinliche Annahme: aunque + Subj. Imperfekt, Hauptsatz im Konditional.'),
  glo.gp(5, 'Por muy rentable que ___ (resultar) la deslocalización, tiene un alto coste social.', [['resulte']], 'por muy + Adjektiv + que + Subjuntivo.'),
  glo.gp(6, 'Aun ___ (contar) con ayudas públicas, la fábrica cerró.', [['contando']], 'aun + Gerundio = obwohl (konzessiv).'),
  glo.gp(7, 'Aunque la economía ___ (crecer) un 3 % el año pasado, el paro no ___ (bajar).', [['creció'], ['bajó']], 'Zwei Tatsachen in der Vergangenheit → Indikativ (Indefinido).'),
  glo.gp(8, 'La marca sigue ganando cuota de mercado, y eso que sus productos ___ (ser) más caros.', [['son']], 'y eso que (umgangssprachlich) + Indikativ = „obwohl doch“.'),
  glo.tr(9, 'Trotz der Krise sind die Exporte gestiegen.', x(['A pesar de la crisis,', 'Pese a la crisis,'], ['las exportaciones'], ['han aumentado', 'han subido', 'han crecido', 'aumentaron', 'subieron', 'crecieron']), 'a pesar de / pese a + Nomen = trotz.'),
  glo.tr(10, 'So viel man auch exportieren mag, das Handelsdefizit bleibt bestehen.', x(['Por mucho que se exporte,', 'Por más que se exporte,'], ['el déficit comercial'], ['persiste', 'se mantiene', 'sigue existiendo', 'continúa']), 'por mucho / por más que + Subjuntivo.'),
  glo.od(11, 'Obwohl er die Risiken kannte, investierte er alles.', ['Aun', 'conociendo', 'los', 'riesgos,', 'lo', 'invirtió', 'todo'], 'aun + Gerundio; „todo“ als Objekt wird mit „lo“ wiederaufgenommen.'),
  glo.mt(12, 'Ordne zu.', [['el libre comercio', 'der Freihandel'], ['la cadena de suministro', 'die Lieferkette'], ['el PIB', 'das BIP'], ['la competitividad', 'die Wettbewerbsfähigkeit']]),
];

/* ---------- c1-k5-identidad ---------- */
const ide = topic('c1-k5-identidad');
const IDENTIDAD: Exercise[] = [
  ide.ch(1, '„No te imaginas lo ___ que me sentí en mi primer año en Berlín.“ (Sprecherin)', ['sola', 'solo', 'soledad', 'solamente'], 0, 'lo + Adjektiv + que: Das Adjektiv richtet sich nach der Person (weiblich → sola).'),
  ide.ch(2, '„Fue a los cuarenta ___ decidió aprender euskera.“', ['cuando', 'donde', 'quien', 'como'], 0, 'Spaltsatz mit Zeitangabe → cuando.'),
  ide.ch(3, '„Lo de tu acento me hizo mucha gracia.“ – „lo de tu acento“ bedeutet …', ['die Sache mit deinem Akzent', 'dein Akzent selbst', 'alles außer deinem Akzent', 'das Gegenteil deines Akzents'], 0, 'lo de + Nomen = die Sache mit, die Geschichte mit.'),
  ide.ch(4, '„Al volver a mi país me sentí desarraigado.“ – desarraigado bedeutet …', ['entwurzelt', 'überlegen', 'verstanden', 'gelangweilt'], 0, 'el arraigo = die Verwurzelung → desarraigado = entwurzelt.'),
  ide.gp(5, 'Me sorprendió lo ___ (gut) que habla alemán tu hija.', [['bien']], 'lo + Adverb + que: Adverbien bleiben unverändert (bien).'),
  ide.gp(6, 'Es así ___ se mantiene viva una lengua: hablándola en casa.', [['como']], 'Spaltsatz mit Art und Weise → como.'),
  ide.gp(7, '___ ___ (das Schöne) de vivir entre dos culturas es que nunca te aburres.', [['Lo'], ['bonito', 'bueno', 'bello', 'hermoso']], 'lo + Adjektiv (maskuline Form) = das …e.', 'lo + Adjektiv'),
  ide.gp(8, 'Mi amigo habla español ___ lo argentino: con voseo y mucho «che».', [['a']], 'a lo + Adjektiv/Nomen = nach Art von.'),
  ide.tr(9, 'Du weißt nicht, wie wichtig mir meine Muttersprache ist.', ['No sabes lo importante que es para mí mi lengua materna', 'No sabes lo importante que es mi lengua materna para mí', 'No sabes lo importante que es para mí mi idioma materno', 'No sabes lo importante que es mi idioma materno para mí'], 'lo + Adjektiv + que = wie (verstärkend).'),
  ide.tr(10, 'Es war meine Lehrerin, die mich zum Studieren ermutigte.', x(['Fue mi profesora'], ['quien', 'la que'], ['me animó a estudiar', 'me animó a ir a la universidad']), 'Spaltsatz mit Person: Fue … quien / la que …'),
  ide.od(11, 'Das Schwierigste war, den Akzent abzulegen.', ['Lo', 'más', 'difícil', 'fue', 'perder', 'el', 'acento'], 'lo + más + Adjektiv = das …ste.'),
  ide.mt(12, 'Ordne zu.', [['la lengua cooficial', 'die zusätzliche Amtssprache'], ['el préstamo lingüístico', 'das Lehnwort'], ['la pertenencia', 'die Zugehörigkeit'], ['el regionalismo', 'der regionale Ausdruck']]),
];

/* ---------- c1-subjuntivo-matices ---------- */
const mat = topic('c1-subjuntivo-matices');
const MATICES: Exercise[] = [
  mat.ch(1, '„Me dijo que ___ a las ocho.“ (Er teilte mit, dass er um acht ankommt.)', ['llegaba', 'llegara', 'llegue', 'llegase'], 0, 'decir als Mitteilung → Indikativ; als Aufforderung → Subjuntivo.'),
  mat.ch(2, '„Siento que alguien me ___.“ (Ich spüre, dass mich jemand beobachtet.)', ['observa', 'observe', 'observara', 'observase'], 0, 'sentir = wahrnehmen → Indikativ; sentir = bedauern → Subjuntivo.'),
  mat.ch(3, '„¿De verdad crees que ___ razón?“ (Der Fragende zweifelt stark.)', ['tenga', 'tiene', 'tuvo', 'tendrá'], 0, 'In Fragen mit creer ist beides möglich; der Subjuntivo signalisiert echten Zweifel.'),
  mat.ch(4, '„Que el ministro ___ dimitido no sorprende a nadie.“', ['haya', 'ha', 'había', 'habrá'], 0, 'que am Satzanfang (bekannte, bewertete Information) → Subjuntivo.'),
  mat.gp(5, 'Comprendo que ___ (querer, tú) cambiar de trabajo; es lógico.', [['quieras']], 'comprender que = Verständnis haben → Subjuntivo.'),
  mat.gp(6, 'De repente comprendí que no ___ (haber) nada más que hacer.', [['había']], 'comprender que = begreifen, erkennen → Indikativ.'),
  mat.gp(7, '___ (ir, tú) adonde ___ (ir), llévate el móvil.', [['Vayas'], ['vayas']], 'Reduplikative Struktur Subj. + Relativ + Subj. = „egal, wohin du gehst“.'),
  mat.gp(8, 'Quizás ___ (tener, ellos) razón, pero lo dudo mucho.', [['tengan']], 'quizás vor dem Verb + Subjuntivo = geringere Wahrscheinlichkeit.'),
  mat.tr(9, 'Wie dem auch sei, wir müssen eine Lösung finden.', x(['Sea como sea,', 'Sea como fuere,'], ['tenemos que encontrar una solución', 'hay que encontrar una solución', 'debemos encontrar una solución']), 'sea como sea / sea como fuere = wie dem auch sei.'),
  mat.tr(10, 'Ich glaube nicht, dass er mich heute noch anruft.', ['No creo que me llame hoy', 'No creo que me llame hoy todavía', 'No creo que me vaya a llamar hoy'], 'Verneintes Meinungsverb → Subjuntivo.'),
  mat.od(11, 'Ich suche jemanden, der mir beim Umzug hilft.', ['Busco', 'a', 'alguien', 'que', 'me', 'ayude', 'con', 'la', 'mudanza'], 'Unbestimmte, gesuchte Person → Subjuntivo im Relativsatz.'),
  mat.mt(12, 'Ordne Satz und Bedeutung zu.', [['Dice que vienes.', 'Er teilt mit, dass du kommst.'], ['Dice que vengas.', 'Er fordert dich auf zu kommen.'], ['Siento que llueve.', 'Ich merke, dass es regnet.'], ['Siento que llueva.', 'Ich bedaure, dass es regnet.']]),
];

/* ---------- c1-oraciones-concesivas ---------- */
const con = topic('c1-oraciones-concesivas');
const CONCESIVAS: Exercise[] = [
  con.ch(1, '„Aunque ___ mañana, iremos de excursión.“ (Es ist noch unklar, ob es regnet.)', ['llueva', 'llueve', 'lloverá', 'llovió'], 0, 'aunque + Subj. Präsens = selbst wenn (hypothetisch).'),
  con.ch(2, '„¡Con lo que ___ estudiado, y ahora suspendes!“', ['has', 'hayas', 'hubieras', 'habrías'], 0, 'con lo que + Indikativ drückt einen Vorwurf oder Enttäuschung aus.'),
  con.ch(3, 'Was bedeutet „Aunque hubiera salido antes, no habría llegado a tiempo“?', ['Ich ging früh los und kam pünktlich an.', 'Selbst wenn ich früher losgegangen wäre, wäre ich nicht pünktlich gewesen.', 'Obwohl ich früher losging, kam ich zu spät.', 'Ich gehe früher los, damit ich pünktlich bin.'], 1, 'aunque + Subj. Plusquamperfekt = irreal in der Vergangenheit.'),
  con.ch(4, '„Pese a ___ agotada, siguió trabajando.“', ['estar', 'estaba', 'esté', 'estando'], 0, 'pese a / a pesar de + Infinitiv bei gleichem Subjekt.'),
  con.gp(5, 'Aun cuando ___ (tener, él) razón, no debería hablarle así a nadie.', [['tenga', 'tuviera', 'tuviese']], 'aun cuando (gehoben) + Subjuntivo = selbst wenn.'),
  con.gp(6, 'Por ___ que te esfuerces, no podrás contentar a todo el mundo.', [['más', 'mucho']], 'por más / por mucho que + Subjuntivo = so sehr … auch.'),
  con.gp(7, 'A pesar de que ayer ___ (hacer) un frío terrible, ___ (salir, nosotros) a correr.', [['hacía', 'hizo'], ['salimos']], 'Tatsachen in der Vergangenheit → Indikativ.'),
  con.gp(8, 'Por muy ___ (bueno) que sean tus notas, también necesitas experiencia.', [['buenas']], 'Das Adjektiv richtet sich nach „notas“ (f. Pl.).'),
  con.tr(9, 'Obwohl wir uns beeilt hatten, verpassten wir den Zug.', [
    ...x(['Aunque', 'A pesar de que', 'Pese a que'], ['nos habíamos dado prisa,', 'nos dimos prisa,'], ['perdimos el tren']),
    ...x(['A pesar de', 'Pese a'], ['habernos dado prisa,'], ['perdimos el tren']),
  ], 'Tatsache → Indikativ; bei gleichem Subjekt auch a pesar de + Infinitiv Perfekt.'),
  con.tr(10, 'So müde ich auch bin, ich komme zu deiner Feier.', x(['Por muy', 'Por más'], ['cansado', 'cansada'], ['que esté,'], ['iré a tu fiesta', 'voy a ir a tu fiesta', 'voy a tu fiesta']), 'por muy / por más + Adjektiv + que + Subjuntivo.'),
  con.od(11, 'Zwar ist die Wohnung klein, aber sie ist sehr hell.', ['Si', 'bien', 'el', 'piso', 'es', 'pequeño,', 'es', 'muy', 'luminoso'], 'si bien (formell) + Indikativ = zwar.'),
  con.mt(12, 'Ordne Modus und Bedeutung von „aunque“ zu.', [['aunque + Indikativ', 'Tatsache, neue Information'], ['aunque + Subj. Präsens', 'möglich oder irrelevant'], ['aunque + Subj. Imperfekt', 'unwahrscheinlich'], ['aunque + Subj. Plusquamperfekt', 'irreal in der Vergangenheit']]),
];

/* ---------- c1-perifrasis-avanzadas ---------- */
const per = topic('c1-perifrasis-avanzadas');
const PERIFRASIS: Exercise[] = [
  per.ch(1, '„Durante la crisis llegó a dormir en la calle.“ bedeutet …', ['Während der Krise schlief er sogar auf der Straße.', 'Während der Krise kam er an, um auf der Straße zu schlafen.', 'Während der Krise schlief er fast auf der Straße.', 'Während der Krise hörte er auf, auf der Straße zu schlafen.'], 0, 'llegar a + Infinitiv = es so weit kommen lassen, sogar (Höhepunkt).'),
  per.ch(2, '„Cuando vio la nota, la niña ___ a llorar desconsoladamente.“', ['rompió', 'dejó', 'acabó', 'quedó'], 0, 'romper a + Infinitiv = plötzlich anfangen (v. a. llorar, reír, hablar).'),
  per.ch(3, '„Ana anda ___ que va a dejar el trabajo.“', ['diciendo', 'dicho', 'a decir', 'decir'], 0, 'andar + Gerundio = wiederholt, hier und da (oft leicht abwertend).'),
  per.ch(4, '„La cocina todavía está ___ limpiar.“ (Sie muss noch geputzt werden.)', ['por', 'para', 'a', 'de'], 0, 'estar por + Infinitiv = noch zu erledigen sein.'),
  per.gp(5, 'La situación económica ___ (ir) mejorando poco a poco.', [['va']], 'ir + Gerundio = allmähliche Entwicklung.'),
  per.gp(6, '___ (llevar, nosotros) leídos ya la mitad de los capítulos.', [['Llevamos']], 'llevar + Partizip = bisher erreichter Stand.'),
  per.gp(7, '___ (dar, yo) por ___ (terminar) la sesión de hoy.', [['Doy'], ['terminada']], 'dar por + Partizip (angeglichen an „la sesión“) = für beendet erklären.'),
  per.gp(8, 'Hace meses que ___ (venir, yo) diciéndote que cambies de dentista.', [['vengo']], 'venir + Gerundio = schon seit Längerem immer wieder.'),
  per.tr(9, 'Wir warten seit einer halben Stunde auf den Bus.', x(['Llevamos media hora esperando'], ['el autobús', 'al autobús', 'el bus', 'al bus']), 'llevar + Zeitangabe + Gerundio = seit … (bis jetzt).'),
  per.tr(10, 'Am Ende hat er als Lehrer gearbeitet.', x(['(Al final) acabó trabajando', '(Al final) terminó trabajando'], ['de profesor', 'como profesor']), 'acabar / terminar + Gerundio = am Ende (etwas tun).'),
  per.od(11, 'Der Preis dürfte ungefähr bei 50 Euro liegen.', ['El', 'precio', 'viene', 'a', 'ser', 'de', 'unos', '50', 'euros'], 'venir a + Infinitiv = ungefähr, in etwa.'),
  per.mt(12, 'Ordne Periphrase und Bedeutung zu.', [['ir + Gerundio', 'allmählich'], ['venir + Gerundio', 'schon seit Längerem'], ['dar por + Partizip', 'als erledigt betrachten'], ['estar por + Infinitiv', 'noch zu erledigen sein']]),
];

/* ---------- c1-nominalizacion ---------- */
const nom = topic('c1-nominalizacion');
const NOMINALIZACION: Exercise[] = [
  nom.ch(1, 'elegir → ?', ['la elección', 'el elegimiento', 'la elegida', 'la elegencia'], 0, 'elegir → la elección (Wahl).'),
  nom.ch(2, 'Nominalisiere: „Los precios subieron bruscamente.“', ['La brusca subida de los precios', 'El subir brusco precios', 'La subidura de los precios', 'El subimiento brusco de precios'], 0, 'subir → la subida; das Adverb wird zum Adjektiv (bruscamente → brusca).'),
  nom.ch(3, '—¿Quién ha llamado? Welche Antwort stellt die neue Information ans Satzende?', ['Ha llamado tu hermana.', 'Tu hermana ha llamado.', 'Ha tu hermana llamado.', 'Llamado ha tu hermana.'], 0, 'Neue Information (Rhema) steht hinten → Inversion des Subjekts.'),
  nom.ch(4, '„Los trabajadores protestaron contra ___ de cincuenta compañeros.“', ['el despido', 'la despedida', 'el despedimiento', 'la despedición'], 0, 'el despido = die Entlassung; la despedida = der Abschied.'),
  nom.gp(5, 'escaso → la ___', [['escasez']], 'escaso → la escasez (Knappheit).'),
  nom.gp(6, 'cumplir (las normas) → el ___', [['cumplimiento']], '-miento: cumplir → el cumplimiento (Einhaltung).'),
  nom.gp(7, 'Se retrasó la entrega. → El ___ en la ___ causó problemas.', [['retraso'], ['entrega']], 'retrasarse → el retraso; entregar → la entrega.'),
  nom.gp(8, 'débil → la ___', [['debilidad']], '-dad: débil → la debilidad (Schwäche).'),
  nom.tr(9, 'Der Anstieg der Arbeitslosigkeit beunruhigt die Regierung.', x(['El aumento', 'El incremento', 'La subida'], ['del paro', 'del desempleo'], ['preocupa', 'inquieta'], ['al gobierno', 'al Gobierno']), 'Nominalstil: el aumento / el incremento + de.'),
  nom.tr(10, 'Die Schließung des Werks wurde gestern bekanntgegeben.', [...x(['El cierre de la fábrica', 'El cierre de la planta'], ['se anunció ayer', 'fue anunciado ayer']), ...x(['Ayer se anunció'], ['el cierre de la fábrica', 'el cierre de la planta'])], 'cerrar → el cierre.'),
  nom.od(11, 'Die Eröffnung des Museums ist für Mai geplant.', ['La', 'inauguración', 'del', 'museo', 'está', 'prevista', 'para', 'mayo'], 'inaugurar → la inauguración; estar previsto para = geplant sein für.'),
  nom.mt(12, 'Ordne das passende Nomen zu.', [['enfermo', 'la enfermedad'], ['construir', 'la construcción'], ['caer', 'la caída'], ['rico', 'la riqueza']]),
];

/* ---------- c1-registro-formal ---------- */
const rf = topic('c1-registro-formal');
const REGISTRO_FORMAL: Exercise[] = [
  rf.ch(1, 'Formell für „poner (una norma)“:', ['establecer', 'meter', 'colocar', 'plantar'], 0, 'poner una norma → establecer una norma.'),
  rf.ch(2, 'Formell für „dar (un premio)“:', ['otorgar', 'pasar', 'soltar', 'echar'], 0, 'dar un premio → otorgar / conceder un premio.'),
  rf.ch(3, 'Welche Formel bezieht sich im Brief auf ein früheres Schreiben?', ['En relación con su escrito del 3 de mayo, …', 'Sobre lo que me dijiste, …', 'Oye, lo del otro día …', 'Bueno, a lo que iba …'], 0, 'En relación con su escrito … = Bezug nehmend auf Ihr Schreiben …'),
  rf.ch(4, 'Welcher Satz passt in eine wissenschaftliche Arbeit?', ['Cabe señalar que la muestra es reducida.', 'Ojo, que la muestra es pequeñita.', 'La muestra es enana, ¿eh?', 'Pues la muestra no es muy grande.'], 0, 'cabe señalar que = es ist darauf hinzuweisen, dass (unpersönlich, wissenschaftlich).'),
  rf.gp(5, 'Queda terminantemente ___ (prohibir) fumar en el recinto.', [['prohibido']], 'quedar + Partizip in Verboten: Queda prohibido …'),
  rf.gp(6, 'Se ___ (rogar) a los asistentes que apaguen sus móviles.', [['ruega']], 'Unpersönliches se in Hinweisen: Se ruega … (o → ue).'),
  rf.gp(7, 'A la ___ de su respuesta, le saluda ___ (mit freundlichen Grüßen).', [['espera'], ['atentamente']], 'Feste Schlussformel: A la espera de su respuesta, le saluda atentamente.'),
  rf.gp(8, 'De ___ con lo establecido en el contrato, el pago se realizará en dos plazos.', [['conformidad']], 'de conformidad con = gemäß, in Übereinstimmung mit.'),
  rf.tr(9, 'Wir verfügen über langjährige Erfahrung.', x(['Disponemos de', 'Contamos con'], ['una amplia experiencia', 'una larga experiencia', 'una dilatada experiencia', 'muchos años de experiencia']), 'tener → disponer de / contar con (formell).'),
  rf.tr(10, 'Die Zahlung muss vor dem 10. März erfolgen.', x(['El pago', 'El abono'], ['deberá efectuarse', 'deberá realizarse', 'debe efectuarse', 'debe realizarse'], ['antes del 10 de marzo', 'antes del día 10 de marzo']), 'hacer → efectuar / realizar; Futur „deberá“ ist typisch für Vorschriften.'),
  rf.od(11, 'Wir bitten Sie, uns die Unterlagen zuzusenden.', ['Le', 'rogamos', 'que', 'nos', 'envíe', 'la', 'documentación'], 'rogar que + Subjuntivo.'),
  rf.mt(12, 'Ordne zu.', [['con el fin de', 'um … zu'], ['en virtud de', 'kraft, aufgrund von'], ['a efectos de', 'zum Zweck von'], ['en lo que respecta a', 'was … betrifft']]),
];

/* ---------- c1-lo-neutro ---------- */
const lo = topic('c1-lo-neutro');
const LO_NEUTRO: Exercise[] = [
  lo.ch(1, '„Mira lo ___ que conduce tu hermana.“', ['rápido', 'rápida', 'rapidez', 'rápidamente'], 0, 'Hier ist rápido Adverb (wie schnell sie fährt) → unveränderlich.'),
  lo.ch(2, '„Fue el lunes ___ firmamos el contrato.“', ['cuando', 'donde', 'quien', 'lo que'], 0, 'Spaltsatz mit Zeitangabe → cuando.'),
  lo.ch(3, '„Es así ___ se prepara una buena paella.“', ['como', 'donde', 'cuando', 'quien'], 0, 'Spaltsatz mit Art und Weise → como.'),
  lo.ch(4, '„Se viste ___ lo hippie.“ (nach Art der Hippies)', ['a', 'de', 'en', 'con'], 0, 'a lo + Nomen/Adjektiv = nach Art von.'),
  lo.gp(5, 'Lo ___ (gut) del verano es que los días son largos.', [['bueno', 'mejor']], 'lo + Adjektiv = das …e: lo bueno (das Gute), lo mejor (das Beste).'),
  lo.gp(6, 'No te puedes imaginar lo ___ (nervioso) que estaba la novia.', [['nerviosa']], 'lo + Adjektiv + que: Das Adjektiv richtet sich nach „la novia“.'),
  lo.gp(7, 'Fue en 1998 ___ se mudaron, y fue Ana ___ lo organizó todo.', [['cuando'], ['quien', 'la que']], 'Spaltsätze: Zeit → cuando; Person → quien / la que.'),
  lo.gp(8, '___ que me dijiste ayer me dejó pensando.', [['Lo']], 'lo que = das, was.'),
  lo.tr(9, 'Das Beste kommt noch.', ['Lo mejor está por venir', 'Lo mejor está por llegar', 'Lo mejor todavía está por venir', 'Lo mejor aún está por venir', 'Lo mejor todavía está por llegar', 'Lo mejor aún está por llegar', 'Lo mejor está aún por llegar', 'Lo mejor está aún por venir'], 'lo mejor = das Beste; estar por + Infinitiv = noch bevorstehen.'),
  lo.tr(10, 'Was mich stört, ist sein Ton.', ['Lo que me molesta es su tono', 'Lo que me fastidia es su tono', 'Lo que me molesta es el tono que usa', 'Lo que me molesta es su tono de voz'], 'lo que + Verb = das, was …'),
  lo.od(11, 'Du ahnst nicht, wie gut sie kocht.', ['No', 'te', 'imaginas', 'lo', 'bien', 'que', 'cocina'], 'lo + Adverb + que = wie (verstärkend).'),
  lo.mt(12, 'Ordne zu.', [['lo de ayer', 'die Sache von gestern'], ['lo bueno', 'das Gute'], ['a lo grande', 'im großen Stil'], ['lo que quieras', 'was immer du willst']]),
];

/* ---------- c1-gerundio-participio ---------- */
const gp = topic('c1-gerundio-participio');
const GERUNDIO_PARTICIPIO: Exercise[] = [
  gp.ch(1, '„___ la cena, salimos a pasear.“', ['Acabada', 'Acabado', 'Acabando', 'Acabar'], 0, 'Participio absoluto: Das Partizip richtet sich nach „la cena“.'),
  gp.ch(2, 'Welcher Satz verwendet das Gerundio normgerecht?', ['Salió de la sala dando un portazo.', 'Salió de la sala, volviendo al día siguiente.', 'Le enviaron una carta conteniendo la sentencia.', 'Se cayó, rompiéndose la pierna una semana después.'], 0, 'Gerundio der Art und Weise (gleichzeitig) ist korrekt; Nachzeitigkeit und Gerundio als Attribut gelten als Fehler.'),
  gp.ch(3, '„Estudiando un poco más, aprobarías.“ – Das Gerundio drückt hier aus:', ['eine Bedingung', 'eine Konzession', 'Nachzeitigkeit', 'einen Ort'], 0, 'Estudiando más = Si estudiaras más.'),
  gp.ch(4, '„Visto lo visto, …“ bedeutet …', ['Angesichts dessen, was passiert ist, …', 'Wie man gleich sehen wird, …', 'Nachdem ich es zweimal gesehen hatte, …', 'Ehrlich gesagt, …'], 0, 'Feste Wendung mit Participio absoluto: visto lo visto = nach allem, was man gesehen hat.'),
  gp.gp(5, 'Una vez ___ (firmar) los acuerdos, comenzará la segunda fase.', [['firmados']], 'una vez + Partizip, angeglichen an „los acuerdos“.'),
  gp.gp(6, '___ (saber) que no vendría, no lo esperamos.', [['Sabiendo']], 'Gerundio mit kausaler Bedeutung = da wir wussten …'),
  gp.gp(7, 'Aun ___ (tener) fiebre, ___ (ir, ella) a trabajar.', [['teniendo'], ['fue']], 'aun + Gerundio = obwohl.'),
  gp.gp(8, '___ (hacer) el trabajo, nos fuimos a casa.', [['Hecho']], 'Participio absoluto mit unregelmäßigem Partizip: hacer → hecho.'),
  gp.tr(9, 'Wenn man es sich recht überlegt, ist das keine schlechte Idee.', x(['Pensándolo bien,', 'Bien pensado,'], ['no es mala idea', 'no es una mala idea']), 'Pensándolo bien = wenn man es sich recht überlegt.'),
  gp.tr(10, 'Als die Gäste gegangen waren, räumten wir auf.', x(['Cuando se fueron los invitados,', 'Cuando los invitados se fueron,', 'Una vez que se fueron los invitados,', 'Idos los invitados,'], ['recogimos', 'ordenamos', 'recogimos todo', 'lo recogimos todo']), 'Auch als Participio absoluto möglich: Idos los invitados, …'),
  gp.od(11, 'Wenn du jetzt losgehst, kommst du pünktlich an.', ['Saliendo', 'ahora,', 'llegarás', 'a', 'tiempo'], 'Gerundio mit konditionaler Bedeutung.'),
  gp.mt(12, 'Welche Bedeutung hat das Gerundio?', [['Entró cantando.', 'Art und Weise'], ['Estudiando se aprende.', 'Mittel'], ['Siendo festivo, cerramos.', 'Grund'], ['Aun lloviendo, salimos.', 'Konzession']]),
];

/* ---------- c1-leismo-laismo ---------- */
const le = topic('c1-leismo-laismo');
const LEISMO: Exercise[] = [
  le.ch(1, '„A mis primas ___ invité a la boda.“', ['las', 'les', 'los', 'le'], 0, 'invitar a alguien → direktes Objekt; weiblich Plural → las.'),
  le.ch(2, '„___ di un abrazo a mi abuela.“', ['Le', 'La', 'Lo', 'Se'], 0, 'Indirektes Objekt (dar algo a alguien) → le, auch bei Frauen. „La di“ wäre Laísmo.'),
  le.ch(3, 'Was versteht man unter „loísmo“?', ['lo statt le als indirektes Objekt', 'le statt lo als direktes Objekt', 'la statt le als indirektes Objekt', 'lo für weibliche Personen'], 0, 'Loísmo: ✗ Lo di un regalo → Le di un regalo. Stark stigmatisiert.'),
  le.ch(4, '„Señor, ¿___ acompaño hasta la salida?“ (Höflichkeitsform, in Spanien üblich)', ['le', 'les', 'se', 'la'], 0, 'Leísmo de cortesía bei usted ist verbreitet; „lo acompaño“ wäre ebenfalls korrekt.'),
  le.gp(5, 'A los niños ___ conté un cuento antes de dormir.', [['les']], 'contar algo a alguien → indirektes Objekt, Plural → les.'),
  le.gp(6, 'Ese coche ___ vendí el año pasado.', [['lo']], 'Vorangestelltes direktes Objekt (Sache, m.) → lo.'),
  le.gp(7, 'A mi jefa ___ vi ayer y ___ expliqué el problema.', [['la'], ['le']], 'ver a alguien → OD (la); explicar algo a alguien → OI (le).'),
  le.gp(8, 'Las llaves ___ dejé encima de la mesa.', [['las']], 'Vorangestelltes direktes Objekt (f. Pl.) → las.'),
  le.tr(9, 'Ich habe ihm (meinem Bruder) ein Buch geschenkt.', ['Le regalé un libro (a mi hermano)', 'Le he regalado un libro (a mi hermano)', 'A mi hermano le regalé un libro', 'A mi hermano le he regalado un libro'], 'regalar algo a alguien → indirektes Objekt le.'),
  le.tr(10, 'Ich habe sie (meine Nachbarinnen) im Supermarkt gesehen.', ['Las vi en el supermercado', 'Las he visto en el supermercado', 'A mis vecinas las vi en el supermercado', 'A mis vecinas las he visto en el supermercado', 'Vi a mis vecinas en el supermercado', 'He visto a mis vecinas en el supermercado'], 'ver a alguien → direktes Objekt; weiblich Plural → las.'),
  le.od(11, 'Gestern habe ich es meiner Mutter erzählt.', ['Ayer', 'se', 'lo', 'conté', 'a', 'mi', 'madre'], 'le + lo → se lo; „a mi madre“ verdeutlicht das se.'),
  le.mt(12, 'Ordne Satz und Phänomen zu.', [['La dije que sí.', 'Laísmo (nicht normgerecht)'], ['Lo di las gracias.', 'Loísmo (nicht normgerecht)'], ['A Juan le vi ayer.', 'Leísmo (akzeptiert)'], ['A ella le dije que sí.', 'normgerecht']]),
];

/* ---------- c1-condicionales-alternativas ---------- */
const ca = topic('c1-condicionales-alternativas');
const CONDICIONALES: Exercise[] = [
  ca.ch(1, '„___ ser cierto lo que dices, deberíamos denunciarlo.“', ['De', 'Con', 'Como', 'A'], 0, 'de + Infinitiv = si (Bedingung).'),
  ca.ch(2, '„Iremos en bici salvo que ___ demasiado viento.“', ['haga', 'hace', 'hará', 'hacía'], 0, 'salvo que = es sei denn → immer Subjuntivo.'),
  ca.ch(3, '„Con ___ el examen me conformo.“', ['aprobar', 'apruebe', 'aprobando', 'aprobado'], 0, 'con + Infinitiv = Minimalbedingung („Mir reicht es, wenn …“).'),
  ca.ch(4, '„Como ___ a tocar mis cosas, se lo digo a mamá.“', ['vuelvas', 'vuelves', 'volverás', 'volvieras'], 0, 'como + Subjuntivo = Drohung/Warnung.'),
  ca.gp(5, 'Te ayudo con la mudanza siempre y cuando me ___ (invitar, tú) a cenar.', [['invites']], 'siempre y cuando + Subjuntivo = vorausgesetzt, dass.'),
  ca.gp(6, 'Guarda una copia de seguridad por si ___ (fallar) el ordenador.', [['falla']], 'por si + Indikativ = für den Fall, dass.'),
  ca.gp(7, 'De ___ (saber, yo) que estabas enfermo, ___ (ir, yo) a verte.', [['haber sabido'], ['habría ido', 'hubiera ido', 'hubiese ido']], 'de + Infinitiv Perfekt = irreale Bedingung in der Vergangenheit.'),
  ca.gp(8, 'No firmes nada a menos que ___ (leer, tú) antes la letra pequeña.', [['leas', 'hayas leído']], 'a menos que + Subjuntivo = es sei denn.'),
  ca.tr(9, 'Falls du mich brauchst, ruf mich an.', x(['En caso de que me necesites,', 'Si me necesitas,'], ['llámame']), 'en caso de que + Subjuntivo; si + Indikativ.'),
  ca.tr(10, 'Wenn wir so weitermachen, gehen wir pleite.', x(['De seguir así,', 'Si seguimos así,'], ['nos arruinaremos', 'vamos a arruinarnos', 'nos vamos a arruinar', 'quebraremos', 'vamos a quebrar', 'iremos a la quiebra']), 'de + Infinitiv kann si + Indikativ ersetzen.'),
  ca.od(11, 'Ich leihe es dir, vorausgesetzt, du passt darauf auf.', ['Te', 'lo', 'presto', 'siempre', 'que', 'lo', 'cuides'], 'siempre que + Subjuntivo = vorausgesetzt, dass.'),
  ca.mt(12, 'Ordne zu.', [['salvo que', 'außer wenn'], ['por si acaso', 'für alle Fälle'], ['siempre y cuando', 'sofern'], ['como + Subjuntivo', 'wenn … (als Drohung)']]),
];

/* ---------- c1-relativos-avanzados ---------- */
const ra = topic('c1-relativos-avanzados');
const RELATIVOS: Exercise[] = [
  ra.ch(1, '„El pueblo, ___ habitantes apenas llegan a cien, celebra hoy sus fiestas.“', ['cuyos', 'cuyas', 'cuyo', 'cuya'], 0, 'cuyo richtet sich nach dem Besitz: habitantes (m. Pl.) → cuyos.'),
  ra.ch(2, '„Esta es la empresa para ___ trabajé diez años.“', ['la cual', 'cual', 'cuya', 'quien'], 0, 'Nach Präposition: el/la cual oder el/la que, immer mit Artikel.'),
  ra.ch(3, '„Tengo cinco hermanos, dos de ___ viven en Chile.“', ['los cuales', 'cuales', 'cuyos', 'que'], 0, 'Mengenangabe + de + los cuales = von denen.'),
  ra.ch(4, '„___ quiera participar, que se apunte en la lista.“', ['Quien', 'Cuyo', 'El cual', 'Lo cual'], 0, 'quien ohne Bezugswort = wer (verallgemeinernd); unbestimmt → Subjuntivo.'),
  ra.gp(5, 'La investigadora, ___ (deren) descubrimientos fueron premiados, dará una charla.', [['cuyos']], 'cuyo richtet sich nach descubrimientos (m. Pl.).'),
  ra.gp(6, 'Esa es la mesa debajo de ___ encontramos el anillo.', [['la cual', 'la que']], 'Nach mehrsilbigen Präpositionen wie debajo de bevorzugt man el/la cual.'),
  ra.gp(7, 'Los alumnos ___ (deren) notas sean bajas tendrán que repetir el examen, ___ cual no les hará ninguna gracia.', [['cuyas'], ['lo']], 'cuyas richtet sich nach notas; lo cual bezieht sich auf den ganzen Satz.'),
  ra.gp(8, 'No conozco a nadie que ___ (poder) arreglar esto.', [['pueda']], 'Verneintes Bezugswort (nadie) → Subjuntivo.'),
  ra.tr(9, 'Das ist der Grund, weshalb ich gekündigt habe.', [
    ...x(['Esta es', 'Esa es'], ['la razón por la que', 'la razón por la cual'], ['dimití', 'renuncié', 'dejé el trabajo', 'he dejado el trabajo']),
    ...x(['Este es', 'Ese es'], ['el motivo por el que', 'el motivo por el cual'], ['dimití', 'renuncié', 'dejé el trabajo', 'he dejado el trabajo']),
  ], 'Präposition + Artikel + que/cual: la razón por la que / el motivo por el cual.'),
  ra.tr(10, 'Die Firma, deren Chef verhaftet wurde, ist pleite.', x(['La empresa'], ['cuyo jefe', 'cuyo director'], ['fue detenido', 'ha sido detenido'], ['ha quebrado', 'está en quiebra']), 'cuyo richtet sich nach jefe (m. Sg.).'),
  ra.od(11, 'Die Leute, mit denen ich arbeite, sind sehr nett.', ['Las', 'personas', 'con', 'las', 'que', 'trabajo', 'son', 'muy', 'amables'], 'Präposition + las que.'),
  ra.mt(12, 'Ordne zu.', [['cuyo', 'dessen / deren'], ['lo cual', 'was (bezogen auf den ganzen Satz)'], ['quien', 'wer (Person)'], ['el cual', 'der (formell, nach Präposition)']]),
];

/* ---------- c1-marcadores-discursivos ---------- */
const md = topic('c1-marcadores-discursivos');
const MARCADORES: Exercise[] = [
  md.ch(1, '„El coche es viejo; ___, nunca nos ha dejado tirados.“', ['ahora bien', 'es decir', 'por cierto', 'es más'], 0, 'ahora bien = allerdings, jedoch (Einwand).'),
  md.ch(2, '„Ayer llovió muchísimo; ___, el partido se suspendió.“', ['por consiguiente', 'en cambio', 'o sea', 'por cierto'], 0, 'por consiguiente = folglich (Konsequenz).'),
  md.ch(3, 'Welcher Marker zum Umformulieren ist typisch schriftlich-formell?', ['esto es', 'o sea', 'pues', 'vamos'], 0, 'esto es = das heißt (schriftlich); o sea und vamos sind mündlich.'),
  md.ch(4, '„No sé si llegaré a las ocho; ___, empezad sin mí.“', ['en cualquier caso', 'es decir', 'por cierto', 'es más'], 0, 'en cualquier caso = jedenfalls, wie dem auch sei.'),
  md.gp(5, 'No te preocupes tanto; al ___ y al ___, es solo un examen.', [['fin'], ['cabo']], 'al fin y al cabo = letzten Endes.'),
  md.gp(6, 'Vive en Madrid o, ___ ___, en un pueblo a treinta kilómetros.', [['mejor'], ['dicho']], 'mejor dicho = besser gesagt (Korrektur).', 'besser gesagt'),
  md.gp(7, 'Juan es muy hablador; su mujer, en ___, es bastante reservada.', [['cambio']], 'en cambio = hingegen (Gegenüberstellung).'),
  md.gp(8, 'La película es larguísima; eso ___, no te aburres ni un segundo.', [['sí']], 'eso sí = allerdings (positive Einschränkung).'),
  md.tr(9, 'Kurz gesagt, das Projekt ist gescheitert.', x(['En resumen,', 'En definitiva,', 'En pocas palabras,', 'En resumidas cuentas,', 'Resumiendo,'], ['el proyecto ha fracasado', 'el proyecto fracasó']), 'Zusammenfassende Marker: en resumen, en definitiva, en pocas palabras.'),
  md.tr(10, 'Übrigens, hast du das neue Buch schon gelesen?', ['Por cierto', 'A propósito'].flatMap((p) => ['ya has leído el libro nuevo?', 'has leído ya el libro nuevo?', 'ya has leído el nuevo libro?', 'has leído ya el nuevo libro?'].map((r) => `${p}, ¿${r}`)), 'por cierto / a propósito leiten einen Themenwechsel ein; das ¿ steht erst vor der eigentlichen Frage.'),
  md.od(11, 'Es ist nicht teuer; im Gegenteil, es ist ein Schnäppchen.', ['No', 'es', 'caro;', 'al', 'contrario,', 'es', 'una', 'ganga'], 'al contrario = im Gegenteil.'),
  md.mt(12, 'Ordne zu.', [['ahora bien', 'jedoch, allerdings'], ['por consiguiente', 'folglich'], ['mejor dicho', 'besser gesagt'], ['en cualquier caso', 'jedenfalls']]),
];

/** Zusatz-Aufgaben (C1) für den Aufgabenpool: Schlüssel = Lektions- oder Grammatik-ID. Pro Durchgang wird zufällig daraus gezogen. */
export const POOL_C1: Record<string, Exercise[]> = {
  'c1-u1-registro': REGISTRO,
  'c1-k1-administracion': ADMINISTRACION,
  'c1-k2-psicologia': PSICOLOGIA,
  'c1-k3-investigacion': INVESTIGACION,
  'c1-k4-globalizacion': GLOBALIZACION,
  'c1-k5-identidad': IDENTIDAD,
  'c1-subjuntivo-matices': MATICES,
  'c1-oraciones-concesivas': CONCESIVAS,
  'c1-perifrasis-avanzadas': PERIFRASIS,
  'c1-nominalizacion': NOMINALIZACION,
  'c1-registro-formal': REGISTRO_FORMAL,
  'c1-lo-neutro': LO_NEUTRO,
  'c1-gerundio-participio': GERUNDIO_PARTICIPIO,
  'c1-leismo-laismo': LEISMO,
  'c1-condicionales-alternativas': CONDICIONALES,
  'c1-relativos-avanzados': RELATIVOS,
  'c1-marcadores-discursivos': MARCADORES,
};
