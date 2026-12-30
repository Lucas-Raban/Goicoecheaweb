import { metadataTipoBarrio, PaginaTipoBarrio } from "@/components/PaginaTipoBarrio";
import { parametrosCombinaciones } from "@/lib/combinaciones";

export const generateStaticParams = parametrosCombinaciones;

export async function generateMetadata({ params }: PageProps<"/alquiler-estudiantil/[tipo]/[barrio]">) {
  const { tipo, barrio } = await params;
  return metadataTipoBarrio("estudiantil", tipo, barrio);
}

export default async function Page({ params }: PageProps<"/alquiler-estudiantil/[tipo]/[barrio]">) {
  const { tipo, barrio } = await params;
  return <PaginaTipoBarrio operacion="estudiantil" tipo={tipo} barrio={barrio} />;
}
