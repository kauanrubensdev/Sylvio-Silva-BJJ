import Image from "next/image";
import type { Foto } from "@/lib/fotos";

type PhotoProps = {
  foto: Pick<Foto, "src" | "alt" | "posicao">;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  quality?: 75 | 85;
  preload?: boolean;
};

export default function Photo({
  foto,
  className = "",
  imgClassName = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  quality = 75,
  preload = false,
}: PhotoProps) {
  return (
    <div className={`relative overflow-hidden bg-carvao ${className}`}>
      <Image
        src={foto.src}
        alt={foto.alt}
        fill
        sizes={sizes}
        quality={quality}
        placeholder="blur"
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
        style={imgClassName ? undefined : { objectPosition: foto.posicao }}
        className={`object-cover ${imgClassName}`.trim()}
      />
    </div>
  );
}
