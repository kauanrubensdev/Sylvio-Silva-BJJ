import type { CSSProperties } from "react";
import { Handshake, Sprout, Target, Users } from "lucide-react";
import Eyebrow from "@/components/Eyebrow";

const pilares = [
  {
    Icon: Target,
    nome: "Disciplina",
    desc: "O compromisso com o treino ensina responsabilidade, dedicação e perseverança.",
  },
  {
    Icon: Handshake,
    nome: "Respeito",
    desc: "Aprender a respeitar o próximo, os professores, os colegas e a si mesmo.",
  },
  {
    Icon: Sprout,
    nome: "Oportunidade",
    desc: "Aproximar crianças e adolescentes do esporte e oferecer novas perspectivas de futuro.",
  },
  {
    Icon: Users,
    nome: "Família",
    desc: "Construir um ambiente de união, apoio, acolhimento e crescimento coletivo.",
  },
] as const;

export default function Missao() {
  return (
    <section id="missao" className="bg-white text-black">
      <div className="secao wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="self-start lg:sticky lg:top-28 lg:col-span-5">
          <Eyebrow numero="02" escuro data-reveal="fade-up">
            Nossa Missão
          </Eyebrow>
          <h2 className="titulo mt-4" data-reveal="text">
            Formando pessoas. Construindo futuros.
          </h2>
          <p
            className="mt-5 max-w-md text-base leading-relaxed text-neutral-700 md:text-lg"
            data-reveal="fade-up"
            style={{ "--reveal-delay": "100ms" } as CSSProperties}
          >
            Os quatro pilares que orientam cada treino e fortalecem o caráter
            dos nossos alunos dentro e fora do tatame.
          </p>
        </div>

        <ul
          data-reveal-stagger
          className="divide-y divide-black/15 border-y-2 border-black lg:col-span-7"
        >
          {pilares.map(({ Icon, nome, desc }, index) => (
            <li
              key={nome}
              data-reveal="stagger"
              style={{ "--reveal-delay": `${index * 120}ms` } as CSSProperties}
              className="grid grid-cols-[auto_1fr] items-start gap-5 py-6 sm:gap-6 sm:py-7"
            >
              <span className="mt-0.5 grid size-12 shrink-0 place-items-center border border-black/15 bg-ouro/25 text-black">
                <Icon size={22} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-3xl leading-none sm:text-4xl">
                  {nome}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-neutral-700 sm:text-lg">
                  {desc}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
