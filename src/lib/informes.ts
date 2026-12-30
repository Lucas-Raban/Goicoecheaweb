import "server-only";
import { cacheLife } from "next/cache";
import { listaBarrios } from "./barrios";
import type { Operacion, Propiedad } from "./propiedad";
import { getPropiedades } from "./propiedades";
import { esDelTipo, listaTipos } from "./tipos";

// Páginas que se actualizan solas con los datos de Tokko y el panel: /novedades (lo último que sumamos)
// y /precios (precios publicados del mes). Contenido nuevo para Google sin escribir nada a mano.
// Un grupo necesita al menos MINIMO precios para mostrarse: con uno o dos no hay "precio típico".
export const MINIMO_INFORME = 3;

const DIA = 24 * 60 * 60 * 1000;

export type FilaPrecios = {
  nombre: string;
  href: string | null;
  cantidad: number;
  moneda: "USD" | "ARS";
  minimo: number;
  mediana: number;
  maximo: number;
  // Mediana del precio por m² cubierto (o total si no hay cubierto), solo en venta.
  porM2: number | null;
};

const mediana = (valores: number[]) => {
  const v = [...valores].sort((a, b) => a - b);
  const m = Math.floor(v.length / 2);
  return v.length % 2 ? v[m] : Math.round((v[m - 1] + v[m]) / 2);
};

// Precios de una lista en la moneda más usada para esa operación (venta en USD, alquiler en pesos).
function fila(nombre: string, href: string | null, propiedades: Propiedad[], operacion: Operacion): FilaPrecios | null {
  const moneda = operacion === "venta" ? "USD" : "ARS";
  const conPrecio = propiedades.flatMap((p) => {
    const o = p.operaciones.find((o) => o.tipo === operacion && o.valor && o.moneda === moneda);
    return o ? [{ valor: o.valor as number, m2: p.superficieCubierta || p.superficieTotal }] : [];
  });
  if (conPrecio.length < MINIMO_INFORME) return null;
  const valores = conPrecio.map((c) => c.valor);
  const porM2 = conPrecio.filter((c) => c.m2 && c.m2 >= 15).map((c) => c.valor / (c.m2 as number));
  return {
    nombre,
    href,
    cantidad: conPrecio.length,
    moneda,
    minimo: Math.min(...valores),
    mediana: mediana(valores),
    maximo: Math.max(...valores),
    porM2: operacion === "venta" && porM2.length >= MINIMO_INFORME ? Math.round(mediana(porM2)) : null,
  };
}

const rutas: Record<Operacion, string> = { venta: "/venta", alquiler: "/alquiler", estudiantil: "/alquiler-estudiantil" };

function porTipo(propiedades: Propiedad[], operacion: Operacion) {
  return listaTipos.flatMap((t) => {
    const f = fila(t.plural, `${rutas[operacion]}/${t.slug}`, propiedades.filter((p) => esDelTipo(p.tipo, t.slug)), operacion);
    return f ? [f] : [];
  });
}

export async function getInforme() {
  "use cache";
  cacheLife("hours");
  const propiedades = await getPropiedades();
  const ahora = Date.now();
  const cargada = (p: Propiedad) => (p.publicadaEl ? Date.parse(p.publicadaEl) : NaN);
  const recientes = propiedades
    .filter((p) => Number.isFinite(cargada(p)))
    .sort((a, b) => cargada(b) - cargada(a));
  const desde = (dias: number) => recientes.filter((p) => ahora - cargada(p) <= dias * DIA).length;
  const departamentos = propiedades.filter((p) => esDelTipo(p.tipo, "departamentos"));

  return {
    fecha: new Date(ahora).toISOString(),
    mes: new Intl.DateTimeFormat("es-AR", { month: "long", year: "numeric", timeZone: "America/Argentina/Buenos_Aires" }).format(ahora),
    nuevasSemana: desde(7),
    nuevasMes: desde(30),
    // Las últimas cargadas; si el mes viene flojo se muestran igual las 12 más nuevas.
    recientes: recientes.slice(0, Math.max(12, desde(30))).slice(0, 24),
    total: propiedades.length,
    venta: porTipo(propiedades, "venta"),
    alquiler: porTipo(propiedades, "alquiler"),
    departamentosPorBarrio: listaBarrios.flatMap((b) => {
      const f = fila(b.nombre, `/venta/departamentos/${b.slug}`, departamentos.filter((p) => p.barrioSlug === b.slug), "venta");
      return f ? [f] : [];
    }),
  };
}

export const formatoPrecio = (moneda: "USD" | "ARS", valor: number) =>
  `${moneda === "USD" ? "USD" : "$"} ${new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 }).format(valor)}`;
