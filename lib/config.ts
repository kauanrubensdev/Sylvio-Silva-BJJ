// Configurações institucionais, links de contato e navegação.
// Para ativar o botão de WhatsApp, preencha `whatsapp` apenas com números (DDI + DDD + número, ex.: "5531999999999").

export const site = {
  nome: "Projeto Social Sylvio Silva",
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://sylvio-silva-bjj.vercel.app",
  local: "São Benedito — Santa Luzia, Minas Gerais",
  cidade: "Santa Luzia — MG",
  instagram: "https://www.instagram.com/projetosylviosilva/",
  instagramHandle: "@projetosylviosilva",
  instagramDM: "https://ig.me/m/projetosylviosilva",
  whatsapp: "", // só números, com DDI e DDD; vazio oculta o botão
};

export const apoioUrl = site.whatsapp
  ? `https://wa.me/${site.whatsapp}`
  : site.instagramDM;

export const nav = [
  ["Início", "#inicio"],
  ["O Projeto", "#projeto"],
  ["Nossa Missão", "#missao"],
  ["Galeria", "#galeria"],
  ["Como Apoiar", "#apoiar"],
] as const;

export const contato = ["Contato", "#contato"] as const;
