import type { Pregunta } from "@/components/PreguntasFrecuentes";

// Guías para búsquedas informativas con volumen ("boleto de compraventa", "seguro de caución alquiler",
// "requisitos para alquilar"). Atraen visitas y links, y llevan a las páginas de propiedades.
// Información general, sin cifras que cambian: lo específico se remite a la consulta o al escribano.
export type Articulo = {
  slug: string;
  titulo: string;
  descripcion: string;
  publicado: string;
  secciones: { titulo: string; parrafos: string[] }[];
  preguntas: Pregunta[];
  relacionados: { href: string; texto: string }[];
};

export const articulos: Articulo[] = [
  {
    slug: "boleto-de-compraventa",
    titulo: "Boleto de compraventa: qué es, qué debe decir y qué revisar",
    descripcion:
      "Qué es el boleto de compraventa, qué incluye, en qué se diferencia de la escritura y qué revisar antes de firmarlo al comprar una propiedad.",
    publicado: "2026-12-09",
    secciones: [
      {
        titulo: "Qué es el boleto de compraventa",
        parrafos: [
          "El boleto de compraventa es el contrato en el que comprador y vendedor se comprometen a hacer la escritura de una propiedad en una fecha y por un precio acordados. Se firma después de la reserva o la seña, y antes de la escritura.",
          "Con el boleto el comprador suele pagar una parte del precio y, a veces, recibe la posesión. Pero la propiedad pasa a su nombre recién con la escritura ante escribano y su inscripción en el Registro de la Propiedad.",
        ],
      },
      {
        titulo: "Qué tiene que decir el boleto",
        parrafos: [
          "Los datos de las partes y de la propiedad (dirección, nomenclatura catastral, superficie), el precio y la moneda, cuánto se paga al firmar y cómo se paga el saldo, la fecha y el escribano de la escritura, quién se queda con la posesión y desde cuándo, y qué pasa si alguna de las partes no cumple.",
          "También conviene que diga que la propiedad se entrega libre de deudas (impuestos, expensas, servicios) y de ocupantes, salvo que se acuerde otra cosa.",
        ],
      },
      {
        titulo: "Boleto o escritura directa",
        parrafos: [
          "Cuando la documentación está lista y el comprador tiene el dinero, muchas operaciones van directo de la reserva a la escritura, sin boleto. El boleto sirve cuando hace falta tiempo: para reunir el dinero, tramitar un crédito o completar papeles de la propiedad.",
          "En propiedades en pozo es habitual firmar boleto durante la obra y escriturar cuando el edificio está terminado y subdividido.",
        ],
      },
      {
        titulo: "Qué revisar antes de firmar",
        parrafos: [
          "Que quien vende sea el titular o tenga un poder vigente, que no haya embargos ni inhibiciones, y que el precio y los plazos sean los que acordaron. Es recomendable que el escribano lo revise y que las firmas estén certificadas.",
          "En Goicoechea Propiedades preparamos el boleto con el escribano y lo repasamos con las dos partes antes de la firma.",
        ],
      },
    ],
    preguntas: [
      {
        pregunta: "¿El boleto de compraventa me hace dueño?",
        respuesta: "No. Te da derecho a exigir la escritura, pero la propiedad pasa a tu nombre con la escritura y su inscripción en el Registro de la Propiedad.",
      },
      {
        pregunta: "¿Qué pasa si el vendedor no quiere escriturar?",
        respuesta: "El boleto te permite reclamar la escritura o la devolución de lo pagado con las penalidades que fije el contrato. Por eso conviene que esas cláusulas estén claras.",
      },
      {
        pregunta: "¿Es obligatorio firmar boleto antes de la escritura?",
        respuesta: "No. Si está todo listo, se puede pasar de la reserva directamente a la escritura.",
      },
      {
        pregunta: "¿Para qué sirve el boleto de compraventa?",
        respuesta: "Para dejar por escrito el precio, la forma de pago y la fecha de escritura mientras se junta el dinero, se tramita un crédito o se completan papeles. Protege a las dos partes hasta que se firma la escritura.",
      },
      {
        pregunta: "¿Cómo se hace un boleto de compraventa?",
        respuesta: "Lo redacta la inmobiliaria o el escribano con los datos de la reserva, lo revisan las dos partes y se firma, idealmente con firmas certificadas. No conviene usar un modelo bajado de internet sin que lo revise un profesional.",
      },
    ],
    relacionados: [
      { href: "/venta", texto: "Propiedades en venta en Mar del Plata" },
      { href: "/emprendimientos", texto: "Emprendimientos en pozo" },
      { href: "/tasaciones", texto: "Tasá tu propiedad sin costo" },
    ],
  },
  {
    slug: "seguro-de-caucion-alquiler",
    titulo: "Seguro de caución para alquilar: qué es, qué cubre y qué piden",
    descripcion:
      "Qué es el seguro de caución para alquileres, qué cubre, qué requisitos pide, cómo se paga y si se puede sacar sin recibo de sueldo.",
    publicado: "2026-12-09",
    secciones: [
      {
        titulo: "Qué es el seguro de caución",
        parrafos: [
          "Es una póliza que contrata el inquilino con una aseguradora y que reemplaza a la garantía propietaria. Si el inquilino deja de pagar el alquiler o las expensas, la aseguradora le paga al dueño y después le reclama la deuda al inquilino.",
          "Lo usan sobre todo quienes no tienen un familiar o conocido con una propiedad para poner de garantía.",
        ],
      },
      {
        titulo: "Qué cubre",
        parrafos: [
          "En general cubre el alquiler y las expensas impagas, y en muchas pólizas también los gastos de un eventual desalojo y daños a la propiedad. Lo que cubre exactamente depende de cada aseguradora y de la póliza, por eso hay que leerla antes de firmar.",
        ],
      },
      {
        titulo: "Qué piden y cuánto cuesta",
        parrafos: [
          "Las aseguradoras piden documento y demostrar ingresos (recibos de sueldo, monotributo o constancia de autónomos). Algunas aceptan sumar ingresos de dos personas.",
          "El costo se calcula sobre el total del contrato y se puede pagar en cuotas. Varía entre aseguradoras, así que conviene pedir más de una cotización.",
        ],
      },
      {
        titulo: "¿El dueño lo tiene que aceptar?",
        parrafos: [
          "Cada propietario decide qué garantías acepta. Muchos aceptan caución de aseguradoras conocidas. En cada propiedad que publicamos te decimos qué garantías acepta el dueño antes de la visita.",
        ],
      },
    ],
    preguntas: [
      {
        pregunta: "¿Puedo alquilar sin garantía propietaria?",
        respuesta: "Sí, si el dueño acepta seguro de caución u otra garantía. Te lo confirmamos para cada propiedad.",
      },
      {
        pregunta: "¿Quién paga el seguro de caución?",
        respuesta: "Lo paga el inquilino, normalmente al firmar el contrato o en cuotas.",
      },
      {
        pregunta: "¿Qué pasa si dejo de pagar con seguro de caución?",
        respuesta: "La aseguradora le paga al dueño y después te reclama a vos lo que pagó, con los gastos.",
      },
      {
        pregunta: "¿El seguro de caución se paga una sola vez?",
        respuesta: "Se paga una vez por contrato: en un solo pago al firmar o en cuotas, según la aseguradora. Si el contrato se renueva, se contrata una póliza nueva.",
      },
      {
        pregunta: "¿Se puede sacar un seguro de caución sin recibo de sueldo?",
        respuesta: "Sí, si podés demostrar ingresos de otra forma: monotributo, autónomos o, en algunas aseguradoras, sumando los ingresos de otra persona. Cada compañía tiene sus requisitos.",
      },
      {
        pregunta: "¿Cómo se saca un seguro de caución para alquilar en Mar del Plata?",
        respuesta: "Elegís la propiedad, confirmás con la inmobiliaria qué aseguradoras acepta el dueño, pedís la cotización con tu documentación y la aseguradora emite la póliza antes de firmar el contrato. Te pasamos los datos de las que se usan más.",
      },
    ],
    relacionados: [
      { href: "/alquiler", texto: "Alquileres en Mar del Plata" },
      { href: "/guias/requisitos-para-alquilar-en-mar-del-plata", texto: "Requisitos para alquilar en Mar del Plata" },
    ],
  },
  {
    slug: "requisitos-para-alquilar-en-mar-del-plata",
    titulo: "Requisitos para alquilar en Mar del Plata",
    descripcion:
      "Qué papeles y garantías piden para alquilar un departamento o una casa en Mar del Plata, y cuánto hay que tener para entrar.",
    publicado: "2026-12-09",
    secciones: [
      {
        titulo: "Documentación",
        parrafos: [
          "DNI y comprobante de ingresos: recibos de sueldo si sos empleado, o constancia de monotributo o de autónomos con las últimas declaraciones si trabajás por tu cuenta. Algunos dueños piden también referencias de un alquiler anterior.",
        ],
      },
      {
        titulo: "Garantía",
        parrafos: [
          "La más común es la garantía propietaria: una persona con una propiedad a su nombre (en general en la provincia de Buenos Aires) que firma como garante. Otras opciones son el seguro de caución o, según el dueño, recibos de sueldo de un garante.",
          "Cada propietario define qué garantías acepta. Te lo decimos antes de que vayas a ver la propiedad.",
        ],
      },
      {
        titulo: "Cuánto hay que tener para entrar",
        parrafos: [
          "Normalmente el primer mes de alquiler, un depósito en garantía y los honorarios de la inmobiliaria, más el costo de la garantía si es un seguro de caución. Para cada propiedad te pasamos el monto exacto.",
        ],
      },
      {
        titulo: "Plazo y actualización",
        parrafos: [
          "Hoy el plazo del contrato, la moneda y la forma de actualizar el precio se acuerdan entre las partes. Revisá esos puntos antes de firmar: cada cuánto se actualiza, con qué índice y qué pasa si querés irte antes.",
        ],
      },
    ],
    preguntas: [
      {
        pregunta: "¿Puedo alquilar siendo monotributista?",
        respuesta: "Sí. Se presentan la constancia de monotributo y los últimos pagos o facturas para demostrar ingresos.",
      },
      {
        pregunta: "¿Sirve una garantía de otra provincia?",
        respuesta: "Depende del dueño. Muchos piden que la propiedad esté en la provincia de Buenos Aires; consultanos para cada caso.",
      },
    ],
    relacionados: [
      { href: "/alquiler", texto: "Alquileres en Mar del Plata" },
      { href: "/guias/seguro-de-caucion-alquiler", texto: "Seguro de caución para alquilar" },
      { href: "/alquiler-estudiantil", texto: "Alquiler estudiantil" },
    ],
  },
  {
    slug: "que-son-las-expensas",
    titulo: "Qué son las expensas: ordinarias, extraordinarias y cómo se calculan",
    descripcion:
      "Qué son las expensas de un departamento, qué incluyen, qué diferencia hay entre ordinarias y extraordinarias y quién las paga en un alquiler.",
    publicado: "2026-12-15",
    secciones: [
      {
        titulo: "Qué son las expensas",
        parrafos: [
          "Las expensas son lo que paga cada unidad de un edificio o de un PH para cubrir los gastos comunes: la limpieza y la luz de los pasillos, el ascensor, el encargado, el seguro del edificio, la administración y los arreglos de las partes que son de todos.",
          "Las cobra el consorcio, que es el conjunto de propietarios, a través de un administrador. Cada mes llega una liquidación con el detalle de lo que se gastó y lo que le toca pagar a cada unidad.",
        ],
      },
      {
        titulo: "Ordinarias y extraordinarias",
        parrafos: [
          "Las ordinarias son los gastos de todos los meses para que el edificio funcione: sueldos, servicios comunes, mantenimiento, abono del ascensor. Las extraordinarias son gastos puntuales que decide el consorcio, como pintar la fachada, cambiar el ascensor, impermeabilizar la terraza o armar un fondo de reserva.",
          "En la liquidación aparecen separadas. Si vas a alquilar o a comprar, pedí ver las últimas liquidaciones: te dicen cuánto se paga de verdad y si hay obras aprobadas que todavía no se cobraron.",
        ],
      },
      {
        titulo: "Cómo se calcula lo que paga cada unidad",
        parrafos: [
          "No pagan todos lo mismo. El reglamento de copropiedad le asigna a cada unidad un porcentaje, que suele depender de su superficie y su ubicación, y ese porcentaje se aplica sobre el total de gastos del mes. Un departamento grande paga más que un monoambiente del mismo edificio.",
          "Lo que más mueve el monto son los servicios del edificio. Un edificio con encargado que vive ahí, pileta, cocheras con portón automático o varios ascensores tiene expensas más altas que uno chico sin amenities. En Mar del Plata pasa mucho con los edificios frente al mar: el salitre obliga a mantener fachadas y carpinterías más seguido.",
        ],
      },
      {
        titulo: "Quién las paga en un alquiler",
        parrafos: [
          "Lo habitual es que el inquilino pague las ordinarias y el propietario las extraordinarias, porque estas últimas mejoran o conservan algo que es del dueño. De todas formas, lo que vale es lo que diga el contrato, así que leé bien esa cláusula antes de firmar.",
          "Cuando compares alquileres, sumá el alquiler y las expensas. Dos departamentos con el mismo precio pueden tener una diferencia grande en el total que pagás cada mes.",
        ],
      },
      {
        titulo: "Qué mirar si vas a comprar",
        parrafos: [
          "Las deudas de expensas quedan atadas a la unidad, no a la persona. Por eso, antes de escriturar, el escribano pide al administrador un certificado de deuda para asegurarse de que el departamento se entrega al día. También conviene preguntar si hay juicios contra el consorcio o obras grandes en carpeta.",
          "En Goicoechea Propiedades cargamos el valor de las expensas en cada ficha, y en el buscador podés filtrar por expensas máximas para ver solo lo que entra en tu presupuesto.",
        ],
      },
    ],
    preguntas: [
      {
        pregunta: "¿Qué incluyen las expensas de un departamento?",
        respuesta: "Los gastos comunes del edificio: limpieza y luz de los pasillos, ascensor, encargado, seguro, administración y arreglos de las partes comunes. No incluyen la luz, el gas ni los impuestos de tu unidad, que se pagan aparte.",
      },
      {
        pregunta: "¿Una casa paga expensas?",
        respuesta: "Una casa sola, no. Sí pagan los PH con partes comunes, los barrios cerrados y los complejos de dúplex, aunque en general con montos más bajos que un edificio con servicios.",
      },
      {
        pregunta: "¿Qué pasa si compro un departamento con expensas atrasadas?",
        respuesta: "La deuda sigue con la unidad, así que el consorcio se la puede reclamar al nuevo dueño. Por eso se pide el certificado de deuda antes de escriturar y, si hay saldo, se cancela en la operación. Si tenés dudas sobre tu caso, consultalo con el escribano.",
      },
      {
        pregunta: "¿Las expensas se pueden bajar?",
        respuesta: "Las decide la asamblea de propietarios, así que solo se bajan si el consorcio aprueba recortar gastos o cambiar servicios. Un inquilino no las puede modificar, pero sí pedir ver las liquidaciones.",
      },
    ],
    relacionados: [
      { href: "/venta/departamentos", texto: "Departamentos en venta en Mar del Plata" },
      { href: "/alquiler", texto: "Alquileres en Mar del Plata" },
      { href: "/guias/requisitos-para-alquilar-en-mar-del-plata", texto: "Requisitos para alquilar en Mar del Plata" },
    ],
  },
  {
    slug: "como-funciona-un-credito-hipotecario",
    titulo: "Cómo funciona un crédito hipotecario",
    descripcion:
      "Qué es un crédito hipotecario, qué parte de la compra financia el banco, qué te piden para aprobarlo y cómo se firma la escritura con hipoteca.",
    publicado: "2026-12-17",
    secciones: [
      {
        titulo: "Qué es un crédito hipotecario",
        parrafos: [
          "Es un préstamo que te da un banco para comprar, construir o ampliar una vivienda, y que se devuelve en cuotas durante muchos años. La diferencia con otros préstamos es la garantía: la propiedad que comprás queda hipotecada a favor del banco hasta que terminás de pagar.",
          "Mientras tanto, la casa o el departamento es tuyo. Vivís ahí, lo podés alquilar según lo que permita el contrato del crédito y figura a tu nombre en la escritura. La hipoteca es una anotación en el registro que se levanta cuando cancelás la deuda.",
        ],
      },
      {
        titulo: "Qué parte de la compra financia el banco",
        parrafos: [
          "El banco no presta el total. Tasa la propiedad por su cuenta y financia una parte de ese valor o del precio de compra, el que sea menor. El resto lo tenés que poner vos, junto con los gastos de escritura, la comisión inmobiliaria y lo que cobre el propio banco por tasar y otorgar el crédito.",
          "Cada banco tiene su línea y sus condiciones, y cambian seguido: el porcentaje que financia, el plazo, si la cuota es fija o se ajusta, si es solo para vivienda única. Antes de salir a buscar, conviene hacer la simulación en dos o tres bancos para saber con cuánto ahorro propio necesitás contar.",
        ],
      },
      {
        titulo: "Qué te piden para aprobarlo",
        parrafos: [
          "Lo primero que mira el banco es cuánto ganás y de qué forma. La cuota no puede pasar de una parte de tus ingresos, así que eso define el monto máximo. Te van a pedir recibos de sueldo o, si sos independiente, constancias de inscripción y declaraciones juradas, además de revisar tu historial en el sistema financiero.",
          "Si los ingresos no alcanzan, muchos bancos aceptan sumar los de tu pareja o de un familiar como codeudor. Tener la cuenta sueldo en el mismo banco suele ayudar. La preaprobación te da una idea del monto, pero el crédito queda firme recién cuando el banco aprueba también la propiedad.",
        ],
      },
      {
        titulo: "La propiedad también tiene que pasar el filtro",
        parrafos: [
          "No cualquier inmueble es apto para crédito. El banco manda su tasador y su escribano revisa los títulos: la propiedad tiene que tener los planos aprobados, estar en condiciones de habitarse y no tener problemas de dominio. Una construcción sin declarar o un departamento sin subdivisión en propiedad horizontal pueden trabar la operación.",
          "Por eso, si vas a comprar con crédito, decilo desde el principio. Le sirve al vendedor para saber que los plazos son más largos que en una compra al contado, y te sirve a vos para no reservar algo que después el banco no acepta.",
        ],
      },
      {
        titulo: "Cómo se firma la compra",
        parrafos: [
          "La escritura con crédito se hace en un solo acto: el vendedor te transfiere la propiedad, el banco desembolsa el préstamo y, en el mismo momento, se constituye la hipoteca. En general el escribano lo designa el banco. Entre la reserva y la escritura pasan más semanas que en una compra sin financiación, porque hay que esperar la tasación y la aprobación final.",
          "Las condiciones de cada crédito, las tasas y los costos cambian, así que pedí siempre la información actualizada en el banco y consultá con el escribano lo que tenga que ver con tu caso. En Goicoechea Propiedades te podemos indicar qué propiedades de nuestra cartera están en condiciones de venderse con crédito.",
        ],
      },
    ],
    preguntas: [
      {
        pregunta: "¿Puedo usar un crédito hipotecario para comprar en pozo?",
        respuesta: "En general no, porque el banco necesita una propiedad terminada y escriturable como garantía. Algunas líneas financian la construcción o la compra de unidades a estrenar, pero cada banco define sus condiciones.",
      },
      {
        pregunta: "¿Puedo vender una propiedad que tiene hipoteca?",
        respuesta: "Sí. Lo habitual es cancelar el saldo del crédito con el dinero de la venta en el momento de escriturar, y el escribano se ocupa de levantar la hipoteca. Conviene pedir antes al banco el monto exacto que falta pagar.",
      },
      {
        pregunta: "¿Qué pasa si dejo de pagar las cuotas?",
        respuesta: "El banco puede reclamar la deuda y, como último recurso, ejecutar la hipoteca. Si ves que vas a tener problemas para pagar, hablá con el banco antes de atrasarte y consultá con un abogado si hace falta.",
      },
    ],
    relacionados: [
      { href: "/venta", texto: "Propiedades en venta en Mar del Plata" },
      { href: "/guias/boleto-de-compraventa", texto: "Boleto de compraventa: qué es y cómo funciona" },
      { href: "/tasaciones", texto: "Tasaciones" },
    ],
  },
  {
    slug: "alquiler-temporario-en-mar-del-plata",
    titulo: "Alquiler temporario en Mar del Plata: qué tener en cuenta",
    descripcion:
      "Consejos para alquilar temporario en Mar del Plata: cuándo reservar, qué preguntar, cómo pagar la seña sin riesgos y qué conviene si sos propietario.",
    publicado: "2026-12-21",
    secciones: [
      {
        titulo: "Cuándo conviene reservar",
        parrafos: [
          "En Mar del Plata la demanda se concentra en enero, febrero y los fines de semana largos. Para esas fechas, lo que está cerca de la playa o tiene cochera se reserva con semanas o meses de anticipación, y lo que queda libre a último momento suele ser lo que menos se ajusta a lo que buscabas.",
          "Fuera de temporada pasa lo contrario: hay más oferta, se puede elegir con más calma y muchos propietarios aceptan estadías más cortas o más largas que en verano. Si tus fechas son flexibles, marzo y diciembre son buenos meses para conocer la ciudad con menos gente.",
        ],
      },
      {
        titulo: "Qué preguntar antes de reservar",
        parrafos: [
          "Pedí la dirección exacta o, al menos, la cuadra, para saber a cuánto queda la playa y qué tenés cerca. Preguntá cuántas personas entran de verdad (no es lo mismo una cama que un sillón cama), si hay ropa de cama y toallas, si hay cochera o dónde se estaciona, si el edificio tiene ascensor y si se aceptan mascotas.",
          "También conviene saber el horario de entrada y salida, si hay wifi y calefacción o aire acondicionado, y qué está incluido en el precio: limpieza final, servicios, cochera. Que te manden fotos actuales de todos los ambientes, no solo del living.",
        ],
      },
      {
        titulo: "Seña, depósito y contrato",
        parrafos: [
          "Lo habitual es pagar una seña para reservar y el resto al llegar, más un depósito en garantía que se devuelve al irte si la unidad queda como la recibiste. Antes de transferir, confirmá que quien publica es el dueño o una inmobiliaria matriculada: pedí el nombre completo, buscá el aviso en más de un lugar y desconfiá de precios muy por debajo del resto o de apuros para que pagues ya.",
          "Aunque sea por pocos días, pedí algo por escrito con las fechas, la cantidad de personas, el precio total, lo que pagaste de seña, el monto del depósito y qué pasa si alguno cancela. Guardá los comprobantes de cada pago.",
        ],
      },
      {
        titulo: "Al llegar y al irte",
        parrafos: [
          "Cuando entres, recorré la unidad con quien te entrega las llaves y avisá en el momento si algo no funciona o está roto. Unas fotos con fecha te ahorran discusiones al momento de recuperar el depósito.",
          "Al irte, dejá todo como lo encontraste y acordá cómo y cuándo te devuelven el depósito. Si hubo algún daño, es mejor hablarlo ahí que por mensaje días después.",
        ],
      },
      {
        titulo: "Si sos propietario",
        parrafos: [
          "Antes de publicar, revisá que el reglamento del edificio permita el alquiler temporario y que la unidad esté en condiciones: lo que se rompe en plena temporada es difícil de arreglar a tiempo. Fotos reales y una descripción honesta evitan reclamos y malas reseñas.",
          "Hacé un inventario de lo que hay en la unidad, pedí los datos de quienes se alojan y dejá por escrito las condiciones de la estadía y del depósito. Lo que tenga que ver con impuestos, habilitaciones o un contrato puntual consultalo con un contador o un abogado, porque depende de cada caso. En Goicoechea Propiedades nos podemos ocupar de publicar tu propiedad, atender las consultas y las reservas y entregar las llaves.",
        ],
      },
    ],
    preguntas: [
      {
        pregunta: "¿Cuánta anticipación hace falta para alquilar en enero?",
        respuesta: "Depende de lo que busques. Lo más pedido, cerca del mar o con cochera, se reserva con bastante tiempo; si tus fechas son fijas, conviene empezar a buscar en la primavera.",
      },
      {
        pregunta: "¿Me devuelven la seña si cancelo?",
        respuesta: "Depende de lo que hayan acordado. Por eso es importante que las condiciones de cancelación queden por escrito antes de pagar. Si no se dijo nada y hay un conflicto, consultá con un abogado.",
      },
      {
        pregunta: "¿Puedo alquilar temporario mi departamento si el edificio no lo permite?",
        respuesta: "Si el reglamento de copropiedad lo prohíbe, el consorcio puede reclamarlo. Leé el reglamento antes de publicar y, si tenés dudas sobre cómo interpretarlo, consultá con un abogado o con la administración.",
      },
    ],
    relacionados: [
      { href: "/alquiler", texto: "Alquileres en Mar del Plata" },
      { href: "/barrios", texto: "Barrios de Mar del Plata" },
      { href: "/guias/requisitos-para-alquilar-en-mar-del-plata", texto: "Requisitos para alquilar en Mar del Plata" },
    ],
  },
  {
    slug: "gastos-de-escrituracion",
    titulo: "Gastos de escrituración: qué incluyen y quién paga cada cosa",
    descripcion:
      "Qué son los gastos de escrituración al comprar una propiedad en provincia de Buenos Aires: qué incluyen, quién los paga y cómo saber cuánto vas a gastar.",
    publicado: "2026-12-24",
    secciones: [
      {
        titulo: "Qué son los gastos de escrituración",
        parrafos: [
          "Son lo que cuesta pasar la propiedad a nombre del comprador, aparte del precio que se le paga al vendedor. Incluyen los honorarios del escribano, los impuestos que gravan la operación y los trámites que hacen falta para que la escritura sea válida y quede inscripta.",
          "Es un número que mucha gente descubre tarde. Si estás calculando cuánto necesitás para comprar, sumalo desde el principio, junto con la comisión de la inmobiliaria y lo que vayas a gastar en la mudanza o en arreglos.",
        ],
      },
      {
        titulo: "Qué incluyen",
        parrafos: [
          "Los honorarios del escribano por el estudio de títulos y la escritura; el impuesto de sellos de la provincia; los certificados e informes que pide el escribano antes de firmar, como el de dominio, el de inhibición y los de deudas de impuestos y servicios; y la inscripción de la escritura en el Registro de la Propiedad.",
          "Si comprás con crédito hipotecario, aparece otra escritura, la de la hipoteca, con sus propios honorarios y gastos. Y si hay que hacer trámites previos, como una subdivisión o un plano que no está aprobado, eso también tiene un costo que conviene conocer antes.",
        ],
      },
      {
        titulo: "Quién paga cada cosa",
        parrafos: [
          "Hay costumbres según la zona. En general, el comprador elige el escribano y paga sus honorarios, el vendedor se hace cargo de los certificados y de dejar la propiedad sin deudas, y algunos impuestos se reparten entre los dos. Pero son costumbres, no reglas fijas.",
          "Lo que vale es lo que se acuerde, así que conviene que el boleto de compraventa diga con claridad quién paga cada gasto. Si no lo dice, después cada uno interpreta lo que le conviene y la discusión aparece justo antes de firmar.",
        ],
      },
      {
        titulo: "Cómo saber cuánto vas a pagar",
        parrafos: [
          "El monto depende del valor de la propiedad, del tipo de operación y de tu situación. Por ejemplo, algunos impuestos tienen exenciones o reducciones cuando se trata de la compra de una vivienda única, y eso puede cambiar bastante el total.",
          "Lo más seguro es pedirle al escribano un presupuesto por escrito, con cada concepto separado, antes de firmar el boleto. Los porcentajes que circulan en internet sirven como idea, pero cambian con el tiempo y no contemplan tu caso.",
        ],
      },
      {
        titulo: "Cuándo y cómo se pagan",
        parrafos: [
          "Lo habitual es pagar los gastos el día de la escritura, junto con el saldo del precio. Preguntale al escribano en qué moneda y por qué medio los recibe, para no llegar ese día con una sorpresa.",
          "Si vendés, pedí con tiempo las boletas de impuestos, expensas y servicios al día: si aparecen deudas, se descuentan del precio o hay que cancelarlas antes de firmar. En Goicoechea Propiedades te acompañamos desde la reserva hasta la escritura y coordinamos con el escribano para que los números estén claros desde el principio.",
        ],
      },
    ],
    preguntas: [
      {
        pregunta: "¿Puedo elegir el escribano si soy el comprador?",
        respuesta: "En general sí: por costumbre lo propone el comprador, porque es quien paga sus honorarios. Si la compra es con crédito, el banco puede tener sus propios escribanos o condiciones.",
      },
      {
        pregunta: "¿Los gastos de escrituración se pueden financiar?",
        respuesta: "Por lo general se pagan aparte del crédito y el día de la firma. Consultalo con el banco y con el escribano antes de comprometerte, porque depende de cada línea de crédito.",
      },
      {
        pregunta: "¿Qué pasa si el boleto no dice quién paga los gastos?",
        respuesta: "Se recurre a la costumbre del lugar, pero eso deja margen para discusiones. Si ya firmaste y hay un desacuerdo, lo mejor es consultarlo con el escribano o con un abogado.",
      },
    ],
    relacionados: [
      { href: "/venta", texto: "Propiedades en venta en Mar del Plata" },
      { href: "/guias/boleto-de-compraventa", texto: "Boleto de compraventa: qué es y qué revisar" },
      { href: "/guias/como-funciona-un-credito-hipotecario", texto: "Cómo funciona un crédito hipotecario" },
    ],
  },
  {
    slug: "tasacion-de-propiedades",
    titulo: "Tasación de propiedades: qué es y cómo se hace",
    descripcion:
      "Qué es una tasación de propiedades, cómo se calcula el valor de una casa o departamento en Mar del Plata y qué conviene preparar antes de pedirla.",
    publicado: "2026-12-28",
    secciones: [
      {
        titulo: "Qué es una tasación",
        parrafos: [
          "Es la estimación de cuánto vale hoy una propiedad en el mercado, es decir, a qué precio se podría vender en un plazo razonable. No es lo que el dueño quisiera cobrar ni lo que pagó en su momento: es lo que un comprador está dispuesto a pagar por algo parecido en la misma zona.",
          "Sirve para poner un precio de venta o de alquiler, pero también para una sucesión, un divorcio, una división entre herederos o para saber cuánto vale lo que tenés antes de decidir si vender o no.",
        ],
      },
      {
        titulo: "Cómo se calcula el valor",
        parrafos: [
          "El método más usado es comparar con propiedades similares: mismo barrio, tipo, superficie y estado. Se miran las que se vendieron hace poco y las que están publicadas, sabiendo que el precio de publicación no siempre es el de cierre. A partir de ahí se ajusta según lo que tiene de más o de menos la propiedad que se tasa.",
          "En un terreno o en una propiedad que se va a reciclar o demoler, también pesa lo que se puede construir en ese lote según el código de la zona. Por eso dos casas parecidas en la misma cuadra pueden tener valores distintos.",
        ],
      },
      {
        titulo: "Qué se mira en la visita",
        parrafos: [
          "La ubicación dentro del barrio, la orientación y la luz, el estado de techos, aberturas e instalaciones, la distribución, la antigüedad y si tiene cochera, patio o balcón. En un departamento cuentan además el piso, si es frente o contrafrente, las expensas y el estado del edificio.",
          "Por eso una tasación seria se hace viendo la propiedad. Las calculadoras online dan una idea general, pero no saben si la casa tiene humedad, si el living da al pulmón de manzana o si la cocina se renovó el año pasado.",
        ],
      },
      {
        titulo: "Qué conviene tener a mano",
        parrafos: [
          "La escritura o algún dato del título, los metros cubiertos y descubiertos, los planos si los tenés y las últimas boletas de impuestos y expensas. No es obligatorio para empezar, pero ayuda a que el valor sea más preciso.",
          "Contá también lo que no se ve: una reparación pendiente, una ampliación que no está en los planos o una deuda. Es mejor que aparezca en la tasación y no cuando hay un comprador interesado y un escribano revisando los papeles.",
        ],
      },
      {
        titulo: "Tasación inmobiliaria y tasación oficial",
        parrafos: [
          "La que hace una inmobiliaria apunta al valor de mercado y se usa para salir a vender o alquilar. Para algunos trámites, como un crédito hipotecario o un juicio, el banco o el juzgado pueden pedir una tasación hecha por un profesional matriculado o por sus propios tasadores.",
          "Si la necesitás para un trámite judicial, una sucesión o un crédito, preguntá antes qué tipo de tasación aceptan. En Goicoechea Propiedades hacemos tasaciones para venta y alquiler en Mar del Plata, visitando la propiedad y comparando con lo que se está vendiendo en la zona.",
        ],
      },
    ],
    preguntas: [
      {
        pregunta: "¿Cuánto tarda una tasación?",
        respuesta: "La visita suele llevar menos de una hora. El informe con el valor puede tardar unos días, según si hace falta revisar planos o buscar ventas comparables en la zona.",
      },
      {
        pregunta: "¿Conviene publicar por encima del valor de tasación?",
        respuesta: "Un margen para negociar es habitual, pero si el precio queda muy lejos del mercado la propiedad recibe pocas consultas y pasa más tiempo publicada, lo que después termina bajando el precio.",
      },
      {
        pregunta: "¿Cada cuánto conviene volver a tasar?",
        respuesta: "Si la propiedad está a la venta y no hay consultas, o pasaron varios meses desde la última tasación, conviene revisarla. Los valores cambian con el mercado y con el estado de la propiedad.",
      },
    ],
    relacionados: [
      { href: "/tasaciones", texto: "Pedí la tasación de tu propiedad" },
      { href: "/precios", texto: "Precios de propiedades en Mar del Plata" },
      { href: "/guias/gastos-de-escrituracion", texto: "Gastos de escrituración: qué incluyen y quién paga" },
    ],
  },
  {
    slug: "documentacion-para-vender-una-propiedad",
    titulo: "Documentación para vender una propiedad: qué papeles preparar",
    descripcion:
      "Qué documentación hace falta para vender una casa o departamento en Mar del Plata, qué pide el escribano y qué conviene resolver antes de publicar.",
    publicado: "2026-12-31",
    secciones: [
      {
        titulo: "Por qué conviene ordenarla antes de publicar",
        parrafos: [
          "Cuando aparece un comprador, lo primero que hace su escribano es revisar el título y pedir certificados. Si en ese momento surge una deuda, un plano que no coincide o una sucesión sin terminar, la operación se demora semanas y a veces el comprador no espera.",
          "Juntar los papeles antes de salir a vender te deja saber de entrada si hay algo para resolver y te permite responder rápido cuando alguien hace una oferta.",
        ],
      },
      {
        titulo: "El título y los datos de los dueños",
        parrafos: [
          "La base es la escritura que te hizo dueño, o al menos sus datos para que el escribano pida una copia si no la encontrás. También el documento de identidad de todos los titulares y su estado civil.",
          "El estado civil importa más de lo que parece. Si compraste estando casado, aunque la propiedad esté a tu nombre, puede hacer falta la firma o el asentimiento de tu cónyuge. Si hay un divorcio o un fallecimiento de por medio, conviene contarlo desde el principio para ver qué papeles faltan.",
        ],
      },
      {
        titulo: "Impuestos, servicios y expensas",
        parrafos: [
          "Las últimas boletas del impuesto inmobiliario, de la tasa municipal y de los servicios sirven para mostrar que no hay deudas o para saber cuánto hay que pagar antes de escriturar. El escribano igual pide los certificados de deuda a cada organismo, pero tenerlas a mano evita sorpresas.",
          "Si es un departamento o una unidad en un PH, la administración tiene que dar un certificado de libre deuda de expensas. Preguntá también si hay expensas extraordinarias aprobadas o una obra prevista en el edificio, porque el comprador lo va a querer saber.",
        ],
      },
      {
        titulo: "Planos y construcción",
        parrafos: [
          "Lo ideal es que lo construido coincida con los planos aprobados por el municipio. Una ampliación sin declarar, un quincho o una habitación sumada en la terraza no siempre impiden vender, pero pueden complicar un crédito hipotecario del comprador o hacer que pida un descuento.",
          "En los PH y departamentos también se mira el reglamento de copropiedad y el plano de subdivisión, que dicen qué partes son de tu unidad y cuáles son comunes.",
        ],
      },
      {
        titulo: "Casos que llevan más tiempo",
        parrafos: [
          "Si la propiedad es parte de una herencia, antes de vender hace falta que la sucesión tenga la declaratoria de herederos y que el juzgado autorice la venta o se inscriba a nombre de los herederos, según el caso. También llevan trámites extra una propiedad con hipoteca, con usufructo a favor de alguien, inscripta como bien de familia o vendida por un apoderado.",
          "Ninguno de estos casos impide vender, pero cada uno tiene su camino. Lo mejor es consultarlo con un escribano o un abogado antes de firmar una reserva, para poner una fecha de escritura que se pueda cumplir. En Goicoechea Propiedades te ayudamos a revisar los papeles cuando tasamos tu propiedad, antes de publicarla.",
        ],
      },
    ],
    preguntas: [
      {
        pregunta: "¿Puedo publicar la propiedad si me falta algún papel?",
        respuesta: "Sí, pero conviene saber qué falta y cuánto puede tardar en resolverse, para no comprometer una fecha de escritura que después no se pueda cumplir.",
      },
      {
        pregunta: "¿Quién pide los certificados de dominio y de deudas?",
        respuesta: "Normalmente los pide el escribano que hace la escritura, poco antes de la firma. Lo que te toca como vendedor es dar los datos de la propiedad y pagar las deudas que aparezcan.",
      },
      {
        pregunta: "¿Qué pasa si perdí la escritura?",
        respuesta: "La propiedad sigue siendo tuya. El escribano puede pedir una copia al registro o al protocolo donde se firmó; con los datos de la propiedad alcanza para empezar.",
      },
    ],
    relacionados: [
      { href: "/tasaciones", texto: "Pedí la tasación de tu propiedad" },
      { href: "/guias/gastos-de-escrituracion", texto: "Gastos de escrituración: qué incluyen y quién paga" },
      { href: "/guias/boleto-de-compraventa", texto: "Boleto de compraventa: qué revisar antes de firmar" },
    ],
  },
];

// De la más nueva a la más vieja (las notas nuevas se agregan al final de la lista).
export function articulosRecientes() {
  return [...articulos].sort((a, b) => b.publicado.localeCompare(a.publicado));
}

export function buscarArticulo(slug: string) {
  return articulos.find((a) => a.slug === slug);
}
