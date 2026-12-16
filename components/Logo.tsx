import Image from "next/image";
import { logo } from "@/lib/fotos";

type LogoProps = {
  size: number;
  alt?: string;
  preload?: boolean;
  className?: string;
};

export default function Logo({
  size,
  alt = "Logo do Projeto Social Sylvio Silva",
  preload = false,
  className = "",
}: LogoProps) {
  return (
    <Image
      src={logo}
      alt={alt}
      width={size}
      height={size}
      preload={preload}
      loading={preload ? "eager" : undefined}
      className={`shrink-0 select-none ${className}`}
    />
  );
}
