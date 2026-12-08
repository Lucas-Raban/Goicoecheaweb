import type { Guia } from "@/lib/guias";
import { PreguntasFrecuentes } from "./PreguntasFrecuentes";

// Texto local y preguntas frecuentes debajo del listado de una página clave.
export function GuiaLocal({ guia }: { guia: Guia }) {
  return (
    <section className="border-t border-borde">
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <h2 className="font-titulo text-3xl font-bold md:text-4xl">{guia.titulo}</h2>
        <div className="mt-6 max-w-3xl space-y-4 text-gris">
          {guia.parrafos.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-16">
          <PreguntasFrecuentes preguntas={guia.preguntas} />
        </div>
      </div>
    </section>
  );
}
