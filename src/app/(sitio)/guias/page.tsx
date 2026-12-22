import type { Metadata } from "next";
import Link from "next/link";
import { Encabezado } from "@/components/Encabezado";
import { Migas } from "@/components/Migas";
import { articulosRecientes } from "@/lib/articulos";
import { fotos } from "@/lib/fotos";

export const metadata: Metadata = {
  title: "Guías para comprar y alquilar en Mar del Plata",
  description: "Respuestas claras sobre boleto de compraventa, garantías, seguro de caución y requisitos para alquilar en Mar del Plata.",
  alternates: { canonical: "/guias" },
};

export default function Guias() {
  return (
    <>
      <Encabezado etiqueta="Guías" titulo="Guías para comprar y alquilar" foto={fotos.ciudad}>
        <p>Lo que conviene saber antes de comprar, vender o alquilar en Mar del Plata.</p>
      </Encabezado>
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <Migas items={[{ nombre: "Guías", href: "/guias" }]} />
        <ul className="mt-10 grid gap-x-10 border-t border-borde md:grid-cols-2">
          {articulosRecientes().map((a) => (
            <li key={a.slug} className="border-b border-borde py-8">
              <Link href={`/guias/${a.slug}`} className="group block">
                <h2 className="font-titulo text-3xl font-bold group-hover:underline">{a.titulo}</h2>
                <p className="mt-3 text-gris">{a.descripcion}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-gris">
          También podés ver las{" "}
          <Link href="/novedades" className="underline underline-offset-4">propiedades nuevas</Link> y los{" "}
          <Link href="/precios" className="underline underline-offset-4">precios publicados del mes</Link>, que se actualizan solos.
        </p>
      </section>
    </>
  );
}
