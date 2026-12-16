"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/config";

export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, []);
  const links = nav.map(([t, h]) => (
    <a key={h} href={h} onClick={() => setOpen(false)} className="py-3 text-sm hover:text-ouro">{t}</a>
  ));
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur">
      <div className="wrap flex h-18 items-center justify-between gap-4">
        <a href="#inicio" className="flex items-center gap-3">
          {site.logo ? (
            <Image src={site.logo} alt="" width={44} height={44} />
          ) : (
            <span aria-hidden className="faixa w-11 shrink-0" />
          )}
          <span className="font-display text-xl leading-none">Sylvio Silva<span className="block text-base text-ouro">Projeto Social</span></span>
        </a>
        <nav aria-label="Principal" className="hidden gap-7 lg:flex">{links}</nav>
        <a href="#contato" className="btn btn-ouro hidden lg:inline-flex">Faça parte</a>
        <button className="p-3 lg:hidden" aria-expanded={open} aria-controls="menu" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="menu" aria-label="Menu móvel" className="wrap flex max-h-[calc(100dvh-4.5rem)] flex-col overflow-y-auto pb-5 lg:hidden">
          {links}
          <a href="#contato" onClick={() => setOpen(false)} className="btn btn-ouro mt-2">Faça parte</a>
        </nav>
      )}
    </header>
  );
}
