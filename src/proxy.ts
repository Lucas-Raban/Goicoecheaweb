import { NextResponse, type NextRequest } from "next/server";
import { rutasOperacion, type Operacion } from "@/lib/propiedad";
import { destinoEmprendimientoPerdido, destinoFichaPerdida, type Direcciones } from "@/lib/redirecciones";
import { buscarBarrio } from "@/lib/barrios";
import { slugify } from "@/lib/texto";
import { buscarTipo, listaTipos } from "@/lib/tipos";

// Direcciones de la web anterior (Tokko) que Google ya tiene indexadas. Redirigen con 301 para no perder posicionamiento.
// La comparación distingue mayúsculas, así /Venta redirige pero /venta sigue de largo.
const anteriores: Record<string, string> = {
  "/Venta": "/venta",
  "/Alquiler": "/alquiler",
  "/Alquiler-temporario": "/alquiler",
  "/Departamentos": "/venta/departamentos",
  "/Casas": "/venta/casas",
  "/Terrenos": "/venta/terrenos",
  "/locales": "/venta/locales",
  "/s/La-Empresa": "/nosotros",
  "/Contacto": "/contacto",
  "/Emprendimientos": "/emprendimientos",
  "/Alquileres": "/alquiler",
  "/Tasaciones": "/tasaciones",
  "/Propiedades": "/propiedades",
};

// Listados de la web anterior armados como /Casas-en-Venta, /Departamentos-en-Alquiler o
// /Departamentos-en-Venta-en-Centro: van al listado equivalente (/venta/casas, /venta/departamentos/centro).
function listadoAnterior(ruta: string) {
  const m = slugify(ruta).match(/^([a-z]+)-en-(venta|alquiler-temporario|alquiler)(?:-en-(.+))?$/);
  if (!m) return null;
  const [, tipoViejo, operacion, barrioViejo] = m;
  const base = operacion === "venta" ? "/venta" : "/alquiler";
  const tipo = listaTipos.find((t) => [t.slug, slugify(t.plural), slugify(t.tipo)].includes(tipoViejo));
  if (!tipo) return base;
  const barrio = barrioViejo ? buscarBarrio(barrioViejo) : undefined;
  return barrio ? `${base}/${tipo.slug}/${barrio.slug}` : `${base}/${tipo.slug}`;
}

const operacionDeRuta = Object.fromEntries(Object.entries(rutasOperacion).map(([op, ruta]) => [ruta.slice(1), op])) as Record<
  string,
  Operacion
>;

// Lista de direcciones que existen hoy. Se guarda un minuto en memoria para no pedirla en cada visita.
let guardadas: { datos: Direcciones; hasta: number } | null = null;

async function direcciones(request: NextRequest, actualizar = false): Promise<Direcciones | null> {
  if (!actualizar && guardadas && guardadas.hasta > Date.now()) return guardadas.datos;
  try {
    const res = await fetch(new URL("/api/direcciones", request.nextUrl.origin), { signal: AbortSignal.timeout(4000) });
    if (!res.ok) return null;
    const datos = (await res.json()) as Direcciones;
    guardadas = { datos, hasta: Date.now() + 60_000 };
    return datos;
  } catch {
    return null;
  }
}

const mover = (request: NextRequest, destino: string) => NextResponse.redirect(new URL(destino, request.url), 301);

// Con la carga en partes de Next, una página que no existe responde 200 aunque muestre "no encontrada", y Google
// la cuenta como error. Por eso las fichas y páginas que ya no existen se resuelven acá, antes de que empiece
// la página, con un 301 a donde corresponde.
export async function proxy(request: NextRequest) {
  const ruta = request.nextUrl.pathname.replace(/(.)\/$/, "$1");
  const anterior = anteriores[ruta];
  if (anterior) return mover(request, anterior);
  const listado = listadoAnterior(ruta);
  if (listado) return mover(request, listado);

  const [, seccion, a, b] = ruta.split("/");

  // La solapa Temporario pasó a ser Estudiantil (2026-12-30): los temporarios se muestran en Alquiler.
  if (seccion === "alquiler-temporario") return mover(request, ruta.replace("/alquiler-temporario", "/alquiler"));

  if (seccion === "propiedades" && a) {
    const d = await direcciones(request);
    // Si Tokko no respondió no se sabe si la propiedad sigue: no se redirige.
    if (!d?.tokko || d.propiedades.includes(a)) return NextResponse.next();
    // Antes de redirigir se confirma con la lista al día, por si la propiedad se cargó hace instantes.
    const alDia = await direcciones(request, true);
    if (!alDia?.tokko || alDia.propiedades.includes(a)) return NextResponse.next();
    return mover(request, destinoFichaPerdida(a, alDia.propiedades.map((slug) => ({ slug }))));
  }

  if (seccion === "emprendimientos" && a) {
    const d = await direcciones(request);
    if (!d || d.emprendimientos.length === 0 || d.emprendimientos.includes(a)) return NextResponse.next();
    return mover(request, destinoEmprendimientoPerdido(a, d.emprendimientos.map((slug) => ({ slug }))));
  }

  const operacion = operacionDeRuta[seccion];
  if (operacion && a) {
    const base = rutasOperacion[operacion];
    // Tipo que no existe (ej. /venta/quintas): al listado de la operación.
    if (!buscarTipo(a)) return mover(request, base);
    if (b) {
      const d = await direcciones(request);
      // Tipo + barrio sin propiedades (se vendieron todas): al listado del tipo.
      if (!d?.tokko || d.combinaciones.includes(ruta)) return NextResponse.next();
      return mover(request, `${base}/${a}`);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/Venta",
    "/Alquiler",
    "/Alquiler-temporario",
    "/Departamentos",
    "/Casas",
    "/Terrenos",
    "/locales",
    "/s/:path*",
    "/Contacto",
    "/Emprendimientos",
    "/Alquileres",
    "/Tasaciones",
    "/Propiedades",
    // Listados viejos de Tokko: /Casas-en-Venta, /Departamentos-en-Alquiler, etc.
    "/:listado([A-Za-z]+-en-[^/]+)",
    "/propiedades/:slug",
    "/emprendimientos/:slug",
    "/venta/:tipo/:barrio?",
    "/alquiler/:tipo/:barrio?",
    "/alquiler-estudiantil/:tipo/:barrio?",
    "/alquiler-temporario/:path*",
  ],
};
