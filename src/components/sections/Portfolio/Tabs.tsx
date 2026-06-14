// =============================================================================
// sections/Portfolio/Tabs.tsx  —  ALTERNADOR DE ABAS (pilula deslizante)
// -----------------------------------------------------------------------------
// O QUE FAZ: renderiza os botoes de aba (Projects/Services/Tech Stack) e
//   destaca o ativo com uma "pilula" que DESLIZA suavemente entre as opcoes.
// COMO: a pilula usa `layoutId` do Framer Motion — quando o ativo muda, o
//   Framer anima automaticamente a pilula da posicao antiga para a nova.
// REUSO: componente generico (recebe a lista de abas e o estado por props),
//   seguindo o principio de responsabilidade unica (so cuida das abas).
// =============================================================================
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export interface TabItem {
  id: string;
  label: string;
}

interface TabsProps {
  tabs: TabItem[];
  active: string;
  onChange: (id: string) => void;
}

export function Tabs({ tabs, active, onChange }: TabsProps) {
  return (
    <div className="mx-auto mb-10 flex w-fit items-center gap-1 rounded-full border border-line/10 bg-surface/40 p-1">
      {tabs.map((tab) => {
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              "relative rounded-full px-4 py-2 text-xs font-medium transition-colors sm:px-6 sm:text-sm",
              isActive ? "text-background" : "text-muted hover:text-foreground",
            )}
          >
            {/* Pilula ativa (atras do texto). layoutId = animacao automatica. */}
            {isActive && (
              <motion.span
                layoutId="tab-pill"
                className="absolute inset-0 -z-0 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            {/* z-10 para o texto ficar acima da pilula. */}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
