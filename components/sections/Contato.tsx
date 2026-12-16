import { MapPin, MessageCircle } from "lucide-react";
import Eyebrow from "@/components/Eyebrow";
import Logo from "@/components/Logo";
import InstagramIcon from "@/components/icons/Instagram";
import { apoioUrl, site } from "@/lib/config";

export default function Contato() {
  return (
    <section id="contato" className="bg-carvao">
      <div className="secao wrap flex flex-col items-center text-center">
        <Logo
          size={112}
          alt="Logo do Projeto Social Sylvio Silva"
          className="mb-8"
        />
        <Eyebrow numero="06">Contato</Eyebrow>
        <h2 className="titulo mt-4">Venha fazer parte do nosso time.</h2>
        <p className="mt-6 text-lg font-semibold text-white">{site.nome}</p>
        <p className="mt-2 flex items-center justify-center gap-2 text-nevoa">
          <MapPin size={18} className="shrink-0 text-ouro" aria-hidden="true" />
          <span>{site.local}</span>
        </p>

        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <a
            href={site.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ouro min-h-14 px-8 text-lg"
          >
            <InstagramIcon size={20} />
            <span>{site.instagramHandle}</span>
          </a>
          <a
            href={site.instagramDM}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-linha min-h-14"
          >
            Enviar mensagem
          </a>
          {site.whatsapp && (
            <a
              href={apoioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-linha min-h-14"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>Chamar no WhatsApp</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
