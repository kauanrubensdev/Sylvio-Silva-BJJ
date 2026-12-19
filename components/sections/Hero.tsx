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
      className="flex shrink-0 items-center whitespace-nowrap"
    >
      {valores.map((item) => (
        <span key={item} className="inline-flex items-center">
          <span className="px-5 font-hero text-lg font-extrabold tracking-[0.06em] uppercase italic sm:text-xl md:px-7 md:text-[1.45rem]">
            {item}
          </span>
          <span
            aria-hidden="true"
            className="size-1.5 shrink-0 rounded-full bg-black/75"
          />
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="inicio"
      className="flex min-h-[min(100svh,680px)] flex-col bg-[#060606] sm:min-h-[min(100svh,760px)] lg:h-svh lg:min-h-[640px] lg:overflow-hidden"
    >
      <div className="relative isolate flex flex-1 flex-col overflow-hidden pt-[var(--header-h)]">
        {/* Base grafite cinematográfica contínua */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-30 bg-[radial-gradient(ellipse_90%_80%_at_20%_40%,#171717_0%,#080808_55%,#000000_100%)]"
        />

        {/* Iluminação dourada sutil atrás do retrato */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_80%_68%_at_76%_52%,rgba(242,184,7,0.24)_0%,rgba(242,184,7,0.08)_46%,transparent_76%)] lg:bg-[radial-gradient(ellipse_48%_74%_at_75%_54%,rgba(242,184,7,0.22)_0%,rgba(242,184,7,0.06)_45%,transparent_75%)]"
        />

        {/* Marca-d'água discreta da logo oficial */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 -z-20 hidden w-[56%] items-center justify-center overflow-hidden lg:flex"
        >
          <Image
            src={logo}
            alt=""
            width={540}
            height={540}
            className="opacity-[0.045] select-none"
          />
        </div>

        {/* Filete arquitetônico minimalista */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[54%] -z-10 hidden border-l border-white/[0.045] lg:block"
        />

        {/* Scrim direcional suave apenas à esquerda no mobile, preservando o brilho do rosto */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-[15] w-[72%] bg-linear-to-r from-[#060606]/92 via-[#060606]/58 to-transparent lg:hidden"
        />

        <div className="wrap relative flex w-full flex-1 flex-col justify-center lg:flex-row lg:items-stretch lg:justify-between">
          {/* Retrato de Sylvio — ancorado à direita/base no mobile, coluna direita no desktop */}
          <div className="pointer-events-none absolute right-[-20%] bottom-0 z-10 w-[min(102vw,26rem)] sm:right-[-6%] sm:w-[min(74vw,29rem)] lg:static lg:order-2 lg:mr-[-2%] lg:flex lg:w-[50%] lg:items-end lg:justify-end lg:pt-2">
            <Image
              src={sylvioHero.src}
              alt={sylvioHero.alt}
              preload
              fetchPriority="high"
              quality={85}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="block h-auto w-full object-contain object-bottom [mask-image:linear-gradient(to_right,transparent_0%,black_12%,black_100%)] lg:h-full lg:max-h-[860px] lg:w-auto lg:max-w-none lg:[mask-image:linear-gradient(to_right,transparent_0%,black_11%,black_100%)]"
            />
          </div>

          {/* Conteúdo editorial à esquerda */}
          <div className="relative z-20 flex w-full flex-col justify-center pb-8 pt-10 sm:pb-12 sm:pt-12 lg:order-1 lg:w-[50%] lg:py-8">
            <div className="mb-3 flex items-center gap-3 sm:mb-4 lg:mb-5">
              <span aria-hidden="true" className="h-8 w-1 shrink-0 bg-ouro sm:h-9" />
              <div className="leading-tight">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white/95 sm:text-sm">
                  Projeto Social Sylvio Silva
                </p>
                <p className="mt-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-ouro sm:text-xs">
                  Santa Luzia — MG
                </p>
              </div>
            </div>

            <h1 className="font-hero text-[clamp(2.35rem,9.8vw,3.35rem)] leading-[0.98] font-extrabold tracking-[-0.005em] uppercase italic drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] sm:text-[clamp(3.3rem,8.4vw,4.5rem)] sm:leading-[0.96] lg:text-[clamp(3.75rem,min(5.7vw,9.2svh),6.1rem)] lg:leading-[0.95]">
              <span className="block text-white">
                Para muitos,
                <br />o chão é o fim.
              </span>
              <span className="mt-2 block text-ouro sm:mt-2.5 lg:mt-3">
                Para nós,
                <br />é só o começo.
              </span>
            </h1>

            <p className="mt-4 max-w-[14.5rem] text-[0.92rem] leading-snug text-white/92 sm:max-w-[20rem] sm:text-lg sm:leading-relaxed lg:mt-5 lg:max-w-[26rem]">
              Transformando vidas dentro e fora do tatame através do Jiu-Jitsu,
              da disciplina e do respeito.
            </p>

            <div className="mt-5 flex w-[min(100%,14.5rem)] flex-col gap-2.5 sm:w-auto sm:flex-row sm:gap-3 lg:mt-7">
              <a
                href="#turmas"
                className="btn btn-ouro min-h-11 w-full px-4 py-2.5 text-xs sm:min-h-[3.125rem] sm:w-auto sm:px-6 sm:py-3 sm:text-sm"
              >
                Quero participar
              </a>
              <a
                href="#apoiar"
                className="btn btn-linha min-h-11 w-full bg-black/55 px-4 py-2.5 text-xs backdrop-blur-[2px] sm:min-h-[3.125rem] sm:w-auto sm:px-6 sm:py-3 sm:text-sm"
              >
                Quero apoiar
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Faixa Dourada Inferior — parte da primeira dobra */}
      <section
        aria-label="Valores do projeto"
        className="relative z-20 flex h-11 shrink-0 items-center overflow-hidden border-t-2 border-black/15 bg-ouro text-black shadow-[0_-8px_24px_rgba(0,0,0,0.45)] sm:h-12 md:h-[56px]"
      >
        <p className="sr-only">Valores do projeto: {valores.join(", ")}.</p>
        <div aria-hidden="true" className="hero-marquee">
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
      </section>
    </section>
  );
}
