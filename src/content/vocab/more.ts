import type { VocabItem } from '../../types';
import { build } from './b1';

/**
 * Wortschatz-Erweiterung B1–C2 (eigene Auswahl). Gleiche Themen/Einheiten wie b1.ts/advanced.ts,
 * aber eigene id-Präfixe – so bleiben vorhandene Lernstände (SRS) unverändert.
 */
type Topic = [unit: number, topic: string, words: string[]];

const B1: Topic[] = [
  [1, 'Bildung & Lernen', [
    'el/la alumno/-a|Schüler/-in', 'el curso escolar|das Schuljahr', 'la evaluación|die Bewertung', 'el examen final|die Abschlussprüfung', 'los apuntes|die Mitschrift',
    'tomar apuntes|mitschreiben', 'la biblioteca|die Bibliothek', 'el trabajo en grupo|die Gruppenarbeit', 'la exposición oral|das Referat', 'la fecha límite|die Abgabefrist',
    'entregar|abgeben', 'el diccionario|das Wörterbuch', 'la duda|der Zweifel, die Frage', 'resolver una duda|eine Frage klären', 'la universidad|die Universität',
    'el máster|der Master', 'el intercambio|der Austausch', 'la residencia de estudiantes|das Studentenwohnheim', 'aprender de memoria|auswendig lernen', 'la motivación|die Motivation',
  ]],
  [2, 'Geografie & Umwelt', [
    'la costa|die Küste', 'la sierra|das Gebirge', 'el valle|das Tal', 'la llanura|die Ebene', 'el desierto|die Wüste',
    'la selva|der Dschungel', 'el clima|das Klima', 'húmedo/-a|feucht', 'seco/-a|trocken', 'la temperatura|die Temperatur',
    'el paisaje|die Landschaft', 'la naturaleza|die Natur', 'el medio ambiente|die Umwelt', 'proteger|schützen', 'la basura|der Müll',
    'el contenedor|der Container, die Tonne', 'el campo|das Land, das Feld', 'el pueblo|das Dorf', 'la población|die Bevölkerung', 'el habitante|der Einwohner',
  ]],
  [3, 'Freundschaft & Beziehungen', [
    'llevarse bien/mal|sich gut/schlecht verstehen', 'la confianza|das Vertrauen', 'confiar en|vertrauen', 'enfadarse|sich ärgern', 'hacer las paces|sich versöhnen',
    'echar de menos|vermissen', 'el/la compañero/-a de piso|Mitbewohner/-in', 'la pareja|das Paar, der/die Partner/-in', 'enamorarse de|sich verlieben in', 'romper con|Schluss machen mit',
    'la boda|die Hochzeit', 'casarse con|heiraten', 'divorciarse|sich scheiden lassen', 'el apoyo|die Unterstützung', 'apoyar|unterstützen',
    'la discusión|der Streit, die Diskussion', 'discutir|streiten, diskutieren', 'el malentendido|das Missverständnis', 'fiel|treu', 'celoso/-a|eifersüchtig',
  ]],
  [4, 'Lebensphasen & Biografie', [
    'nacer|geboren werden', 'el nacimiento|die Geburt', 'la infancia|die Kindheit', 'la adolescencia|die Jugend', 'la juventud|die Jugendzeit',
    'la madurez|das reife Alter', 'la vejez|das Alter', 'jubilarse|in Rente gehen', 'la jubilación|der Ruhestand', 'crecer|aufwachsen, wachsen',
    'mudarse|umziehen', 'independizarse|selbstständig werden', 'tener hijos|Kinder bekommen', 'la etapa|die Phase, der Abschnitt', 'el recuerdo|die Erinnerung',
    'acordarse de|sich erinnern an', 'morir (o>ue)|sterben', 'la muerte|der Tod', 'el/la nieto/-a|Enkel/-in', 'la generación|die Generation',
  ]],
  [5, 'Wünsche & Pläne', [
    'el sueño|der Traum', 'cumplir un sueño|einen Traum verwirklichen', 'el objetivo|das Ziel', 'la meta|das Ziel', 'proponerse|sich vornehmen',
    'el propósito|der Vorsatz', 'ilusionarse|sich freuen (auf)', 'la ilusión|die Vorfreude, die Hoffnung', 'ahorrar|sparen', 'tener ganas de|Lust haben auf',
    'esperar que|hoffen, dass', 'ojalá|hoffentlich', 'planear|planen', 'el plan|der Plan', 'cambiar de vida|sein Leben ändern',
    'atreverse a|sich trauen', 'el reto|die Herausforderung', 'lograr|erreichen', 'el deseo|der Wunsch', 'la oportunidad|die Gelegenheit',
  ]],
  [6, 'Medien & Meinung', [
    'el periódico|die Zeitung', 'la noticia|die Nachricht', 'el titular|die Schlagzeile', 'el/la periodista|Journalist/-in', 'la entrevista|das Interview',
    'la red social|das soziale Netzwerk', 'publicar|veröffentlichen', 'compartir|teilen', 'opinar|meinen', 'la opinión|die Meinung',
    'estar de acuerdo|einverstanden sein', 'en mi opinión|meiner Meinung nach', 'creer que|glauben, dass', 'dudar que|bezweifeln, dass', 'el bulo|die Falschmeldung',
    'informarse|sich informieren', 'la fuente|die Quelle', 'el canal|der Sender, der Kanal', 'la radio|das Radio', 'el anuncio|die Werbung, die Anzeige',
  ]],
  [7, 'Gesundes Leben', [
    'la dieta equilibrada|die ausgewogene Ernährung', 'hacer ejercicio|Sport treiben', 'el sedentarismo|der Bewegungsmangel', 'el estrés|der Stress', 'relajarse|sich entspannen',
    'dormir la siesta|Mittagsschlaf halten', 'el hábito|die Gewohnheit', 'dejar de fumar|mit dem Rauchen aufhören', 'el sobrepeso|das Übergewicht', 'adelgazar|abnehmen',
    'engordar|zunehmen', 'la verdura|das Gemüse', 'la grasa|das Fett', 'el azúcar|der Zucker', 'el dolor de cabeza|die Kopfschmerzen',
    'el resfriado|die Erkältung', 'la fiebre|das Fieber', 'la farmacia|die Apotheke', 'el/la médico/-a de cabecera|Hausarzt/-ärztin', 'sentirse bien|sich wohlfühlen',
  ]],
  [8, 'Technologie', [
    'el ordenador portátil|der Laptop', 'la pantalla|der Bildschirm', 'el teclado|die Tastatur', 'el ratón|die Maus', 'descargar|herunterladen',
    'subir|hochladen', 'la contraseña|das Passwort', 'el usuario|der Benutzer', 'la aplicación|die App', 'actualizar|aktualisieren',
    'la batería|der Akku', 'cargar el móvil|das Handy laden', 'el enchufe|die Steckdose', 'la conexión|die Verbindung', 'el correo electrónico|die E-Mail',
    'el archivo|die Datei', 'guardar|speichern', 'borrar|löschen', 'la inteligencia artificial|die künstliche Intelligenz', 'el dispositivo|das Gerät',
  ]],
  [9, 'Gesellschaft & Bewertung', [
    'es justo que|es ist gerecht, dass', 'es injusto que|es ist ungerecht, dass', 'es lógico que|es ist logisch, dass', 'es una pena que|es ist schade, dass', 'es increíble que|es ist unglaublich, dass',
    'el problema|das Problem', 'la solución|die Lösung', 'la ventaja|der Vorteil', 'la desventaja|der Nachteil', 'el voluntariado|das Ehrenamt',
    'la solidaridad|die Solidarität', 'la tolerancia|die Toleranz', 'el respeto|der Respekt', 'la convivencia|das Zusammenleben', 'el barrio|das Viertel',
    'el/la vecino/-a|Nachbar/-in', 'la tradición|die Tradition', 'la costumbre|die Gewohnheit, der Brauch', 'mejorar|verbessern', 'empeorar|verschlechtern',
  ]],
];

