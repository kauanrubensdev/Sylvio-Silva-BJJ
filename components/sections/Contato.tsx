import type { CSSProperties } from "react";
import { MapPin, MessageCircle } from "lucide-react";
import Eyebrow from "@/components/Eyebrow";
import Logo from "@/components/Logo";
import InstagramIcon from "@/components/icons/Instagram";
import { apoioUrl, participarUrl, site } from "@/lib/config";

export default function Contato() {
  return (
    <section id="contato" className="border-t border-white/10 bg-carvao">
      <div className="secao wrap flex flex-col items-center text-center">
        <Logo
          size={96}
          alt="Logo do Projeto Social Sylvio Silva"
          className="mb-6"
        />
        <Eyebrow numero="06" data-reveal="fade-up">
          Contato
        </Eyebrow>
        <h2 className="titulo mt-4" data-reveal="text">
          Venha fazer parte do nosso time.
        </h2>
        <p
          className="texto mt-4 text-center"
          data-reveal="fade-up"
          style={{ "--reveal-delay": "90ms" } as CSSProperties}
        >
          Quer conhecer o projeto, saber mais sobre as aulas ou contribuir com
          nossa missão? Entre em contato com nossa equipe.
        </p>

        <div
          data-reveal="fade-up"
          style={{ "--reveal-delay": "150ms" } as CSSProperties}
          className="mt-8 grid w-full max-w-3xl gap-px border border-white/15 bg-white/15 text-left sm:grid-cols-2"
        >
          <div className="bg-black/40 p-6">
            <h3 className="font-display text-2xl tracking-wide text-ouro">
              Como participar
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-nevoa">
              Para pais, responsáveis, crianças e adolescentes que desejam
              conhecer o projeto e receber orientações sobre como participar
              das aulas no bairro São Benedito.
            </p>
          </div>
          <div className="bg-black/40 p-6">
            <h3 className="font-display text-2xl tracking-wide text-ouro">
              Como apoiar
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-nevoa">
              Para pessoas, empresas, doadores de kimonos e voluntários que
              desejam contribuir com equipamentos, patrocínio ou apoio às
              atividades do projeto.
            </p>
          </div>
        </div>

        <p className="mt-7 font-semibold text-white">{site.nome}</p>
        <p className="mt-1.5 flex items-center justify-center gap-2 text-sm text-nevoa sm:text-base">
          <MapPin size={18} className="shrink-0 text-ouro" aria-hidden="true" />
          <span>{site.local}</span>
        </p>

        <div
          data-reveal="fade-up"
          style={{ "--reveal-delay": "210ms" } as CSSProperties}
          className="mt-7 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap"
        >
          {site.whatsapp ? (
            <>
              <a
                href={participarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ouro min-h-13 px-7"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>Participar pelo WhatsApp</span>
              </a>
              <a
                href={apoioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-linha min-h-13 px-7"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>Apoiar pelo WhatsApp</span>
              </a>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-linha min-h-13 px-7"
              >
                <InstagramIcon size={18} />
                <span>{site.instagramHandle}</span>
              </a>
            </>
          ) : (
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ouro min-h-13 px-7"
            >
              <InstagramIcon size={20} />
              <span>Falar pelo Instagram · {site.instagramHandle}</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
