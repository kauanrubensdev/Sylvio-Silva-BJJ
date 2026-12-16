import { Dumbbell, Handshake, DoorOpen, Users } from "lucide-react";
import Photo from "@/components/Photo";
import { site } from "@/lib/config";

export function Sobre() {
  return (
    <section id="projeto" className="secao wrap grid items-center gap-12 lg:grid-cols-2">
      <div className="revela space-y-5">
        <h2 className="titulo">Muito além do tatame.</h2>
        <p className="texto">O Projeto Social Sylvio Silva nasceu com o propósito de transformar realidades através do Jiu-Jitsu. Acreditamos que o esporte é uma ferramenta poderosa de inclusão, educação e desenvolvimento pessoal.</p>
        <p className="texto">Nosso trabalho busca oferecer a crianças e adolescentes oportunidades de crescimento, ensinando valores que acompanham cada aluno muito além dos treinos.</p>
        <p className="texto !text-white">Aqui, cada treino representa uma oportunidade. Cada conquista é compartilhada. E cada aluno faz parte de algo maior.</p>
      </div>
      <Photo src={site.fotos.sobre} alt="Alunos reunidos no tatame" className="aspect-[4/5]" />
    </section>
  );
}

const pilares = [
  [Dumbbell, "Disciplina", "O compromisso com o treino ensina responsabilidade, dedicação e perseverança."],
  [Handshake, "Respeito", "Aprender a respeitar o próximo, os professores, os colegas e a si mesmo."],
  [DoorOpen, "Oportunidade", "Aproximar crianças e adolescentes do esporte e oferecer novas perspectivas de futuro."],
  [Users, "Família", "Construir um ambiente de união, apoio, acolhimento e crescimento coletivo."],
] as const;

export function Missao() {
  return (
    <section id="missao" className="bg-white text-black">
      <div className="secao wrap">
        <h2 className="titulo max-w-3xl">Formando pessoas. Construindo futuros.</h2>
        <ul className="mt-14 border-t-2 border-black">
          {pilares.map(([Icon, nome, desc]) => (
            <li key={nome} className="revela grid gap-3 border-b border-black/20 py-7 md:grid-cols-2 md:items-center">
              <h3 className="flex items-center gap-4 font-display text-4xl"><Icon aria-hidden className="bg-ouro p-2" size={44} />{nome}</h3>
              <p className="max-w-lg leading-7 text-neutral-700">{desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Vitoria() {
  return (
    <section className="bg-ouro text-black">
      <div className={`secao wrap grid items-center gap-12 ${site.fotos.vitoria ? "lg:grid-cols-2" : ""}`}>
        <div className="revela">
          <h2 className="titulo !text-[clamp(3rem,8vw,6.5rem)]">A maior vitória acontece fora do pódio.</h2>
          <p className="mt-6 max-w-xl leading-7">Cada criança que encontra no tatame um lugar para aprender, evoluir e acreditar em si mesma representa uma conquista. As medalhas são importantes, mas os valores construídos ao longo do caminho são o que realmente fazem a diferença.</p>
        </div>
        {site.fotos.vitoria && <Photo src={site.fotos.vitoria} alt="Momento do projeto no tatame" className="aspect-[4/3]" />}
      </div>
    </section>
  );
}
