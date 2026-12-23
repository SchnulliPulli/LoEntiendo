import type { ReadingText } from '../../types';
import { MORE_READINGS } from './more';
import { parseTexts } from './parse';
import a1 from './texte/a1';
import a2 from './texte/a2';
import b1 from './texte/b1';
import b2 from './texte/b2';
import c1 from './texte/c1';
import c2 from './texte/c2';

const BASE_READINGS: ReadingText[] = [
  {
    id: 'r-a1-carta', level: 'A1', title: 'Una carta a mi amiga alemana',
    paragraphs: [
      'Querida Lena: Me llamo Pablo y tengo veintidós años. Soy de Zaragoza, pero ahora vivo en Granada, en un piso con dos compañeros. Estudio Historia en la universidad y por las tardes trabajo en una librería.',
      'Mi ciudad es pequeña y muy bonita. Hay una catedral grande y muchos bares en el centro. Los fines de semana voy a la montaña con mis amigos o veo películas en casa. Me gusta mucho la música, pero no me gusta cocinar. ¿Y tú? ¿Cómo es tu ciudad? Un abrazo, Pablo.',
    ],
    glossary: { piso: 'Wohnung', librería: 'Buchladen', compañeros: 'Mitbewohner / Kollegen', catedral: 'Kathedrale', montaña: 'Berg' },
    questions: [
      { id: 'rq-a1-1', type: 'choice', prompt: '¿Dónde vive Pablo ahora?', options: ['En Zaragoza', 'En Granada', 'En una librería', 'En la montaña'], answer: 1 },
      { id: 'rq-a1-2', type: 'choice', prompt: '¿Qué hace Pablo por las tardes?', options: ['Estudia en la universidad', 'Cocina', 'Trabaja en una librería', 'Va a la catedral'], answer: 2 },
      { id: 'rq-a1-3', type: 'choice', prompt: '¿Qué no le gusta a Pablo?', options: ['La música', 'Cocinar', 'Las películas', 'La montaña'], answer: 1 },
      { id: 'rq-a1-4', type: 'choice', prompt: 'Richtig oder falsch? „Pablo vive solo.“', options: ['Richtig', 'Falsch – er wohnt mit zwei Mitbewohnern'], answer: 1 },
    ],
  },
  {
    id: 'r-a1-dia', level: 'A1', title: 'Un día normal de Marta',
    paragraphs: [
      'Marta se levanta a las siete y media. Desayuna un café con leche y una tostada en un bar cerca de su casa. Trabaja en una oficina de nueve a cinco. A las dos come con sus compañeros.',
      'Por la tarde va al gimnasio dos veces por semana. Hoy ha hecho la compra en el supermercado y ha cocinado una tortilla de patatas. Esta noche cena con su novio. Se acuesta tarde, a las doce.',
    ],
    glossary: { tostada: 'Toast', tortilla: 'Omelett', gimnasio: 'Fitnessstudio' },
    questions: [
      { id: 'rq-a1-5', type: 'choice', prompt: '¿A qué hora se levanta Marta?', options: ['A las siete', 'A las siete y media', 'A las nueve', 'A las doce'], answer: 1 },
      { id: 'rq-a1-6', type: 'choice', prompt: '¿Con quién come Marta?', options: ['Con su novio', 'Con su familia', 'Con sus compañeros', 'Sola'], answer: 2 },
      { id: 'rq-a1-7', type: 'choice', prompt: '¿Qué ha hecho hoy?', options: ['Ha ido al gimnasio', 'Ha hecho la compra y ha cocinado', 'Ha viajado a Madrid', 'Ha cenado en un restaurante'], answer: 1 },
    ],
  },
  {
    id: 'r-a2-mercado', level: 'A2', title: 'Un día en el mercado',
    paragraphs: [
      'Todos los sábados Marta va al mercado de su barrio. Allí compra frutas, verduras y pescado fresco.',
      'Le gusta hablar con los vendedores porque son muy simpáticos. Hoy ha comprado un kilo de tomates y dos melones.',
    ],
    glossary: { vendedores: 'Verkäufer', pescado: 'Fisch (als Speise)', barrio: 'Stadtviertel' },
    questions: [
      { id: 'rq-a2-1', type: 'choice', prompt: '¿Cuándo va Marta al mercado?', options: ['Todos los domingos', 'Todos los sábados', 'Cada día', 'Una vez al mes'], answer: 1 },
      { id: 'rq-a2-2', type: 'choice', prompt: '¿Por qué le gusta hablar con los vendedores?', options: ['Son baratos', 'Son simpáticos', 'Son rápidos', 'Son sus amigos'], answer: 1 },
    ],
  },
  {
    id: 'r-b2-teletrabajo', level: 'B2', title: 'El auge del teletrabajo',
    paragraphs: [
      'Desde la pandemia, el teletrabajo ha dejado de ser una excepción para convertirse en una opción habitual en numerosos sectores. Si bien muchos empleados valoran la flexibilidad, otros advierten de que la frontera entre la vida profesional y la personal se difumina.',
      'Los expertos recomiendan que las empresas establezcan normas claras de desconexión digital, de modo que el descanso no se vea comprometido. Asimismo, subrayan la importancia de fomentar la comunicación entre compañeros, ya que el aislamiento puede afectar al rendimiento.',
    ],
    glossary: { difuminarse: 'verschwimmen', desconexión: 'Abschalten/Nichterreichbarkeit', rendimiento: 'Leistung' },
    questions: [
      { id: 'rq-b2-1', type: 'choice', prompt: '¿Qué advierten algunos empleados?', options: ['Que el teletrabajo es caro', 'Que se borra el límite entre trabajo y vida personal', 'Que no hay tecnología', 'Que cobran menos'], answer: 1 },
      { id: 'rq-b2-2', type: 'choice', prompt: 'Welche Funktion hat „asimismo“ im 2. Absatz?', options: ['Gegensatz', 'Ergänzung (außerdem)', 'Folge', 'Bedingung'], answer: 1 },
    ],
  },
  {
    id: 'r-a2-biografia', level: 'A2', title: 'La vida de Lucía',
    paragraphs: [
      'Lucía nació en 1994 en Valencia. De pequeña vivía con sus padres y su abuela en un piso cerca del mar, y todos los veranos pasaba unas semanas en el pueblo de su abuelo. Siempre le gustaban los idiomas.',
      'En 2012 empezó la universidad y estudió Traducción durante cuatro años. En el tercer curso consiguió una beca y se fue a Alemania. Allí conoció a Jonas, que le enseñó a cocinar y a montar en bici. Un año más tarde volvió a España, pero no se olvidó de Alemania.',
      'Hoy trabaja en una editorial en Madrid y lleva tres años viviendo en el mismo barrio. Hace dos meses compró un piso pequeño y luminoso. Todavía no tiene muebles, pero está muy contenta.',
    ],
    glossary: { beca: 'Stipendium', editorial: 'Verlag', luminoso: 'hell', muebles: 'Möbel', conseguir: 'erreichen, bekommen' },
    questions: [
      { id: 'rq-a2k-1', type: 'choice', prompt: '¿Dónde nació Lucía?', options: ['En Madrid', 'En Valencia', 'En Alemania', 'En un pueblo'], answer: 1 },
      { id: 'rq-a2k-2', type: 'choice', prompt: '¿Cuánto tiempo estudió en la universidad?', options: ['Dos años', 'Tres años', 'Cuatro años', 'Un año'], answer: 2 },
      { id: 'rq-a2k-3', type: 'choice', prompt: '¿Qué consiguió en el tercer curso?', options: ['Un piso', 'Una beca', 'Un trabajo', 'Un viaje a Madrid'], answer: 1 },
      { id: 'rq-a2k-4', type: 'choice', prompt: '¿Qué hizo hace dos meses?', options: ['Se mudó a Alemania', 'Empezó la universidad', 'Compró un piso', 'Conoció a Jonas'], answer: 2 },
      { id: 'rq-a2k-5', type: 'choice', prompt: 'Warum steht „vivía“ (Absatz 1) im Imperfecto?', options: ['Es war ein einmaliges Ereignis.', 'Es beschreibt eine Gewohnheit / einen Zustand in der Kindheit.', 'Es ist die Zukunft.', 'Es ist eine Anweisung.'], answer: 1 },
    ],
  },
  {
    id: 'r-a2-antes', level: 'A2', title: 'Antes y ahora',
    paragraphs: [
      'Mi abuelo cuenta que, cuando era joven, la vida era muy diferente. No había televisión en las casas y la gente salía a la plaza por las noches para hablar. Los niños jugaban en la calle hasta que oscurecía y las madres cocinaban todos los días porque no existían los platos preparados.',
      'Un día, hace muchos años, él tuvo un accidente en bici cuando volvía del trabajo. Estuvo una semana en el hospital y, mientras descansaba, conoció a mi abuela, que trabajaba allí como enfermera. Se casaron dos años después.',
      'Hoy mi abuelo dice que no echa de menos todo de aquella época, pero que la gente tenía más tiempo para charlar.',
    ],
    glossary: { oscurecer: 'dunkel werden', enfermera: 'Krankenschwester', 'echar de menos': 'vermissen', charlar: 'plaudern', existían: 'gab es (existir)' },
    questions: [
      { id: 'rq-a2k-6', type: 'choice', prompt: '¿Qué hacía la gente por las noches antes?', options: ['Veía la tele', 'Salía a la plaza a hablar', 'Trabajaba', 'Viajaba'], answer: 1 },
      { id: 'rq-a2k-7', type: 'choice', prompt: '¿Cuánto tiempo estuvo el abuelo en el hospital?', options: ['Un día', 'Una semana', 'Un mes', 'Dos años'], answer: 1 },
      { id: 'rq-a2k-8', type: 'choice', prompt: '¿Dónde conoció a su futura esposa?', options: ['En la plaza', 'En una fiesta', 'En el hospital', 'En el trabajo de ella en una tienda'], answer: 2 },
      { id: 'rq-a2k-9', type: 'choice', prompt: 'Welche Zeit steht für das Ereignis „tuvo un accidente“?', options: ['Imperfecto', 'Indefinido', 'Perfecto', 'Futur'], answer: 1 },
    ],
  },
  {
    id: 'r-b1-futuro', level: 'B1', title: '¿Cómo viviremos dentro de treinta años?',
    paragraphs: [
      'Nadie sabe con seguridad cómo será el mundo en 2050, pero muchos expertos se atreven a hacer pronósticos. Según la mayoría, viviremos en ciudades más grandes y más verdes, y es probable que el coche privado pierda importancia frente al transporte público y la bicicleta.',
      'Algunos investigadores creen que la inteligencia artificial cambiará profundamente el trabajo: muchas tareas repetitivas desaparecerán y surgirán profesiones que hoy ni siquiera imaginamos. Otros, en cambio, no creen que las máquinas puedan sustituir la creatividad humana.',
      'Lo que sí está claro es que el cambio climático marcará nuestra vida. Si no reducimos las emisiones, habrá más sequías e inundaciones. Por eso es imprescindible que gobiernos y ciudadanos actúen ya.',
    ],
    glossary: { pronóstico: 'Prognose', atreverse: 'sich trauen', surgir: 'entstehen', sustituir: 'ersetzen', emisiones: 'Emissionen' },
    questions: [
      { id: 'rq-b1k-1', type: 'choice', prompt: 'Según el texto, ¿qué perderá importancia?', options: ['El transporte público', 'El coche privado', 'La bicicleta', 'Las ciudades'], answer: 1 },
      { id: 'rq-b1k-2', type: 'choice', prompt: '¿Qué opinan algunos sobre la creatividad?', options: ['Que las máquinas la sustituirán', 'Que no la pueden sustituir', 'Que ya no existe', 'Que es un problema'], answer: 1 },
      { id: 'rq-b1k-3', type: 'choice', prompt: 'Warum steht „pierda“ im Subjuntivo?', options: ['Wegen „es probable que“', 'Wegen „la mayoría“', 'Es ist ein Imperativ', 'Wegen „frente a“'], answer: 0 },
      { id: 'rq-b1k-4', type: 'choice', prompt: '„Si no reducimos las emisiones, habrá …“ – welcher Satztyp?', options: ['Irreale Bedingung', 'Reale Bedingung (si + Präsens, Futur)', 'Indirekte Rede', 'Relativsatz'], answer: 1 },
    ],
  },
  {
    id: 'r-b1-amistad', level: 'B1', title: 'Una amistad a distancia',
    paragraphs: [
      'Conocí a Irene en un intercambio en Lyon cuando las dos teníamos veinte años. Nos llevamos bien desde el primer día: ella acababa de llegar de Sevilla y yo había llegado una semana antes, así que le enseñé la ciudad.',
      'Cuando terminó el semestre, cada una volvió a su país. Al principio hablábamos casi todos los días, pero poco a poco dejamos de escribirnos. Hace dos años, de repente, me llamó: se casaba y quería que yo estuviera en la boda.',
      'Desde entonces nos vemos al menos una vez al año. Me alegra mucho que hayamos recuperado nuestra amistad, y espero que nunca volvamos a perder el contacto.',
    ],
    glossary: { intercambio: 'Austausch', recuperar: 'wiedergewinnen', boda: 'Hochzeit' },
    questions: [
      { id: 'rq-b1k-5', type: 'choice', prompt: '¿Quién llegó antes a Lyon?', options: ['Irene', 'La narradora', 'Llegaron juntas', 'No se sabe'], answer: 1 },
      { id: 'rq-b1k-6', type: 'choice', prompt: '¿Qué pasó después del semestre?', options: ['Se fueron a vivir juntas', 'Poco a poco dejaron de escribirse', 'Se pelearon', 'Irene se mudó a Lyon'], answer: 1 },
      { id: 'rq-b1k-7', type: 'choice', prompt: '¿Por qué la llamó Irene hace dos años?', options: ['Para pedir dinero', 'Para invitarla a su boda', 'Porque estaba enferma', 'Para un intercambio'], answer: 1 },
      { id: 'rq-b1k-8', type: 'choice', prompt: '„había llegado una semana antes“ ist …', options: ['Pluscuamperfecto', 'Imperfecto', 'Perfecto', 'Condicional'], answer: 0 },
    ],
  },
  {
    id: 'r-b2-ciencia', level: 'B2', title: 'Una vacuna en tiempo récord',
    paragraphs: [
      'Durante décadas, desarrollar una vacuna llevaba entre diez y quince años. Por eso sorprendió a todo el mundo que, en menos de un año, varios laboratorios hubieran conseguido vacunas eficaces contra un virus completamente nuevo.',
      'Los expertos insisten en que no fue un milagro. La tecnología que se utilizó llevaba años investigándose, y los gobiernos invirtieron cantidades enormes para que los ensayos clínicos pudieran hacerse en paralelo y no uno detrás de otro.',
      'Aun así, muchos ciudadanos desconfiaban. «Si me hubieran explicado mejor cómo funcionaba, me habría vacunado antes», reconoce una enfermera jubilada. Para la próxima crisis, los científicos piden que la divulgación sea tan rápida como la investigación.',
    ],
    glossary: { 'en tiempo récord': 'in Rekordzeit', ensayo: 'Studie, Versuch', desconfiar: 'misstrauen', divulgación: 'Vermittlung' },
    questions: [
      { id: 'rq-b2k-1', type: 'choice', prompt: '¿Por qué fue posible desarrollar la vacuna tan rápido?', options: ['Por casualidad', 'Porque la tecnología ya se investigaba y hubo mucha inversión', 'Porque se saltaron los ensayos', 'Porque el virus era conocido'], answer: 1 },
      { id: 'rq-b2k-2', type: 'choice', prompt: '¿Qué dice la enfermera jubilada?', options: ['Que nunca se vacunará', 'Que se habría vacunado antes con mejor información', 'Que la vacuna no funciona', 'Que trabajó en el laboratorio'], answer: 1 },
      { id: 'rq-b2k-3', type: 'choice', prompt: '„hubieran conseguido“ ist …', options: ['Subjuntivo pluscuamperfecto', 'Condicional perfecto', 'Pluscuamperfecto de indicativo', 'Futuro perfecto'], answer: 0 },
      { id: 'rq-b2k-4', type: 'choice', prompt: '¿Qué piden los científicos?', options: ['Más dinero para ellos', 'Que la divulgación sea igual de rápida', 'Menos ensayos', 'Prohibir las vacunas'], answer: 1 },
    ],
  },
  {
    id: 'r-b2-pueblo', level: 'B2', title: 'Volver al pueblo',
    paragraphs: [
      'Hace cinco años, Lucía era diseñadora en una agencia de Madrid. Ganaba bien, pero pasaba dos horas al día en el transporte público y apenas veía a sus amigos. «Me había convertido en alguien que solo trabajaba», recuerda.',
      'Cuando su empresa le ofreció teletrabajar, no se lo pensó dos veces: se mudó a un pueblo de Teruel de 300 habitantes. Al principio los vecinos la miraban con curiosidad; hoy organiza un festival de cine que atrae a miles de visitantes cada verano.',
      'No todo es idílico. La conexión a internet falla a menudo y el centro de salud más cercano está a 40 kilómetros. Aun así, Lucía lo tiene claro: «Aunque me ofrecieran el doble, no volvería a la ciudad».',
    ],
    glossary: { apenas: 'kaum', 'no pensárselo dos veces': 'nicht lange überlegen', idílico: 'idyllisch' },
    questions: [
      { id: 'rq-b2k-5', type: 'choice', prompt: '¿Por qué dejó Lucía Madrid?', options: ['La despidieron', 'Pasaba demasiado tiempo trabajando y viajando', 'Se casó', 'Quería estudiar cine'], answer: 1 },
      { id: 'rq-b2k-6', type: 'choice', prompt: '¿Qué ha creado Lucía en el pueblo?', options: ['Una agencia de diseño', 'Un festival de cine', 'Un centro de salud', 'Una escuela'], answer: 1 },
      { id: 'rq-b2k-7', type: 'choice', prompt: '¿Qué problema menciona el texto?', options: ['Los vecinos son hostiles', 'El internet falla a veces', 'No hay trabajo', 'Hace demasiado calor'], answer: 1 },
      { id: 'rq-b2k-8', type: 'choice', prompt: '„Aunque me ofrecieran el doble“ drückt aus …', options: ['eine Tatsache', 'eine unwahrscheinliche Annahme', 'eine Bitte', 'eine Vergangenheit'], answer: 1 },
    ],
  },
  {
    id: 'r-c1-bilinguismo', level: 'C1', title: 'El cerebro bilingüe',
    paragraphs: [
      'Durante buena parte del siglo XX se creyó que criar a un niño en dos lenguas a la vez le generaba confusión. Hoy, sin embargo, son pocos los especialistas que sostienen esa idea. Lo que sí parece claro es que el bilingüismo no convierte a nadie en un genio, por mucho que lo prometan algunos anuncios de academias.',
      'Varios estudios señalan que las personas bilingües tienden a cambiar de tarea con mayor facilidad, si bien otros trabajos no han logrado replicar esos resultados. La comunidad científica lleva años debatiendo si la llamada «ventaja bilingüe» existe o si se trata de un sesgo de publicación: los estudios con resultados llamativos se publican; los que no encuentran nada, rara vez.',
      'Lo que nadie discute es el valor social y afectivo de hablar la lengua de los abuelos. Perderla, señalan los psicólogos, puede vivirse como una forma de desarraigo. Mantenerla, en cambio, refuerza el sentimiento de pertenencia, aun cuando el niño responda en otro idioma.',
    ],
    glossary: { criar: 'aufziehen', llamativo: 'auffällig', 'sesgo de publicación': 'Publikationsbias', afectivo: 'emotional' },
    questions: [
      { id: 'rq-c1k-1', type: 'choice', prompt: '¿Qué opina hoy la mayoría de los especialistas?', options: ['Que el bilingüismo confunde a los niños', 'Que el bilingüismo no genera confusión', 'Que convierte a los niños en genios', 'Que es mejor esperar a la adolescencia'], answer: 1 },
      { id: 'rq-c1k-2', type: 'choice', prompt: '¿Por qué se duda de la «ventaja bilingüe»?', options: ['Porque nadie la ha estudiado', 'Porque algunos resultados no se han podido replicar', 'Porque es ilegal investigarla', 'Porque los niños bilingües hablan peor'], answer: 1 },
      { id: 'rq-c1k-3', type: 'choice', prompt: '„si bien otros trabajos no han logrado …“ – si bien bedeutet hier …', options: ['wenn', 'obwohl/zwar', 'sobald', 'weil'], answer: 1 },
      { id: 'rq-c1k-4', type: 'choice', prompt: 'Laut Text stärkt die Sprache der Großeltern vor allem …', options: ['die Mathematiknoten', 'das Zugehörigkeitsgefühl', 'die Aussprache', 'das Gedächtnis'], answer: 1 },
    ],
  },
  {
    id: 'r-c1-consumo', level: 'C1', title: 'La trampa de la moda rápida',
    paragraphs: [
      'Una camiseta por cinco euros parece una ganga. Ahora bien, detrás de ese precio se esconde una cadena de suministro que atraviesa varios continentes y en la que, con frecuencia, se vulneran derechos laborales básicos. La deslocalización de la producción permitió abaratar costes; lo que no se suele contar es quién paga la diferencia.',
      'La industria textil es responsable de una parte considerable de las emisiones globales y del consumo de agua. Por más que las grandes marcas anuncien colecciones «sostenibles», los expertos advierten de que el problema de fondo no es el material, sino el volumen: se fabrica muchísima más ropa de la que se usa.',
      'Frente a ello, crecen las tiendas de segunda mano y las plataformas de intercambio. No obstante, su impacto sigue siendo limitado mientras comprar ropa nueva resulte más barato y cómodo que repararla.',
    ],
    glossary: { ganga: 'Schnäppchen', vulnerar: 'verletzen', abaratar: 'verbilligen', 'de fondo': 'grundlegend' },
    questions: [
      { id: 'rq-c1k-5', type: 'choice', prompt: '¿Cuál es, según los expertos, el problema principal?', options: ['El material de la ropa', 'La enorme cantidad de ropa producida', 'Los precios altos', 'La falta de tiendas'], answer: 1 },
      { id: 'rq-c1k-6', type: 'choice', prompt: '¿Qué permitió la deslocalización?', options: ['Subir los sueldos', 'Abaratar costes', 'Mejorar los derechos laborales', 'Reducir las emisiones'], answer: 1 },
      { id: 'rq-c1k-7', type: 'choice', prompt: '¿Por qué tiene un impacto limitado la segunda mano?', options: ['Porque es ilegal', 'Porque comprar nuevo es más barato y cómodo', 'Porque la ropa usada es mala', 'Porque no hay plataformas'], answer: 1 },
      { id: 'rq-c1k-8', type: 'choice', prompt: '„Ahora bien“ leitet ein …', options: ['eine Einschränkung', 'ein Beispiel', 'eine Zusammenfassung', 'eine Zeitangabe'], answer: 0 },
    ],
  },
  {
    id: 'r-c2-cartas', level: 'C2', title: 'Las cartas del desván',
    paragraphs: [
      'Las encontró un martes de lluvia, atadas con una cinta que alguna vez debió de ser azul. Eran cartas de su abuela, la que fuera maestra en un pueblo de la sierra antes de la guerra, y estaban dirigidas a un hombre cuyo nombre nadie en la familia había pronunciado jamás.',
      'Leyó la primera de pie, junto a la ventana; la segunda, ya sentada en el suelo polvoriento. La letra, apretada y elegante, hablaba de libros prestados, de paseos junto al río, de un futuro que se daba por hecho. ¿Cómo era posible que nunca le hubieran contado nada? ¿Lo sabría su madre?',
      'Años más tarde escribiría una novela sobre aquella historia, aunque cambiaría los nombres y, sobre todo, el final. «La realidad», diría en una entrevista, «no siempre es verosímil; la literatura no puede permitirse ese lujo».',
    ],
    glossary: { desván: 'Dachboden', cinta: 'Band', 'dar por hecho': 'als selbstverständlich betrachten', verosímil: 'glaubwürdig' },
    questions: [
      { id: 'rq-c2k-1', type: 'choice', prompt: '„la que fuera maestra“ bedeutet …', options: ['die Lehrerin werden wollte', 'die früher Lehrerin gewesen war', 'die vielleicht Lehrerin war', 'die heute Lehrerin ist'], answer: 1 },
      { id: 'rq-c2k-2', type: 'choice', prompt: '„¿Lo sabría su madre?“ – Welche Technik wird verwendet?', options: ['Direkte Rede', 'Erlebte Rede (estilo indirecto libre)', 'Dialog', 'Zitat'], answer: 1 },
      { id: 'rq-c2k-3', type: 'choice', prompt: '„debió de ser azul“ drückt aus …', options: ['eine Pflicht', 'eine Vermutung', 'einen Befehl', 'einen Wunsch'], answer: 1 },
      { id: 'rq-c2k-4', type: 'choice', prompt: '¿Qué cambió la autora en su novela?', options: ['Nada', 'Los nombres y el final', 'Solo el título', 'La época'], answer: 1 },
    ],
  },
  {
    id: 'r-c2-ia', level: 'C2', title: '¿Piensan las máquinas?',
    paragraphs: [
      'Cada cierto tiempo resurge la misma pregunta con renovado dramatismo: ¿piensan las máquinas? Conviene, antes de responder, poner en tela de juicio la pregunta misma. Si por «pensar» entendemos manipular símbolos con eficacia, la respuesta es, a todas luces, afirmativa; si exigimos conciencia, intención o experiencia subjetiva, la cuestión se vuelve bastante más espinosa.',
      'Los entusiastas esgrimen la sofisticación de los resultados; los escépticos replican que imitar no equivale a comprender. Ambos bandos incurren, a mi modo de ver, en la misma falacia: confundir el comportamiento observable con lo que ocurre «dentro». Nadie niega que el debate tenga interés filosófico; ahora bien, no es menos cierto que las decisiones urgentes son de otra índole.',
      'Quién responde de los errores, quién se beneficia de los datos, a quién se sustituye: esas son las preguntas que, con toda probabilidad, marcarán las próximas décadas. Discutir si la máquina «piensa» mientras se eluden estas cuestiones viene a ser como debatir el sexo de los ángeles con la casa en llamas.',
    ],
    glossary: { espinoso: 'heikel', incurrir: 'verfallen in', índole: 'Art', eludir: 'umgehen', 'el sexo de los ángeles': 'eine müßige Frage' },
    questions: [
      { id: 'rq-c2k-5', type: 'choice', prompt: 'Laut Autor/-in begehen beide Lager welchen Fehler?', options: ['Sie ignorieren die Technik.', 'Sie verwechseln beobachtbares Verhalten mit innerem Erleben.', 'Sie sind zu optimistisch.', 'Sie lesen keine Philosophie.'], answer: 1 },
      { id: 'rq-c2k-6', type: 'choice', prompt: 'Welche Fragen hält der Text für dringender?', options: ['Ob Maschinen träumen', 'Verantwortung, Daten und Ersetzung von Arbeit', 'Die Geschichte der Informatik', 'Welche Firma die beste KI hat'], answer: 1 },
      { id: 'rq-c2k-7', type: 'choice', prompt: '„debatir el sexo de los ángeles“ bedeutet …', options: ['über Religion streiten', 'eine müßige, nutzlose Diskussion führen', 'einen wichtigen Streit lösen', 'eine Feuerwehrübung machen'], answer: 1 },
      { id: 'rq-c2k-8', type: 'choice', prompt: 'Welche Argumentationsstruktur nutzt der zweite Absatz?', options: ['Konzession + Widerlegung (Nadie niega que …; ahora bien …)', 'Nur Beispiele', 'Chronologische Erzählung', 'Definition'], answer: 0 },
    ],
  },
];

/** Alle Texte; Hörtexte (Gespräche, Vorträge) erkennt man an `voices` */
export const READINGS: ReadingText[] = [...BASE_READINGS, ...MORE_READINGS,
  ...parseTexts('A1', a1), ...parseTexts('A2', a2), ...parseTexts('B1', b1), ...parseTexts('B2', b2), ...parseTexts('C1', c1), ...parseTexts('C2', c2)];
export const READ_TEXTS = READINGS.filter((r) => !r.voices);
/** zum Hören: erst die echten Hörtexte, dann die Lesetexte */
export const LISTEN_TEXTS = [...READINGS.filter((r) => r.voices), ...READ_TEXTS];