const B2: Topic[] = [
  [1, 'Arbeit & Wirtschaft', [
    'el currículum|der Lebenslauf', 'la carta de presentación|das Anschreiben', 'la oferta de empleo|das Stellenangebot', 'el periodo de prueba|die Probezeit', 'las prácticas|das Praktikum',
    'el/la becario/-a|Praktikant/-in', 'la experiencia laboral|die Berufserfahrung', 'el/la jefe/-a|Chef/-in', 'el/la compañero/-a de trabajo|Kollege/Kollegin', 'la reunión|die Besprechung',
    'el plazo|die Frist', 'cumplir un plazo|eine Frist einhalten', 'la baja (por enfermedad)|die Krankschreibung', 'estar de baja|krankgeschrieben sein', 'la baja por maternidad|der Mutterschaftsurlaub',
    'el horario flexible|die Gleitzeit', 'las horas extra|die Überstunden', 'renunciar|kündigen (selbst)', 'la dimisión|der Rücktritt', 'el mercado laboral|der Arbeitsmarkt',
    'la tasa de desempleo|die Arbeitslosenquote', 'la crisis económica|die Wirtschaftskrise', 'la deuda|die Schuld (Geld)', 'el impuesto|die Steuer', 'la hipoteca|die Hypothek',
  ]],
  [2, 'Wissenschaft & Gesundheit', [
    'la epidemia|die Epidemie', 'la pandemia|die Pandemie', 'el virus|das Virus', 'la bacteria|das Bakterium', 'el síntoma|das Symptom',
    'padecer|leiden an', 'la alergia|die Allergie', 'el análisis de sangre|die Blutuntersuchung', 'la cirugía|die Chirurgie', 'operar|operieren',
    'la anestesia|die Narkose', 'la urgencia|die Notaufnahme', 'la camilla|die Trage', 'el/la enfermero/-a|Krankenpfleger/-schwester', 'la consulta|die Sprechstunde, die Praxis',
    'la genética|die Genetik', 'el experimento|das Experiment', 'el descubrimiento|die Entdeckung', 'el/la científico/-a|Wissenschaftler/-in', 'los resultados|die Ergebnisse',
    'la teoría|die Theorie', 'comprobar (o>ue)|überprüfen', 'el bienestar|das Wohlbefinden', 'la adicción|die Sucht', 'la ansiedad|die Angststörung, die Unruhe',
  ]],
  [3, 'Umwelt & Nachhaltigkeit', [
    'el consumo responsable|der verantwortungsvolle Konsum', 'el comercio justo|der faire Handel', 'el producto ecológico|das Bioprodukt', 'el plástico de un solo uso|das Einwegplastik', 'el vertedero|die Mülldeponie',
    'la capa de ozono|die Ozonschicht', 'el deshielo|das Abschmelzen', 'el nivel del mar|der Meeresspiegel', 'la catástrofe natural|die Naturkatastrophe', 'el huracán|der Hurrikan',
    'la ola de calor|die Hitzewelle', 'el agotamiento de recursos|die Erschöpfung der Ressourcen', 'el agua potable|das Trinkwasser', 'malgastar|verschwenden', 'el desperdicio de alimentos|die Lebensmittelverschwendung',
    'la movilidad sostenible|die nachhaltige Mobilität', 'el coche eléctrico|das Elektroauto', 'el carril bici|der Radweg', 'el transporte público|der öffentliche Verkehr', 'la concienciación|die Sensibilisierung',
    'concienciar|sensibilisieren', 'el/la activista|Aktivist/-in', 'el ecosistema|das Ökosystem', 'la reserva natural|das Naturschutzgebiet', 'el parque nacional|der Nationalpark',
  ]],
  [4, 'Politik & Gesellschaft', [
    'el partido político|die Partei', 'la campaña electoral|der Wahlkampf', 'el/la candidato/-a|Kandidat/-in', 'la mayoría absoluta|die absolute Mehrheit', 'la coalición|die Koalition',
    'el/la presidente/-a|Präsident/-in', 'el/la ministro/-a|Minister/-in', 'el ayuntamiento|das Rathaus, die Stadtverwaltung', 'el/la alcalde/-esa|Bürgermeister/-in', 'la democracia|die Demokratie',
    'la dictadura|die Diktatur', 'la libertad de expresión|die Meinungsfreiheit', 'los derechos humanos|die Menschenrechte', 'la discriminación|die Diskriminierung', 'el racismo|der Rassismus',
    'el machismo|der Sexismus, Machismo', 'el feminismo|der Feminismus', 'la brecha salarial|die Lohnlücke', 'el/la refugiado/-a|Geflüchtete/-r', 'el asilo|das Asyl',
    'la frontera|die Grenze', 'el envejecimiento de la población|die Überalterung', 'la natalidad|die Geburtenrate', 'el estado del bienestar|der Sozialstaat', 'la pensión|die Rente',
  ]],
  [5, 'Kultur & Kunst', [
    'el/la pintor/-a|Maler/-in', 'el retrato|das Porträt', 'el paisaje (cuadro)|das Landschaftsbild', 'la obra maestra|das Meisterwerk', 'la vanguardia|die Avantgarde',
    'el surrealismo|der Surrealismus', 'el/la escritor/-a|Schriftsteller/-in', 'el/la poeta|Dichter/-in', 'el poema|das Gedicht', 'el verso|der Vers',
    'el relato|die Erzählung', 'el personaje|die Figur', 'la trama|die Handlung', 'el/la director/-a de cine|Regisseur/-in', 'el guion|das Drehbuch',
    'la banda sonora|der Soundtrack', 'el reparto|die Besetzung', 'la taquilla|die Kinokasse', 'el éxito de taquilla|der Kassenschlager', 'la orquesta|das Orchester',
    'la gira|die Tournee', 'el escenario|die Bühne', 'aplaudir|klatschen', 'el público|das Publikum', 'conmovedor/-a|bewegend',
  ]],
  [6, 'Medien & Kommunikation', [
    'la prensa|die Presse', 'la prensa sensacionalista|die Boulevardpresse', 'el artículo de opinión|der Meinungsartikel', 'la columna|die Kolumne', 'el/la redactor/-a|Redakteur/-in',
    'la portada|die Titelseite', 'la rueda de prensa|die Pressekonferenz', 'el comunicado|die Mitteilung', 'la exclusiva|die Exklusivmeldung', 'difundir|verbreiten',
    'la desinformación|die Desinformation', 'contrastar la información|Informationen überprüfen', 'el/la influencer|Influencer/-in', 'el/la seguidor/-a|Follower/-in', 'viral|viral',
    'hacerse viral|viral gehen', 'el algoritmo|der Algorithmus', 'la privacidad|die Privatsphäre', 'los datos personales|die persönlichen Daten', 'la publicidad|die Werbung',
    'el pódcast|der Podcast', 'la audiencia|die Einschaltquote, das Publikum', 'retransmitir en directo|live übertragen', 'la censura|die Zensur', 'el/la corresponsal|Korrespondent/-in',
  ]],
];

