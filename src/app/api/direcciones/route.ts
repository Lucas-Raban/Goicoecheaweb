import { connection } from "next/server";
import { getEmprendimientos } from "@/lib/emprendimientos";
import { rutasOperacion } from "@/lib/propiedad";
import { getPropiedades } from "@/lib/propiedades";
import type { Direcciones } from "@/lib/redirecciones";
import { esDelTipo, listaTipos } from "@/lib/tipos";

// Direcciones que existen hoy en la web. La usa el proxy (src/proxy.ts) para mandar con 301 las fichas y
// páginas que Google tiene guardadas pero ya no existen, antes de que la página empiece a cargar.
export async function GET() {
  // Se arma en cada pedido (las listas de Tokko y del panel ya vienen de su propio caché de un minuto),
  // para que una propiedad recién cargada no quede redirigida por una lista vieja.
  await connection();
  const [propiedades, emprendimientos] = await Promise.all([getPropiedades(), getEmprendimientos()]);
  const combinaciones = new Set(
    propiedades.flatMap((p) =>
      p.operaciones.flatMap((o) =>
        listaTipos.filter((t) => esDelTipo(p.tipo, t.slug)).map((t) => `${rutasOperacion[o.tipo]}/${t.slug}/${p.barrioSlug}`),
      ),
    ),
  );
  const respuesta: Direcciones = {
    tokko: propiedades.some((p) => p.origen === "tokko"),
    propiedades: propiedades.map((p) => p.slug),
    emprendimientos: emprendimientos.map((e) => e.slug),
    combinaciones: [...combinaciones],
  };
  return Response.json(respuesta, { headers: { "cache-control": "no-store" } });
}
