// =============================================================================
// components/ui/Tag.tsx  —  ETIQUETA/PILULA (ex.: Typescript, React js)
// -----------------------------------------------------------------------------
// Pequena pilula usada para tecnologias/labels. Estilo unico e reutilizavel.
// =============================================================================
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-line/12 bg-surface/40 " +
          "px-3 py-1 font-mono text-xs text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
