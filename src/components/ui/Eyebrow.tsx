// =============================================================================
// components/ui/Eyebrow.tsx  —  ROTULO MONO "[ ... ]"
// -----------------------------------------------------------------------------
// O pequeno rotulo em caixa-alta com colchetes que aparece acima dos titulos
// (ex.: "[ AVAILABLE FOR WORK ]"). Centraliza esse padrao visual.
// =============================================================================
export function Eyebrow({ children }: { children: string }) {
  return (
    <span className="eyebrow">
      {/* Colchetes na cor de destaque para o detalhe da marca. */}
      <span className="text-accent">[</span> {children}{" "}
      <span className="text-accent">]</span>
    </span>
  );
}