const C1: Topic[] = [
  [1, 'Recht & Verwaltung', [
    'el trámite|der Behördengang', 'la solicitud|der Antrag', 'presentar una solicitud|einen Antrag stellen', 'el plazo de presentación|die Einreichungsfrist', 'el formulario|das Formular',
    'cumplimentar|ausfüllen (amtlich)', 'el/la funcionario/-a|Beamter/Beamtin', 'la ventanilla|der Schalter', 'el certificado|die Bescheinigung', 'la notificación|der Bescheid',
    'el recurso|der Widerspruch, das Rechtsmittel', 'interponer un recurso|Widerspruch einlegen', 'la demanda|die Klage', 'demandar|verklagen', 'el/la abogado/-a|Anwalt/Anwältin',
    'el juicio|der Prozess', 'el/la juez/-a|Richter/-in', 'la sentencia|das Urteil', 'el delito|die Straftat', 'la multa|das Bußgeld',
    'el contrato de arrendamiento|der Mietvertrag', 'la cláusula|die Klausel', 'vigente|gültig, geltend', 'derogar|aufheben (Gesetz)', 'en virtud de|kraft, aufgrund',
  ]],
  [2, 'Psychologie & Verhalten', [
    'la autoestima|das Selbstwertgefühl', 'la empatía|die Empathie', 'el sesgo|die Verzerrung, der Bias', 'el prejuicio|das Vorurteil', 'la frustración|die Frustration',
    'la resiliencia|die Resilienz', 'el agotamiento|die Erschöpfung', 'el síndrome de estar quemado|das Burn-out', 'la terapia|die Therapie', 'el/la psicólogo/-a|Psychologe/Psychologin',
    'reprimir|unterdrücken', 'desahogarse|sich Luft machen', 'la culpa|die Schuld', 'el remordimiento|die Reue, Gewissensbisse', 'la vergüenza|die Scham, Peinlichkeit',
    'avergonzarse|sich schämen', 'la timidez|die Schüchternheit', 'la impulsividad|die Impulsivität', 'el comportamiento|das Verhalten', 'la conducta|das Verhalten (formell)',
    'la motivación intrínseca|die intrinsische Motivation', 'el apego|die Bindung', 'la percepción|die Wahrnehmung', 'el inconsciente|das Unbewusste', 'la manía|die Marotte',
  ]],
  [3, 'Wissenschaft & Forschung', [
    'el método científico|die wissenschaftliche Methode', 'el marco teórico|der theoretische Rahmen', 'el estado de la cuestión|der Forschungsstand', 'la muestra representativa|die repräsentative Stichprobe', 'la variable|die Variable',
    'el sesgo de confirmación|der Bestätigungsfehler', 'la revisión por pares|das Peer-Review', 'la revista científica|die Fachzeitschrift', 'la tesis doctoral|die Doktorarbeit', 'el/la doctorando/-a|Doktorand/-in',
    'la beca de investigación|das Forschungsstipendium', 'la financiación|die Finanzierung', 'el ensayo|der Versuch, der Essay', 'replicar un estudio|eine Studie wiederholen', 'refutar|widerlegen',
    'corroborar|bestätigen', 'inferir (e>ie)|schließen, ableiten', 'la conclusión|die Schlussfolgerung', 'la evidencia|der Nachweis, die Evidenz', 'significativo/-a|signifikant',
    'el hallazgo relevante|der wichtige Befund', 'la patente|das Patent', 'la divulgación científica|die Wissenschaftskommunikation', 'interdisciplinar|interdisziplinär', 'empírico/-a|empirisch',
  ]],
  [4, 'Wirtschaft & Globalisierung', [
    'la deslocalización|die Produktionsverlagerung', 'la cadena de suministro|die Lieferkette', 'la multinacional|der multinationale Konzern', 'el libre comercio|der Freihandel', 'el arancel|der Zoll',
    'la exportación|der Export', 'la importación|der Import', 'el producto interior bruto (PIB)|das Bruttoinlandsprodukt (BIP)', 'la inflación|die Inflation', 'la recesión|die Rezession',
    'el crecimiento económico|das Wirtschaftswachstum', 'la desigualdad de ingresos|die Einkommensungleichheit', 'la precariedad|die prekäre Lage', 'la economía sumergida|die Schattenwirtschaft', 'el paraíso fiscal|die Steueroase',
    'la evasión fiscal|die Steuerhinterziehung', 'el/la consumidor/-a|Verbraucher/-in', 'la oferta y la demanda|Angebot und Nachfrage', 'la bolsa|die Börse', 'la acción|die Aktie',
    'el/la accionista|Aktionär/-in', 'la fusión|die Fusion', 'la quiebra|der Bankrott', 'la materia prima|der Rohstoff', 'el comercio electrónico|der Onlinehandel',
  ]],
  [5, 'Sprache & Identität', [
    'la lengua materna|die Muttersprache', 'el bilingüismo|die Zweisprachigkeit', 'la lengua cooficial|die kooffizielle Sprache', 'el dialecto|der Dialekt', 'el acento|der Akzent',
    'el préstamo lingüístico|das Lehnwort', 'el anglicismo|der Anglizismus', 'el neologismo|der Neologismus', 'la jerga|der Jargon, Slang', 'el registro|das Register',
    'la identidad cultural|die kulturelle Identität', 'el sentido de pertenencia|das Zugehörigkeitsgefühl', 'la diáspora|die Diaspora', 'el estereotipo|das Stereotyp', 'la minoría|die Minderheit',
    'el multiculturalismo|der Multikulturalismus', 'la asimilación|die Assimilation', 'el arraigo|die Verwurzelung', 'el desarraigo|die Entwurzelung', 'la lengua minoritaria|die Minderheitensprache',
    'la Real Academia Española (RAE)|die Königliche Spanische Akademie', 'la norma|die Norm', 'el uso|der Gebrauch', 'el lenguaje inclusivo|die gendergerechte Sprache', 'la variedad|die Varietät',
  ]],
];

