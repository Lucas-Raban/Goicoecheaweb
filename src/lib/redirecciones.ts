import { rutasOperacion, type Operacion } from "./propiedad";
import { listaTipos } from "./tipos";
import { slugify } from "./texto";

// Último tramo de la dirección: en Tokko es el ID (4762187) y en el panel el código. No cambia aunque
// cambien el tipo, la operación, el barrio o los ambientes, que también forman parte de la dirección.
const ultimoTramo = (slug: string) => slug.split("-").pop() ?? "";

// A dónde mandar una ficha que ya no existe con esa dirección (Google la tiene guardada y daba 404):
// 1. Si la propiedad sigue publicada con otra dirección (se editó en Tokko o en el panel), a su ficha nueva.
// 2. Si se vendió o se borró, al listado de su operación y tipo, que se lee de la misma dirección
//    (departamento-venta-chauvin-2-ambientes-4762187 → /venta/departamentos).
export function destinoFichaPerdida(slug: string, propiedades: { slug: string }[]): string {
  const tramo = ultimoTramo(slug);
  const misma = tramo ? propiedades.find((p) => ultimoTramo(p.slug) === tramo) : undefined;
  if (misma) return `/propiedades/${misma.slug}`;

  const partes = slug.split("-");
  const operacion = (["estudiantil", "alquiler", "venta"] as Operacion[]).find((op) => partes.includes(op));
  const tipo = listaTipos.find((t) => slug.startsWith(`${slugify(t.tipo)}-`));
  if (operacion && tipo) return `${rutasOperacion[operacion]}/${tipo.slug}`;
  if (operacion) return rutasOperacion[operacion];
  return "/propiedades";
}

// Emprendimientos de Tokko: la dirección termina en el ID. Si cambió el nombre, se va a la nueva; si no, al listado.
export function destinoEmprendimientoPerdido(slug: string, emprendimientos: { slug: string }[]): string {
  const tramo = ultimoTramo(slug);
  const mismo = /^\d+$/.test(tramo) ? emprendimientos.find((e) => ultimoTramo(e.slug) === tramo) : undefined;
  return mismo ? `/emprendimientos/${mismo.slug}` : "/emprendimientos";
}

// Lo que el proxy necesita saber para mandar con 301 las direcciones que ya no existen. Se arma en /api/direcciones.
export type Direcciones = {
  // false si Tokko no respondió: en ese caso no se redirige nada de forma permanente.
  tokko: boolean;
  propiedades: string[];
  emprendimientos: string[];
  // Páginas tipo + barrio con al menos una propiedad (ej. /venta/departamentos/centro).
  combinaciones: string[];
};
