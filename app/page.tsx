import Header from "@/components/Header";
import Gallery from "@/components/Gallery";
import Hero from "@/components/sections/Hero";
import { Sobre, Missao, Vitoria } from "@/components/sections/Historia";
import { Apoiar, Contato, Footer } from "@/components/sections/Apoio";

export const revalidate = 86400; // mantém o ano do rodapé atualizado

export default function Page() {
  return (
    <>
      <Header />
      <main><Hero /><Sobre /><Missao /><Vitoria /><Gallery /><Apoiar /><Contato /></main>
      <Footer />
    </>
  );
}
