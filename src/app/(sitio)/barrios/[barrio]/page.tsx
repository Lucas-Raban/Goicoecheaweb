import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Encabezado } from "@/components/Encabezado";
import { Migas } from "@/components/Migas";
import { SinPropiedades } from "@/components/SinPropiedades";
import { GrillaPropiedades } from "@/components/TarjetaPropiedad";
import { buscarBarrio, listaBarrios } from "@/lib/barrios";
import { fotos } from "@/lib/fotos";
import { nombresOperacion, type Operacion } from "@/lib/propiedad";
import { getPropiedades } from "@/lib/propiedades";
import { combinacionesConPropiedades, rangoPrecios } from "@/lib/combinaciones";
import { rutasOperacion } from "@/lib/propiedad";
import { esDelTipo, listaTipos } from "@/lib/tipos";

export function generateStaticParams() {
  return listaBarrios.map((b) => ({ barrio: b.slug }));
}

// Hasta ~155 caracteres para que Google no la corte: la frase fija y, si entra, la primera oración del barrio.
function descripcionBarrio(nombre: string, texto: string) {
  const base = `Propiedades en venta y alquiler en ${nombre}, Mar del Plata.`;
  const primera = `${texto.split(". ")[0].replace(/\.$/, "")}.`;
  return `${base} ${primera}`.length <= 155 ? `${base} ${primera}` : base;
}

export async function generateMetadata({ params }: PageProps<"/barrios/[barrio]">): Promise<Metadata> {
  const barrio = buscarBarrio((await params).barrio);
  if (!barrio) return {};
  return {
    // Arranca con "Barrio X, Mar del Plata", que es como lo busca la gente ("barrio los troncos mar del plata").
    title: `${barrio.slug === "centro" ? "Centro de Mar del Plata" : `Barrio ${barrio.nombre}, Mar del Plata`}: propiedades en venta y alquiler`,
    description: descripcionBarrio(barrio.nombre, barrio.descripcion),
    alternates: { canonical: `/barrios/${barrio.slug}` },
  };
}

const orden: Operacion[] = ["venta", "alquiler", "estudiantil"];

export default async function PaginaBarrio({ params }: PageProps<"/barrios/[barrio]">) {
  const barrio = buscarBarrio((await params).barrio);
  if (!barrio) notFound();

  const propiedades = (await getPropiedades()).filter((p) => p.barrioSlug === barrio.slug);
  // Resumen con datos reales de lo publicado: cantidad por operación y tipo, rango de precios y links a las
  // páginas tipo + barrio que tienen suficientes propiedades.
  const resumen = orden
    .map((op) => {
      const deOp = propiedades.filter((p) => p.operaciones.some((o) => o.tipo === op));
      const tipos = listaTipos
        .map((t) => ({ tipo: t, cantidad: deOp.filter((p) => esDelTipo(p.tipo, t.slug)).length }))
        .filter((t) => t.cantidad > 0);
      return { op, cantidad: deOp.length, tipos, rango: rangoPrecios(deOp, op) };
    })
    .filter((r) => r.cantidad > 0);
  const combinaciones = combinacionesConPropiedades(propiedades);

  return (
    <>
      <Encabezado etiqueta="Barrio" titulo={`Propiedades en ${barrio.nombre}`} foto={fotos.ciudad}>
        <p>{barrio.descripcion}</p>
      </Encabezado>
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <Migas
          items={[
            { nombre: "Barrios", href: "/barrios" },
            { nombre: barrio.nombre, href: `/barrios/${barrio.slug}` },
          ]}
        />
        <div className="mt-10 space-y-20">
          {propiedades.length === 0 && (
            <SinPropiedades
              titulo={`Por ahora no hay propiedades publicadas en ${barrio.nombre}`}
              mensaje="Muchas propiedades entran antes de publicarse. Contanos qué buscás y te avisamos cuando aparezca algo."
            />
          )}
          {orden.map((op) => {
            const deEstaOperacion = propiedades.filter((p) => p.operaciones.some((o) => o.tipo === op));
            if (deEstaOperacion.length === 0) return null;
            return (
              <div key={op}>
                <h2 className="mb-8 font-titulo text-3xl font-bold">
                  {nombresOperacion[op]} en {barrio.nombre}
                </h2>
                <GrillaPropiedades propiedades={deEstaOperacion} />
              </div>
            );
          })}
        </div>
      </section>
      <section className="border-t border-borde">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
          <h2 className="font-titulo text-3xl font-bold">
            {barrio.slug === "centro" ? "Vivir en el Centro de Mar del Plata" : `Barrio ${barrio.nombre}, Mar del Plata`}
          </h2>
          <p className="mt-6 max-w-3xl text-gris">{barrio.texto}</p>
        </div>
      </section>
      {resumen.length > 0 && (
        <section className="border-t border-borde">
          <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
            <h2 className="font-titulo text-3xl font-bold">Qué tenemos hoy en {barrio.nombre}</h2>
            <ul className="mt-6 max-w-3xl space-y-3 text-gris">
              {resumen.map((r) => (
                <li key={r.op}>
                  <strong className="text-azul">{nombresOperacion[r.op]}:</strong>{" "}
                  {r.tipos.map((t) => `${t.cantidad} ${t.cantidad === 1 ? t.tipo.tipo.toLowerCase() : t.tipo.plural.toLowerCase()}`).join(", ")}
                  {r.rango ? `, ${r.rango}` : ""}.{" "}
                  <Link href={rutasOperacion[r.op]} className="underline underline-offset-4">
                    Ver todo en {nombresOperacion[r.op].toLowerCase()}
                  </Link>
                </li>
              ))}
            </ul>
            {combinaciones.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
                {combinaciones.map((c) => (
                  <li key={c.ruta}>
                    <Link href={c.ruta} className="underline-offset-4 hover:underline">
                      {c.tipo.plural} {c.operacion === "venta" ? "en venta" : c.operacion === "alquiler" ? "en alquiler" : "en alquiler estudiantil"} en {barrio.nombre}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}
      <section className="border-t border-borde bg-fondo">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
          <h2 className="font-titulo text-2xl font-bold">Otros barrios</h2>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            {listaBarrios
              .filter((b) => b.slug !== barrio.slug)
              .map((b) => (
                <li key={b.slug}>
                  <Link href={`/barrios/${b.slug}`} className="underline-offset-4 hover:underline">
                    {b.nombre}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>
    </>
  );
}
