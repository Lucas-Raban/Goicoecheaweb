import { metadataTipoBarrio, PaginaTipoBarrio } from "@/components/PaginaTipoBarrio";
import { parametrosCombinaciones } from "@/lib/combinaciones";

export const generateStaticParams = parametrosCombinaciones;

export async function generateMetadata({ params }: PageProps<"/alquiler/[tipo]/[barrio]">) {
  const { tipo, barrio } = await params;
  return metadataTipoBarrio("alquiler", tipo, barrio);
}

export default async function Page({ params }: PageProps<"/alquiler/[tipo]/[barrio]">) {
  const { tipo, barrio } = await params;
  return <PaginaTipoBarrio operacion="alquiler" tipo={tipo} barrio={barrio} />;
}
