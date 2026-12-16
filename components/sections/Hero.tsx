import Photo from "@/components/Photo";
import { site } from "@/lib/config";

export default function Hero() {
  return (
    <section id="inicio">
      <div className="relative isolate flex min-h-[calc(100svh-6rem)] items-end">
        {site.fotos.hero ? (
          <Photo src={site.fotos.hero} alt="Alunos do projeto treinando Jiu-Jitsu" priority sizes="100vw" className="!absolute inset-0 -z-20" />
        ) : (
          /* padrão de tatame enquanto não há foto */
          <div aria-hidden className="absolute inset-0 -z-20 bg-[linear-gradient(#ffffff14_1px,transparent_1px),linear-gradient(90deg,#ffffff14_1px,transparent_1px)] bg-[size:12rem_6rem]" />
        )}
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/70 to-black/20" />
        <div className="wrap w-full py-14">
          <p className="mb-5 border-l-4 border-ouro pl-3 text-sm font-semibold">Projeto Social Sylvio Silva | Santa Luzia — MG</p>
          <h1 className="font-display text-balance text-[clamp(3.25rem,8.5vw,7.25rem)] leading-[.92]">
            <span className="block">Para muitos, o chão é o fim.</span>
            <span className="block text-ouro">Para nós, é só o começo.</span>
          </h1>
          <p className="texto mt-6 !text-white">Transformando vidas dentro e fora do tatame através do Jiu-Jitsu, da disciplina e do respeito.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#projeto" className="btn btn-ouro">Conheça nosso projeto</a>
            <a href="#apoiar" className="btn btn-linha">Quero apoiar</a>
          </div>
        </div>
      </div>
      <div aria-hidden className="faixa" />
    </section>
  );
}
