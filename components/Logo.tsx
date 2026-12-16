import Image from "next/image";
import { logo } from "@/lib/fotos";

type LogoProps = {
  size: number;
  alt?: string;
  eager?: boolean;
  className?: string;
};

export default function Logo({
  size,
  alt = "Logo do Projeto Social Sylvio Silva",
  eager = false,
  className = "",
}: LogoProps) {
  return (
    <Image
      src={logo}
      alt={alt}
      width={size}
      height={size}
      loading={eager ? "eager" : undefined}
      className={`shrink-0 select-none ${className}`}
    />
  );
}
