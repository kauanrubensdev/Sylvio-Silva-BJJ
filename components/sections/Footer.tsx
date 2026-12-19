import { MapPin, MessageCircle } from "lucide-react";
import Logo from "@/components/Logo";
import InstagramIcon from "@/components/icons/Instagram";
import { contato, nav, participarUrl, site } from "@/lib/config";

const obterAnoAtual = () => new Date().getFullYear();

export default function Footer() {
  const anoAtual = obterAnoAtual();
  return (
    <footer className="bg-black">
      <div aria-hidden="true" className="faixa" />
      <div className="wrap py-10">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 lg:flex-row lg:items-center">
          <div className="flex items-center gap-4">
            <Logo size={52} alt="" />
            <div>
              <p className="font-semibold text-white">{site.nome}</p>
              <p className="mt-0.5 font-display text-2xl leading-none text-ouro sm:text-3xl">
                Um time. Uma família.
              </p>
            </div>
          </div>

          <nav aria-label="Rodapé">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {[...nav, contato].map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="inline-block py-1 text-white/85 transition-colors hover:text-ouro"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-sm text-nevoa md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={participarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/90 transition-colors hover:text-ouro"
            >
              <MessageCircle
                size={16}
                className="shrink-0 text-ouro"
                aria-hidden="true"
              />
              <span>WhatsApp {site.whatsappFormatado}</span>
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/90 transition-colors hover:text-ouro"
            >
              <InstagramIcon size={16} />
              <span>{site.instagramHandle}</span>
            </a>
            <a
              href={site.endereco.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-ouro"
            >
              <MapPin
                size={15}
                className="shrink-0 text-ouro"
                aria-hidden="true"
              />
              <span>{site.endereco.completo}</span>
            </a>
          </div>

          <p>
            © {anoAtual} {site.nome}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
