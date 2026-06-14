// =============================================================================
// sections/Portfolio/ServiceCard.tsx  —  ITEM DA ABA "SERVICES"
// -----------------------------------------------------------------------------
// O QUE FAZ: card com icone + titulo + descricao de um servico.
// VISUAL: mesmo padrao dos demais cards (eleva e acende a borda no hover),
//   garantindo consistencia visual entre as abas.
// DADOS: vem de data/services.ts (nada de texto chumbado aqui).
// =============================================================================
import type { Service } from "@/types";

export function ServiceCard({ service }: { service: Service }) {
  // Componente do icone (lucide) vindo do dado. Maiuscula = e um componente.
  const Icon = service.icon;

  return (
    <div className="group flex flex-col gap-4 rounded-2xl border border-line/10 bg-surface/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30">
      {/* Icone num quadrado com leve destaque na cor de marca. */}
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
        <Icon className="h-6 w-6" />
      </div>

      <div>
        <h3 className="font-display text-lg font-bold">{service.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {service.description}
        </p>
      </div>
    </div>
  );
}
