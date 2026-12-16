import type { Metadata, Viewport } from "next";
import "@fontsource/bebas-neue";
import "@fontsource-variable/inter";
import "./globals.css";
import { site } from "@/lib/config";

const title = `${site.nome} — Jiu-Jitsu em Santa Luzia, MG`;
const description = "Inclusão, disciplina e respeito através do Brazilian Jiu-Jitsu no bairro São Benedito, Santa Luzia — MG.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title, description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", locale: "pt_BR", type: "website", siteName: site.nome },
  other: { "geo.region": "BR-MG", "geo.placename": "Santa Luzia" },
};
export const viewport: Viewport = { themeColor: "#000000" };

export default function Layout({ children }: { children: React.ReactNode }) {
  const ld = {
    "@context": "https://schema.org", "@type": "SportsOrganization", name: site.nome,
    sport: "Brazilian Jiu-Jitsu", url: site.url, sameAs: [site.instagram],
    address: { "@type": "PostalAddress", addressLocality: "Santa Luzia", addressRegion: "MG", addressCountry: "BR" },
  };
  return (
    <html lang="pt-BR">
      <body style={{ ["--font-sans" as string]: "'Inter Variable', system-ui, sans-serif" }}>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
