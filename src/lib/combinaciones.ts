import { listaBarrios } from "./barrios";
import { rutasOperacion, type Operacion, type Propiedad } from "./propiedad";
import { esDelTipo, listaTipos } from "./tipos";

// Páginas tipo + barrio (ej. /venta/departamentos/plaza-mitre). Solo se indexan y se enlazan cuando hay
// al menos MINIMO propiedades: una página con una sola ficha es contenido flaco para Google.
export const MINIMO_COMBINACION = 3;

export const operaciones = Object.keys(rutasOperacion) as Operacion[];

export function propiedadesCombinacion(propiedades: Propiedad[], operacion: Operacion, tipo: string, barrio: string) {
  return propiedades.filter(
    (p) => p.barrioSlug === barrio && esDelTipo(p.tipo, tipo) && p.operaciones.some((o) => o.tipo === operacion),
  );
}

export function combinacionesConPropiedades(propiedades: Propiedad[], minimo = MINIMO_COMBINACION) {
  return operaciones.flatMap((operacion) =>
    listaTipos.flatMap((t) =>
      listaBarrios
        .map((b) => ({
          operacion,
          tipo: t,
          barrio: b,
          cantidad: propiedadesCombinacion(propiedades, operacion, t.slug, b.slug).length,
          ruta: `${rutasOperacion[operacion]}/${t.slug}/${b.slug}`,
        }))
        .filter((c) => c.cantidad >= minimo),
    ),
  );
}

export const parametrosCombinaciones = () =>
  listaTipos.flatMap((t) => listaBarrios.map((b) => ({ tipo: t.slug, barrio: b.slug })));

const formato = (moneda: string, valor: number) =>
  `${moneda === "USD" ? "USD" : "$"} ${new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 }).format(valor)}`;

// "desde USD 85.000 hasta USD 240.000" con los precios publicados (la moneda más usada en esa lista).
export function rangoPrecios(propiedades: Propiedad[], operacion: Operacion) {
  const precios = propiedades
    .flatMap((p) => p.operaciones.filter((o) => o.tipo === operacion && o.valor && o.moneda))
    .map((o) => ({ valor: o.valor as number, moneda: o.moneda as string }));
  if (precios.length < 2) return null;
  const usd = precios.filter((p) => p.moneda === "USD");
  const moneda = usd.length >= precios.length / 2 ? "USD" : "ARS";
  const valores = precios.filter((p) => p.moneda === moneda).map((p) => p.valor);
  if (valores.length < 2) return null;
  const min = Math.min(...valores);
  const max = Math.max(...valores);
  return min === max ? null : `desde ${formato(moneda, min)} hasta ${formato(moneda, max)}`;
}
