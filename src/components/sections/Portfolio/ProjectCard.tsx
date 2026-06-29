// =============================================================================
// sections/Portfolio/ProjectCard.tsx  —  CARD DE PROJETO
// -----------------------------------------------------------------------------
// Mostra thumbnail + titulo + descricao + link/"No Link" + botao "Details".
// HOVER: a imagem da um leve zoom e a borda do card acende.
// IMAGENS: vem de data/projects.ts (que aponta p/ config/assets.ts) -> troca facil.
// =============================================================================
import { useState } from "react";
import { ArrowUpRight, Link2Off } from "lucide-react";
import type { Project } from "@/types";
import { ProjectModal } from "./ProjectModal";

export function ProjectCard({ project }: { project: Project }) {
  // ESTADO: controla se o modal de detalhes deste card esta aberto.
  // Cada card tem o seu proprio estado -> so 1 abre por vez, sem conflito.
  const [open, setOpen] = useState(false);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line/10 bg-surface/40 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30">
      {/* THUMBNAIL */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy" // carrega so quando perto da viewport (performance)
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Gradiente para o texto do card "respirar" sobre a imagem. */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent" />
      </div>

      {/* CONTEUDO */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold">{project.title}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-muted">
          {project.description}
        </p>

        {/* RODAPE: estado do link + botao "Details" */}
        <div className="mt-4 flex items-center justify-between">
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] text-accent hover:underline"
            >
              Live <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted/60">
              <Link2Off className="h-3.5 w-3.5" /> No Link
            </span>
          )}

          {/* "Details" agora ABRE O MODAL (em vez de ser um link direto). */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-line/10 px-3 py-1.5 text-[11px] text-foreground transition-colors hover:border-accent/40 group-hover:border-accent/40"
          >
            Details <ArrowUpRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* MODAL de detalhes (so aparece quando `open` e true). */}
      <ProjectModal
        project={project}
        open={open}
        onClose={() => setOpen(false)}
      />
    </article>
  );
}
