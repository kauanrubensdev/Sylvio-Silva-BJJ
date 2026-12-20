// Catálogo centralizado de fotografias e marca do projeto.
// Para trocar ou adicionar uma foto:
// 1. Salve o arquivo em `public/fotos/`.
// 2. Importe aqui como módulo estático (para largura, altura e blur automáticos).
// 3. Atualize `fotos` (seções editoriais) e/ou `galeria` (acervo completo com lightbox).

import type { StaticImageData } from "next/image";
import logoOficial from "@/public/marca/logo.png";
import sylvioRetrato from "@/public/fotos/sylviomelhorado.webp";
import turmaInfantil from "@/public/fotos/turma-infantil.jpg";
import turmaJuvenil from "@/public/fotos/turma-juvenil.jpg";
import equipeCompleta from "@/public/fotos/equipe-completa.jpg";
import equipeMedalhas from "@/public/fotos/equipe-medalhas.jpg";
import competicaoPodio from "@/public/fotos/competicao-podio.jpg";
import competicaoPodioRecorte from "@/public/fotos/competicao-podio-recorte.jpg";

export type Foto = {
  src: StaticImageData;
  ampliada?: StaticImageData;
  alt: string;
  categoria: "Alunos" | "Conquistas" | "Competições";
  posicao: string;
};

export const logo = logoOficial;

export const sylvioHero = {
  src: sylvioRetrato,
  alt: "Professor Sylvio Silva vestindo kimono branco do Projeto Social Sylvio Silva",
};

const catalogo = {
  infantil: {
    src: turmaInfantil,
    alt: "Crianças e instrutores do Projeto Social Sylvio Silva reunidos no tatame em Santa Luzia",
    categoria: "Alunos",
    posicao: "50% 60%",
  },
  juvenil: {
    src: turmaJuvenil,
    alt: "Professor Sylvio Silva com crianças e adolescentes de kimono no tatame do Projeto Social Sylvio Silva",
    categoria: "Alunos",
    posicao: "50% 66%",
  },
  completa: {
    src: equipeCompleta,
    alt: "Professor Sylvio Silva e alunos de diferentes idades reunidos no tatame do Projeto Social Sylvio Silva",
    categoria: "Alunos",
    posicao: "50% 58%",
  },
  medalhas: {
    src: equipeMedalhas,
    alt: "Professor Sylvio Silva e alunos do projeto exibindo medalhas de Jiu-Jitsu no tatame",
    categoria: "Conquistas",
    posicao: "50% 54%",
  },
  podio: {
    src: competicaoPodioRecorte,
    ampliada: competicaoPodio,
    alt: "Professor Sylvio Silva e alunos do projeto com medalhas no pódio de competição de Jiu-Jitsu",
    categoria: "Competições",
    posicao: "50% 56%",
  },
} satisfies Record<string, Foto>;

// Distribuição seletiva nas seções de destaque; a fotografia de grupo infantil permanece na galeria.
export const fotos = {
  sobre: catalogo.juvenil,
  vitoria: catalogo.podio,
};

export const galeria: Foto[] = [
  catalogo.infantil,
  catalogo.medalhas,
  catalogo.completa,
  catalogo.podio,
  catalogo.juvenil,
];
