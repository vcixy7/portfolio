// =============================================================================
// hooks/useActiveSection.ts  —  SCROLL-SPY (link ativo na navbar)
// -----------------------------------------------------------------------------
// O QUE FAZ: observa as <section> da pagina e devolve o id daquela que esta
//            visivel no momento — para a navbar sublinhar o link certo.
// COMO FUNCIONA: usa IntersectionObserver (nativo, performatico) em vez de
//   ouvir o evento "scroll" (que dispara muitas vezes). O observer so avisa
//   quando uma secao entra/sai da area central da tela.
// IMPACTO NA UI: o indicador da navbar acompanha a navegacao por scroll.
// =============================================================================
import { useEffect, useState } from "react";

export function useActiveSection(sectionIds: string[]): string {
  const [active, setActive] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    // rootMargin desloca a "linha de gatilho" para o meio da tela: a secao so
    // e considerada ativa quando cruza a faixa central (-45% topo / -50% base).
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    // Conecta o observer a cada secao existente.
    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    nodes.forEach((node) => observer.observe(node));

    // Cleanup: desliga o observer ao desmontar (evita vazamento de memoria).
    return () => observer.disconnect();
  }, [sectionIds]);

  return active;
}
