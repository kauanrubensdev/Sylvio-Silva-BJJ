import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/config";

const bebasNeue = localFont({
  src: "../node_modules/@fontsource/bebas-neue/files/bebas-neue-latin-400-normal.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-bebas",
});

const barlowCondensed = localFont({
  src: [
    {
      path: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-800-italic.woff2",
      weight: "800",
      style: "italic",
    },
    {
      path: "../node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-barlow-condensed",
});

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  style: "normal",
  display: "swap",
  variable: "--font-inter",
});

const title = "Projeto Social Sylvio Silva | Jiu-Jitsu em Santa Luzia – MG";
const description =
  "Transformando vidas através do Jiu-Jitsu em Santa Luzia/MG. Conheça nossas turmas para crianças e adolescentes, participe ou apoie nossa missão.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  keywords: [
    "Projeto Social Sylvio Silva",
    "Projeto Social Sylvio Silva BJJ",
    "Projeto social em Santa Luzia",
    "Jiu-Jitsu em Santa Luzia",
    "Jiu-Jitsu no São Benedito",
    "Aulas de Jiu-Jitsu Santa Luzia",
    "Rua do Divino São Benedito",
    "Jiu-Jitsu para crianças e adolescentes",
    "Inclusão social através do esporte",
    "Brazilian Jiu-Jitsu Minas Gerais",
  ],
  applicationName: site.nome,
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon-96x96.png",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  alternates: { canonical: `${site.url}/` },
  openGraph: {
    title,
    description,
    url: `${site.url}/`,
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
  const organizationId = `${site.url}/#organization`;
  const websiteId = `${site.url}/#website`;
  const primaryImageId = `${site.url}/#primaryimage`;
  const primaryImageUrl = `${site.url}/fotos/turma-juvenil.jpg`;

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SportsOrganization",
        "@id": organizationId,
        name: site.nome,
        alternateName: site.nomeAlternativo,
        description,
        sport: "Brazilian Jiu-Jitsu",
        url: `${site.url}/`,
        logo: {
          "@type": "ImageObject",
          url: `${site.url}/marca/logo.png`,
          width: 321,
          height: 321,
        },
        image: { "@id": primaryImageId },
        telephone: "+55-31-98854-6374",
        sameAs: [site.instagram],
        areaServed: "Santa Luzia, MG",
        hasMap: site.endereco.googleMaps,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+55-31-98854-6374",
          contactType: "customer service",
          areaServed: "BR",
          availableLanguage: "Portuguese",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: `${site.endereco.logradouro} - ${site.endereco.bairro}`,
          addressLocality: site.endereco.cidade,
          addressRegion: site.endereco.estado,
          addressCountry: "BR",
        },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${site.url}/`,
        name: site.nome,
        alternateName: site.nomeAlternativo,
        description,
        inLanguage: "pt-BR",
        publisher: { "@id": organizationId },
      },
      {
        "@type": "ImageObject",
        "@id": primaryImageId,
        url: primaryImageUrl,
        contentUrl: primaryImageUrl,
        width: 1440,
        height: 1241,
        caption:
          "Professor Sylvio Silva com crianças e adolescentes de kimono no tatame do Projeto Social Sylvio Silva",
      },
      {
        "@type": "WebPage",
        "@id": `${site.url}/#webpage`,
        url: `${site.url}/`,
        name: title,
        description,
        inLanguage: "pt-BR",
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        primaryImageOfPage: { "@id": primaryImageId },
        image: { "@id": primaryImageId },
      },
    ],
  };

  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${bebasNeue.variable} ${barlowCondensed.variable} ${inter.variable}`}
    >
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
