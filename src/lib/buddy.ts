import type { Line, Mood } from '../components/Buddy';

const L = (es: string, de: string): Line => ({ es, de });
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

export const LINES = {
  morning: [L('¡Buenos días! ¿Empezamos con energía?', 'Guten Morgen! Fangen wir voller Energie an?'), L('¡Hola! Un cafecito y a aprender, ¿vale?', 'Hallo! Ein Käffchen und dann lernen, okay?')],
  day: [L('¡Hola! Qué bien que estás aquí.', 'Hallo! Schön, dass du da bist.'), L('¡Buenas tardes! ¿Practicamos un poco?', 'Guten Tag! Üben wir ein bisschen?')],
  evening: [L('¡Buenas noches! Cinco minutos antes de dormir, ¿te animas?', 'Guten Abend! Fünf Minuten vor dem Schlafen, hast du Lust?'), L('¡Hola! El cerebro aprende mientras duermes. ¡Aprovechemos!', 'Hallo! Das Gehirn lernt im Schlaf. Nutzen wir das!')],
  risk: [L('Tu racha está más muerta que mi abuela… bueno, casi. ¡Todavía la puedes resucitar!', 'Deine Serie ist toter als meine Oma … na ja, fast. Du kannst sie noch wiederbeleben!'), L('Si hoy no practicas, me pongo a llorar. Y los linces lloramos FATAL.', 'Wenn du heute nicht übst, fange ich an zu weinen. Und wir Luchse weinen FURCHTBAR.'), L('¡Ay! Tu racha está en peligro. ¡Vamos a salvarla juntos!', 'Oh! Deine Serie ist in Gefahr. Retten wir sie gemeinsam!')],
  goal: [L('¡Objetivo cumplido! Te has ganado una siesta. O dos.', 'Ziel erreicht! Du hast dir eine Siesta verdient. Oder zwei.'), L('¡Objetivo del día cumplido! Estoy orgullosa de ti.', 'Tagesziel erreicht! Ich bin stolz auf dich.')],
  correct: [L('¡Toma ya!', 'Zack, so geht das!'), L('¡Me encantas!', 'Ich liebe dich (ein bisschen)!'), L('¡Ole tú!', 'Olé, du!'), L('¡Qué listo/a! Casi tanto como yo.', 'Wie schlau! Fast so schlau wie ich.'), L('¡Muy bien!', 'Sehr gut!'), L('¡Exacto!', 'Genau!'), L('¡Perfecto!', 'Perfekt!'), L('¡Eso es!', 'So ist es!'), L('¡Genial!', 'Genial!'), L('¡Qué crack!', 'Was für ein Ass!')],
  combo: [L('¡Estás on fire! Llamad a los bomberos. 🔥', 'Du brennst! Ruft die Feuerwehr. 🔥'), L('¡Para, para, que me enamoro!', 'Hör auf, hör auf, sonst verliebe ich mich!'), L('¡Estás que lo bordas!', 'Du machst das meisterhaft!'), L('¡Imparable! ¡Sigue así!', 'Unaufhaltsam! Weiter so!'), L('¡Olé! ¡Qué racha!', 'Olé! Was für eine Serie!')],
  almost: [L('¡Uy, por un pelo! Y yo de pelos sé mucho.', 'Uh, um ein Haar! Und von Haaren verstehe ich viel.'), L('¡Casi! Fíjate en los acentos.', 'Fast! Achte auf die Akzente.'), L('Muy cerca. ¡Un detalle nada más!', 'Ganz nah dran. Nur ein Detail!')],
  wrong: [L('Ay, ay, ay… Hago como que no lo he visto. 🙈', 'Ai, ai, ai … Ich tu so, als hätte ich das nicht gesehen. 🙈'), L('¡Error! Pero un error con mucho estilo.', 'Fehler! Aber ein Fehler mit viel Stil.'), L('Mi abuela lo habría hecho igual. Y mi abuela es un lince muerto.', 'Meine Oma hätte es genauso gemacht. Und meine Oma ist ein toter Luchs.'), L('No pasa nada. ¡De los errores se aprende!', 'Macht nichts. Aus Fehlern lernt man!'), L('Uy, esta era difícil. Mira la solución.', 'Oh, die war schwer. Schau dir die Lösung an.'), L('Tranquilidad. La próxima sale mejor.', 'Ruhig bleiben. Die nächste klappt besser.'), L('¿Quieres ver la gramática? Pulsa el libro 📖.', 'Willst du die Grammatik sehen? Tipp auf das Buch 📖.')],
  great: [L('¡Matrícula de honor! Voy a enmarcar este resultado.', 'Bestnote mit Auszeichnung! Ich rahme dieses Ergebnis ein.'), L('¡Increíble! Eres una máquina.', 'Unglaublich! Du bist eine Maschine.'), L('¡Sobresaliente! Así se hace.', 'Ausgezeichnet! So macht man das.')],
  good: [L('¡Buen trabajo! Vas por muy buen camino.', 'Gute Arbeit! Du bist auf einem sehr guten Weg.'), L('¡Bien hecho! Cada día un poquito mejor.', 'Gut gemacht! Jeden Tag ein bisschen besser.')],
  low: [L('Bueno… lo importante es participar. Eso dicen los que pierden. ¡Otra vez!', 'Na ja … dabei sein ist alles. Sagen die, die verlieren. Nochmal!'), L('Lo importante es practicar. ¿Lo intentamos otra vez?', 'Wichtig ist das Üben. Versuchen wir es nochmal?'), L('Paso a paso. ¡Repetir es la clave!', 'Schritt für Schritt. Wiederholen ist der Schlüssel!')],
  facts: [
    L('¿Sabías que el español es la lengua materna de casi 500 millones de personas?', 'Wusstest du, dass Spanisch die Muttersprache von fast 500 Millionen Menschen ist?'),
    L('¿Sabías que soy un lince ibérico? Solo vivimos en España y Portugal.', 'Wusstest du, dass ich ein Pardelluchs bin? Wir leben nur in Spanien und Portugal.'),
    L('Dato curioso: la «ñ» es el símbolo del español en todo el mundo.', 'Kurioses: Das „ñ“ ist weltweit das Symbol des Spanischen.'),
    L('En Argentina dicen «vos tenés» en lugar de «tú tienes». ¡Qué bonito!', 'In Argentinien sagt man „vos tenés“ statt „tú tienes“. Wie schön!'),
    L('¿Sabías que muchas palabras españolas vienen del árabe? Por ejemplo: «aceite», «almohada», «ojalá».', 'Wusstest du, dass viele spanische Wörter aus dem Arabischen kommen? Zum Beispiel „aceite“, „almohada“, „ojalá“.'),
    L('Truco: el subjuntivo aparece casi siempre después de «que». ¡Atención a esa palabrita!', 'Trick: Der Subjuntivo kommt fast immer nach „que“. Achte auf dieses Wörtchen!'),
    L('Consejo: escucha la radio en español diez minutos al día. ¡Tu oído te lo agradecerá!', 'Tipp: Hör täglich zehn Minuten spanisches Radio. Dein Ohr wird es dir danken!'),
    L('¿Sabías que en España se cena muy tarde, a veces a las diez de la noche?', 'Wusstest du, dass man in Spanien sehr spät zu Abend isst, manchmal um zehn Uhr?'),
  ],
};

export function buddyLine(kind: keyof typeof LINES): Line { return pick(LINES[kind]); }
export const moodFor: Record<'correct' | 'almost' | 'wrong', Mood> = { correct: 'happy', almost: 'think', wrong: 'sad' };
export function greetLine(name = ''): Line {
  const h = new Date().getHours();
  const l = buddyLine(h < 12 ? 'morning' : h < 19 ? 'day' : 'evening');
  const n = name.trim();
  if (!n) return l;
  // Name nach der ersten Begrüßungsformel einfügen: „¡Hola, Alex! …“
  const add = (t: string) => t.replace(/^(¡[^!,]+?)([!,])/, (_m, a, b) => `${a}, ${n}${b === ',' ? '!' : b}`);
  return { es: add(l.es), de: l.de.replace(/^([^!,]+?)([!,])/, (_m, a, b) => `${a}, ${n}${b === ',' ? '!' : b}`) };
}
