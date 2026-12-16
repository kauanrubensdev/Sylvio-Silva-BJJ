import Eyebrow from "@/components/Eyebrow";
import Photo from "@/components/Photo";
import { fotos } from "@/lib/fotos";

export default function Sobre() {
  return (
    <section id="projeto" className="bg-black">
      <div className="secao wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="revela space-y-5 lg:col-span-5">
          <Eyebrow numero="01">O Projeto</Eyebrow>
          <h2 className="titulo">Muito além do tatame.</h2>
          <p className="texto">
            O Projeto Social Sylvio Silva acredita que o Jiu-Jitsu pode
            transformar vidas. Por meio do esporte, buscamos oferecer a crianças
            e adolescentes oportunidades de desenvolvimento, convivência e
            aprendizado.
          </p>
          <p className="texto">
            Dentro do tatame, ensinamos disciplina, respeito e perseverança.
            Fora dele, incentivamos valores que ajudam nossos alunos a construir
            novos caminhos.
          </p>
          <p className="border-l-4 border-ouro pl-4 text-lg font-medium leading-snug text-white sm:text-xl">
            Mais do que formar atletas, queremos contribuir para a formação de
            pessoas.
          </p>
        </div>

        <div className="lg:col-span-7">
          <Photo
            foto={fotos.sobre}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="aspect-[4/3] lg:aspect-[5/4]"
          />
        </div>
      </div>
    </section>
  );
}
