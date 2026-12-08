import { JsonLd } from "./JsonLd";

export type Pregunta = { pregunta: string; respuesta: string };

// Preguntas frecuentes con sus datos estructurados (FAQPage), para que Google entienda las respuestas.
export function PreguntasFrecuentes({ preguntas, titulo = "Preguntas frecuentes" }: { preguntas: Pregunta[]; titulo?: string }) {
  return (
    <>
      <h2 className="font-titulo text-3xl font-bold md:text-4xl">{titulo}</h2>
      <div className="mt-10 grid gap-x-12 md:grid-cols-2">
        {preguntas.map((p) => (
          <div key={p.pregunta} className="border-t border-borde py-6">
            <h3 className="font-bold">{p.pregunta}</h3>
            <p className="mt-2 text-gris">{p.respuesta}</p>
          </div>
        ))}
      </div>
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: preguntas.map((p) => ({
            "@type": "Question",
            name: p.pregunta,
            acceptedAnswer: { "@type": "Answer", text: p.respuesta },
          })),
        }}
      />
    </>
  );
}
