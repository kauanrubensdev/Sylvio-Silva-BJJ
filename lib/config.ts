// Configurações institucionais, links de contato, navegação e campos opcionais futuros.
// Campos vazios em `institucional` ou `whatsapp` não exibem blocos provisórios no site.
// Para ativar o WhatsApp, preencha `whatsapp` apenas com números (DDI + DDD + número, ex.: "5531999999999").

export type Parceiro = {
  nome: string;
  url?: string;
};

export const site = {
  nome: "Projeto Social Sylvio Silva",
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://sylvio-silva-bjj.vercel.app",
  local: "São Benedito — Santa Luzia, Minas Gerais",
  localCurto: "São Benedito — Santa Luzia, MG",
  instagram: "https://www.instagram.com/projetosylviosilva/",
  instagramHandle: "@projetosylviosilva",
  whatsapp: "", // só números, com DDI e DDD; vazio direciona para o Instagram oficial

  // Informações institucionais opcionais para futuras atualizações (deixe vazio enquanto não confirmadas).
  institucional: {
    responsavel: {
      nome: "",
      bio: "",
    },
    historia: "",
    anoFundacao: "",
    faixaEtaria: "",
    horarios: "",
    endereco: "",
    googleMaps: "",
    contribuicao: "",
    parceiros: [] as Parceiro[],
  },
};

export const mensagensWhatsApp = {
  participar:
    "Olá! Gostaria de conhecer o Projeto Social Sylvio Silva e saber mais sobre como participar das aulas de Jiu-Jitsu.",
  apoiar:
    "Olá! Gostaria de saber como posso apoiar o Projeto Social Sylvio Silva.",
} as const;

export function whatsappUrl(mensagem: string): string {
  if (!site.whatsapp) return site.instagram;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

export const participarUrl = whatsappUrl(mensagensWhatsApp.participar);
export const apoioUrl = whatsappUrl(mensagensWhatsApp.apoiar);

export const nav = [
  ["Início", "#inicio"],
  ["O Projeto", "#projeto"],
  ["Nossa Missão", "#missao"],
  ["Galeria", "#galeria"],
  ["Como Apoiar", "#apoiar"],
] as const;

export const contato = ["Contato", "#contato"] as const;
