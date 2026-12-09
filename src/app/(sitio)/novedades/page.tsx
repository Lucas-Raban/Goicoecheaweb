import type { Metadata } from "next";
import Link from "next/link";
import { Encabezado } from "@/components/Encabezado";
import { Migas } from "@/components/Migas";
import { GrillaPropiedades } from "@/components/TarjetaPropiedad";
import { fotos } from "@/lib/fotos";
import { getInforme } from "@/lib/informes";

export const metadata: Metadata = {
  title: "Propiedades nuevas en Mar del Plata",
  description:
    "Las últimas propiedades que sumamos en venta y alquiler en Mar del Plata, de la más nueva a la más vieja. Se actualiza cada vez que cargamos una.",
  alternates: { canonical: "/novedades" },
};

const veces = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

export default async function Novedades() {
  const i = await getInforme();
  const resumen =
    i.nuevasSemana > 0
      ? `Esta semana sumamos ${veces(i.nuevasSemana, "propiedad nueva", "propiedades nuevas")}, y ${i.nuevasMes} en los últimos 30 días.`
      : i.nuevasMes > 0
        ? `En los últimos 30 días sumamos ${veces(i.nuevasMes, "propiedad nueva", "propiedades nuevas")}.`
        : "Estas son las últimas propiedades que cargamos.";

  return (
    <>
      <Encabezado etiqueta="Novedades" titulo="Propiedades nuevas en Mar del Plata" foto={fotos.ciudad}>
        <p>{resumen}</p>
      </Encabezado>
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <Migas items={[{ nombre: "Novedades", href: "/novedades" }]} />
        <div className="mt-10">
          <GrillaPropiedades propiedades={i.recientes} />
        </div>
        <p className="mt-14 text-gris">
          Hoy tenemos {i.total} propiedades publicadas. Mirá{" "}
          <Link href="/propiedades" className="underline underline-offset-4">
            todas
          </Link>{" "}
          o los{" "}
          <Link href="/precios" className="underline underline-offset-4">
            precios publicados del mes
          </Link>
          .
        </p>
      </section>
    </>
  );
}
