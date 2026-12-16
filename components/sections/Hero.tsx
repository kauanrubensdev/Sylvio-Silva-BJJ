import Eyebrow from "@/components/Eyebrow";
import Photo from "@/components/Photo";
import { fotos } from "@/lib/fotos";

export default function Hero() {
  return (
    <section id="inicio">
      <div className="relative isolate flex min-h-[min(86svh,44rem)] items-end overflow-hidden md:min-h-[min(92svh,54rem)]">
        <Photo
          foto={fotos.hero}
          preload
          quality={85}
          sizes="100vw"
          imgClassName="object-[50%_22%] sm:object-[50%_36%]"
          className="!absolute inset-0 -z-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/45 to-black/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 lg:bg-linear-to-r lg:from-black/80 lg:via-black/35 lg:to-transparent"
        />

        <div className="wrap w-full pt-24 pb-12 sm:pt-28 sm:pb-16 md:pb-20">
          <Eyebrow className="mb-4 sm:mb-5">
            Projeto Social Sylvio Silva | Santa Luzia — MG
          </Eyebrow>
          <h1 className="font-display text-balance text-[clamp(2.5rem,7.8vw,6.75rem)] leading-[0.94]">
            <span className="block text-white">Para muitos, o chão é o fim.</span>
            <span className="block text-ouro">Para nós, é só o começo.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg md:text-xl">
            Transformando vidas dentro e fora do tatame através do Jiu-Jitsu, da
            disciplina e do respeito.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <a href="#projeto" className="btn btn-ouro w-full sm:w-auto">
              Conheça nosso projeto
            </a>
            <a href="#apoiar" className="btn btn-linha w-full sm:w-auto">
              Quero apoiar
            </a>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="faixa" />
    </section>
  );
}
