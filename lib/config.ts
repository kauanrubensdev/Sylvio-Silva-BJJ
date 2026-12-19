// Configurações institucionais, links de contato, navegação e campos opcionais futuros.
// Campos vazios em `institucional` ou `whatsapp` não exibem blocos provisórios no site.
// Para ativar o WhatsApp, preencha `whatsapp` apenas com números (DDI + DDD + número, ex.: "5531999999999").

export type Parceiro = {
  nome: string;
  url?: string;
};

export const site = {
  nome: "Projeto Social Sylvio Silva",
  responsavel: "Sylvio Silva",
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://sylvio-silva-bjj.vercel.app",
  local: "Rua do Divino, 740 — São Benedito, Santa Luzia/MG",
  localCurto: "Rua do Divino, 740 — São Benedito, Santa Luzia/MG",
  endereco: {
    logradouro: "Rua do Divino, 740",
    bairro: "São Benedito",
    cidade: "Santa Luzia",
    estado: "MG",
    completo: "Rua do Divino, 740 — São Benedito, Santa Luzia/MG",
    googleMaps:
      "https://www.google.com/maps/search/?api=1&query=Rua+do+Divino%2C+740+-+S%C3%A3o+Benedito%2C+Santa+Luzia+-+MG",
  },
  instagram: "https://www.instagram.com/projetosylviosilva/",
  instagramHandle: "@projetosylviosilva",
  whatsapp: "5531988546374", // só números, com DDI e DDD
  whatsappFormatado: "(31) 98854-6374",

  // Informações institucionais opcionais para futuras atualizações (deixe vazio enquanto não confirmadas).
  institucional: {
    responsavel: {
      nome: "Sylvio Silva",
      bio: "",
    },
    historia: "",
    anoFundacao: "",
    faixaEtaria: "5 a 16 anos",
    horarios: "Terças e quintas-feiras, 18h às 21h",
    endereco: "Rua do Divino, 740 — São Benedito, Santa Luzia/MG",
    googleMaps:
      "https://www.google.com/maps/search/?api=1&query=Rua+do+Divino%2C+740+-+S%C3%A3o+Benedito%2C+Santa+Luzia+-+MG",
    contribuicao: "",
    parceiros: [] as Parceiro[],
  },
};

export const mensagensWhatsApp = {
  participar:
    "Olá, professor Sylvio! Conheci o projeto pelo site e gostaria de saber mais sobre as aulas de Jiu-Jitsu.",
  apoiar:
    "Olá, professor Sylvio! Conheci o projeto pelo site e gostaria de saber como posso apoiar o Projeto Social Sylvio Silva.",
} as const;

export const turmas = [
  {
    nome: "Turma Kids",
    faixaEtaria: "5 a 9 anos",
    dias: "Terças e quintas-feiras",
    horario: "18h às 19h30",
  },
  {
    nome: "Turma Juvenil",
    faixaEtaria: "10 a 16 anos",
    dias: "Terças e quintas-feiras",
    horario: "19h30 às 21h",
  },
] as const;

export const requisitoParticipacao =
  "Estar com o Cadastro Único (CadÚnico) atualizado.";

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
  ["Turmas e horários", "#turmas"],
  ["Galeria", "#galeria"],
  ["Como Apoiar", "#apoiar"],
] as const;

export const contato = ["Contato", "#contato"] as const;
export const doar = ["Doar agora", "#doar-pix"] as const;

// Doações via Pix (sem valor fixo). O código Copia e Cola gera o QR Code em public/pix/qrcode-pix.png.
export const pix = {
  chave: "32.566.578/0001-04",
  beneficiario: "Projeto Social Sylvio Silva Brazilian Jiu-Jitsu",
  banco: "Banco do Brasil",
  copiaECola:
    "00020126360014br.gov.bcb.pix0114325665780001045204000053039865802BR5920PROJETO SYLVIO SILVA6011SANTA LUZIA62070503***63042336",
} as const;
