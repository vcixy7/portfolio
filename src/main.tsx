// =============================================================================
// main.tsx  —  PONTO DE ENTRADA DO APP
// -----------------------------------------------------------------------------
// O QUE FAZ: monta o componente raiz <App /> dentro da <div id="root"> do HTML.
// QUANDO RODA: uma unica vez, no carregamento da pagina.
// POR QUE StrictMode: ativa checagens extras do React em desenvolvimento
//   (ajuda a detectar efeitos colaterais mal feitos). Nao afeta a producao.
// =============================================================================
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "@/App";
import "@/index.css";

// "!" garante ao TS que a div #root existe (ela esta no index.html).
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
