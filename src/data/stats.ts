// =============================================================================
// data/stats.ts  —  CARDS DE ESTATISTICA DA SECAO ABOUT
// -----------------------------------------------------------------------------
// Os numeros sao animados (contagem crescente) quando entram na tela.
// Edite `value`/`label`/`icon` livremente. Os icones sao do lucide-react.
// =============================================================================
import { Code2, Layers, Boxes } from "lucide-react";
import type { Stat } from "@/types";

export const stats: Stat[] = [
  { id: "projects", label: "Projetos", value: 12, suffix: "+", icon: Code2 },
  { id: "technologies", label: "Tecnologias", value: 10, suffix: "+", icon: Layers },
  { id: "works", label: "Trabalhos Concluídos", value: 20, suffix: "+", icon: Boxes },
];
