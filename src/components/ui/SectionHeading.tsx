// =============================================================================
// components/ui/SectionHeading.tsx  —  TITULO CENTRAL DE SECAO
// -----------------------------------------------------------------------------
// Titulo grande + subtitulo centralizados (usado em "Portfolio Showcase" e
// "Contact Me"). Anima ao entrar na tela via <Reveal>.
// =============================================================================
import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm text-muted sm:text-base">{subtitle}</p>
      )}
    </Reveal>
  );
}
