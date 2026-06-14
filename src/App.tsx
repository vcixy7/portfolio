// =============================================================================
// App.tsx  —  COMPONENTE RAIZ (orquestra preloader + layout das secoes)
// -----------------------------------------------------------------------------
// O QUE FAZ:
//   - Controla a exibicao do preloader (WelcomeScreen) na 1a carga.
//   - Monta o layout: Navbar + secoes (Hero, About, Portfolio, Contact) + Footer.
//
// ARQUITETURA (visao geral):
//   App  ->  [Preloader]  +  Navbar  +  <main>{Secoes}</main>  +  Footer
//   Cada secao e autocontida (le seus dados de /data e seus textos de
//   /data/content). Animacoes vivem em /lib + /hooks. Para ADICIONAR uma secao
//   nova: crie o componente em /components/sections e inclua-o aqui no <main>
//   (e adicione o link em /data/navigation). Sem refatoracao grande.
//
// O preloader fica por cima (z-100) e, ao sair, "revela" o site que ja esta
// montado embaixo — exatamente o efeito de cortina visto no video.
// =============================================================================
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site.config";
import { WelcomeScreen } from "@/components/preloader/WelcomeScreen";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero/Hero";
import { About } from "@/components/sections/About/About";
import { PortfolioShowcase } from "@/components/sections/Portfolio/PortfolioShowcase";
import { Contact } from "@/components/sections/Contact/Contact";

export default function App() {
  // Mostra o preloader so se ele estiver habilitado no config.
  // (tipamos como boolean porque o config e `as const` -> evita travar em `true`)
  const [showPreloader, setShowPreloader] = useState<boolean>(
    siteConfig.preloader.enabled,
  );

  return (
    <>
      {/* PRELOADER: AnimatePresence permite a animacao de SAIDA antes de sumir. */}
      <AnimatePresence>
        {showPreloader && (
          <WelcomeScreen onFinish={() => setShowPreloader(false)} />
        )}
      </AnimatePresence>

      {/* LAYOUT DO SITE */}
      <Navbar />
      <main>
        <Hero />
        <About />
        <PortfolioShowcase />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
