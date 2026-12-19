"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check, Copy } from "lucide-react";
import Eyebrow from "@/components/Eyebrow";
import { pix } from "@/lib/config";
import qrCodePix from "@/public/pix/qrcode-pix.png";

type Copiado = "pix" | "chave" | null;

async function copiar(texto: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(texto);
      return true;
    }
  } catch {
    // segue para o método alternativo
  }
  try {
    const campo = document.createElement("textarea");
    campo.value = texto;
    campo.setAttribute("readonly", "");
    campo.style.position = "fixed";
    campo.style.opacity = "0";
    document.body.appendChild(campo);
    campo.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(campo);
    return ok;
  } catch {
    return false;
  }
}

export default function PixDoacao() {
  const [copiado, setCopiado] = useState<Copiado>(null);
  const [falha, setFalha] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  const acionar = async (tipo: "pix" | "chave") => {
    const ok = await copiar(tipo === "pix" ? pix.copiaECola : pix.chave);
    setFalha(!ok);
    setCopiado(ok ? tipo : null);
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setCopiado(null);
      setFalha(false);
    }, 3500);
  };

  const mensagem = falha
    ? "Não foi possível copiar automaticamente. Selecione e copie a chave Pix acima."
    : copiado === "pix"
      ? "Código Pix Copia e Cola copiado! Cole no aplicativo do seu banco."
      : copiado === "chave"
        ? "Chave Pix copiada!"
        : "";

  return (
    <div
      id="doar-pix"
      data-reveal="fade-up"
      className="mt-14 scroll-mt-[calc(var(--header-h)+1.5rem)] border border-t-2 border-ouro/35 border-t-ouro bg-black p-6 sm:p-8 lg:mt-16 lg:p-10"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Eyebrow>Doação via Pix</Eyebrow>
          <h3 className="mt-3 font-display text-4xl leading-[0.95] text-white sm:text-5xl">
            Ajude a transformar vidas.
          </h3>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-nevoa sm:text-lg">
            Qualquer valor faz a diferença dentro e fora do tatame.
          </p>

          <dl className="mt-6 divide-y divide-white/10 border-y border-white/10 text-sm sm:text-base">
            <div className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr] sm:gap-4">
              <dt className="text-nevoa">Chave Pix</dt>
              <dd className="font-mono tracking-wide break-all text-white">
                {pix.chave}
              </dd>
            </div>
            <div className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr] sm:gap-4">
              <dt className="text-nevoa">Beneficiário</dt>
              <dd className="text-white">{pix.beneficiario}</dd>
            </div>
            <div className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr] sm:gap-4">
              <dt className="text-nevoa">Banco</dt>
              <dd className="text-white">{pix.banco}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={() => acionar("pix")}
              className="btn btn-ouro w-full sm:w-auto"
            >
              {copiado === "pix" ? (
                <Check size={18} aria-hidden="true" />
              ) : (
                <Copy size={18} aria-hidden="true" />
              )}
              <span>{copiado === "pix" ? "Pix copiado!" : "Copiar Pix"}</span>
            </button>
            <button
              type="button"
              onClick={() => acionar("chave")}
              className="btn btn-linha w-full sm:w-auto"
            >
              {copiado === "chave" ? (
                <Check size={18} aria-hidden="true" />
              ) : (
                <Copy size={18} aria-hidden="true" />
              )}
              <span>
                {copiado === "chave" ? "Chave copiada!" : "Copiar chave"}
              </span>
            </button>
          </div>

          <output
            aria-live="polite"
            className="mt-3 block min-h-5 text-sm text-ouro"
          >
            {mensagem}
          </output>
        </div>

        <div className="flex flex-col items-center text-center lg:col-span-5">
          <div className="bg-white p-4 shadow-[0_0_0_1px_rgba(242,184,7,0.35)]">
            <Image
              src={qrCodePix}
              alt="QR Code Pix para doação ao Projeto Social Sylvio Silva Brazilian Jiu-Jitsu"
              width={224}
              height={224}
              unoptimized
              className="size-48 object-contain [image-rendering:pixelated] sm:size-52 lg:size-56"
            />
          </div>
          <p className="mt-4 text-sm text-nevoa">
            Aponte a câmera do app do seu banco para o QR Code
          </p>
          <p className="mt-1 text-xs font-semibold tracking-[0.14em] text-ouro uppercase">
            Pix permanente · Sem valor fixo
          </p>
        </div>
      </div>
    </div>
  );
}