const C2: Topic[] = [
  [1, 'Literatur & Ästhetik', [
    'la metáfora|die Metapher', 'la metonimia|die Metonymie', 'la hipérbole|die Übertreibung', 'el oxímoron|das Oxymoron', 'la aliteración|die Alliteration',
    'el narrador omnisciente|der allwissende Erzähler', 'el monólogo interior|der innere Monolog', 'el flujo de conciencia|der Bewusstseinsstrom', 'la analepsis|die Rückblende', 'la prolepsis|die Vorausdeutung',
    'el realismo mágico|der magische Realismus', 'el esperpento|das Groteske (Valle-Inclán)', 'la picaresca|der Schelmenroman', 'el soneto|das Sonett', 'la rima asonante|die Assonanz (Reim)',
    'el canon literario|der literarische Kanon', 'la verosimilitud|die Wahrscheinlichkeit, Glaubwürdigkeit', 'el desenlace abierto|das offene Ende', 'la intertextualidad|die Intertextualität', 'el tono|der Ton',
    'lo sublime|das Erhabene', 'lo grotesco|das Groteske', 'la estética|die Ästhetik', 'el leitmotiv|das Leitmotiv', 'la prosa poética|die poetische Prosa',
    'el ensayo literario|der literarische Essay', 'la crónica|die Chronik, Reportage',
  ]],
  [2, 'Debatte & Denken', [
    'la falacia|der Fehlschluss', 'el argumento ad hominem|das Ad-hominem-Argument', 'la premisa|die Prämisse', 'deducir|ableiten, folgern', 'el razonamiento|die Argumentation, das Denken',
    'la contradicción|der Widerspruch', 'la paradoja|das Paradox', 'el dilema|das Dilemma', 'la ética|die Ethik', 'el relativismo|der Relativismus',
    'el escepticismo|die Skepsis', 'cuestionar|infrage stellen', 'matizar|differenzieren, präzisieren', 'el matiz|die Nuance', 'rebatir|widerlegen, entkräften',
    'la réplica|die Erwiderung', 'la tesis|die These', 'la antítesis|die Antithese', 'la síntesis|die Synthese', 'el sofisma|der Trugschluss',
    'ponderar|abwägen', 'sopesar|abwägen', 'zanjar un debate|eine Debatte beenden', 'el quid de la cuestión|der springende Punkt', 'a todas luces|offensichtlich',
    'de ahí que (+ Subj.)|daher', 'no en vano|nicht umsonst',
  ]],
  [3, 'Umgangssprache & Humor', [
    'estar hasta las narices|die Nase voll haben', 'meter la pata|ins Fettnäpfchen treten', 'ser pan comido|ein Kinderspiel sein', 'tirar la toalla|das Handtuch werfen', 'estar en las nubes|geistesabwesend sein',
    'no tener pelos en la lengua|kein Blatt vor den Mund nehmen', 'dar gato por liebre|jemanden übers Ohr hauen', 'ponerse las pilas|sich ranhalten', 'ir al grano|auf den Punkt kommen', 'quedarse de piedra|wie versteinert sein',
    'costar un ojo de la cara|ein Vermögen kosten', 'echar una mano|helfen', 'estar como una cabra|verrückt sein', 'tener mala leche|schlechte Laune / fiese Art haben', 'ser un rollo|langweilig sein',
    'flipar|ausflippen, staunen', 'currar|arbeiten (ugs.)', 'el curro|die Arbeit (ugs.)', 'la pasta|die Kohle (Geld, ugs.)', 'molar|toll sein (ugs.)',
    'guay|cool', 'el/la pringado/-a|Trottel, Depp', 'el chiste verde|der schlüpfrige Witz', 'el humor negro|der schwarze Humor', 'la coña|der Scherz (ugs.)',
    'estar de coña|Spaß machen (ugs.)', 'partirse de risa|sich kaputtlachen',
  ]],
  [4, 'Hispanidad & Varietäten', [
    'el voseo|der Voseo', 'el seseo|der Seseo', 'el ceceo|der Ceceo', 'el yeísmo|der Yeísmo', 'el rioplatense|das Río-de-la-Plata-Spanisch',
    'el andaluz|das Andalusische', 'el canario|das Kanarische Spanisch', 'el caribeño|das karibische Spanisch', 'el spanglish|das Spanglish', 'el lunfardo|der Lunfardo (Argot)',
    'la papa (Am.)|die Kartoffel', 'el carro (Am.)|das Auto', 'el celular (Am.)|das Handy', 'la computadora (Am.)|der Computer', 'manejar (Am.)|Auto fahren',
    'la plata (Am.)|das Geld', 'chévere (Car.)|toll', 'bacán (Chile, Perú)|toll', 'ahorita (Méx.)|gleich, jetzt gleich', 'el boleto (Am.)|die Fahrkarte',
    'la cuadra (Am.)|der Häuserblock', 'el departamento (Am.)|die Wohnung', 'pararse (Am.)|aufstehen', 'la hispanidad|die Hispanität', 'el mestizaje|die Vermischung (Kulturen)',
    'la lengua indígena|die indigene Sprache', 'el quechua|das Quechua',
  ]],
];


