"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Photo from "@/components/Photo";
import { site, type Foto } from "@/lib/config";

const vazias: Foto[] = ["Treinos", "Alunos", "Competições", "Momentos especiais"].map((categoria) => ({ src: "", alt: categoria, categoria }));

export default function Gallery() {
  const fotos = site.galeria.length ? site.galeria : vazias;
  const dialog = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const passo = (n: number) => setI((v) => (v + n + fotos.length) % fotos.length);
  const atual = fotos[i];
  return (
    <section id="galeria" className="secao wrap">
      <h2 className="titulo">Galeria</h2>
      <ul className="mt-10 grid auto-rows-[11rem] grid-cols-2 gap-2 md:auto-rows-[15rem] md:grid-cols-4">
        {fotos.map((f, n) => (
          <li key={n} className={["col-span-2 row-span-2", "col-span-2", "", ""][n % 4]}>
            <button disabled={!f.src} onClick={() => { setI(n); dialog.current?.showModal(); }} className="group relative h-full w-full text-left enabled:cursor-zoom-in">
              <Photo src={f.src} alt={f.alt} className="h-full transition group-enabled:group-hover:brightness-110" />
              <span className="absolute left-0 top-0 bg-ouro px-3 py-1 text-sm font-semibold text-black">{f.categoria}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} aria-label="Foto ampliada" onKeyDown={(e) => { if (e.key === "ArrowLeft") passo(-1); if (e.key === "ArrowRight") passo(1); }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-4 text-white">
        {atual.src && (
          <div className="flex h-full flex-col gap-3">
            <button onClick={() => dialog.current?.close()} aria-label="Fechar" className="self-end p-3"><X /></button>
            <div className="relative flex-1"><Image src={atual.src} alt={atual.alt} fill sizes="100vw" className="object-contain" /></div>
            <div className="flex items-center justify-between gap-3">
              <button onClick={() => passo(-1)} aria-label="Foto anterior" className="p-3"><ChevronLeft /></button>
              <p aria-live="polite" className="text-center text-sm">{atual.alt} ({i + 1}/{fotos.length})</p>
              <button onClick={() => passo(1)} aria-label="Próxima foto" className="p-3"><ChevronRight /></button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
