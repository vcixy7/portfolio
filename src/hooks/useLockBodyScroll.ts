// =============================================================================
// hooks/useLockBodyScroll.ts  —  TRAVA O SCROLL DA PAGINA
// -----------------------------------------------------------------------------
// O QUE FAZ: enquanto `locked` for true, impede a rolagem do <body>.
// QUANDO USAMOS: durante o preloader (a pagina nao deve rolar atras da intro)
//   e quando o menu mobile estiver aberto.
// COMO: define overflow:hidden no body e restaura o valor original no cleanup.
// =============================================================================
import { useEffect } from "react";

export function useLockBodyScroll(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Cleanup: devolve o overflow anterior quando destravar/desmontar.
    return () => {
      document.body.style.overflow = original;
    };
  }, [locked]);
}
