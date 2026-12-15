import type { VocabItem } from '../../types';
import { build } from './b1';

/** Eigener Wortschatz B2–C2, nach Einheiten (siehe course.ts). Format: „spanisch|deutsch“. */
type Topic = [unit: number, topic: string, words: string[]];

const B2: Topic[] = [
  [1, 'Arbeit & Wirtschaft', [
    'el puesto de trabajo|die Arbeitsstelle', 'la plantilla|die Belegschaft', 'el contrato indefinido|der unbefristete Vertrag', 'el contrato temporal|der befristete Vertrag', 'el despido|die Kündigung, Entlassung',
    'despedir (e>i)|entlassen', 'el paro|die Arbeitslosigkeit', 'estar en paro|arbeitslos sein', 'el sueldo bruto|das Bruttogehalt', 'el sueldo neto|das Nettogehalt',
    'la jornada laboral|die Arbeitszeit', 'el ascenso|die Beförderung', 'ascender (e>ie)|befördert werden', 'la entrevista de trabajo|das Vorstellungsgespräch', 'el/la empresario/-a|Unternehmer/-in',
    'la empresa emergente|das Start-up', 'la competencia|die Konkurrenz', 'el beneficio|der Gewinn', 'las pérdidas|die Verluste', 'invertir (e>ie)|investieren',
    'la inversión|die Investition', 'el presupuesto|das Budget, der Kostenvoranschlag', 'la huelga|der Streik', 'el sindicato|die Gewerkschaft', 'conciliar la vida laboral y familiar|Beruf und Familie vereinbaren',
    'el teletrabajo|das Homeoffice', 'el autónomo|der Selbstständige',
  ]],
  [2, 'Wissenschaft & Gesundheit', [
    'la investigación|die Forschung', 'el/la investigador/-a|Forscher/-in', 'el hallazgo|der Fund, die Entdeckung', 'el ensayo clínico|die klinische Studie', 'la vacuna|der Impfstoff',
    'vacunarse|sich impfen lassen', 'el tratamiento|die Behandlung', 'el efecto secundario|die Nebenwirkung', 'la enfermedad crónica|die chronische Krankheit', 'el contagio|die Ansteckung',
    'contagiarse|sich anstecken', 'el diagnóstico|die Diagnose', 'la prevención|die Vorbeugung', 'la esperanza de vida|die Lebenserwartung', 'la salud mental|die psychische Gesundheit',
    'el laboratorio|das Labor', 'demostrar (o>ue)|beweisen', 'la hipótesis|die Hypothese', 'el avance|der Fortschritt', 'la muestra|die Probe, Stichprobe',
    'el sistema sanitario|das Gesundheitssystem', 'la receta médica|das Rezept (Arzt)', 'recetar|verschreiben', 'el ingreso (hospitalario)|die Aufnahme ins Krankenhaus', 'recuperarse|sich erholen',
  ]],
  [3, 'Umwelt & Nachhaltigkeit', [
    'el cambio climático|der Klimawandel', 'el calentamiento global|die Erderwärmung', 'las emisiones|die Emissionen', 'la huella de carbono|der CO₂-Fußabdruck', 'las energías renovables|die erneuerbaren Energien',
    'la energía eólica|die Windenergie', 'la energía solar|die Solarenergie', 'los combustibles fósiles|die fossilen Brennstoffe', 'la sequía|die Dürre', 'la inundación|die Überschwemmung',
    'el incendio forestal|der Waldbrand', 'la deforestación|die Abholzung', 'la biodiversidad|die Artenvielfalt', 'la especie en peligro de extinción|die vom Aussterben bedrohte Art', 'los residuos|der Abfall',
    'reciclar|recyceln', 'reutilizar|wiederverwenden', 'el envase|die Verpackung', 'sostenible|nachhaltig', 'la sostenibilidad|die Nachhaltigkeit',
    'el ahorro energético|das Energiesparen', 'contaminar|verschmutzen', 'la contaminación|die Verschmutzung', 'el efecto invernadero|der Treibhauseffekt', 'la medida|die Maßnahme',
  ]],
  [4, 'Politik & Gesellschaft', [
    'el gobierno|die Regierung', 'la oposición|die Opposition', 'las elecciones|die Wahlen', 'votar|wählen, abstimmen', 'el voto|die Stimme (Wahl)',
    'el/la diputado/-a|Abgeordnete/-r', 'el Congreso|das Parlament (Spanien)', 'la ley|das Gesetz', 'aprobar una ley|ein Gesetz verabschieden', 'la ciudadanía|die Bürgerschaft, Staatsbürgerschaft',
    'el derecho|das Recht', 'la igualdad|die Gleichheit', 'la desigualdad|die Ungleichheit', 'la manifestación|die Demonstration', 'manifestarse|demonstrieren',
    'la reivindicación|die Forderung', 'la inmigración|die Einwanderung', 'la integración|die Integration', 'la pobreza|die Armut', 'la vivienda social|der Sozialwohnungsbau',
    'la corrupción|die Korruption', 'el/la portavoz|Sprecher/-in', 'la encuesta|die Umfrage', 'el acuerdo|die Vereinbarung', 'la reforma|die Reform',
  ]],
  [5, 'Kultur & Kunst', [
    'la obra de arte|das Kunstwerk', 'el cuadro|das Gemälde', 'la escultura|die Skulptur', 'la exposición|die Ausstellung', 'el/la comisario/-a|Kurator/-in',
    'la novela|der Roman', 'el/la protagonista|Hauptfigur', 'el argumento|die Handlung', 'el desenlace|der Ausgang, das Ende', 'la puesta en escena|die Inszenierung',
    'el estreno|die Premiere', 'estrenar|erstmals aufführen', 'la crítica|die Kritik', 'el patrimonio cultural|das Kulturerbe', 'la entrada|die Eintrittskarte',
    'la banda sonora|der Soundtrack', 'el rodaje|die Dreharbeiten', 'el/la director/-a de cine|Regisseur/-in', 'la tirada|die Auflage', 'el éxito de taquilla|der Kassenschlager',
    'conmovedor/-a|bewegend', 'impactante|beeindruckend, erschütternd', 'previsible|vorhersehbar', 'la vanguardia|die Avantgarde', 'el mecenas|der Mäzen',
  ]],
  [6, 'Medien & Kommunikation', [
    'la prensa|die Presse', 'el titular|die Schlagzeile', 'la noticia falsa|die Falschmeldung', 'el bulo|das Gerücht, die Fake News (ugs.)', 'contrastar la información|Informationen überprüfen',
    'la fuente|die Quelle', 'el/la periodista|Journalist/-in', 'el reportaje|die Reportage', 'la entrevista|das Interview', 'la columna de opinión|die Meinungskolumne',
    'la audiencia|das Publikum, die Einschaltquote', 'la emisora|der Sender', 'retransmitir en directo|live übertragen', 'las redes sociales|die sozialen Netzwerke', 'el algoritmo|der Algorithmus',
    'la privacidad|die Privatsphäre', 'el/la seguidor/-a|Follower', 'viral|viral', 'la publicidad|die Werbung', 'el anuncio|die Anzeige, der Werbespot',
    'la libertad de prensa|die Pressefreiheit', 'la censura|die Zensur', 'informar sobre|berichten über', 'el suscriptor|der Abonnent', 'la desinformación|die Desinformation',
  ]],
];

