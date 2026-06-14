// =============================================================================
// data/services.ts  —  ABA "SERVICES" (o que voce oferece)
// -----------------------------------------------------------------------------
// COMO EDITAR: cada objeto vira um card (icone + titulo + descricao). Troque os
//   textos abaixo pelos SEUS servicos. Para adicionar mais, copie um bloco.
// COMO TROCAR O ICONE: importe outro de "lucide-react" na linha de cima e use-o
//   no campo `icon`. Catalogo completo de icones: https://lucide.dev/icons
// (Estes 3 sao apenas EXEMPLOS/placeholder — edite a vontade.)
// =============================================================================
import { MonitorSmartphone, Rocket, Gauge } from "lucide-react";
import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "websites",
    title: "Sites Responsivos",
    description:
      "Desenvolvimento de sites modernos que funcionam bem em qualquer tela — do celular ao desktop.",
    icon: MonitorSmartphone,
  },
  {
    id: "landing",
    title: "Landing Pages",
    description:
      "Páginas focadas em conversão, rápidas e com design limpo para divulgar produtos ou serviços.",
    icon: Rocket,
  },
  {
    id: "performance",
    title: "Otimização & Manutenção",
    description:
      "Melhoria de performance, correção de bugs e ajustes em sites já existentes.",
    icon: Gauge,
  },
];
