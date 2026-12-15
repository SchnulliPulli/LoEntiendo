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
];
