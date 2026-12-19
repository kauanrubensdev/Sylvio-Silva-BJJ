import type { CSSProperties } from "react";
import { HandCoins, HeartHandshake, Megaphone, Shirt } from "lucide-react";
import Eyebrow from "@/components/Eyebrow";
import PixDoacao from "@/components/PixDoacao";
import { apoioUrl, site } from "@/lib/config";

const possibilidades = [
  {
    Icon: HandCoins,
    nome: "Contribuição financeira",
    desc: "Doe qualquer valor via Pix logo abaixo ou entre em contato para contribuir com o projeto.",
  },
  {
    Icon: Shirt,
    nome: "Kimonos e equipamentos",
    desc: "Ajude a ampliar o acesso dos alunos aos materiais necessários para a prática esportiva.",
  },
  {
    Icon: Megaphone,
    nome: "Apoio e patrocínio",
    desc: "Empresas e parceiros podem contribuir para fortalecer o trabalho desenvolvido pelo projeto.",
  },
  {
    Icon: HeartHandshake,
    nome: "Voluntariado",
    desc: "Coloque seu tempo, conhecimento e habilidades à disposição dessa iniciativa.",
  },
] as const;

export default function Apoiar() {
  return (
    <section id="apoiar" className="border-t border-white/10 bg-tinta">
      <div className="secao wrap grid items-start gap-10 pb-0 lg:grid-cols-12 lg:gap-14">
        <div className="self-start lg:sticky lg:top-28 lg:col-span-5">
          <Eyebrow numero="05" data-reveal="fade-up">
            Como Apoiar
          </Eyebrow>
          <h2 className="titulo mt-4" data-reveal="text">
            Faça parte dessa transformação.
          </h2>
          <p
            className="texto mt-5"
            data-reveal="fade-up"
            style={{ "--reveal-delay": "90ms" } as CSSProperties}
          >
            Um projeto social cresce quando pessoas acreditam no mesmo
            propósito. Cada apoio fortalece as aulas e amplia o alcance do nosso
            trabalho com os alunos.
          </p>
          <a
            href={apoioUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal="fade-up"
            style={{ "--reveal-delay": "170ms" } as CSSProperties}
            className="btn btn-ouro mt-7"
          >
            Quero apoiar o projeto
            <span className="sr-only">
              {" "}
              (abre em nova aba: {site.whatsapp ? "WhatsApp" : "Instagram"})
            </span>
          </a>
          <p
            className="mt-4 max-w-sm text-sm leading-relaxed text-nevoa"
            data-reveal="fade-up"
            style={{ "--reveal-delay": "240ms" } as CSSProperties}
          >
            {site.whatsapp
              ? `Atendimento direto pelo WhatsApp oficial ou pelo Instagram ${site.instagramHandle}.`
              : `Entre em contato pelo nosso Instagram oficial: ${site.instagramHandle}.`}
          </p>
        </div>

        <ul
          data-reveal-stagger
          className="divide-y divide-white/15 border-y border-white/15 lg:col-span-7"
        >
          {possibilidades.map(({ Icon, nome, desc }, index) => (
            <li
              key={nome}
              data-reveal="stagger"
              style={{ "--reveal-delay": `${index * 120}ms` } as CSSProperties}
              className="grid grid-cols-[auto_1fr] items-start gap-5 py-6 sm:gap-6 sm:py-7"
            >
              <span className="mt-0.5 grid size-12 shrink-0 place-items-center border border-ouro/40 bg-ouro/10 text-ouro">
                <Icon size={22} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-3xl leading-none text-white sm:text-4xl">
                  {nome}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-nevoa sm:text-lg">
                  {desc}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap pb-[clamp(3.75rem,7.5vw,6.5rem)]">
        <PixDoacao />
      </div>
    </section>
  );
}
