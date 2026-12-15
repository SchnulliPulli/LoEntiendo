import type { ReadingText } from '../../types';

export const READINGS: ReadingText[] = [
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
