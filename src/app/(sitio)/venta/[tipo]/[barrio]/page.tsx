import { metadataTipoBarrio, PaginaTipoBarrio } from "@/components/PaginaTipoBarrio";
import { parametrosCombinaciones } from "@/lib/combinaciones";

export const generateStaticParams = parametrosCombinaciones;

export async function generateMetadata({ params }: PageProps<"/venta/[tipo]/[barrio]">) {
  const { tipo, barrio } = await params;
  return metadataTipoBarrio("venta", tipo, barrio);
}

export default async function Page({ params }: PageProps<"/venta/[tipo]/[barrio]">) {
  const { tipo, barrio } = await params;
  return <PaginaTipoBarrio operacion="venta" tipo={tipo} barrio={barrio} />;
}