/** Zweite Runde: neue Themenfelder je Niveau */
const B1b: Topic[] = [
  [2, 'Reisen & Verkehr', [
    'el billete de ida y vuelta|die Hin- und Rückfahrkarte', 'el andén|der Bahnsteig', 'la vía|das Gleis', 'el retraso|die Verspätung', 'perder el tren|den Zug verpassen',
    'el transbordo|das Umsteigen', 'hacer transbordo|umsteigen', 'el atasco|der Stau', 'la gasolinera|die Tankstelle', 'el peaje|die Maut',
    'la autopista|die Autobahn', 'el aparcamiento|der Parkplatz', 'aparcar|parken', 'el carné de conducir|der Führerschein', 'la tarjeta de embarque|die Bordkarte',
    'facturar la maleta|den Koffer aufgeben', 'el equipaje de mano|das Handgepäck', 'la escala|die Zwischenlandung', 'el alojamiento|die Unterkunft', 'el albergue|die Herberge',
  ]],
  [3, 'Wohnen & Haushalt', [
    'el alquiler|die Miete', 'alquilar|mieten, vermieten', 'el/la casero/-a|Vermieter/-in', 'la fianza|die Kaution', 'los gastos de comunidad|die Nebenkosten (Hausgemeinschaft)',
    'amueblado/-a|möbliert', 'la reforma|die Renovierung', 'la mudanza|der Umzug', 'la calefacción|die Heizung', 'el aire acondicionado|die Klimaanlage',
    'fregar los platos|abspülen', 'poner la lavadora|die Waschmaschine anstellen', 'tender la ropa|Wäsche aufhängen', 'planchar|bügeln', 'barrer|fegen',
    'pasar la aspiradora|staubsaugen', 'las tareas domésticas|die Hausarbeit', 'el electrodoméstico|das Haushaltsgerät', 'el trastero|der Abstellraum', 'el ascensor|der Aufzug',
  ]],
  [4, 'Arbeit & Beruf', [
    'buscar trabajo|Arbeit suchen', 'el puesto|die Stelle', 'el horario de trabajo|die Arbeitszeiten', 'el sueldo|das Gehalt', 'cobrar|verdienen, kassieren',
    'la empresa|die Firma', 'la oficina|das Büro', 'el/la cliente/-a|Kunde/Kundin', 'atender|bedienen, betreuen', 'el turno|die Schicht',
    'trabajar a tiempo parcial|Teilzeit arbeiten', 'trabajar a jornada completa|Vollzeit arbeiten', 'las vacaciones pagadas|der bezahlte Urlaub', 'el/la trabajador/-a|Arbeitnehmer/-in', 'contratar|einstellen',
    'el anuncio de trabajo|die Stellenanzeige', 'la experiencia|die Erfahrung', 'el requisito|die Voraussetzung', 'la responsabilidad|die Verantwortung', 'el reto profesional|die berufliche Herausforderung',
  ]],
  [7, 'Gefühle & Stimmungen', [
    'alegrarse de|sich freuen über', 'preocuparse por|sich Sorgen machen um', 'tener miedo de|Angst haben vor', 'estar harto/-a de|es satthaben', 'aburrirse|sich langweilen',
    'emocionarse|gerührt sein', 'agobiarse|sich gestresst fühlen', 'estar de buen humor|gute Laune haben', 'estar de mal humor|schlechte Laune haben', 'la tristeza|die Traurigkeit',
    'la alegría|die Freude', 'el enfado|der Ärger', 'la sorpresa|die Überraschung', 'la decepción|die Enttäuschung', 'decepcionar|enttäuschen',
    'orgulloso/-a|stolz', 'nervioso/-a|nervös', 'tranquilo/-a|ruhig', 'agradecido/-a|dankbar', 'molestar|stören',
  ]],
];

