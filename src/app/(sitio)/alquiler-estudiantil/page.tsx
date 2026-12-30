import type { Metadata } from "next";
import { PaginaOperacion } from "@/components/PaginaOperacion";

export const metadata: Metadata = {
  title: "Alquiler estudiantil en Mar del Plata",
  description: "Departamentos y monoambientes en alquiler para estudiantes en Mar del Plata, cerca de las facultades. Consultá con Goicoechea Propiedades.",
  alternates: { canonical: "/alquiler-estudiantil" },
};

export default function Page() {
  return <PaginaOperacion operacion="estudiantil" ruta="/alquiler-estudiantil" />;
}
