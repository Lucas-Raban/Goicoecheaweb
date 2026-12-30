import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buscarBarrio } from "@/lib/barrios";
import { MINIMO_COMBINACION, propiedadesCombinacion, rangoPrecios } from "@/lib/combinaciones";
import { fotos } from "@/lib/fotos";
import { nombresOperacion, rutasOperacion, type Operacion } from "@/lib/propiedad";
import { getPropiedades } from "@/lib/propiedades";
import { buscarTipo } from "@/lib/tipos";
import { Encabezado } from "./Encabezado";
import { Migas } from "./Migas";
import { GrillaPropiedades } from "./TarjetaPropiedad";

const enOperacion: Record<Operacion, string> = { venta: "en venta", alquiler: "en alquiler", estudiantil: "en alquiler estudiantil" };
const fotoOperacion: Record<Operacion, string> = { venta: fotos.venta, alquiler: fotos.alquiler, estudiantil: fotos.estudiantil };

async function datos(operacion: Operacion, tipoSlug: string, barrioSlug: string) {
  const tipo = buscarTipo(tipoSlug);
  const barrio = buscarBarrio(barrioSlug);
  if (!tipo || !barrio) return null;
  const propiedades = propiedadesCombinacion(await getPropiedades(), operacion, tipo.slug, barrio.slug);
  const titulo = `${tipo.plural} ${enOperacion[operacion]} en ${barrio.nombre}`;
  return { tipo, barrio, propiedades, titulo };
}

export async function metadataTipoBarrio(operacion: Operacion, tipo: string, barrio: string): Promise<Metadata> {
  const d = await datos(operacion, tipo, barrio);
  if (!d || d.propiedades.length === 0) return {};
  const rango = rangoPrecios(d.propiedades, operacion);
  return {
    title: `${d.titulo}, Mar del Plata`,
    description: `${d.propiedades.length} ${d.tipo.plural.toLowerCase()} ${enOperacion[operacion]} en ${d.barrio.nombre}, Mar del Plata${rango ? `, ${rango}` : ""}. Fotos reales y datos completos.`,
    alternates: { canonical: `${rutasOperacion[operacion]}/${d.tipo.slug}/${d.barrio.slug}` },
    ...(d.propiedades.length < MINIMO_COMBINACION ? { robots: { index: false, follow: true } } : {}),
  };
}

export async function PaginaTipoBarrio({ operacion, tipo, barrio }: { operacion: Operacion; tipo: string; barrio: string }) {
  const d = await datos(operacion, tipo, barrio);
  // Sin propiedades no hay página: evita cientos de combinaciones vacías.
  if (!d || d.propiedades.length === 0) notFound();
  const ruta = rutasOperacion[operacion];
  const rango = rangoPrecios(d.propiedades, operacion);
  const cantidad = d.propiedades.length;

  return (
    <>
      <Encabezado etiqueta={nombresOperacion[operacion]} titulo={`${d.titulo}, Mar del Plata`} foto={fotoOperacion[operacion]}>
        <p>
          {cantidad} {cantidad === 1 ? "opción disponible" : "opciones disponibles"}
          {rango ? `, ${rango}` : ""}.
        </p>
      </Encabezado>
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <Migas
          items={[
            { nombre: nombresOperacion[operacion], href: ruta },
            { nombre: d.tipo.plural, href: `${ruta}/${d.tipo.slug}` },
            { nombre: d.barrio.nombre, href: `${ruta}/${d.tipo.slug}/${d.barrio.slug}` },
          ]}
        />
        <div className="mt-10">
          <GrillaPropiedades propiedades={d.propiedades} />
        </div>
      </section>
      <section className="border-t border-borde">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
          <h2 className="font-titulo text-3xl font-bold">Sobre {d.barrio.nombre}</h2>
          <p className="mt-6 max-w-3xl text-gris">{d.barrio.descripcion}</p>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <li>
              <Link href={`${ruta}/${d.tipo.slug}`} className="underline-offset-4 hover:underline">
                Todos los {d.tipo.plural.toLowerCase()} {enOperacion[operacion]} en Mar del Plata
              </Link>
            </li>
            <li>
              <Link href={`/barrios/${d.barrio.slug}`} className="underline-offset-4 hover:underline">
                Todas las propiedades en {d.barrio.nombre}
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