const B2b: Topic[] = [
  [1, 'Charakter & Verhalten', [
    'ambicioso/-a|ehrgeizig', 'perfeccionista|perfektionistisch', 'despistado/-a|zerstreut', 'testarudo/-a|stur', 'comprensivo/-a|verständnisvoll',
    'exigente|anspruchsvoll', 'tacaño/-a|geizig', 'generoso/-a|großzügig', 'maleducado/-a|unhöflich', 'sensato/-a|vernünftig',
    'ingenuo/-a|naiv', 'astuto/-a|schlau, gerissen', 'creído/-a|eingebildet', 'humilde|bescheiden', 'cotilla|klatschsüchtig',
    'quejarse|sich beschweren', 'presumir|angeben', 'mentir (e>ie)|lügen', 'disculparse|sich entschuldigen', 'cumplir su palabra|sein Wort halten',
  ]],
  [4, 'Stadt & Wohnen', [
    'la gentrificación|die Gentrifizierung', 'el centro histórico|die Altstadt', 'la periferia|der Stadtrand', 'el piso turístico|die Ferienwohnung', 'el desahucio|die Zwangsräumung',
    'el precio de la vivienda|der Wohnungspreis', 'la burbuja inmobiliaria|die Immobilienblase', 'la inmobiliaria|das Immobilienbüro', 'el/la inquilino/-a|Mieter/-in', 'la zona peatonal|die Fußgängerzone',
    'el ruido|der Lärm', 'la contaminación acústica|die Lärmbelästigung', 'la zona verde|die Grünfläche', 'el barrio obrero|das Arbeiterviertel', 'el urbanismo|die Stadtplanung',
    'la vivienda asequible|der bezahlbare Wohnraum', 'compartir piso|in einer WG wohnen', 'el éxodo rural|die Landflucht', 'la España vaciada|das entvölkerte Spanien', 'la infraestructura|die Infrastruktur',
  ]],
  [5, 'Reisen & Tourismus', [
    'el turismo de masas|der Massentourismus', 'el turismo rural|der Landtourismus', 'el destino|das Reiseziel', 'el/la viajero/-a|Reisende/-r', 'la temporada alta|die Hochsaison',
    'la temporada baja|die Nebensaison', 'el todo incluido|das All-inclusive', 'la escapada|der Kurztrip', 'hacer turismo|Sehenswürdigkeiten besichtigen', 'el lugar de interés|die Sehenswürdigkeit',
    'la ruta|die Route', 'el/la mochilero/-a|Rucksacktourist/-in', 'el choque cultural|der Kulturschock', 'adaptarse|sich anpassen', 'la reclamación|die Reklamation',
    'el reembolso|die Rückerstattung', 'cancelar|stornieren', 'la reserva|die Reservierung', 'el seguro de viaje|die Reiseversicherung', 'el/la guía turístico/-a|Reiseführer/-in',
  ]],
  [6, 'Verben & Wendungen B2', [
    'llevar a cabo|durchführen', 'tener en cuenta|berücksichtigen', 'poner en marcha|in Gang setzen', 'dar por hecho|als selbstverständlich ansehen', 'hacer frente a|sich stellen, bewältigen',
    'sacar provecho de|Nutzen ziehen aus', 'tomar medidas|Maßnahmen ergreifen', 'dar a conocer|bekannt geben', 'poner de manifiesto|deutlich machen', 'echar la culpa a|die Schuld geben',
    'darse cuenta de|merken', 'hacer hincapié en|betonen', 'llevar la contraria|widersprechen (aus Prinzip)', 'tener lugar|stattfinden', 'cobrar importancia|an Bedeutung gewinnen',
    'salir adelante|durchkommen, es schaffen', 'quedarse en blanco|ein Blackout haben', 'estar a punto de|kurz davor sein', 'a raíz de|infolge', 'a la larga|auf lange Sicht',
  ]],
];

