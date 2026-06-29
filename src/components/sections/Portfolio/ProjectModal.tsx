// =============================================================================
// sections/Portfolio/ProjectModal.tsx  —  MODAL DE DETALHES DO PROJETO
// -----------------------------------------------------------------------------
// O QUE FAZ: ao clicar em "Details" num card, abre uma janela (modal) por cima
// do site com a imagem, o titulo, as tags, o texto LONGO (`details`) e um
// botao "Visitar site" que redireciona para o `link` do projeto.
//
// COMO FUNCIONA:
//   - `createPortal` desenha o modal direto no <body>, fora da arvore do card.
//     Isso evita que o `transform` do card (hover) "prenda" o modal e bagunce
//     o posicionamento `fixed`.
//   - `AnimatePresence` (framer-motion) anima a ENTRADA e a SAIDA.
//   - Fecha de 3 jeitos: tecla Esc, clique no fundo escuro, ou no X / "Fechar".
//   - Enquanto aberto, travamos o scroll da pagina de fundo.
// =============================================================================
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, Link2Off, X } from "lucide-react";
import type { Project } from "@/types";

interface ProjectModalProps {
  project: Project;
  open: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, open, onClose }: ProjectModalProps) {
  // EFEITO: enquanto o modal estiver aberto, ouvimos a tecla Esc para fechar
  // e travamos o scroll do fundo (a pagina nao rola atras do modal).
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    // Trava o scroll do fundo; guardamos o valor anterior para restaurar.
    const scrollAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Cleanup: remove o listener e devolve o scroll ao desmontar/fechar.
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = scrollAnterior;
    };
  }, [open, onClose]);

  // O texto longo do modal: usa `details` se existir; senao cai na `description`.
  const texto = project.details ?? project.description;

  return createPortal(
    <AnimatePresence>
      {open && (
        // FUNDO ESCURO (backdrop): clicar nele fecha o modal.
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`Detalhes do projeto ${project.title}`}
        >
          {/* PAINEL: stopPropagation impede que um clique AQUI feche o modal. */}
          <motion.div
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-line/10 bg-surface shadow-2xl"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* BOTAO FECHAR (X) no canto superior direito. */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar"
              className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/40 text-white transition-colors hover:bg-black/60"
            >
              <X className="h-4 w-4" />
            </button>

            {/* IMAGEM DO PROJETO. */}
            <div className="relative aspect-[16/9] overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
            </div>

            {/* CONTEUDO TEXTUAL (rola se for muito longo). */}
            <div className="max-h-[45vh] overflow-y-auto p-6">
              <h3 className="font-display text-2xl font-bold">{project.title}</h3>

              {/* TAGS de tecnologia. */}
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line/10 bg-background/40 px-3 py-1 font-mono text-[11px] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* TEXTO LONGO (o "falar sobre o projeto"). */}
              <p className="mt-4 text-sm leading-relaxed text-muted">{texto}</p>
            </div>

            {/* RODAPE: acoes (visitar site / ver codigo / fechar). */}
            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-line/10 p-4">
              {/* Link opcional do repositorio. */}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line/10 px-4 py-2 text-sm text-foreground transition-colors hover:border-accent/40"
                >
                  <Github className="h-4 w-4" /> Ver codigo
                </a>
              )}

              {/* Botao principal: redireciona para o site do projeto. */}
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-semibold text-background transition-opacity hover:opacity-90"
                >
                  Visitar site <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                // Sem link: mostramos um estado desabilitado (projeto sem site).
                <span className="inline-flex items-center gap-2 rounded-full border border-line/10 px-5 py-2 text-sm text-muted/60">
                  <Link2Off className="h-4 w-4" /> Site em breve
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
