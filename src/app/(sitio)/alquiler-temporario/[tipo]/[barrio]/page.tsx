import { metadataTipoBarrio, PaginaTipoBarrio } from "@/components/PaginaTipoBarrio";
import { parametrosCombinaciones } from "@/lib/combinaciones";

export const generateStaticParams = parametrosCombinaciones;

export async function generateMetadata({ params }: PageProps<"/alquiler-temporario/[tipo]/[barrio]">) {
  const { tipo, barrio } = await params;
  return metadataTipoBarrio("temporario", tipo, barrio);
}

export default async function Page({ params }: PageProps<"/alquiler-temporario/[tipo]/[barrio]">) {
  const { tipo, barrio } = await params;
  return <PaginaTipoBarrio operacion="temporario" tipo={tipo} barrio={barrio} />;
}
