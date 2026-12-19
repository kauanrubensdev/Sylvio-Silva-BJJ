import type { CSSProperties } from "react";
import Eyebrow from "@/components/Eyebrow";
import Photo from "@/components/Photo";
import { fotos } from "@/lib/fotos";

export default function Sobre() {
  return (
    <section id="projeto" className="bg-black">
      <div className="secao wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="space-y-5 lg:col-span-5">
          <Eyebrow numero="01" data-reveal="fade-up">
            O Projeto
          </Eyebrow>
          <h2 className="titulo" data-reveal="text">
            Muito além do tatame.
          </h2>
          <p
            className="texto"
            data-reveal="fade-up"
            style={{ "--reveal-delay": "90ms" } as CSSProperties}
          >
            O Projeto Social Sylvio Silva utiliza o Jiu-Jitsu para abrir novos
            caminhos no bairro São Benedito, em Santa Luzia. Por meio do
            esporte, oferecemos a crianças e adolescentes um espaço acolhedor de
            convivência, aprendizado e crescimento.
          </p>
          <p
            className="texto"
            data-reveal="fade-up"
            style={{ "--reveal-delay": "180ms" } as CSSProperties}
          >
            No dia a dia do tatame, cultivamos compromisso, constância e
            espírito de equipe — valores que acompanham cada aluno na escola, em
            casa e na comunidade.
          </p>
          <p
            className="border-l-4 border-ouro pl-4 text-lg font-medium leading-snug text-white sm:text-xl"
            data-reveal="fade-up"
            style={{ "--reveal-delay": "260ms" } as CSSProperties}
          >
            Mais do que formar atletas, queremos contribuir para a formação de
            pessoas.
          </p>
        </div>

        <div className="lg:col-span-7" data-reveal="image">
          <Photo
            foto={fotos.sobre}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="aspect-[4/3] lg:aspect-[5/4]"
            parallax
          />
        </div>
      </div>
    </section>
  );
}
