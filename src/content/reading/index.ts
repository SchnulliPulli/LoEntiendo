import type { ReadingText } from '../../types';

export const READINGS: ReadingText[] = [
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
];
