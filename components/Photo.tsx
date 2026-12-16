import Image from "next/image";
type P = { src: string; alt: string; className?: string; priority?: boolean; sizes?: string };
export default function Photo({ src, alt, className = "", priority, sizes = "(min-width: 1024px) 50vw, 100vw" }: P) {
  return (
    <div className={`relative overflow-hidden bg-carvao ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} preload={priority} className="object-cover" />
      ) : (
        <span className="absolute inset-0 flex items-end border border-white/10 p-4 text-sm text-nevoa">Foto do projeto em breve</span>
      )}
    </div>
  );
}
