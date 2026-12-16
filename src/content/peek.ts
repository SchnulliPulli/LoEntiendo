/** Was Lola sagt, wenn sie vom Bildschirmrand hereinlugt – je nach Seite und Anlass. Eigene Sätze. */
import type { Line, Mood } from '../components/Buddy';

const L = (es: string, de: string, mood: Mood = 'happy'): Line & { mood: Mood } => ({ es, de, mood });
export type PeekLine = ReturnType<typeof L>;

export const PEEK: Record<string, PeekLine[]> = {
  general: [
    L('¡Psst! Solo pasaba por aquí… 👀', 'Psst! Ich wollte nur mal kurz vorbeischauen … 👀', 'wow'),
    L('¿Me echabas de menos? Yo a ti sí.', 'Hast du mich vermisst? Ich dich schon.'),
    L('Cinco minutos más y te invito a un churro. Imaginario.', 'Noch fünf Minuten und ich lade dich auf einen Churro ein. Einen imaginären.', 'laugh'),
    L('¡Hola, hola! ¿Qué estamos aprendiendo hoy?', 'Hallo, hallo! Was lernen wir heute?'),
    L('Dato: los linces dormimos 18 horas. Tú no tienes excusa.', 'Fakt: Wir Luchse schlafen 18 Stunden. Du hast keine Ausrede.', 'laugh'),
  ],
  idle: [
    L('¿Sigues ahí? ¿O te has ido a por un café sin mí?', 'Bist du noch da? Oder holst du dir ohne mich einen Kaffee?', 'think'),
    L('Toc, toc… ¿Hay alguien? 🐾', 'Klopf, klopf … Ist da jemand? 🐾', 'think'),
    L('Me aburro… ¿Hacemos un juego rapidito?', 'Mir ist langweilig … Spielen wir schnell ein Spiel?', 'sad'),
  ],
  grammatik: [
    L('Truco: después de «quiero que» siempre viene el subjuntivo.', 'Trick: Nach „quiero que“ kommt immer der Subjuntivo.', 'think'),
    L('Lee primero el merksatz. ¡Es la versión corta y dulce!', 'Lies zuerst den Merksatz – die kurze, süße Version!'),
    L('Mira los «errores típicos»: así no caes en la trampa.', 'Schau dir die „typischen Fehler“ an, dann tappst du nicht in die Falle.', 'wow'),
  ],
  verben: [
    L('Ser e ir comparten el indefinido: fui, fuiste, fue… ¡Qué cotillas!', 'ser und ir teilen sich das Indefinido: fui, fuiste, fue … Was für Tratschtanten!', 'laugh'),
    L('Los 12 raros del futuro: tendré, haré, diré… ¡Apréndetelos de memoria!', 'Die 12 Sonderlinge im Futur: tendré, haré, diré … Lern sie auswendig!', 'think'),
    L('Di, haz, ve, pon, sal, sé, ten, ven. ¡Repite conmigo como un rap!', 'Di, haz, ve, pon, sal, sé, ten, ven. Sprich mir nach wie einen Rap!', 'cheer'),
    L('Los participios rebeldes: hecho, dicho, visto, puesto… ¡Son mis favoritos!', 'Die rebellischen Partizipien: hecho, dicho, visto, puesto … Meine Lieblinge!', 'happy'),
    L('Consejo: activa el «Fokus: unregelmäßige» en el entrenador. ¡Sin piedad!', 'Tipp: Schalte im Trainer „Fokus: unregelmäßige“ ein. Ohne Gnade!', 'wow'),
  ],
  kurs: [
    L('Sigue el camino: cada parada te acerca al siguiente nivel. 🗺️', 'Folge dem Weg: Jeder Halt bringt dich dem nächsten Niveau näher. 🗺️'),
    L('¡Hay cofres al final de cada unidad! Yo no he dicho nada… 🎁', 'Am Ende jeder Einheit gibt es Truhen! Ich hab nichts gesagt … 🎁', 'wow'),
  ],
  spiele: [
    L('¡A jugar! Pero que conste que yo gano siempre.', 'Auf geht’s! Aber nur damit du’s weißt: Ich gewinne immer.', 'laugh'),
    L('¿El juego del día? Dicen que da suerte. Lo digo yo.', 'Das Spiel des Tages? Angeblich bringt es Glück. Sag ich.', 'happy'),
  ],
  vokabeln: [
    L('Repasar un poco cada día vale más que mucho un día. ¡Palabra de lince!', 'Jeden Tag ein bisschen wiederholen bringt mehr als einmal viel. Luchs-Ehrenwort!'),
    L('Di las palabras en voz alta. Tu boca también tiene memoria.', 'Sprich die Wörter laut aus. Auch dein Mund hat ein Gedächtnis.', 'think'),
  ],
  schreiben: [L('¡Ojo con las tildes! Yo las veo todas. Todas. 👁️', 'Achtung, Akzente! Ich sehe sie alle. Alle. 👁️', 'wow')],
  sprechen: [L('Habla sin miedo. Los errores también tienen acento bonito.', 'Sprich ohne Angst. Auch Fehler haben einen schönen Akzent.')],
  hoeren: [L('Si no lo entiendes a la primera, usa el modo tortuga 🐢.', 'Wenn du es nicht gleich verstehst, nimm den Schildkröten-Modus 🐢.')],
  combo: [
    L('¡Vaya racha! Me asomo solo para aplaudirte. 👏', 'Was für eine Serie! Ich schau nur rein, um zu klatschen. 👏', 'cheer'),
    L('¡Estás que ardes! ¿Llamo a los bomberos? 🔥', 'Du brennst ja! Soll ich die Feuerwehr rufen? 🔥', 'cheer'),
  ],
  struggle: [
    L('Tranqui. Pulsa 💡 «Tipp» o abre 📖 la gramática. ¡No hay prisa!', 'Ganz ruhig. Tipp auf 💡 „Tipp“ oder öffne 📖 die Grammatik. Keine Eile!', 'think'),
    L('Los errores son el gimnasio del cerebro. ¡Sigue sudando!', 'Fehler sind das Fitnessstudio fürs Gehirn. Schwitz weiter!', 'happy'),
  ],
};

/** Seitenbezug: Pfad → Zeilen-Pool */
export function poolFor(path: string): string {
  if (path.startsWith('/verben')) return 'verben';
  if (path.startsWith('/grammatik') || path.startsWith('/nachschlagen')) return 'grammatik';
  if (path.startsWith('/lernpfad') || path.startsWith('/lektion')) return 'kurs';
  if (path.startsWith('/spiele')) return 'spiele';
  if (path.startsWith('/vokabel') || path.startsWith('/wortschatz')) return 'vokabeln';
  if (path.startsWith('/schreiben')) return 'schreiben';
  if (path.startsWith('/sprechen')) return 'sprechen';
  if (path.startsWith('/hoeren')) return 'hoeren';
  return 'general';
}

/** Andere Komponenten lassen Lola hereinschauen, z. B. bei einer Combo. */
export const lolaPeek = (kind: 'combo' | 'struggle') => window.dispatchEvent(new CustomEvent('lola:peek', { detail: kind }));
