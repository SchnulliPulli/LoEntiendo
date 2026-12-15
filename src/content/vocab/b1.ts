import type { VocabItem } from '../../types';

/** Eigener B1-Wortschatz, nach Einheiten (B1-Kursplan, siehe course.ts). Format: „spanisch|deutsch“. */
type Topic = [unit: number, topic: string, words: string[]];
const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30);

export const build = (level: VocabItem['level'], prefix: string, topics: Topic[]): VocabItem[] =>
  topics.flatMap(([unit, topic, words]) => words.map((w, i) => {
    const [es, de] = w.split('|');
    return { id: `${prefix}-u${unit}-${i}-${slug(es)}`, es, de, level, topic, units: [unit] };
  }));

const B1: Topic[] = [
  [1, 'Bildung & Lernen', [
    'el aprendizaje|das Lernen', 'la enseñanza|der Unterricht, die Lehre', 'la asignatura|das Schulfach', 'aprobar (o>ue)|bestehen (Prüfung)', 'suspender|durchfallen (lassen)',
    'la nota|die Note', 'la beca|das Stipendium', 'el título|der Abschluss, der Titel', 'la carrera|das Studium', 'matricularse|sich einschreiben',
    'la matrícula|die Einschreibung', 'el/la catedrático/-a|Professor/-in (Lehrstuhl)', 'la tutoría|die Sprechstunde', 'el expediente académico|das Notenverzeichnis', 'repasar|wiederholen (Stoff)',
    'memorizar|auswendig lernen', 'la autoevaluación|die Selbstbewertung', 'el esfuerzo|die Anstrengung', 'la actitud|die Einstellung, die Haltung', 'la atención|die Aufmerksamkeit',
    'la competencia|die Kompetenz', 'el conocimiento|das Wissen', 'la formación|die Ausbildung', 'el instituto|das Gymnasium (Spanien)', 'la guardería|der Kindergarten, die Kita',
  ]],
  [2, 'Geografie & Umwelt', [
    'el afluente|der Nebenfluss', 'la desembocadura|die Mündung', 'el caudal|die Wassermenge (Fluss)', 'la cordillera|das Gebirge', 'la llanura|die Ebene',
    'la costa|die Küste', 'el clima|das Klima', 'la sequía|die Dürre', 'la inundación|die Überschwemmung', 'la población|die Bevölkerung',
    'el/la habitante|der/die Einwohner/-in', 'indígena|indigen, einheimisch', 'la emigración|die Auswanderung', 'el/la inmigrante|der/die Einwanderer/-in', 'la colonia|die Kolonie',
    'la frontera|die Grenze', 'la contaminación|die Verschmutzung', 'el medio ambiente|die Umwelt', 'reciclar|recyceln', 'el residuo|der Abfall',
    'las energías renovables|erneuerbare Energien', 'el cambio climático|der Klimawandel', 'la especie en peligro de extinción|die vom Aussterben bedrohte Art', 'ahorrar|sparen', 'aterrizar|landen',
  ]],
  [3, 'Freundschaft & Beziehungen', [
    'la amistad|die Freundschaft', 'el/la conocido/-a|der/die Bekannte', 'hacerse amigos|Freunde werden', 'llevarse bien / mal con|sich gut / schlecht verstehen mit', 'confiar en|vertrauen',
    'la confianza|das Vertrauen', 'el apoyo|die Unterstützung', 'apoyar|unterstützen', 'discutir|streiten, diskutieren', 'la pelea|der Streit',
    'reconciliarse|sich versöhnen', 'echar de menos|vermissen', 'enamorarse de|sich verlieben in', 'la pareja|das Paar, der/die Partner/-in', 'romper con|Schluss machen mit',
    'sincero/-a|ehrlich, aufrichtig', 'atrevido/-a|mutig, frech', 'celoso/-a|eifersüchtig', 'estar de acuerdo|einverstanden sein', 'estar en desacuerdo|nicht einverstanden sein',
    'la coincidencia|der Zufall', 'sorprendido/-a|überrascht', 'rechazar|ablehnen', 'quedar con alguien|sich mit jdm. treffen', 'la cita|die Verabredung, der Termin',
  ]],
  [4, 'Lebensphasen & Biografie', [
    'la infancia|die Kindheit', 'la adolescencia|die Jugend (Pubertät)', 'la juventud|die Jugend', 'la madurez|das reife Alter', 'la vejez|das Alter',
    'nacer|geboren werden', 'crecer|aufwachsen, wachsen', 'criarse|aufwachsen', 'jubilarse|in Rente gehen', 'la jubilación|der Ruhestand',
    'casarse con|heiraten', 'divorciarse|sich scheiden lassen', 'mudarse|umziehen', 'independizarse|selbstständig werden, ausziehen', 'el/la becario/-a|der/die Praktikant/-in, Stipendiat/-in',
    'conseguir (e>i)|erreichen, bekommen', 'la etapa|die Etappe, der Abschnitt', 'el acontecimiento|das Ereignis', 'anterior|vorherig', 'posterior|später, nachfolgend',
    'al año siguiente|im darauffolgenden Jahr', 'a lo largo de|im Laufe von', 'la experiencia laboral|die Berufserfahrung', 'fallecer|versterben', 'el recuerdo|die Erinnerung',
  ]],
  [5, 'Wünsche & Pläne', [
    'el deseo|der Wunsch', 'desear|wünschen', 'la ilusión|die Vorfreude, die Hoffnung', 'hacer ilusión|sich freuen auf', 'el sueño|der Traum',
    'la meta|das Ziel', 'el objetivo|das Ziel', 'proponerse|sich vornehmen', 'esperar|hoffen, warten', 'ojalá|hoffentlich',
    'cumplir un sueño|einen Traum verwirklichen', 'el propósito de Año Nuevo|der Neujahrsvorsatz', 'aconsejar|raten', 'sugerir (e>ie)|vorschlagen', 'rogar (o>ue)|bitten',
    'exigir|verlangen, fordern', 'prohibir|verbieten', 'permitir|erlauben', 'la petición|die Bitte', 'tener ganas de|Lust haben auf',
  ]],
  [6, 'Medien & Meinung', [
    'la noticia|die Nachricht', 'el titular|die Schlagzeile', 'el periódico|die Zeitung', 'la prensa|die Presse', 'el/la periodista|der/die Journalist/-in',
    'la entrevista|das Interview', 'la encuesta|die Umfrage', 'la fuente|die Quelle', 'informar|informieren, berichten', 'opinar|meinen',
    'el punto de vista|der Standpunkt', 'el argumento|das Argument', 'la ventaja|der Vorteil', 'el inconveniente|der Nachteil', 'dudar|zweifeln',
    'suponer|annehmen', 'probable|wahrscheinlich', 'las redes sociales|die sozialen Netzwerke', 'el bulo|die Falschmeldung (Fake News)', 'contrastar la información|Informationen überprüfen',
  ]],
  [7, 'Gesundes Leben', [
    'la alimentación|die Ernährung', 'el alimento|das Lebensmittel', 'alimentarse de|sich ernähren von', 'equilibrado/-a|ausgewogen', 'la dieta|die Ernährungsweise, die Diät',
    'la comida rápida|das Fast Food', 'el comedor|die Kantine', 'engordar|zunehmen', 'adelgazar|abnehmen', 'hacer ejercicio|Sport treiben',
    'el estrés|der Stress', 'relajarse|sich entspannen', 'dormir la siesta|Mittagsschlaf halten', 'el hábito|die Gewohnheit', 'saludable|gesund (Lebensweise)',
    'perjudicial|schädlich', 'el cansancio|die Müdigkeit', 'la salud mental|die psychische Gesundheit', 'el/la médico/-a de cabecera|der Hausarzt / die Hausärztin', 'la receta|das Rezept (Arzt/Küche)',
    'estar en forma|fit sein', 'la vitamina|das Vitamin', 'la grasa|das Fett', 'atento/-a|aufmerksam', 'atender (e>ie)|betreuen, beachten',
  ]],
  [8, 'Technologie', [
    'el ordenador|der Computer (Spanien)', 'la computadora|der Computer (Lateinamerika)', 'el portátil|der Laptop', 'la pantalla|der Bildschirm', 'el teclado|die Tastatur',
    'el ratón|die Maus', 'el archivo|die Datei', 'adjuntar|anhängen (E-Mail)', 'el archivo adjunto|der Anhang', 'descargar(se)|herunterladen',
    'instalar|installieren', 'desinstalar|deinstallieren', 'la contraseña|das Passwort', 'el usuario|der Benutzer', 'la aplicación|die App',
    'la red|das Netz', 'conectarse|sich verbinden', 'guardar|speichern', 'borrar|löschen', 'la copia de seguridad|die Sicherungskopie',
    'el virus|der Virus', 'la nube|die Cloud', 'la inteligencia artificial|die künstliche Intelligenz', 'el dispositivo|das Gerät', 'la apertura|die Öffnung, die Eröffnung',
  ]],
  [9, 'Gesellschaft & Bewertung', [
    'la sociedad|die Gesellschaft', 'la desigualdad|die Ungleichheit', 'la pobreza|die Armut', 'el paro|die Arbeitslosigkeit', 'la vivienda|die Wohnung, der Wohnraum',
    'el alquiler|die Miete', 'la basura|der Müll', 'la injusticia|die Ungerechtigkeit', 'el voluntariado|das Ehrenamt', 'la solidaridad|die Solidarität',
    'lógico/-a|logisch', 'injusto/-a|ungerecht', 'un horror|furchtbar', 'una vergüenza|eine Schande', 'imprescindible|unerlässlich',
    'quejarse de|sich beschweren über', 'denunciar|anzeigen, anprangern', 'la ley|das Gesetz', 'el derecho|das Recht', 'la responsabilidad|die Verantwortung',
  ]],
];

export const B1_VOCAB = build('B1', 'b1', B1);
