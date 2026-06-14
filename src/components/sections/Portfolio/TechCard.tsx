// =============================================================================
// sections/Portfolio/TechCard.tsx  —  ITEM DA ABA "TECH STACK"
// -----------------------------------------------------------------------------
// Icone de marca + nome. No hover, o icone assume a COR oficial da tecnologia
// (vinda de data/techStack.ts) — detalhe que da vida ao grid.
// =============================================================================
import { useState } from "react";
import type { Tech } from "@/types";

export function TechCard({ tech }: { tech: Tech }) {
  const [hover, setHover] = useState(false);
  const Icon = tech.icon;

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group flex flex-col items-center gap-3 rounded-2xl border border-line/10 bg-surface/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30"
    >
      <Icon
        className="h-9 w-9 transition-colors duration-300"
        // No hover usa a cor da marca; fora dele, um cinza neutro.
        style={{ color: hover ? tech.color : "rgb(150 150 155)" }}
      />
      <span className="text-xs font-medium text-muted group-hover:text-foreground">
        {tech.name}
      </span>
    </div>
  );
}
