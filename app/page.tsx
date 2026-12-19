import Header from "@/components/Header";
import ScrollReveal from "@/components/ScrollReveal";
import Gallery from "@/components/Gallery";
import Hero from "@/components/sections/Hero";
import Sobre from "@/components/sections/Sobre";
import Missao from "@/components/sections/Missao";
import Vitoria from "@/components/sections/Vitoria";
import Turmas from "@/components/sections/Turmas";
import Apoiar from "@/components/sections/Apoiar";
import Contato from "@/components/sections/Contato";
import Footer from "@/components/sections/Footer";

export const revalidate = 86400; // mantém o ano do rodapé atualizado

export default function Page() {
  return (
    <>
      <Header />
      <ScrollReveal />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Sobre />
        <Missao />
        <Vitoria />
        <Turmas />
        <Gallery />
        <Apoiar />
        <Contato />
      </main>
      <Footer />
    </>
  );
}
