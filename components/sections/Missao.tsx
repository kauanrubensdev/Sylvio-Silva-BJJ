import { Handshake, Sprout, Target, Users } from "lucide-react";
import Eyebrow from "@/components/Eyebrow";
import Photo from "@/components/Photo";
import { fotos } from "@/lib/fotos";

const pilares = [
  {
    numero: "01",
    Icon: Target,
    nome: "Disciplina",
    desc: "O compromisso com o treino ensina responsabilidade, dedicação e perseverança.",
  },
  {
    numero: "02",
    Icon: Handshake,
    nome: "Respeito",
    desc: "Aprender a respeitar o próximo, os professores, os colegas e a si mesmo.",
  },
  {
    numero: "03",
    Icon: Sprout,
    nome: "Oportunidade",
    desc: "Aproximar crianças e adolescentes do esporte e oferecer novas perspectivas de futuro.",
  },
  {
    numero: "04",
    Icon: Users,
    nome: "Família",
    desc: "Construir um ambiente de união, apoio, acolhimento e crescimento coletivo.",
  },
] as const;

export default function Missao() {
  return (
    <section id="missao" className="bg-white text-black">
      <div className="secao wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="self-start lg:sticky lg:top-28">
          <Eyebrow numero="02" escuro>
            Nossa Missão
          </Eyebrow>
          <h2 className="titulo mt-4">
            Formando pessoas. Construindo futuros.
          </h2>
          <Photo
            foto={fotos.missao}
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="mt-10 aspect-[4/3]"
          />
        </div>

        <ol>
          {pilares.map(({ numero, Icon, nome, desc }) => (
            <li
              key={nome}
              className="revela grid grid-cols-[auto_1fr] gap-6 border-t border-black/15 py-8 first:border-t-2 first:border-black"
            >
              <span className="grid size-14 shrink-0 place-items-center bg-black text-ouro">
                <Icon size={26} aria-hidden="true" />
              </span>
              <div>
                <span className="text-sm font-semibold tracking-widest text-black/50">
                  {numero}
                </span>
                <h3 className="mt-1 font-display text-4xl leading-none">
                  {nome}
                </h3>
                <p className="mt-2 text-lg leading-relaxed text-neutral-700">
                  {desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
