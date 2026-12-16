"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Eyebrow from "@/components/Eyebrow";
import Logo from "@/components/Logo";
import { galeria } from "@/lib/fotos";

const layoutGrades = [
  {
    item: "aspect-[4/3] sm:col-span-2 lg:col-span-7 lg:row-span-2 lg:aspect-auto",
    sizes: "(min-width: 1024px) 58vw, 100vw",
  },
  {
    item: "aspect-[4/3] lg:col-span-5 lg:row-span-2 lg:aspect-auto",
    sizes: "(min-width: 1024px) 42vw, (min-width: 640px) 50vw, 100vw",
  },
  {
    item: "aspect-[4/3] lg:col-span-6 lg:row-span-2 lg:aspect-auto",
    sizes: "(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw",
  },
  {
    item: "aspect-[3/2] sm:col-span-2 lg:col-span-6 lg:row-span-2 lg:aspect-auto",
    sizes: "(min-width: 1024px) 50vw, 100vw",
  },
  {
    item: "aspect-[4/3] sm:col-span-2 lg:col-span-8 lg:row-span-2 lg:aspect-auto",
    sizes: "(min-width: 1024px) 66vw, 100vw",
  },
] as const;

const fallbackLayout = {
  item: "aspect-[4/3] lg:col-span-4 lg:row-span-2 lg:aspect-auto",
  sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
};

export default function Gallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const [indice, setIndice] = useState(0);
  const [aberto, setAberto] = useState(false);

  const total = galeria.length;
  const atual = galeria[indice];

  const abrir = (n: number) => {
    setIndice(n);
    setAberto(true);
    dialogRef.current?.showModal();
  };

  const fechar = () => {
    dialogRef.current?.close();
  };

  const passo = (delta: number) => {
    setIndice((prev) => (prev + delta + total) % total);
  };

  const renderFoto = (n: number) => {
    const f = galeria[n];
    const layout = layoutGrades[n] ?? fallbackLayout;
    return (
      <li key={`${f.categoria}-${n}`} className={layout.item}>
        <button
          type="button"
          onClick={() => abrir(n)}
          aria-label={`Ampliar foto: ${f.alt}`}
          className="group relative block size-full cursor-zoom-in overflow-hidden bg-carvao text-left"
        >
          <Image
            src={f.src}
            alt={f.alt}
            fill
            sizes={layout.sizes}
            placeholder="blur"
            style={{ objectPosition: f.posicao }}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-black/85 via-black/40 to-transparent p-4 opacity-100 transition-opacity duration-300 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100"
          >
            <span className="bg-ouro px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">
              {f.categoria}
            </span>
            <span className="grid size-9 place-items-center bg-black/70 text-white">
              <Expand size={16} />
            </span>
          </span>
        </button>
      </li>
    );
  };

  return (
    <section id="galeria" className="bg-black">
      <div className="secao wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow numero="04">Galeria</Eyebrow>
            <h2 className="titulo mt-4">Nossa história em imagens.</h2>
          </div>
          <p className="text-sm text-nevoa">Toque em uma foto para ampliar.</p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[13rem]">
          {galeria.slice(0, 4).map((_, n) => renderFoto(n))}

          <li className="flex flex-col justify-between gap-10 bg-ouro p-8 text-black sm:col-span-2 lg:col-span-4 lg:row-span-2">
            <Logo size={64} alt="" />
            <p className="font-display text-5xl leading-[0.95] lg:text-6xl">
              Um time.
              <br />
              Uma família.
            </p>
          </li>

          {galeria.slice(4).map((_, offset) => renderFoto(offset + 4))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Foto ampliada"
        onClose={() => setAberto(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") passo(-1);
          if (e.key === "ArrowRight") passo(1);
        }}
        onClick={(e) => {
          const alvo = e.target as HTMLElement;
          if (e.target === e.currentTarget || alvo.dataset.fechar === "true") {
            fechar();
          }
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const fim = e.changedTouches[0]?.clientX ?? touchX.current;
          const dx = fim - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 50) {
            passo(dx > 0 ? -1 : 1);
          }
        }}
        className="m-0 size-full max-h-none max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80"
      >
        {aberto && (
          <div
            data-fechar="true"
            className="flex h-full flex-col justify-between p-4 sm:p-6"
          >
            <div
              data-fechar="true"
              className="flex items-center justify-between gap-4"
            >
              <span className="text-sm font-semibold tracking-widest text-nevoa">
                {String(indice + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={fechar}
                aria-label="Fechar"
                className="grid size-12 place-items-center text-white transition-colors hover:text-ouro"
              >
                <X size={26} aria-hidden="true" />
              </button>
            </div>

            <div
              data-fechar="true"
              className="relative my-3 flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16"
            >
              <button
                type="button"
                onClick={() => passo(-1)}
                aria-label="Foto anterior"
                className="absolute top-1/2 left-1 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-ouro hover:text-black sm:left-3"
              >
                <ChevronLeft size={24} aria-hidden="true" />
              </button>

              <Image
                key={indice}
                src={atual.ampliada ?? atual.src}
                alt={atual.alt}
                sizes="100vw"
                quality={85}
                className="h-auto max-h-full w-auto max-w-full object-contain"
              />

              <button
                type="button"
                onClick={() => passo(1)}
                aria-label="Próxima foto"
                className="absolute top-1/2 right-1 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white transition-colors hover:bg-ouro hover:text-black sm:right-3"
              >
                <ChevronRight size={24} aria-hidden="true" />
              </button>
            </div>

            <p
              data-fechar="true"
              aria-live="polite"
              className="mx-auto max-w-2xl text-center text-sm text-white/85"
            >
              {atual.alt}
            </p>
          </div>
        )}
      </dialog>
    </section>
  );
}
