import type { ReactNode } from "react";

type EyebrowProps = {
  numero?: string;
  children: ReactNode;
  escuro?: boolean;
  className?: string;
};

export default function Eyebrow({
  numero,
  children,
  escuro = false,
  className = "",
}: EyebrowProps) {
  return (
    <p
      className={`eyebrow ${escuro ? "eyebrow-escuro" : ""} ${className}`.trim()}
    >
      {numero ? `${numero} · ` : ""}
      {children}
    </p>
  );
}
