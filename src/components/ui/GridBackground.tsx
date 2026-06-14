// =============================================================================
// components/ui/GridBackground.tsx  —  FUNDO COM GRID + BRILHO
// -----------------------------------------------------------------------------
// O QUE FAZ: camada decorativa de fundo (grid de linhas finas + brilho radial
//            amarelo que "respira"). Fica atras do conteudo (z negativo).
// POR QUE separado: usado por varias secoes; centraliza o visual do fundo.
// O grid e o brilho vem das variaveis de tema (src/index.css) — facil de ajustar.
// =============================================================================
export function GridBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Grid de linhas finas (classe utilitaria .grid-bg definida no index.css). */}
      <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_85%)]" />
      {/* Brilho radial suave no topo-esquerdo (o "pulseGlow" do tema). */}
      <div className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[120px] animate-pulseGlow" />
    </div>
  );
}
