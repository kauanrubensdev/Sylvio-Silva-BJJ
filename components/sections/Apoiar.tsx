import { HandCoins, HeartHandshake, Megaphone, Shirt } from "lucide-react";
import Eyebrow from "@/components/Eyebrow";
import { apoioUrl, site } from "@/lib/config";

const possibilidades = [
  {
    Icon: HandCoins,
    nome: "Contribuição financeira",
    desc: "Entre em contato para conhecer as formas de contribuir com o projeto.",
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
      <div className="secao wrap grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="revela lg:col-span-5">
          <Eyebrow numero="05">Como Apoiar</Eyebrow>
          <h2 className="titulo mt-4">Faça parte dessa transformação.</h2>
          <p className="texto mt-5">
            Um projeto social cresce quando pessoas acreditam no mesmo
            propósito. Cada contribuição fortalece o nosso trabalho e ajuda a
            ampliar as oportunidades oferecidas aos alunos.
          </p>
          <a
            href={apoioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ouro mt-7"
          >
            Quero apoiar o projeto
            <span className="sr-only">
              {" "}
              (abre em nova aba: {site.whatsapp ? "WhatsApp" : "Instagram"})
            </span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-nevoa">
            {site.whatsapp
              ? `Atendimento direto pelo WhatsApp oficial ou pelo Instagram ${site.instagramHandle}.`
              : `Enquanto não há WhatsApp cadastrado, o contato é feito pelo Instagram oficial ${site.instagramHandle}.`}
          </p>
        </div>

        <ul className="divide-y divide-white/15 border-y border-white/15 lg:col-span-7">
          {possibilidades.map(({ Icon, nome, desc }) => (
            <li
              key={nome}
              className="revela grid grid-cols-[auto_1fr] items-start gap-5 py-6 sm:gap-6"
            >
              <span className="mt-1 grid size-11 shrink-0 place-items-center border border-ouro/40 bg-ouro/10 text-ouro">
                <Icon size={20} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-3xl leading-none text-white sm:text-[2rem]">
                  {nome}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-nevoa">
                  {desc}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
