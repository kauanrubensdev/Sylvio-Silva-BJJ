import type { ReactNode } from "react";

type EyebrowProps = {
  numero?: string;
  children: ReactNode;
  escuro?: boolean;
  className?: string;
  "data-reveal"?: "fade-up" | "text";
};

export default function Eyebrow({
  numero,
  children,
  escuro = false,
  className = "",
  "data-reveal": dataReveal,
}: EyebrowProps) {
  return (
    <p
      data-reveal={dataReveal}
      className={`eyebrow ${escuro ? "eyebrow-escuro" : ""} ${className}`.trim()}
    >
      {numero ? `${numero} · ` : ""}
      {children}
    </p>
  );
}
