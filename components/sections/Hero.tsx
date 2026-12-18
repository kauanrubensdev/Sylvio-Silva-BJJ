import Image from "next/image";
import { logo, sylvioHero } from "@/lib/fotos";

const valores = [
  "Jiu-Jitsu",
  "Disciplina",
  "Respeito",
  "Inclusão Social",
  "Superação",
  "Um time, uma família",
] as const;

function MarqueeGrupo({
  itensOcultos = false,
}: {
  itensOcultos?: boolean;
}) {
  return (
    <span
      aria-hidden={itensOcultos || undefined}
      className="flex shrink-0 items-center"
    >
      {valores.map((item) => (
        <span key={item} className="inline-flex items-center">
          <span className="px-4 font-display text-xl tracking-[0.12em] uppercase md:px-5 md:text-2xl">
            {item}
          </span>
          <span aria-hidden="true" className="text-sm font-black opacity-60">
            •
          </span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="inicio"
      className="flex min-h-svh flex-col bg-[#060606] lg:h-svh lg:min-h-[640px] lg:overflow-hidden"
    >
      <div className="relative isolate flex flex-1 flex-col overflow-hidden pt-[var(--header-h)]">
        {/* Base grafite cinematográfica */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-30 bg-[radial-gradient(ellipse_80%_75%_at_18%_45%,#161616_0%,#070707_55%,#000000_100%)]"
        />

        {/* Iluminação dourada sutil atrás do retrato */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_65%_42%_at_50%_24%,rgba(242,184,7,0.18)_0%,transparent_70%)] lg:bg-[radial-gradient(ellipse_46%_70%_at_73%_55%,rgba(242,184,7,0.20)_0%,rgba(242,184,7,0.06)_44%,transparent_74%)]"
        />

        {/* Marca-d'água discreta da logo oficial */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 -z-20 hidden w-[58%] items-center justify-center overflow-hidden lg:flex"
        >
          <Image
            src={logo}
            alt=""
            width={520}
            height={520}
            className="opacity-[0.045] select-none"
          />
        </div>

        {/* Filete arquitetônico minimalista */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[54%] -z-10 hidden border-l border-white/[0.04] lg:block"
        />

        <div className="wrap relative flex w-full flex-1 flex-col justify-center gap-4 lg:flex-row lg:items-stretch lg:justify-between lg:gap-0">
          {/* Conteúdo editorial à esquerda (no desktop) / abaixo da foto (no mobile) */}
          <div className="relative z-20 order-2 flex w-full flex-col justify-center pb-8 pt-1 lg:order-1 lg:w-[52%] lg:py-6">
            <div className="mb-3.5 flex items-center gap-3.5 sm:mb-4 lg:mb-5">
              <span aria-hidden="true" className="h-9 w-1 shrink-0 bg-ouro" />
              <div className="leading-tight">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/95 sm:text-sm">
                  Projeto Social Sylvio Silva
                </p>
                <p className="mt-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-ouro sm:text-xs">
                  Santa Luzia — MG
                </p>
              </div>
            </div>

            <h1 className="font-display text-[clamp(2.65rem,min(4.8vw,7.8svh),5.5rem)] leading-[0.9] tracking-[0.015em] uppercase">
              <span className="block text-white">
                Para muitos,
                <br />o chão é o fim.
              </span>
              <span className="mt-2 block text-ouro sm:mt-2.5">
                Para nós,
                <br />é só o começo.
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg lg:mt-5">
              Transformando vidas dentro e fora do tatame através do Jiu-Jitsu,
              da disciplina e do respeito.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-7">
              <a href="#projeto" className="btn btn-ouro w-full sm:w-auto">
                Conheça nosso projeto
              </a>
              <a href="#apoiar" className="btn btn-linha w-full sm:w-auto">
                Quero apoiar
              </a>
            </div>
          </div>

          {/* Retrato de Sylvio — acima do texto no mobile, à direita ocupando a altura no desktop */}
          <div className="pointer-events-none relative order-1 mx-auto mt-3 w-[min(74vw,17.5rem)] aspect-[1200/1260] shrink-0 sm:w-[min(54vw,22rem)] lg:order-2 lg:mx-0 lg:mt-0 lg:flex lg:w-[48%] lg:aspect-auto lg:items-end lg:justify-end lg:pt-4">
            <Image
              src={sylvioHero.src}
              alt={sylvioHero.alt}
              preload
              fetchPriority="high"
              quality={85}
              sizes="(min-width: 1024px) 48vw, 80vw"
              className="size-full object-contain object-bottom [mask-image:linear-gradient(to_right,transparent_0%,black_12%,black_100%)] lg:h-full lg:max-h-[820px] lg:w-auto lg:max-w-none"
            />
            {/* Integração suave da base no mobile */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-[#060606] via-[#060606]/35 to-transparent lg:hidden"
            />
          </div>
        </div>
      </div>

      {/* Faixa Dourada Inferior — parte da primeira dobra */}
      <div
        aria-label="Valores do projeto"
        className="relative z-20 flex h-12 shrink-0 items-center overflow-hidden border-y border-black/15 bg-ouro text-black md:h-[54px]"
      >
        <div className="hero-marquee">
          <div className="flex shrink-0 items-center">
            <MarqueeGrupo />
            <span className="hero-marquee-dup flex shrink-0 items-center">
              <MarqueeGrupo itensOcultos />
            </span>
          </div>
          <div
            aria-hidden="true"
            className="hero-marquee-dup flex shrink-0 items-center"
          >
            <MarqueeGrupo itensOcultos />
            <MarqueeGrupo itensOcultos />
          </div>
        </div>
      </div>
    </section>
  );
}
