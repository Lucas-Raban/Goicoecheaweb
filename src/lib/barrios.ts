import { slugify } from "./texto";

// "texto": párrafo extra debajo del listado con las búsquedas reales de cada barrio
// (ej. "barrio los troncos mar del plata", "casas en venta los troncos"), dicho en simple.
export type Barrio = { nombre: string; slug: string; resumen: string; descripcion: string; texto: string };

// Textos para revisar con Lucas: describen cada zona para las páginas por barrio.
const datos: Array<Omit<Barrio, "slug">> = [
  {
    nombre: "Centro",
    resumen: "Departamentos, locales y movimiento todo el año",
    descripcion:
      "El centro de Mar del Plata concentra comercios, bancos, oficinas y el movimiento de todo el año. Es la zona con más oferta de departamentos, desde monoambientes hasta pisos grandes, y de locales comerciales.",
    texto:
      "Si buscás departamentos en venta en el Centro de Mar del Plata, acá hay de todo: monoambientes para invertir, 2 y 3 ambientes para vivir y pisos grandes. También es la zona con más locales comerciales y cocheras, y con más departamentos en alquiler todo el año.",
  },
  {
    nombre: "Plaza Mitre",
    resumen: "Departamentos amplios frente a la plaza",
    descripcion:
      "Alrededor de Plaza Mitre hay edificios de departamentos amplios, muchos con vista a la plaza, a pocas cuadras del centro y de la costa. Es una zona tranquila y muy buscada para vivir todo el año.",
    texto:
      "Los departamentos en venta en Plaza Mitre suelen ser amplios, cerca de colegios, comercios y la costa. También hay emprendimientos nuevos en la zona, con unidades a estrenar.",
  },
  {
    nombre: "Chauvin",
    resumen: "Residencial, cerca del centro y la costa",
    descripcion:
      "Chauvin es un barrio residencial cerca del centro y de la costa, con edificios de departamentos, casas y PH. Tiene buena oferta de comercios y servicios en sus calles principales.",
    texto:
      "El barrio Chauvin de Mar del Plata es una buena opción si querés vivir cerca del centro pero en calles más tranquilas. Hay departamentos en venta y en alquiler, PH con patio y casas.",
  },
  {
    nombre: "La Perla",
    resumen: "Sobre la costa, al norte del centro",
    descripcion:
      "La Perla está al norte del centro, sobre la costa. Combina departamentos frente al mar, casas y PH, y es una zona elegida tanto para vivir como para alquilar en temporada.",
    texto:
      "El barrio La Perla de Mar del Plata tiene departamentos en venta a pocas cuadras de la playa, PH y casas. Por la cercanía al mar, muchas propiedades se alquilan bien en temporada. Si buscás una inmobiliaria en La Perla, te atendemos desde la oficina de Alberti 1550.",
  },
  {
    nombre: "Güemes",
    resumen: "Paseo comercial, cafés y PH",
    descripcion:
      "Güemes es conocido por su paseo comercial sobre la calle Güemes, con locales de ropa, cafés y restaurantes. Hay departamentos, PH y casas, y es una buena zona para locales.",
    texto:
      "En el barrio Güemes de Mar del Plata hay departamentos en venta y en alquiler, PH y locales sobre el paseo comercial. Es una zona con movimiento todo el año y buena para un negocio.",
  },
  {
    nombre: "Playa Grande",
    resumen: "Junto al mar, departamentos con vista",
    descripcion:
      "Playa Grande está junto a una de las playas más conocidas de la ciudad. Tiene departamentos de categoría, muchos con vista al mar, y casas en las calles internas.",
    texto:
      "Si buscás departamentos en venta en Playa Grande, Mar del Plata, hay unidades con vista al mar y otras en las calles internas, más tranquilas. También hay casas en las cuadras alejadas de la costa.",
  },
  {
    nombre: "Los Troncos",
    resumen: "Casas con jardín y calles arboladas",
    descripcion:
      "Los Troncos es un barrio residencial de casas y chalets con jardín, calles arboladas y poco tránsito, cerca de la costa sur.",
    texto:
      "El barrio Los Troncos de Mar del Plata es de los más buscados para vivir en casa: hay casas y chalets en venta con jardín, en lotes amplios y calles arboladas. Si buscás una casa en venta en Los Troncos, escribinos y te avisamos cuando entre una.",
  },
  {
    nombre: "Stella Maris",
    resumen: "Tranquilo y en altura, cerca de Playa Grande",
    descripcion:
      "Stella Maris es una zona residencial en altura, cerca de la costa y de Playa Grande, con departamentos y casas en calles tranquilas.",
    texto:
      "Stella Maris, en Mar del Plata, combina departamentos y casas en calles tranquilas, cerca de Playa Grande y del centro. Si buscás una propiedad en Stella Maris, contanos qué necesitás y te avisamos cuando entre.",
  },
  {
    nombre: "Sierra de los Padres",
    resumen: "Casas y lotes entre sierras y verde",
    descripcion:
      "Sierra de los Padres está a pocos kilómetros de la ciudad, entre sierras y arboledas. Ofrece casas y lotes amplios para quienes buscan verde y tranquilidad.",
    texto:
      "Las casas en venta en Sierra de los Padres suelen tener terrenos grandes, parque y vista a las sierras. También hay lotes para construir. Es una opción para vivir todo el año o para fines de semana.",
  },
  {
    nombre: "Batán",
    resumen: "Lotes, casas y uso productivo",
    descripcion:
      "Batán es una localidad del partido de General Pueyrredon, al oeste de la ciudad, con lotes, casas y propiedades de uso productivo.",
    texto:
      "En Batán, dentro del partido de General Pueyrredon, hay casas, lotes, quintas y campos en venta, con terrenos más grandes y precios más bajos que en la ciudad. Trabajamos como inmobiliaria en Batán para venta y alquiler: si tenés una propiedad ahí o buscás algo en la zona, escribinos.",
  },
];

export const listaBarrios: Barrio[] = datos.map((b) => ({ ...b, slug: slugify(b.nombre) }));

export function buscarBarrio(slug: string) {
  return listaBarrios.find((b) => b.slug === slug);
}
