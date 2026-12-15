/** Lolas Witze. Jede Pointe mit deutscher Übersetzung und – wo es ein Wortspiel gibt – einer Sprachnotiz.
 *  tag: tonto (albern), gramatica (Grammatik-Nerd), morbido (schwarzer Humor), picante (frech/zweideutig, ab 18). */
export type JokeTag = 'tonto' | 'gramatica' | 'morbido' | 'picante';
export interface Joke { id: string; tag: JokeTag; setup: string; punch: string; setupDe: string; punchDe: string; note?: string }

const j = (id: string, tag: JokeTag, setup: string, punch: string, setupDe: string, punchDe: string, note?: string): Joke => ({ id, tag, setup, punch, setupDe, punchDe, note });

export const JOKES: Joke[] = [
  // ---------- tonto ----------
  j('pez', 'tonto', '¿Qué le dice un pez a otro pez?', '¡Nada!', 'Was sagt ein Fisch zum anderen?', '„Nichts!“ – bzw. „Schwimm!“', '„nada“ = nichts, aber auch „er/sie schwimmt“ (nadar).'),
  j('perro', 'tonto', '¿Qué hace un perro con un taladro?', '¡Taladrando!', 'Was macht ein Hund mit einer Bohrmaschine?', '„Bohren“ – klingt wie „ta-ladrando“ (am Bellen).', '„ladrar“ = bellen, „taladrar“ = bohren.'),
  j('buceo', 'tonto', '¿Cómo se llama el campeón japonés de buceo?', 'Tokofondo. ¿Y el subcampeón? Kasitoko.', 'Wie heißt der japanische Tauchmeister?', '„Toco fondo“ (ich berühre den Grund). Und der Zweite? „Casi toco“ (fast berührt).'),
  j('uva', 'tonto', '¿Qué le dice una uva verde a una uva morada?', '¡Respira, hija, respira!', 'Was sagt eine grüne Traube zu einer lila Traube?', '„Atme, Kind, atme!“', '„morado“ = lila – und wer lila anläuft, kriegt keine Luft.'),
  j('mates', 'tonto', '¿Por qué está triste el libro de matemáticas?', 'Porque tiene demasiados problemas.', 'Warum ist das Mathebuch traurig?', 'Weil es zu viele Probleme (Aufgaben) hat.'),
  j('vista', 'tonto', '¿Cuál es el colmo de un lince?', 'Tener vista de lince… y necesitar gafas para leer el subjuntivo.', 'Was ist der Gipfel für einen Luchs?', 'Luchsaugen haben … und eine Brille für den Subjuntivo brauchen.', '„tener vista de lince“ = Adleraugen haben. „El colmo de…“ ist das klassische Witz-Muster „Was ist der Gipfel von …?“.'),
  j('zumba', 'tonto', '¿Qué hace una abeja en el gimnasio?', '¡Zum-ba!', 'Was macht eine Biene im Fitnessstudio?', 'Zumba! (und summen: „zumbar“)', '„zumbar“ = summen.'),
  j('jardinero', 'tonto', '¿Qué le dice un jardinero a otro?', 'Disfrutemos mientras podamos.', 'Was sagt ein Gärtner zum anderen?', '„Genießen wir es, solange wir können.“', '„podar“ = beschneiden → „mientras podamos“ = solange wir (be)schneiden / können.'),
  // ---------- gramática ----------
  j('ojala', 'gramatica', 'Intenté aprender todo el subjuntivo en un solo día.', 'Ojalá lo hubiera intentado en dos.', 'Ich habe versucht, den ganzen Subjuntivo an einem Tag zu lernen.', 'Hätte ich es bloß in zwei versucht.', '„Ojalá + pluscuamperfecto de subjuntivo“ = unerfüllbarer Wunsch in der Vergangenheit.'),
  j('imperf', 'gramatica', '¿Por qué el imperfecto nunca termina sus proyectos?', 'Porque es imperfecto: siempre estaba haciendo algo.', 'Warum beendet das Imperfecto nie seine Projekte?', 'Weil es unvollendet ist: Es war immer gerade dabei, etwas zu tun.', 'Imperfecto = andauernde, nicht abgeschlossene Handlung.'),
  j('serestar', 'gramatica', 'Ser o estar, esa es la cuestión.', 'Yo, de momento, estoy harta de ser tan lista.', 'Ser oder estar, das ist hier die Frage.', 'Ich habe es momentan satt, so schlau zu sein.', '„estar harta“ (Zustand) vs. „ser lista“ (Eigenschaft: schlau). Achtung: „estar lista“ = fertig sein!'),
  j('10tipos', 'gramatica', 'Hay dos tipos de personas:', 'las que dominan el subjuntivo y las que dicen «ojalá que viene».', 'Es gibt zwei Arten von Menschen:', 'die, die den Subjuntivo beherrschen, und die, die „ojalá que viene“ sagen.', 'Richtig: „ojalá que venga“.'),
  j('porpara', 'gramatica', '¿Por qué «por» y «para» nunca salen juntos?', 'Porque uno vive por el otro y el otro solo está para lo que le conviene.', 'Warum gehen „por“ und „para“ nie zusammen aus?', 'Weil der eine für (wegen) den anderen lebt und der andere nur da ist, wenn es ihm nützt.'),
  j('vosotros', 'gramatica', 'En América Latina nadie usa el «vosotros».', 'Normal: el pobre lleva desde 1492 esperando una llamada.', 'In Lateinamerika benutzt niemand „vosotros“.', 'Klar: Der Arme wartet seit 1492 auf einen Anruf.', '„llevar + Zeit + Gerundio“ = seit … etwas tun.'),
  // ---------- mórbido ----------
  j('abuelo', 'morbido', 'Mi abuelo murió tranquilo, durmiendo.', 'No como los pasajeros de su autobús, que murieron gritando.', 'Mein Opa ist friedlich im Schlaf gestorben.', 'Nicht wie die Fahrgäste seines Busses – die sind schreiend gestorben.'),
  j('cuenta', 'morbido', '—Doctor, ¿cuánto me queda? —Diez.', '—¿Diez qué? ¿Años? ¿Meses? —Nueve, ocho, siete…', '„Herr Doktor, wie lange habe ich noch?“ – „Zehn.“', '„Zehn was? Jahre? Monate?“ – „Neun, acht, sieben …“', '„¿Cuánto me queda?“ = Wie viel bleibt mir noch?'),
  j('cementerio', 'morbido', '¿Sabes cuál es el sitio más popular de la ciudad?', 'El cementerio: la gente se muere por entrar.', 'Weißt du, welcher Ort in der Stadt am beliebtesten ist?', 'Der Friedhof: Die Leute sterben danach, reinzukommen.', '„morirse por algo“ = ganz verrückt nach etwas sein.'),
  j('extincion', 'morbido', 'Los linces ibéricos estamos en peligro de extinción.', 'Por eso miro tres veces antes de cruzar… y dos antes de conjugar «satisfacer».', 'Wir Pardelluchse sind vom Aussterben bedroht.', 'Deshalb schaue ich dreimal, bevor ich die Straße überquere … und zweimal, bevor ich „satisfacer“ konjugiere.', '„satisfacer“ geht wie „hacer“: satisfice, satisfaré, satisfecho.'),
  j('testamento', 'morbido', 'Ya he hecho testamento.', 'Mis verbos irregulares se los dejo a quien más los odie.', 'Ich habe mein Testament schon gemacht.', 'Meine unregelmäßigen Verben vermache ich dem, der sie am meisten hasst.', '„se los dejo“: le + los → se los.'),
  j('siete', 'morbido', 'Dicen que los gatos tienen siete vidas.', 'Los linces tenemos una… y la estoy gastando contigo en el pretérito pluscuamperfecto.', 'Man sagt, Katzen haben sieben Leben.', 'Wir Luchse haben eins … und ich verbrauche es gerade mit dir im Plusquamperfekt.'),
  j('funeral', 'morbido', 'En mi funeral quiero que todos digan «¡qué guapa está!».', 'Y si no lo dicen, que me lo digan en subjuntivo: «¡ojalá estuviera viva!».', 'Auf meiner Beerdigung sollen alle sagen: „Wie hübsch sie aussieht!“', 'Und falls nicht, dann bitte im Subjuntivo: „Wenn sie doch nur lebte!“', '„quiero que + subjuntivo“; „ojalá + imperfecto de subjuntivo“ = unwahrscheinlicher Wunsch.'),
  // ---------- picante (ab 18) ----------
  j('semaforo', 'picante', '¿Qué le dice un semáforo a otro?', 'No me mires, que me estoy cambiando.', 'Was sagt eine Ampel zur anderen?', 'Schau nicht her, ich ziehe mich gerade um!', '„cambiarse“ = sich umziehen (und die Ampel „wechselt“).'),
  j('embarazada', 'picante', 'Un alemán en clase quería decir que se sentía avergonzado.', 'Dijo «estoy muy embarazado»… y la profe le preguntó de cuántos meses.', 'Ein Deutscher wollte im Unterricht sagen, dass ihm etwas peinlich ist.', 'Er sagte „estoy muy embarazado“ … und die Lehrerin fragte, im wievielten Monat.', 'Falscher Freund! „embarazada“ = schwanger. Peinlich = „me da vergüenza“.'),
  j('polvo', 'picante', 'En el súper le pregunté al cajero si tenían «un polvo rápido».', 'Quería cacao en polvo. Él me pidió el número de teléfono.', 'Im Supermarkt fragte ich den Kassierer nach „un polvo rápido“.', 'Ich wollte Kakaopulver. Er wollte meine Telefonnummer.', 'Umgangssprachlich (Spanien) heißt „echar un polvo“ … na ja, ein Quickie. Sag lieber „cacao en polvo“.'),
  j('coger', 'picante', 'En España «coger el autobús» es lo más normal del mundo.', 'En Argentina, mejor «tomás el colectivo»… salvo que quieras que te miren raro.', 'In Spanien ist „coger el autobús“ (den Bus nehmen) völlig normal.', 'In Argentinien „nimmst“ du lieber „el colectivo“ … außer du willst schräg angeschaut werden.', 'In Teilen Lateinamerikas ist „coger“ vulgär für Sex. Sicher überall: „tomar“.'),
  j('subjamor', 'picante', 'Mi vida amorosa es como el subjuntivo:', 'todo el mundo habla de ella, pero nadie sabe muy bien cuándo usarla.', 'Mein Liebesleben ist wie der Subjuntivo:', 'Alle reden darüber, aber keiner weiß so genau, wann man es benutzt.'),
  j('cosas', 'picante', 'Me susurró al oído: «Esta noche te voy a hacer cosas que ni te imaginas».', 'Y me hizo la declaración de la renta. Qué hombre.', 'Er flüsterte mir ins Ohr: „Heute Nacht mache ich Dinge mit dir, die du dir nicht vorstellen kannst.“', 'Und dann hat er meine Steuererklärung gemacht. Was für ein Mann.'),
  j('excitado', 'picante', 'Otro estudiante dijo en clase: «¡Estoy muy excitado por el examen!».', 'Desde entonces la profesora se sienta lejos de él.', 'Ein anderer Student sagte: „Ich bin sehr excitado wegen der Prüfung!“', 'Seitdem setzt sich die Lehrerin weit weg von ihm.', '„excitado“ = sexuell erregt. Aufgeregt = „nervioso“ oder „emocionado“.'),
  j('preservativo', 'picante', 'Mi amiga quería saber si la mermelada llevaba conservantes.', 'Preguntó si tenía «preservativos». Le dijeron que en la farmacia.', 'Meine Freundin wollte wissen, ob die Marmelade Konservierungsstoffe enthält.', 'Sie fragte nach „preservativos“. Man schickte sie in die Apotheke.', '„preservativo“ = Kondom! Konservierungsstoff = „conservante“.'),
  j('cama', 'picante', '—Cariño, ¿lo hacemos en la cocina o en el salón?', '—Pues mira, friega los platos donde quieras, pero hazlo ya.', '„Schatz, machen wir es in der Küche oder im Wohnzimmer?“', '„Spül das Geschirr, wo du willst – aber mach es jetzt.“'),
];

export type JokeMode = 'off' | 'clean' | 'adult';
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
let last = '';
/** Zufälliger Witz passend zur Einstellung (nie zweimal hintereinander derselbe). */
export function randomJoke(mode: JokeMode): Joke | null {
  if (mode === 'off') return null;
  const pool = JOKES.filter((x) => mode === 'adult' || x.tag === 'tonto' || x.tag === 'gramatica').filter((x) => x.id !== last);
  const k = pick(pool); last = k.id; return k;
}
