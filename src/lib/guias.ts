import type { Pregunta } from "@/components/PreguntasFrecuentes";

// Texto propio de las páginas que apuntan a las búsquedas principales ("alquileres en mar del plata",
// "casas en venta mar del plata", etc.). Google necesita algo más que la grilla de propiedades para
// entender de qué trata cada página. Tono: vos, concreto, sin superlativos ni cifras inventadas.
export type Guia = { titulo: string; parrafos: string[]; preguntas: Pregunta[] };

export const guias: Record<string, Guia> = {
  venta: {
    titulo: "Comprar una propiedad en Mar del Plata",
    parrafos: [
      "En Goicoechea Propiedades, inmobiliaria en Mar del Plata, vendemos departamentos, casas, PH, locales, terrenos y galpones en la ciudad y alrededores. Acá ves todas las propiedades en venta en Mar del Plata que tenemos hoy, de monoambientes a casas con jardín: venta de departamentos, casas, locales y terrenos con fotos reales. La oficina está en Alberti 1550, en la zona del Aldrey, y trabajamos en todos los barrios de la ciudad: del Centro y Plaza Mitre a Playa Grande, Los Troncos, La Perla, Chauvin o Sierra de los Padres.",
      "Cada ficha tiene fotos reales, superficie, expensas cuando corresponde y la ubicación en el mapa. Muchas tienen video o recorrido 360, así podés descartar o elegir antes de ir a ver.",
      "Si buscás algo puntual, entrá directo a departamentos en venta, casas en venta, PH, terrenos, locales o cocheras en Mar del Plata desde la lista de tipos de arriba.",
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
      "Somos una inmobiliaria de alquileres en Mar del Plata y tenemos opciones para vivir todo el año: departamentos en alquiler, casas y locales en distintos barrios de la ciudad. Antes de coordinar la visita te contamos el precio, las expensas, cómo se actualiza y qué garantías acepta el dueño, para que no pierdas tiempo.",
      "La mayor parte del alquiler de departamentos en Mar del Plata está en el Centro, Plaza Mitre, Güemes y La Perla, cerca del trabajo, la facultad y el mar. Si venís a estudiar, mirá también el alquiler estudiantil.",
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
        respuesta: "Hoy el plazo, la moneda y la forma de actualización se acuerdan entre las partes. Muchos contratos de vivienda se siguen haciendo a 24 meses, pero también hay más cortos. En cada propiedad te decimos qué propone el dueño antes de la visita.",
      },
      {
        pregunta: "¿Cuánto tengo que pagar para entrar?",
        respuesta: "Normalmente el primer mes, el depósito y los honorarios de la inmobiliaria. Te pasamos el número exacto antes de que vayas a verla.",
      },
    ],
  },
  estudiantil: {
    titulo: "Alquiler estudiantil en Mar del Plata",
    parrafos: [
      "Si venís a estudiar a Mar del Plata, tenemos departamentos y monoambientes en alquiler para estudiantes, en barrios cerca de las facultades, del Centro y de las líneas de colectivo.",
      "La mayoría de los estudiantes busca entre diciembre y marzo, antes de que empiecen las clases: en esos meses conviene consultar con tiempo.",
    ],
    preguntas: [
      {
        pregunta: "¿Qué necesito para alquilar si soy estudiante?",
        respuesta: "En general, tu documento y una garantía. Muchos estudiantes alquilan con la garantía o los ingresos de sus padres, o con seguro de caución. Cada dueño define qué acepta; te lo decimos en la primera consulta.",
      },
      {
        pregunta: "¿Cuánto dura el contrato?",
        respuesta: "Se acuerda con el dueño. Hay contratos por el año de cursada y otros más largos. En cada propiedad te decimos qué propone antes de la visita.",
      },
      {
        pregunta: "¿Puedo alquilar sin estar en Mar del Plata?",
        respuesta: "Sí. Te mandamos fotos, video y los datos de la propiedad por WhatsApp, y la visita la puede hacer alguien de confianza o vos cuando llegues.",
      },
      {
        pregunta: "¿Puedo alquilar mi departamento a estudiantes con ustedes?",
        respuesta: "Sí. Nos ocupamos de publicarlo, buscar inquilino, revisar las garantías y hacer el contrato.",
      },
    ],
  },
  "venta/departamentos": {
    titulo: "Departamentos en venta en Mar del Plata",
    parrafos: [
      "Departamentos en venta en Mar del Plata: monoambientes, 2, 3 y 4 ambientes, a estrenar y usados. La mayoría están en el Centro, Plaza Mitre, Güemes y La Perla, cerca del mar y de los servicios.",
      "Un monoambiente en venta en Mar del Plata, o un 2 ambientes en una zona céntrica, se alquila fácil todo el año y en temporada, por eso también es una compra habitual para invertir.",
      "Si querés comprar un departamento en Mar del Plata en pozo o en construcción, mirá también nuestros emprendimientos: se paga con un anticipo y cuotas mientras se termina la obra.",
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
      "Casas en venta en Mar del Plata: casas y chalets desde barrios residenciales como Los Troncos y Chauvin hasta zonas más alejadas como Sierra de los Padres o Batán, donde se consiguen lotes más grandes.",
      "En cada ficha está la superficie cubierta y del terreno, la cantidad de dormitorios y baños, y si tiene cochera, patio o pileta.",
    ],
    preguntas: [
      {
        pregunta: "¿Tienen casas en venta en Sierra de los Padres?",
        respuesta: "Cuando entran las publicamos acá y en la página del barrio Sierra de los Padres. Si buscás una casa ahí, escribinos y te avisamos apenas tengamos una.",
      },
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
      "Departamentos en alquiler en Mar del Plata, con contrato anual, de monoambientes a 3 y 4 ambientes. En cada ficha está el precio, las expensas y si acepta mascotas cuando el dueño lo indica.",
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
  "alquiler/casas": {
    titulo: "Casas en alquiler en Mar del Plata",
    parrafos: [
      "Casas y chalets en alquiler anual en Mar del Plata, para familias o para quienes buscan patio y más espacio que en un departamento. Hay opciones en barrios residenciales como Los Troncos, Chauvin y Stella Maris, y en zonas más alejadas con terrenos grandes.",
      "En cada ficha figuran los dormitorios, los baños, si tiene cochera, patio o parrilla, y el precio. Antes de la visita te contamos qué garantías acepta el dueño.",
    ],
    preguntas: [
      {
        pregunta: "¿Quién se ocupa del jardín y del mantenimiento?",
        respuesta: "Lo define el contrato. En general el inquilino cuida el jardín y el dueño se hace cargo de los arreglos estructurales; en cada caso te lo confirmamos.",
      },
      {
        pregunta: "¿Aceptan mascotas en las casas?",
        respuesta: "Depende de cada propietario. Contanos en la consulta y lo vemos antes de coordinar la visita.",
      },
    ],
  },
  "venta/ph": {
    titulo: "PH en venta en Mar del Plata",
    parrafos: [
      "PH en venta en Mar del Plata para quienes quieren algo intermedio entre el departamento y la casa: suele tener patio o terraza propia, pocas unidades por lote y expensas bajas o nulas. En Mar del Plata hay muchos en barrios como Chauvin, Güemes y La Perla.",
      "En cada ficha está la superficie cubierta y descubierta, si está al frente o al fondo, y si tiene entrada independiente.",
    ],
    preguntas: [
      {
        pregunta: "¿Un PH paga expensas?",
        respuesta: "Algunos no tienen expensas y otros pagan un monto chico por los gastos comunes. Te lo confirmamos para cada propiedad.",
      },
      {
        pregunta: "¿Se puede comprar un PH con crédito?",
        respuesta: "Sí, si tiene la documentación en regla (subdivisión y reglamento de copropiedad). Lo revisamos antes de que hagas una oferta.",
      },
    ],
  },
  "venta/terrenos": {
    titulo: "Terrenos en venta en Mar del Plata",
    parrafos: [
      "Venta de terrenos y lotes en Mar del Plata y alrededores, para construir tu casa, un edificio o para uso productivo. En la ciudad hay lotes en barrios residenciales; en Sierra de los Padres, Batán y sobre las rutas se consiguen superficies más grandes.",
      "En cada ficha figuran las medidas y la superficie. Antes de comprar conviene revisar qué se puede construir según la zonificación y si el lote tiene los servicios.",
    ],
    preguntas: [
      {
        pregunta: "¿Cómo sé qué puedo construir en un terreno?",
        respuesta: "Depende de la zonificación del Código de Ordenamiento Territorial de General Pueyrredon. Te ayudamos a averiguarlo antes de ofertar.",
      },
      {
        pregunta: "¿Los terrenos tienen servicios?",
        respuesta: "Varía según la zona. En la ficha o en la consulta te decimos si tiene agua, cloacas, gas y luz.",
      },
    ],
  },
  "venta/locales": {
    titulo: "Locales en venta en Mar del Plata",
    parrafos: [
      "Locales en venta en Mar del Plata: locales comerciales en el Centro, sobre Güemes y en avenidas con movimiento todo el año. Sirven para poner tu negocio o como inversión para alquilar.",
      "En cada ficha figuran la superficie, el frente y si se vende con inquilino.",
    ],
    preguntas: [
      {
        pregunta: "¿Conviene comprar un local para alquilar?",
        respuesta: "Depende de la ubicación y del rubro que pueda funcionar ahí. Te pasamos cuánto se alquilan locales parecidos en la zona para que lo evalúes.",
      },
      {
        pregunta: "¿Hay locales que se venden alquilados?",
        respuesta: "Sí, a veces. Si buscás uno con renta, decínoslo y te mandamos las opciones.",
      },
    ],
  },
  "alquiler/locales": {
    titulo: "Locales en alquiler en Mar del Plata",
    parrafos: [
      "Locales comerciales en alquiler en Mar del Plata, en zonas con movimiento todo el año como el Centro y Güemes, y en avenidas de los barrios.",
      "Antes de la visita te contamos el precio, las expensas, el plazo que propone el dueño y si el local tiene habilitaciones anteriores.",
    ],
    preguntas: [
      {
        pregunta: "¿Qué necesito para alquilar un local?",
        respuesta: "En general, una garantía, documentación de la persona o empresa que alquila y el rubro que vas a poner, para chequear que se pueda habilitar.",
      },
      {
        pregunta: "¿Quién tramita la habilitación?",
        respuesta: "La habilitación municipal la tramita quien explota el local. Te orientamos para saber si el rubro se puede habilitar ahí.",
      },
    ],
  },
  "venta/cocheras": {
    titulo: "Cocheras en venta en Mar del Plata",
    parrafos: [
      "Cocheras en Mar del Plata, en venta, cubiertas y descubiertas, sobre todo en el Centro y Macrocentro, donde estacionar en la calle es más difícil. Sirven para usar o como inversión chica para alquilar por mes.",
      "En cada ficha figuran las medidas, si es fija o móvil, y si el edificio tiene portón automático o vigilancia.",
    ],
    preguntas: [
      {
        pregunta: "¿Una cochera paga expensas?",
        respuesta: "Si está en un edificio, sí, aunque suelen ser más bajas que las de un departamento. Te pasamos el monto de cada una.",
      },
      {
        pregunta: "¿Conviene comprar una cochera para alquilar?",
        respuesta: "En el Centro tiene demanda todo el año. Te contamos cuánto se alquilan cocheras parecidas en la zona para que hagas la cuenta.",
      },
    ],
  },
  "venta/galpones": {
    titulo: "Galpones en venta en Mar del Plata",
    parrafos: [
      "Galpones y depósitos en venta en Mar del Plata y en las rutas de acceso, para logística, industria o un taller. En cada ficha figuran la superficie cubierta, la altura y el acceso para camiones cuando el dueño lo informa.",
      "Antes de comprar conviene revisar qué actividades permite la zonificación del lugar. Te ayudamos a averiguarlo.",
    ],
    preguntas: [
      {
        pregunta: "¿Tienen galpones en alquiler?",
        respuesta: "A veces. Contanos qué superficie necesitás y en qué zona, y te mandamos lo que haya disponible.",
      },
    ],
  },
};
