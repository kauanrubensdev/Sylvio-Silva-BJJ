import type { CSSProperties } from "react";
import Eyebrow from "@/components/Eyebrow";
import Photo from "@/components/Photo";
import { fotos } from "@/lib/fotos";

export default function Vitoria() {
  return (
    <section className="overflow-hidden bg-ouro text-black">
      <div className="secao wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:order-2 lg:col-span-5">
          <Eyebrow numero="03" escuro data-reveal="fade-up">
            Propósito
          </Eyebrow>
          <h2
            className="mt-4 font-display text-balance text-[clamp(2.75rem,6.2vw,5.25rem)] leading-[0.94]"
            data-reveal="text"
          >
            A maior vitória acontece fora do pódio.
          </h2>
          <p
            className="mt-5 text-base leading-relaxed text-neutral-950 sm:text-lg"
            data-reveal="fade-up"
            style={{ "--reveal-delay": "100ms" } as CSSProperties}
          >
            Cada criança que encontra no tatame um lugar para aprender, evoluir
            e acreditar em si mesma representa uma conquista. As medalhas são
            importantes, mas os valores construídos ao longo do caminho são o
            que realmente fazem a diferença.
          </p>
        </div>

        <div className="lg:order-1 lg:col-span-7" data-reveal="image">
          <Photo
            foto={fotos.vitoria}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="aspect-[3/2]"
            parallax
          />
        </div>
      </div>
    </section>
  );
}
