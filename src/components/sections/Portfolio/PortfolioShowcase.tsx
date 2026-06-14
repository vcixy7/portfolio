// =============================================================================
// sections/Portfolio/PortfolioShowcase.tsx  —  SECAO COM ABAS
// -----------------------------------------------------------------------------
// ESTRUTURA: titulo central + alternador de abas + painel que troca conforme a
//   aba ativa (Projects / Certificates / Tech Stack).
//
// INTERACAO/ANIMACAO:
//   - Clicar numa aba muda `active` (estado local).
//   - <AnimatePresence mode="wait"> faz o painel antigo sair (fade) antes de o
//     novo entrar (fade-up), dando um cross-fade limpo entre conteudos.
//
// DADOS: projects.ts / certificates.ts / techStack.ts -> faceis de editar.
// =============================================================================
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { content } from "@/data/content";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { techStack } from "@/data/techStack";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tabs, type TabItem } from "@/components/sections/Portfolio/Tabs";
import { ProjectCard } from "@/components/sections/Portfolio/ProjectCard";
import { ServiceCard } from "@/components/sections/Portfolio/ServiceCard";
import { TechCard } from "@/components/sections/Portfolio/TechCard";

// Abas derivadas dos textos centrais (rotulos editaveis em content.showcase).
const TABS: TabItem[] = [
  { id: "projects", label: content.showcase.tabs.projects },
  { id: "services", label: content.showcase.tabs.services },
  { id: "tech", label: content.showcase.tabs.tech },
];

export function PortfolioShowcase() {
  const [active, setActive] = useState<string>("projects");

  return (
    <section id="portfolio" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          title={content.showcase.title}
          subtitle={content.showcase.subtitle}
        />

        <Tabs tabs={TABS} active={active} onChange={setActive} />

        {/* PAINEL: cross-fade entre as abas. A `key` muda -> AnimatePresence
            anima a troca. */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* ABA: PROJECTS */}
            {active === "projects" && (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            )}

            {/* ABA: SERVICES */}
            {active === "services" && (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {services.map((s) => (
                  <ServiceCard key={s.id} service={s} />
                ))}
              </div>
            )}

            {/* ABA: TECH STACK */}
            {active === "tech" && (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {techStack.map((t) => (
                  <TechCard key={t.name} tech={t} />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
