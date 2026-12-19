/** Aufgaben der Schnellspiele ¿Ser o estar? und ¿Por o para? (auch fürs Grammatik-Popup im Fehlertraining) */
export const SE: [string, 0 | 1, string, string][] = [
  // [Satz, 0 = ser / 1 = estar, Form, Begründung]
  ['Mi hermana ___ médica.', 0, 'es', 'Beruf → ser'], ['Hoy ___ muy cansado.', 1, 'estoy', 'Zustand → estar'], ['Madrid ___ en el centro de España.', 1, 'está', 'Lage → estar'],
  ['La fiesta ___ en mi casa.', 0, 'es', 'Ereignis findet statt → ser'], ['Nosotros ___ de Alemania.', 0, 'somos', 'Herkunft → ser'], ['La sopa ___ fría.', 1, 'está', 'aktueller Zustand → estar'],
  ['El hielo ___ frío.', 0, 'es', 'Eigenschaft (immer so) → ser'], ['¿Qué hora ___?', 0, 'es', 'Uhrzeit → ser'], ['___ las tres y media.', 0, 'Son', 'Uhrzeit → ser'],
  ['La puerta ___ abierta.', 1, 'está', 'Resultat/Zustand → estar'], ['Este libro ___ de mi abuelo.', 0, 'es', 'Besitz → ser'], ['¿Cómo ___ tu madre? – Bien, gracias.', 1, 'está', 'Befinden → estar'],
  ['Mi novio ___ muy alto.', 0, 'es', 'Aussehen/Eigenschaft → ser'], ['Los niños ___ jugando en el parque.', 1, 'están', 'estar + Gerundio'], ['La mesa ___ de madera.', 0, 'es', 'Material → ser'],
  ['Hoy ___ lunes.', 0, 'es', 'Datum/Tag → ser'], ['Pedro ___ en la oficina.', 1, 'está', 'Ort von Personen → estar'], ['Ana ___ muy lista: siempre saca buenas notas.', 0, 'es', 'ser listo = klug'],
  ['¿___ lista? Nos vamos ya.', 1, 'Estás', 'estar listo = fertig'], ['La manzana ___ verde, todavía no se puede comer.', 1, 'está', 'estar verde = unreif'], ['Mi coche ___ verde.', 0, 'es', 'Farbe als Eigenschaft → ser'],
  ['Mi abuelo ___ muerto desde hace años.', 1, 'está', 'Resultat → estar muerto'], ['El concierto ___ a las nueve.', 0, 'es', 'Zeitpunkt eines Ereignisses → ser'], ['¡Qué guapa ___ hoy!', 1, 'estás', 'subjektiver Eindruck heute → estar'],
  ['Mi jefe ___ aburrido: nunca cuenta nada interesante.', 0, 'es', 'ser aburrido = langweilig'], ['Hoy ___ aburrido, no tengo nada que hacer.', 1, 'estoy', 'estar aburrido = gelangweilt'], ['El pescado ___ muy rico aquí.', 1, 'está', 'Geschmack beim Essen → estar'],
  ['El hombre ___ rico: tiene tres casas.', 0, 'es', 'ser rico = reich'], ['La reunión ___ cancelada.', 1, 'está', 'Resultat (Passiv des Zustands) → estar'], ['Esta ciudad ___ muy bonita.', 0, 'es', 'Eigenschaft → ser'],
  ['Nosotros ___ de vacaciones.', 1, 'estamos', 'estar de vacaciones'], ['Mi prima ___ de camarera este verano.', 1, 'está', 'estar de + Tätigkeit (vorübergehend)'],
];

export const PP: [string, 0 | 1, string][] = [
  ['Este regalo es ___ ti.', 1, 'Empfänger → para'], ['Gracias ___ tu ayuda.', 0, 'Grund/Dank → por'], ['Estudio español ___ trabajar en México.', 1, 'Zweck → para'],
  ['Paseamos ___ el parque.', 0, 'durch einen Ort → por'], ['Mañana salgo ___ Madrid.', 1, 'Ziel/Richtung → para'], ['Te llamo ___ teléfono.', 0, 'Mittel → por'],
  ['Necesito el informe ___ el lunes.', 1, 'Frist → para'], ['Vivo aquí ___ dos años.', 0, 'Dauer (veraltend: durante) → por'], ['Lo compré ___ diez euros.', 0, 'Preis/Tausch → por'],
  ['___ mí, es la mejor película del año.', 1, 'Meinung: para mí'], ['El libro fue escrito ___ Cervantes.', 0, 'Urheber im Passiv → por'], ['Voy al súper ___ leche.', 0, 'etwas holen: ir por algo'],
  ['Trabajo ___ una empresa alemana.', 1, 'Arbeitgeber → para'], ['Hoy trabajo ___ mi compañero, que está enfermo.', 0, 'an Stelle von → por'], ['___ ser extranjero, hablas muy bien.', 1, 'Vergleich: para ser …'],
  ['Llegaré ___ la tarde.', 0, 'Tageszeit → por la tarde'], ['Hay una pastilla ___ el dolor de cabeza.', 1, 'Zweck → para'], ['Me preocupo ___ ti.', 0, 'Grund/Sorge → por'],
  ['Pasaré ___ tu casa a las cinco.', 0, 'vorbei an/durch → por'], ['Estamos ___ salir, ¿vienes?', 1, 'estar para = gleich …'], ['Lo hice ___ amor.', 0, 'Motiv → por'],
  ['Cien kilómetros ___ hora.', 0, 'Verteilung → por'], ['¿___ qué estudias tanto? – ___ aprobar.', 1, '¿Para qué? = wozu → para'], ['Lo cancelaron ___ la lluvia.', 0, 'Ursache → por'],
  ['Es demasiado difícil ___ mí.', 1, 'für jdn (Bewertung) → para'], ['___ fin llegamos.', 0, 'Wendung: por fin'], ['Viajamos ___ toda Europa.', 0, 'durch → por'], ['Este tren va ___ Sevilla.', 1, 'Richtung → para'],
];
