"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Eyebrow from "@/components/Eyebrow";
import Logo from "@/components/Logo";
import { galeria } from "@/lib/fotos";

const layoutGrades = [
  {
    item: "aspect-[4/3] sm:col-span-2 lg:col-span-7",
    sizes: "(min-width: 1024px) 58vw, 100vw",
  },
  {
    item: "aspect-[4/3] lg:col-span-5 lg:aspect-auto",
    sizes: "(min-width: 1024px) 42vw, (min-width: 640px) 50vw, 100vw",
  },
  {
    item: "aspect-[4/3] lg:col-span-4",
    sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  },
  {
    item: "aspect-[4/3] lg:col-span-4",
    sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  },
  {
    item: "aspect-[4/3] lg:col-span-4",
    sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  },
] as const;

const fallbackLayout = {
  item: "aspect-[4/3] lg:col-span-4",
  sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
};

export default function Gallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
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

  useEffect(() => {
    if (aberto) closeBtnRef.current?.focus();
  }, [aberto]);

  useEffect(() => {
    if (!aberto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setIndice((prev) => (prev - 1 + total) % total);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setIndice((prev) => (prev + 1) % total);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [aberto, total]);

  return (
    <section id="galeria" className="bg-black">
      <div className="secao wrap">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow numero="05" data-reveal="fade-up">
              Galeria
            </Eyebrow>
            <h2 className="titulo mt-4" data-reveal="text">
              Nossa história em imagens.
            </h2>
          </div>
          <p className="text-sm text-nevoa" data-reveal="fade-up">
            Selecione uma foto para ampliar.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          {galeria.map((f, n) => {
            const layout = layoutGrades[n] ?? fallbackLayout;
            return (
              <li
                key={`${f.categoria}-${n}`}
                data-reveal="gallery"
                style={
                  { "--reveal-delay": `${(n % 3) * 110}ms` } as CSSProperties
                }
                className={layout.item}
              >
                <button
                  type="button"
                  onClick={() => abrir(n)}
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
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-black/85 via-black/35 to-transparent p-4 opacity-100 transition-opacity duration-300 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
                    <span className="bg-ouro px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">
                      {f.categoria}
                    </span>
                    <span className="sr-only"> — ampliar fotografia</span>
                    <span
                      aria-hidden="true"
                      className="grid size-9 place-items-center bg-black/75 text-white"
                    >
                      <Expand size={16} />
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div
          data-reveal="fade-up"
          className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6"
        >
          <div className="flex items-center gap-3">
            <Logo size={40} alt="" />
            <p className="font-display text-3xl leading-none tracking-wide text-ouro sm:text-4xl">
              Um time. Uma família.
            </p>
          </div>
          <p className="text-sm text-nevoa">
            Registros reais do Projeto Social Sylvio Silva no tatame e em
            competições.
          </p>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Foto ampliada"
        onClose={() => setAberto(false)}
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
          <>
            <button
              type="button"
              tabIndex={-1}
              aria-label="Fechar ampliação"
              onClick={fechar}
              className="fixed inset-0 z-0 cursor-default bg-transparent"
            />
            <div className="pointer-events-none relative z-10 flex h-full flex-col justify-between p-4 sm:p-6">
              <div className="flex items-center justify-between gap-4">
                <span className="pointer-events-auto text-sm font-semibold tracking-widest text-nevoa">
                  {String(indice + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={fechar}
                  aria-label="Fechar"
                  className="pointer-events-auto grid size-12 place-items-center text-white transition-colors hover:text-ouro"
                >
                  <X size={26} aria-hidden="true" />
                </button>
              </div>

              <div className="relative my-3 flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16">
                <button
                  type="button"
                  onClick={() => passo(-1)}
                  aria-label="Foto anterior"
                  className="pointer-events-auto absolute top-1/2 left-1 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-white transition-colors hover:bg-ouro hover:text-black sm:left-3"
                >
                  <ChevronLeft size={24} aria-hidden="true" />
                </button>

                <Image
                  key={indice}
                  src={atual.ampliada ?? atual.src}
                  alt={atual.alt}
                  sizes="100vw"
                  quality={85}
                  className="pointer-events-auto h-auto max-h-full w-auto max-w-full object-contain"
                />

                <button
                  type="button"
                  onClick={() => passo(1)}
                  aria-label="Próxima foto"
                  className="pointer-events-auto absolute top-1/2 right-1 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-white transition-colors hover:bg-ouro hover:text-black sm:right-3"
                >
                  <ChevronRight size={24} aria-hidden="true" />
                </button>
              </div>

              <p
                aria-live="polite"
                className="pointer-events-auto mx-auto max-w-2xl text-center text-sm text-white/85"
              >
                {atual.alt}
              </p>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
