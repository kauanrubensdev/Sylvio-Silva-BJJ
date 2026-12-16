import Eyebrow from "@/components/Eyebrow";
import Photo from "@/components/Photo";
import { fotos } from "@/lib/fotos";

export default function Sobre() {
  return (
    <section id="projeto" className="relative isolate">
      <div className="secao wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="revela space-y-6 lg:col-span-5">
          <Eyebrow numero="01">O Projeto</Eyebrow>
          <h2 className="titulo">Muito além do tatame.</h2>
          <p className="texto">
            O Projeto Social Sylvio Silva nasceu com o propósito de transformar
            realidades através do Jiu-Jitsu. Acreditamos que o esporte é uma
            ferramenta poderosa de inclusão, educação e desenvolvimento pessoal.
          </p>
          <p className="texto">
            Nosso trabalho busca oferecer a crianças e adolescentes
            oportunidades de crescimento, ensinando valores que acompanham cada
            aluno muito além dos treinos.
          </p>
          <p className="border-l-4 border-ouro pl-5 text-xl font-medium leading-snug text-white md:text-2xl">
            Aqui, cada treino representa uma oportunidade. Cada conquista é
            compartilhada. E cada aluno faz parte de algo maior.
          </p>
        </div>

        <div className="relative lg:col-span-7">
          <Photo
            foto={fotos.sobre}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="aspect-[4/3] lg:aspect-[5/4]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-[-1rem] bottom-[-1rem] left-4 -z-10 hidden border-2 border-ouro lg:block"
          />
        </div>
      </div>
    </section>
  );
}
