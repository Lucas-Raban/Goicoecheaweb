import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Encabezado } from "@/components/Encabezado";
import { JsonLd } from "@/components/JsonLd";
import { Migas } from "@/components/Migas";
import { PreguntasFrecuentes } from "@/components/PreguntasFrecuentes";
import { articulos, buscarArticulo } from "@/lib/articulos";
import { fotos } from "@/lib/fotos";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return articulos.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guias/[slug]">): Promise<Metadata> {
  const a = buscarArticulo((await params).slug);
  if (!a) return {};
  return { title: a.titulo, description: a.descripcion, alternates: { canonical: `/guias/${a.slug}` } };
}

export default async function Guia({ params }: PageProps<"/guias/[slug]">) {
  const a = buscarArticulo((await params).slug);
  if (!a) notFound();

  return (
    <>
      <Encabezado etiqueta="Guía" titulo={a.titulo} foto={fotos.ciudad}>
        <p>{a.descripcion}</p>
      </Encabezado>
      <article className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <Migas
          items={[
            { nombre: "Guías", href: "/guias" },
            { nombre: a.titulo, href: `/guias/${a.slug}` },
          ]}
        />
        <div className="mt-10 max-w-3xl space-y-12">
          {a.secciones.map((s) => (
            <section key={s.titulo}>
              <h2 className="font-titulo text-3xl font-bold">{s.titulo}</h2>
              <div className="mt-4 space-y-4 text-gris">
                {s.parrafos.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}
          <p className="text-sm text-gris">
            Información general, no reemplaza el asesoramiento de un escribano o abogado para tu caso.
          </p>
        </div>
      </article>
      <section className="border-t border-borde bg-fondo">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
          <PreguntasFrecuentes preguntas={a.preguntas} />
          <h2 className="mt-16 font-titulo text-2xl font-bold">Seguí por acá</h2>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            {a.relacionados.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="underline-offset-4 hover:underline">
                  {r.texto}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.titulo,
          description: a.descripcion,
          datePublished: a.publicado,
          inLanguage: "es-AR",
          mainEntityOfPage: `${site.url}/guias/${a.slug}`,
          author: { "@id": `${site.url}/#inmobiliaria` },
          publisher: { "@id": `${site.url}/#inmobiliaria` },
        }}
      />
    </>
  );
}
