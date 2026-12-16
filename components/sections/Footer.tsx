import { MapPin } from "lucide-react";
import Logo from "@/components/Logo";
import InstagramIcon from "@/components/icons/Instagram";
import { contato, nav, site } from "@/lib/config";

export default function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer className="bg-black">
      <div aria-hidden="true" className="faixa" />
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex items-center gap-4 self-start">
          <Logo size={64} alt="" />
          <div>
            <p className="font-semibold text-white">{site.nome}</p>
            <p className="mt-1 font-display text-3xl leading-none text-ouro">
              Um time. Uma família.
            </p>
          </div>
        </div>

        <nav aria-label="Rodapé">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-nevoa">
            Navegação
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[...nav, contato].map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-block py-0.5 text-white/85 transition-colors hover:text-ouro"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-nevoa">
            Contato
          </p>
          <div className="mt-4 space-y-3 text-sm">
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/85 transition-colors hover:text-ouro"
            >
              <InstagramIcon size={18} />
              <span>{site.instagramHandle}</span>
            </a>
            <p className="flex items-start gap-2 text-nevoa">
              <MapPin
                size={18}
                className="mt-0.5 shrink-0 text-ouro"
                aria-hidden="true"
              />
              <span>{site.local}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col justify-between gap-2 py-6 text-sm text-nevoa sm:flex-row">
          <p>
            © {ano} {site.nome}. Todos os direitos reservados.
          </p>
          <p>{site.cidade}</p>
        </div>
      </div>
    </footer>
  );
}
