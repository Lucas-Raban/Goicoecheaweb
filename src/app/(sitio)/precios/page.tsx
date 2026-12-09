import type { Metadata } from "next";
import Link from "next/link";
import { Encabezado } from "@/components/Encabezado";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { PreguntasFrecuentes } from "@/components/PreguntasFrecuentes";
import { fotos } from "@/lib/fotos";
import { formatoPrecio, getInforme, type FilaPrecios } from "@/lib/informes";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { mes, venta, alquiler } = await getInforme();
  return {
    title: `Precios de propiedades en Mar del Plata, ${mes}`,
    description: `Cuánto cuesta un departamento, una casa o un PH en Mar del Plata en ${mes}: precios publicados en venta y alquiler, por tipo y por barrio. Se actualiza solo.`,
    alternates: { canonical: "/precios" },
    // Sin datos suficientes la página queda flaca: no se indexa hasta que haya precios para mostrar.
    ...(venta.length + alquiler.length === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

function Tabla({ titulo, filas, conM2, columna = "Tipo" }: { titulo: string; filas: FilaPrecios[]; conM2?: boolean; columna?: string }) {
  if (filas.length === 0) return null;
  return (
    <section className="mt-14">
      <h2 className="font-titulo text-3xl font-bold">{titulo}</h2>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[36rem] border-t border-borde text-left">
          <thead className="text-sm text-gris">
            <tr className="border-b border-borde">
              <th className="py-3 pr-4 font-normal">{columna}</th>
              <th className="py-3 pr-4 font-normal">Publicadas</th>
              <th className="py-3 pr-4 font-normal">Desde</th>
              <th className="py-3 pr-4 font-normal">Precio típico</th>
              <th className="py-3 pr-4 font-normal">Hasta</th>
              {conM2 && <th className="py-3 font-normal">Por m²</th>}
            </tr>
          </thead>
          <tbody>
            {filas.map((f) => (
              <tr key={f.nombre} className="border-b border-borde">
                <td className="py-3 pr-4 font-bold">
                  {f.href ? (
                    <Link href={f.href} className="underline-offset-4 hover:underline">
                      {f.nombre}
                    </Link>
                  ) : (
                    f.nombre
                  )}
                </td>
                <td className="py-3 pr-4">{f.cantidad}</td>
                <td className="py-3 pr-4">{formatoPrecio(f.moneda, f.minimo)}</td>
                <td className="py-3 pr-4 font-bold">{formatoPrecio(f.moneda, f.mediana)}</td>
                <td className="py-3 pr-4">{formatoPrecio(f.moneda, f.maximo)}</td>
                {conM2 && <td className="py-3">{f.porM2 ? formatoPrecio(f.moneda, f.porM2) : "—"}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default async function Precios() {
  const i = await getInforme();
  const depto = i.venta.find((f) => f.nombre === "Departamentos");
  const casa = i.venta.find((f) => f.nombre === "Casas");
  const preguntas = [
    depto && {
      pregunta: "¿Cuánto cuesta un departamento en Mar del Plata?",
      respuesta: `Entre los departamentos en venta que publicamos en ${i.mes}, el precio típico es ${formatoPrecio(depto.moneda, depto.mediana)}${depto.porM2 ? ` (unos ${formatoPrecio(depto.moneda, depto.porM2)} por m²)` : ""}. Van de ${formatoPrecio(depto.moneda, depto.minimo)} a ${formatoPrecio(depto.moneda, depto.maximo)} según tamaño, barrio y estado.`,
    },
    casa && {
      pregunta: "¿Cuánto cuesta una casa en Mar del Plata?",
      respuesta: `Entre las casas en venta que publicamos en ${i.mes}, el precio típico es ${formatoPrecio(casa.moneda, casa.mediana)}, con un rango de ${formatoPrecio(casa.moneda, casa.minimo)} a ${formatoPrecio(casa.moneda, casa.maximo)}.`,
    },
    {
      pregunta: "¿De dónde salen estos precios?",
      respuesta:
        "Son los precios pedidos de las propiedades que tenemos publicadas hoy, no precios de cierre ni de todo el mercado. El precio típico es la mediana: la mitad de las propiedades piden menos y la otra mitad más.",
    },
    {
      pregunta: "¿Cuánto vale mi propiedad?",
      respuesta: "Depende de la ubicación, la superficie, el estado y la demanda del momento. Te hacemos una tasación sin costo.",
    },
  ].filter(Boolean) as { pregunta: string; respuesta: string }[];

  return (
    <>
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `Precios de propiedades en Mar del Plata, ${i.mes}`,
          dateModified: i.fecha,
          author: { "@id": `${site.url}/#inmobiliaria` },
          publisher: { "@id": `${site.url}/#inmobiliaria` },
          mainEntityOfPage: `${site.url}/precios`,
        }}
      />
      <Encabezado etiqueta="Precios" titulo={`Precios de propiedades en Mar del Plata, ${i.mes}`} foto={fotos.ciudad}>
        <p>Precios publicados en venta y alquiler, por tipo de propiedad y por barrio. Se actualiza solo con cada propiedad que cargamos.</p>
      </Encabezado>
      <article className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <Migas items={[{ nombre: "Precios", href: "/precios" }]} />
        <Tabla titulo="En venta, por tipo" filas={i.venta} conM2 />
        <Tabla titulo="Departamentos en venta, por barrio" filas={i.departamentosPorBarrio} conM2 columna="Barrio" />
        <Tabla titulo="En alquiler, por mes" filas={i.alquiler} />
        <p className="mt-10 max-w-3xl text-sm text-gris">
          Precios pedidos de las {i.total} propiedades que publica Goicoechea Propiedades, no de todo el mercado. Solo se muestran grupos con al menos 3
          precios. El precio típico es la mediana; el precio por m² usa la superficie cubierta.
        </p>
      </article>
      <section className="border-t border-borde bg-fondo">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
          <PreguntasFrecuentes preguntas={preguntas} />
          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
            <li><Link href="/tasaciones" className="underline-offset-4 hover:underline">Tasá tu propiedad sin costo</Link></li>
            <li><Link href="/novedades" className="underline-offset-4 hover:underline">Propiedades nuevas</Link></li>
            <li><Link href="/guias" className="underline-offset-4 hover:underline">Guías para comprar y alquilar</Link></li>
          </ul>
        </div>
      </section>
    </>
  );
}
