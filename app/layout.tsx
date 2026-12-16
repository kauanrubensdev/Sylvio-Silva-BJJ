import type { Metadata, Viewport } from "next";
import "@fontsource/bebas-neue";
import "@fontsource-variable/inter";
import "./globals.css";
import { site } from "@/lib/config";

const title = "Projeto Social Sylvio Silva — Jiu-Jitsu em Santa Luzia, MG";
const description =
  "Projeto social de Brazilian Jiu-Jitsu no São Benedito, em Santa Luzia — MG. Inclusão, disciplina, respeito e transformação de vidas para crianças e adolescentes.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: [
    "Projeto Social Sylvio Silva",
    "Brazilian Jiu-Jitsu",
    "Jiu-Jitsu Santa Luzia",
    "São Benedito Santa Luzia",
    "Projeto social esportivo",
    "Jiu-Jitsu infantil",
  ],
  applicationName: site.nome,
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    locale: "pt_BR",
    type: "website",
    siteName: site.nome,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  formatDetection: { telephone: false },
  other: { "geo.region": "BR-MG", "geo.placename": "Santa Luzia" },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function Layout({ children }: { children: React.ReactNode }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    name: site.nome,
    sport: "Brazilian Jiu-Jitsu",
    url: site.url,
    logo: `${site.url}/marca/logo.png`,
    sameAs: [site.instagram],
    areaServed: "Santa Luzia, MG",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Santa Luzia",
      addressRegion: "MG",
      addressCountry: "BR",
    },
  };

  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-ouro focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-black"
        >
          Pular para o conteúdo
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
      </body>
    </html>
  );
}