const C1b: Topic[] = [
  [1, 'Verben (gehoben)', [
    'abordar|angehen, behandeln', 'acarrear|mit sich bringen', 'agilizar|beschleunigen', 'atenuar|abschwächen', 'conllevar|mit sich bringen',
    'desempeñar|ausüben, spielen (Rolle)', 'desencadenar|auslösen', 'erradicar|ausrotten', 'fomentar|fördern', 'garantizar|garantieren',
    'impulsar|vorantreiben', 'mermar|schmälern', 'paliar|lindern', 'plantear|aufwerfen, darlegen', 'propiciar|begünstigen',
    'recabar|einholen (Daten)', 'subsanar|beheben', 'suscitar|hervorrufen', 'vulnerar|verletzen (Recht)', 'esgrimir|ins Feld führen (Argument)',
  ]],
  [2, 'Gefühle & Nuancen', [
    'la añoranza|die Sehnsucht', 'la nostalgia|die Nostalgie', 'el desasosiego|die Unruhe', 'la congoja|der Kummer', 'el rencor|der Groll',
    'la envidia|der Neid', 'el desdén|die Verachtung', 'la ternura|die Zärtlichkeit', 'el entusiasmo|die Begeisterung', 'la desazón|das Unbehagen',
    'abrumado/-a|überwältigt', 'desconcertado/-a|verwirrt', 'resignado/-a|resigniert', 'indignado/-a|empört', 'conmovido/-a|gerührt',
    'aliviado/-a|erleichtert', 'reacio/-a|abgeneigt', 'ilusionado/-a|voller Vorfreude', 'apático/-a|teilnahmslos', 'eufórico/-a|euphorisch',
  ]],
  [5, 'Adjektive & Adverbien', [
    'imprescindible|unverzichtbar', 'ineludible|unumgänglich', 'pertinente|zutreffend, angebracht', 'exhaustivo/-a|erschöpfend, gründlich', 'escueto/-a|knapp, kurz gefasst',
    'ambiguo/-a|mehrdeutig', 'contundente|überzeugend, schlagend', 'controvertido/-a|umstritten', 'efímero/-a|vergänglich', 'incipiente|beginnend',
    'paulatino/-a|allmählich', 'paulatinamente|allmählich', 'sumamente|äußerst', 'cabalmente|vollkommen, genau', 'a grandes rasgos|in groben Zügen',
    'a ciencia cierta|mit Sicherheit', 'de antemano|im Voraus', 'en aras de|zugunsten', 'con creces|bei Weitem', 'a duras penas|mit Mühe und Not',
  ]],
];

