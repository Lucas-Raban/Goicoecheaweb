import type { Pregunta } from "@/components/PreguntasFrecuentes";

// Texto propio de las páginas que apuntan a las búsquedas principales ("alquileres en mar del plata",
// "casas en venta mar del plata", etc.). Google necesita algo más que la grilla de propiedades para
// entender de qué trata cada página. Tono: vos, concreto, sin superlativos ni cifras inventadas.
export type Guia = { titulo: string; parrafos: string[]; preguntas: Pregunta[] };

export const guias: Record<string, Guia> = {
  venta: {
    titulo: "Comprar una propiedad en Mar del Plata",
    parrafos: [
      "En Goicoechea Propiedades vendemos departamentos, casas, PH, locales, terrenos y galpones en Mar del Plata y alrededores. La oficina está en Alberti 1550, en Güemes, y trabajamos en todos los barrios de la ciudad: del Centro y Plaza Mitre a Playa Grande, Los Troncos, La Perla, Chauvin o Sierra de los Padres.",
      "Cada ficha tiene fotos reales, superficie, expensas cuando corresponde y la ubicación en el mapa. Muchas tienen video o recorrido 360, así podés descartar o elegir antes de ir a ver.",
      "Si querés vender, primero tasamos la propiedad sin costo para que salga a la venta con un precio realista.",
    ],
    preguntas: [
      {
        pregunta: "¿Cuáles son los pasos para comprar?",
        respuesta: "Elegís la propiedad, hacés una reserva con una oferta, y si el dueño la acepta se firma el boleto de compraventa o se va directo a la escritura ante escribano. Te acompañamos en cada paso.",
      },
      {
        pregunta: "¿Qué gastos tengo además del precio?",
        respuesta: "Los honorarios de la inmobiliaria, los del escribano y los impuestos de la escritura. Antes de reservar te pasamos el detalle para la propiedad que te interesa.",
      },
      {
        pregunta: "¿Puedo comprar con crédito hipotecario?",
        respuesta: "Sí, si la propiedad es apta crédito. En cada consulta te confirmamos si lo es y qué documentación pide el banco.",
      },
      {
        pregunta: "¿En qué barrio me conviene comprar?",
        respuesta: "Depende del uso. Centro y Plaza Mitre suman servicios y demanda de alquiler; Playa Grande, La Perla y Stella Maris están cerca del mar; Los Troncos y Chauvin son más residenciales. Contanos qué buscás y te orientamos.",
      },
    ],
  },
  alquiler: {
    titulo: "Alquilar en Mar del Plata",
    parrafos: [
      "Tenemos departamentos, casas y locales en alquiler anual en distintos barrios de Mar del Plata. Antes de coordinar la visita te contamos el precio, las expensas, cómo se actualiza y qué garantías acepta el dueño, para que no pierdas tiempo.",
      "Si tenés una propiedad para alquilar, nos ocupamos de buscar inquilino, revisar las garantías, hacer el contrato y, si querés, de administrarlo.",
    ],
    preguntas: [
      {
        pregunta: "¿Qué necesito para alquilar?",
        respuesta: "En general, documento, comprobante de ingresos y una garantía. Cada propietario define cuáles acepta; te lo decimos en la primera consulta.",
      },
      {
        pregunta: "¿Qué garantías se aceptan?",
        respuesta: "Las más comunes son la garantía propietaria y el seguro de caución. También hay dueños que aceptan recibo de sueldo.",
      },
      {
        pregunta: "¿Cuánto dura el contrato y cómo se actualiza?",
        respuesta: "Hoy el plazo, la moneda y la forma de actualización se acuerdan entre las partes. En cada propiedad te decimos qué propone el dueño antes de la visita.",
      },
      {
        pregunta: "¿Cuánto tengo que pagar para entrar?",
        respuesta: "Normalmente el primer mes, el depósito y los honorarios de la inmobiliaria. Te pasamos el número exacto antes de que vayas a verla.",
      },
    ],
  },
  temporario: {
    titulo: "Alquiler temporario en Mar del Plata",
    parrafos: [
      "Departamentos y casas para vacaciones o estadías cortas en Mar del Plata, por semana, quincena o mes. Hay opciones cerca de la playa, en el Centro y en barrios más tranquilos.",
      "Enero y febrero son los meses más pedidos: para esas fechas conviene reservar con tiempo. Fuera de temporada hay más disponibilidad y mejores precios.",
    ],
    preguntas: [
      {
        pregunta: "¿Cómo se reserva?",
        respuesta: "Nos escribís con las fechas y la cantidad de personas, te confirmamos disponibilidad y se reserva con una seña. El resto se paga al ingresar.",
      },
      {
        pregunta: "¿Qué incluye el alquiler?",
        respuesta: "Depende de cada propiedad: en la ficha figura si tiene ropa blanca, cochera, wifi o aire acondicionado. Si falta un dato, te lo confirmamos.",
      },
      {
        pregunta: "¿Se puede alquilar por menos de una semana?",
        respuesta: "Fuera de enero y febrero, muchas propiedades aceptan estadías más cortas. Consultanos por las fechas que necesitás.",
      },
      {
        pregunta: "¿Puedo poner mi propiedad en alquiler temporario con ustedes?",
        respuesta: "Sí. Nos ocupamos de publicarla, atender las consultas, las reservas y la entrega de llaves.",
      },
    ],
  },
  "venta/departamentos": {
    titulo: "Departamentos en venta en Mar del Plata",
    parrafos: [
      "Monoambientes, 2, 3 y 4 ambientes en venta en Mar del Plata, a estrenar y usados. La mayoría están en el Centro, Plaza Mitre, Güemes y La Perla, cerca del mar y de los servicios.",
      "Un departamento chico en una zona céntrica se alquila fácil todo el año y en temporada, por eso también es una compra habitual para invertir. Si buscás algo en pozo, mirá también nuestros emprendimientos.",
    ],
    preguntas: [
      {
        pregunta: "¿Qué conviene mirar antes de comprar un departamento?",
        respuesta: "Las expensas, el estado del edificio, la orientación y la luz, si es apto crédito y si tiene cochera o baulera. Todo eso figura en la ficha o te lo confirmamos.",
      },
      {
        pregunta: "¿Tienen departamentos en pozo?",
        respuesta: "Sí, en la sección Emprendimientos están los edificios en construcción con sus unidades disponibles y formas de pago.",
      },
    ],
  },
  "venta/casas": {
    titulo: "Casas en venta en Mar del Plata",
    parrafos: [
      "Casas y chalets en venta en Mar del Plata, desde barrios residenciales como Los Troncos y Chauvin hasta zonas más alejadas como Sierra de los Padres o Batán, donde se consiguen lotes más grandes.",
      "En cada ficha está la superficie cubierta y del terreno, la cantidad de dormitorios y baños, y si tiene cochera, patio o pileta.",
    ],
    preguntas: [
      {
        pregunta: "¿Qué diferencia hay entre una casa y un PH?",
        respuesta: "Un PH comparte el terreno con otras unidades y suele tener entrada en común; una casa está sola en su lote. Si te sirven las dos opciones, mirá también los PH.",
      },
      {
        pregunta: "¿Puedo ver la casa antes de ir?",
        respuesta: "Muchas fichas tienen video o recorrido 360. Si no, te mandamos más fotos o un video por WhatsApp.",
      },
    ],
  },
  "alquiler/departamentos": {
    titulo: "Departamentos en alquiler en Mar del Plata",
    parrafos: [
      "Departamentos en alquiler anual en Mar del Plata, de monoambientes a 3 y 4 ambientes. En cada ficha está el precio, las expensas y si acepta mascotas cuando el dueño lo indica.",
      "Antes de la visita te contamos qué garantías acepta el propietario y cuánto hay que pagar para entrar.",
    ],
    preguntas: [
      {
        pregunta: "¿Hay departamentos que acepten mascotas?",
        respuesta: "Algunos sí. Preguntanos por la propiedad que te interesa y lo consultamos con el dueño.",
      },
      {
        pregunta: "¿Tienen departamentos amoblados?",
        respuesta: "A veces. Si necesitás amoblado, decínoslo en la consulta y te mandamos las opciones disponibles.",
      },
    ],
  },
};
