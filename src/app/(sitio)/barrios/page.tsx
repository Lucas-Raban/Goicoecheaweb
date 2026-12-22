import type { Metadata } from "next";
import Link from "next/link";
import { Encabezado } from "@/components/Encabezado";
import { Migas } from "@/components/Migas";
import { PreguntasFrecuentes } from "@/components/PreguntasFrecuentes";
import { listaBarrios } from "@/lib/barrios";
import { fotos } from "@/lib/fotos";

export const metadata: Metadata = {
  title: "Barrios de Mar del Plata",
  description: "Propiedades en venta y alquiler por barrio en Mar del Plata: Centro, Plaza Mitre, Chauvin, La Perla, Güemes, Playa Grande y más.",
  alternates: { canonical: "/barrios" },
};

export default function Barrios() {
  return (
    <>
      <Encabezado etiqueta="Barrios" titulo="Barrios de Mar del Plata" foto={fotos.hero}>
        <p>Cómo es cada zona y qué propiedades tenemos en cada una.</p>
      </Encabezado>
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <Migas items={[{ nombre: "Barrios", href: "/barrios" }]} />
        <ul className="mt-10 grid gap-x-10 border-t border-borde md:grid-cols-2">
          {listaBarrios.map((b) => (
            <li key={b.slug} className="border-b border-borde py-8">
              <Link href={`/barrios/${b.slug}`} className="group block">
                <h2 className="font-titulo text-3xl font-bold group-hover:underline">{b.nombre}</h2>
                <p className="mt-3 text-gris">{b.descripcion}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="border-t border-borde bg-fondo">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
          <PreguntasFrecuentes
            preguntas={[
              {
                pregunta: "¿Cuál es el mejor barrio para vivir en Mar del Plata?",
                respuesta: "Depende de lo que busques. Centro y Plaza Mitre tienen todos los servicios a mano; Playa Grande, La Perla y Stella Maris están cerca del mar; Los Troncos y Chauvin son más residenciales; Sierra de los Padres es para quien quiere verde y espacio.",
              },
              {
                pregunta: "¿Qué barrio conviene para invertir y alquilar?",
                respuesta: "Los departamentos chicos en zonas céntricas y cerca de la costa (Centro, Plaza Mitre, La Perla, Güemes) se alquilan todo el año y en temporada.",
              },
              {
                pregunta: "¿Dónde hay casas con jardín?",
                respuesta: "En Los Troncos, Chauvin y Stella Maris hay casas y chalets en barrio; en Sierra de los Padres y Batán se consiguen lotes más grandes.",
              },
              {
                pregunta: "¿Trabajan en todos los barrios?",
                respuesta: "Sí, vendemos, alquilamos y tasamos en toda Mar del Plata y alrededores. La oficina está en Alberti 1550, en la zona del Aldrey.",
              },
            ]}
          />
        </div>
      </section>
    </>
  );
}