const C1: Topic[] = [
  [1, 'Recht & Verwaltung', [
    'la instancia|der Antrag (Formular)', 'tramitar|bearbeiten (Amtsvorgang)', 'el trámite|der Behördengang', 'el plazo|die Frist', 'vencer (un plazo)|ablaufen',
    'la normativa|die Vorschriften', 'el reglamento|die Verordnung', 'vigente|geltend, in Kraft', 'derogar|aufheben (Gesetz)', 'la demanda|die Klage',
    'demandar|verklagen', 'el/la abogado/-a|Anwalt/Anwältin', 'el juicio|der Prozess', 'el tribunal|das Gericht', 'la sentencia|das Urteil',
    'recurrir|Berufung einlegen', 'el/la acusado/-a|Angeklagte/-r', 'absolver|freisprechen', 'la multa|das Bußgeld', 'el empadronamiento|die Meldebescheinigung',
    'el certificado|die Bescheinigung', 'la firma|die Unterschrift', 'el/la funcionario/-a|Beamter/Beamtin', 'la subvención|der Zuschuss', 'el recurso|der Einspruch, das Rechtsmittel',
  ]],
  [2, 'Psychologie & Verhalten', [
    'la autoestima|das Selbstwertgefühl', 'la empatía|die Empathie', 'el comportamiento|das Verhalten', 'la frustración|die Frustration', 'el agotamiento|die Erschöpfung',
    'el estrés crónico|der Dauerstress', 'la resiliencia|die Resilienz', 'el prejuicio|das Vorurteil', 'la timidez|die Schüchternheit', 'la ansiedad|die Angststörung, Unruhe',
    'el apego|die Bindung', 'el rasgo de personalidad|der Charakterzug', 'reprimir|unterdrücken', 'desahogarse|sich Luft machen', 'el autocontrol|die Selbstbeherrschung',
    'la motivación intrínseca|die intrinsische Motivation', 'el sesgo|die Verzerrung (Denkfehler)', 'la terapia|die Therapie', 'el vínculo|die Bindung, Verbindung', 'tener altibajos|Höhen und Tiefen haben',
    'sentirse desbordado/-a|sich überfordert fühlen', 'poner límites|Grenzen setzen', 'la culpa|die Schuld', 'el remordimiento|die Reue', 'la envidia|der Neid',
  ]],
  [3, 'Wissenschaft & Forschung', [
    'el método científico|die wissenschaftliche Methode', 'el marco teórico|der theoretische Rahmen', 'la variable|die Variable', 'el grupo de control|die Kontrollgruppe', 'los resultados|die Ergebnisse',
    'refutar|widerlegen', 'corroborar|bestätigen', 'la revisión por pares|das Peer-Review', 'la revista científica|die Fachzeitschrift', 'el artículo|der Fachartikel',
    'citar|zitieren', 'el plagio|das Plagiat', 'la beca de investigación|das Forschungsstipendium', 'el doctorado|die Promotion', 'la tesis doctoral|die Doktorarbeit',
    'el/la doctorando/-a|Doktorand/-in', 'la inteligencia artificial|die künstliche Intelligenz', 'la ingeniería genética|die Gentechnik', 'el sesgo de confirmación|der Bestätigungsfehler', 'replicar un estudio|eine Studie wiederholen',
    'fiable|zuverlässig', 'empírico/-a|empirisch', 'la correlación|die Korrelation', 'la causalidad|die Kausalität', 'la divulgación científica|die Wissenschaftsvermittlung',
  ]],
  [4, 'Wirtschaft & Globalisierung', [
    'la globalización|die Globalisierung', 'la deslocalización|die Produktionsverlagerung', 'la cadena de suministro|die Lieferkette', 'el libre comercio|der Freihandel', 'el arancel|der Zoll',
    'la inflación|die Inflation', 'la recesión|die Rezession', 'el producto interior bruto (PIB)|das Bruttoinlandsprodukt', 'la deuda pública|die Staatsverschuldung', 'el déficit|das Defizit',
    'la bolsa|die Börse', 'la acción|die Aktie', 'el/la accionista|Aktionär/-in', 'la multinacional|der multinationale Konzern', 'la fusión|die Fusion',
    'la oferta y la demanda|Angebot und Nachfrage', 'la precariedad|die prekäre Lage', 'la brecha salarial|das Lohngefälle', 'el poder adquisitivo|die Kaufkraft', 'el consumo responsable|der verantwortungsvolle Konsum',
    'la economía sumergida|die Schattenwirtschaft', 'la evasión fiscal|die Steuerhinterziehung', 'el comercio justo|der faire Handel', 'la materia prima|der Rohstoff', 'repercutir en|sich auswirken auf',
  ]],
  [5, 'Sprache & Identität', [
    'la lengua materna|die Muttersprache', 'el bilingüismo|die Zweisprachigkeit', 'el dialecto|der Dialekt', 'el acento|der Akzent', 'el préstamo lingüístico|das Lehnwort',
    'el anglicismo|der Anglizismus', 'la jerga|der Jargon', 'el registro|das Register (Sprache)', 'la identidad|die Identität', 'el sentimiento de pertenencia|das Zugehörigkeitsgefühl',
    'el arraigo|die Verwurzelung', 'el desarraigo|die Entwurzelung', 'la diáspora|die Diaspora', 'la lengua cooficial|die kooffizielle Sprache', 'el multiculturalismo|der Multikulturalismus',
    'el estereotipo|das Klischee', 'el tópico|das Klischee, der Gemeinplatz', 'el lenguaje inclusivo|die gendergerechte Sprache', 'la norma lingüística|die Sprachnorm', 'la Real Academia Española (RAE)|die Königlich Spanische Akademie',
    'el matiz|die Nuance', 'matizar|präzisieren, relativieren', 'el malentendido|das Missverständnis', 'la convivencia|das Zusammenleben', 'el mestizaje|die Vermischung (Kulturen)',
  ]],
];

