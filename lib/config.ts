// Edite aqui. Imagens vão em /public (ex.: "/fotos/treino.jpg").
export type Foto = { src: string; alt: string; categoria: string };

export const site = {
  nome: "Projeto Social Sylvio Silva",
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000",
  local: "São Benedito — Santa Luzia, Minas Gerais",
  instagram: "https://www.instagram.com/projetosylviosilva/",
  whatsapp: "", // só números, com DDI e DDD
  logo: "",
  fotos: { hero: "", sobre: "", vitoria: "" },
  galeria: [] as Foto[],
};

export const apoioUrl = site.whatsapp ? `https://wa.me/${site.whatsapp}` : site.instagram;

export const nav = [
  ["Início", "#inicio"], ["O Projeto", "#projeto"], ["Nossa Missão", "#missao"],
  ["Galeria", "#galeria"], ["Como Apoiar", "#apoiar"],
] as const;
