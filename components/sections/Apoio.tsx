import { HandCoins, Shirt, Megaphone, HeartHandshake, AtSign, MessageCircle, MapPin } from "lucide-react";
import { apoioUrl, nav, site } from "@/lib/config";

const formas = [
  [HandCoins, "Contribuição financeira"], [Shirt, "Doação de kimonos e equipamentos"],
  [Megaphone, "Apoio e patrocínio"], [HeartHandshake, "Voluntariado"],
] as const;
const externo = { target: "_blank", rel: "noopener noreferrer" };

export function Apoiar() {
  return (
    <section id="apoiar" className="bg-carvao">
      <div className="secao wrap grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="titulo">Faça parte dessa transformação.</h2>
          <p className="texto mt-5">Um projeto social cresce quando pessoas acreditam no mesmo propósito. Você também pode fazer parte dessa história.</p>
          <a href={apoioUrl} {...externo} className="btn btn-ouro mt-8">Quero apoiar o projeto</a>
        </div>
        <ul className="divide-y divide-white/15">
          {formas.map(([Icon, nome]) => (
            <li key={nome} className="revela flex items-center gap-5 py-6 text-lg"><Icon aria-hidden className="shrink-0 text-ouro" />{nome}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Contato() {
  return (
    <section id="contato" className="secao wrap text-center">
      <h2 className="titulo">Venha fazer parte do nosso time.</h2>
      <p className="mt-6 font-semibold">{site.nome}</p>
      <p className="mt-2 flex items-center justify-center gap-2 text-nevoa"><MapPin aria-hidden size={18} className="shrink-0 text-ouro" />{site.local}</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <a href={site.instagram} {...externo} className="btn btn-ouro"><AtSign aria-hidden size={18} />projetosylviosilva no Instagram</a>
        {site.whatsapp && <a href={apoioUrl} {...externo} className="btn btn-linha"><MessageCircle aria-hidden size={18} />Chamar no WhatsApp</a>}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div aria-hidden className="faixa" />
      <div className="wrap space-y-6 py-12">
        <p className="font-display text-4xl">Um time. Uma família.</p>
        <p className="text-nevoa">{site.nome}, Santa Luzia — MG</p>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
          {nav.map(([t, h]) => <a key={h} href={h} className="hover:text-ouro">{t}</a>)}
          <a href={site.instagram} {...externo} className="hover:text-ouro">Instagram</a>
        </nav>
        <p className="text-sm text-nevoa">© {new Date().getFullYear()} {site.nome}. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
