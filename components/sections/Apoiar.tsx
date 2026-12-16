import { HandCoins, HeartHandshake, Megaphone, Shirt } from "lucide-react";
import Eyebrow from "@/components/Eyebrow";
import Photo from "@/components/Photo";
import { apoioUrl, site } from "@/lib/config";
import { fotos } from "@/lib/fotos";

const possibilidades = [
  { Icon: HandCoins, nome: "Contribuição financeira" },
  { Icon: Shirt, nome: "Doação de kimonos e equipamentos" },
  { Icon: Megaphone, nome: "Apoio e patrocínio" },
  { Icon: HeartHandshake, nome: "Voluntariado" },
] as const;

export default function Apoiar() {
  return (
    <section id="apoiar" className="relative isolate overflow-hidden">
      <Photo
        foto={fotos.apoiar}
        sizes="100vw"
        className="!absolute inset-0 -z-20"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/75" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-black via-black/80 to-black/50"
      />

      <div className="secao wrap grid items-center gap-12 lg:grid-cols-2">
        <div className="revela">
          <Eyebrow numero="05">Como Apoiar</Eyebrow>
          <h2 className="titulo mt-4">Faça parte dessa transformação.</h2>
          <p className="texto mt-5">
            Um projeto social cresce quando pessoas acreditam no mesmo
            propósito. Você também pode fazer parte dessa história.
          </p>
          <a
            href={apoioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ouro mt-8"
          >
            Quero apoiar o projeto
            <span className="sr-only"> (abre o Instagram em nova aba)</span>
          </a>
          <p className="mt-4 text-sm text-nevoa">
            O contato é feito por mensagem no Instagram oficial{" "}
            {site.instagramHandle}.
          </p>
        </div>

        <ul className="grid gap-px bg-white/15 sm:grid-cols-2">
          {possibilidades.map(({ Icon, nome }) => (
            <li
              key={nome}
              className="revela flex flex-col gap-4 bg-black/70 p-7 backdrop-blur-sm"
            >
              <Icon size={28} className="text-ouro" aria-hidden="true" />
              <span className="font-display text-3xl leading-tight text-white">
                {nome}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