const C2b: Topic[] = [
  [2, 'Gehobener Ausdruck', [
    'soslayar|umgehen', 'dilucidar|aufklären', 'sucinto/-a|bündig', 'prolijo/-a|weitschweifig', 'inefable|unbeschreiblich',
    'acérrimo/-a|erbittert, eingefleischt', 'denostar|schmähen', 'ensalzar|preisen', 'menoscabar|beeinträchtigen', 'obviar|übergehen, vermeiden',
    'perentorio/-a|dringend, zwingend', 'subrepticio/-a|heimlich', 'baladí|belanglos', 'pergeñar|aushecken', 'enjundia|Gehalt, Substanz',
    'avezado/-a|erfahren, versiert', 'denodado/-a|unerschrocken', 'zafarse de|sich drücken vor', 'escamotear|verschleiern, unterschlagen', 'parco/-a en palabras|wortkarg',
  ]],
  [3, 'Redewendungen', [
    'buscarle tres pies al gato|Haarspalterei betreiben', 'hacer de tripas corazón|sich überwinden', 'a buenas horas, mangas verdes|zu spät, um noch zu helfen', 'no dar pie con bola|nichts richtig machen', 'irse por los cerros de Úbeda|vom Thema abschweifen',
    'llover sobre mojado|auch das noch', 'tener la sartén por el mango|das Heft in der Hand haben', 'ser harina de otro costal|etwas ganz anderes sein', 'estar entre la espada y la pared|in der Zwickmühle stecken', 'echar leña al fuego|Öl ins Feuer gießen',
    'a otro perro con ese hueso|das kannst du jemand anderem erzählen', 'importar un pimiento|völlig egal sein', 'dar en el clavo|den Nagel auf den Kopf treffen', 'tirar la casa por la ventana|das Geld zum Fenster hinauswerfen', 'por si las moscas|für alle Fälle',
    'salirse con la suya|seinen Kopf durchsetzen', 'hablar por los codos|wie ein Wasserfall reden', 'ponerse morado/-a|sich vollstopfen', 'pasarlas canutas|eine harte Zeit durchmachen', 'no tener ni pies ni cabeza|weder Hand noch Fuß haben',
  ]],
  [4, 'Geschichte & Gesellschaft', [
    'la Reconquista|die Reconquista', 'la colonización|die Kolonisierung', 'el virreinato|das Vizekönigreich', 'la independencia|die Unabhängigkeit', 'la Guerra Civil|der Spanische Bürgerkrieg',
    'el franquismo|die Franco-Zeit', 'la Transición|der Übergang zur Demokratie', 'la memoria histórica|die Erinnerungskultur', 'el exilio|das Exil', 'la represión|die Unterdrückung',
    'el caudillo|der Anführer (Diktator)', 'la Constitución de 1978|die Verfassung von 1978', 'la monarquía parlamentaria|die parlamentarische Monarchie', 'la autonomía|die Autonome Gemeinschaft, Autonomie', 'el nacionalismo|der Nationalismus',
    'el independentismo|die Unabhängigkeitsbewegung', 'la dictadura militar|die Militärdiktatur', 'los desaparecidos|die Verschwundenen', 'la reconciliación|die Versöhnung', 'el legado|das Erbe',
  ]],
];

export const MORE_VOCAB: VocabItem[] = [
  ...build('B1', 'b1x', B1),
  ...build('B2', 'b2x', B2),
  ...build('C1', 'c1x', C1),
  ...build('C2', 'c2x', C2),
  ...build('B1', 'b1y', B1b),
  ...build('B2', 'b2y', B2b),
  ...build('C1', 'c1y', C1b),
  ...build('C2', 'c2y', C2b),
];
