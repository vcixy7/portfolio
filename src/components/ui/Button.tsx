// =============================================================================
// components/ui/Button.tsx  —  BOTAO REUTILIZAVEL
// -----------------------------------------------------------------------------
// O QUE FAZ: botao com duas variantes visuais (primary/secondary) que funciona
//            tanto como <button> quanto como <a> (basta passar `href`).
// POR QUE: um unico componente garante hover/foco/raio consistentes em todo o
//          site. Para mudar o estilo dos botoes, mexe-se so aqui.
// =============================================================================
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ButtonProps {
  children: ReactNode;
  /** Se informado, renderiza um link <a> em vez de <button>. */
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  type?: "button" | "submit";
  className?: string;
  /** Icone opcional exibido a esquerda do texto. */
  icon?: ReactNode;
}

// Estilos base + por variante. Editar aqui muda TODOS os botoes.
const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 " +
  "text-sm font-medium transition-all duration-300 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60";

const variants = {
  // Primario: preenchido com a cor de destaque (amarelo).
  primary:
    "bg-accent text-background hover:shadow-glow hover:-translate-y-0.5 active:translate-y-0",
  // Secundario: contorno sutil que acende no hover.
  secondary:
    "border border-line/15 bg-surface/40 text-foreground hover:border-accent/50 hover:-translate-y-0.5",
};

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  type = "button",
  className,
  icon,
}: ButtonProps) {
  const classes = cn(base, variants[variant], className);
  const inner = (
    <>
      {icon}
      {children}
    </>
  );

  // Mesmo visual, tags diferentes conforme o uso (navegacao vs acao).
  if (href) {
    return (
      <a href={href} className={classes}>
        {inner}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}