const C2: Topic[] = [
  [1, 'Literatur & Ästhetik', [
    'el/la narrador/-a omnisciente|allwissende/-r Erzähler/-in', 'el punto de vista|die Erzählperspektive', 'la trama|die Handlung', 'el desenlace abierto|das offene Ende', 'la analepsis|die Rückblende',
    'el monólogo interior|der innere Monolog', 'la verosimilitud|die Wahrscheinlichkeit (literarisch)', 'el realismo mágico|der magische Realismus', 'el verso|der Vers', 'la estrofa|die Strophe',
    'la rima asonante|der Assonanzreim', 'el soneto|das Sonett', 'el ensayo|der Essay', 'la prosa|die Prosa', 'la metáfora|die Metapher',
    'el leitmotiv|das Leitmotiv', 'el canon literario|der literarische Kanon', 'la vanguardia|die Avantgarde', 'barroco/-a|barock, überladen', 'lacónico/-a|lakonisch, wortkarg',
    'ampuloso/-a|schwülstig', 'sugerente|anregend, vielsagend', 'la ambigüedad|die Mehrdeutigkeit', 'la cosmovisión|die Weltanschauung', 'el desasosiego|die Unruhe, das Unbehagen',
  ]],
  [2, 'Debatte & Denken', [
    'la premisa|die Prämisse', 'la falacia|der Fehlschluss', 'el argumento de autoridad|das Autoritätsargument', 'la contradicción|der Widerspruch', 'rebatir|widerlegen, entkräften',
    'la réplica|die Erwiderung', 'esgrimir un argumento|ein Argument anführen', 'sostener|vertreten (These)', 'la postura|die Haltung, Position', 'el dilema ético|das ethische Dilemma',
    'la ética|die Ethik', 'la moral|die Moral', 'el libre albedrío|der freie Wille', 'el escepticismo|die Skepsis', 'el relativismo|der Relativismus',
    'la falsabilidad|die Falsifizierbarkeit', 'de manera fehaciente|nachweislich', 'irrefutable|unwiderlegbar', 'discutible|fragwürdig, strittig', 'tajante|kategorisch',
    'matizar una afirmación|eine Aussage relativieren', 'poner en tela de juicio|in Frage stellen', 'a fin de cuentas|letzten Endes', 'en aras de|um … willen', 'so pretexto de|unter dem Vorwand',
  ]],
  [3, 'Umgangssprache & Humor', [
    'currar (ugs.)|arbeiten, schuften', 'el curro (ugs.)|der Job', 'mola (ugs.)|das ist cool', 'flipar (ugs.)|ausflippen, staunen', 'la pasta (ugs.)|die Kohle (Geld)',
    'el/la colega (ugs.)|Kumpel', 'ir de culo (ugs.)|total im Stress sein', 'estar de bajón (ugs.)|down sein', 'ponerse morado/-a (ugs.)|sich vollstopfen', 'ser un rollo (ugs.)|langweilig sein',
    'cortar el rollo (ugs.)|die Stimmung verderben', 'pasarse tres pueblos (ugs.)|maßlos übertreiben', 'no pegar ojo|kein Auge zutun', 'quedarse frito/-a (ugs.)|einschlafen', 'estar como una cabra|verrückt sein',
    'ser la leche (ugs.)|unglaublich sein', 'el chiste|der Witz', 'el juego de palabras|das Wortspiel', 'la ironía|die Ironie', 'el sarcasmo|der Sarkasmus',
    'tomarse algo a broma|etwas auf die leichte Schulter nehmen', 'hacer gracia|lustig finden', 'reírse a carcajadas|lauthals lachen', 'el doble sentido|die Doppeldeutigkeit', 'la retranca|der hintersinnige Humor',
  ]],
  [4, 'Hispanidad & Varietäten', [
    'el voseo|der Voseo (vos statt tú)', 'el seseo|der Seseo (z/c wie s)', 'el yeísmo|der Yeísmo (ll = y)', 'el americanismo|der Amerikanismus', 'el porteño/la porteña|Einwohner/-in von Buenos Aires',
    'la guagua (Kanaren/Karibik)|der Bus', 'el carro (Am.)|das Auto', 'el celular (Am.)|das Handy', 'la computadora (Am.)|der Computer', 'manejar (Am.)|fahren (Auto)',
    'la plata (Am.)|das Geld', 'el departamento (Am.)|die Wohnung', 'chévere (Karibik)|toll', 'padre (Méx.)|toll', 'ahorita (Méx.)|gleich, gerade eben',
    'el/la pibe/-a (Arg.)|Junge/Mädchen', 'el lunfardo|der Lunfardo (Slang aus Buenos Aires)', 'el quechua|das Quechua', 'el náhuatl|das Nahuatl', 'el criollo|das Kreolische, der Kreole',
    'la lengua indígena|die indigene Sprache', 'el castellano|das Kastilische', 'el panhispanismo|der Panhispanismus', 'la variedad estándar|die Standardvarietät', 'el sustrato|das Substrat (Sprachwissenschaft)',
  ]],
];

export const B2_VOCAB = build('B2', 'b2k', B2);
export const C1_VOCAB = build('C1', 'c1k', C1);
export const C2_VOCAB = build('C2', 'c2k', C2);
export const ADVANCED_VOCAB: VocabItem[] = [...B2_VOCAB, ...C1_VOCAB, ...C2_VOCAB];
