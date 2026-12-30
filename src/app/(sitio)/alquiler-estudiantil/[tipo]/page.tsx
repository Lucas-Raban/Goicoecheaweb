import { metadataTipo, PaginaTipo, parametrosTipos } from "@/components/PaginaTipo";

export const generateStaticParams = parametrosTipos;

export async function generateMetadata({ params }: PageProps<"/alquiler-estudiantil/[tipo]">) {
  return metadataTipo("estudiantil", (await params).tipo);
}

export default async function Page({ params }: PageProps<"/alquiler-estudiantil/[tipo]">) {
  return <PaginaTipo operacion="estudiantil" slug={(await params).tipo} />;
}
