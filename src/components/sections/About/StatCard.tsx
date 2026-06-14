// =============================================================================
// sections/About/StatCard.tsx  —  CARD DE ESTATISTICA (numero animado)
// -----------------------------------------------------------------------------
// O QUE FAZ: card com icone + numero que conta de 0 ate o valor + rotulo.
// GATILHO DA CONTAGEM: dispara quando o card entra na viewport (useInView),
//   garantindo que a animacao so rode quando o usuario realmente ve o card.
// HOVER: leve elevacao + borda que acende (feedback visual).
// =============================================================================
import { useRef } from "react";
import { useInView } from "framer-motion";
import { useCountUp } from "@/hooks/useCountUp";
import type { Stat } from "@/types";

export function StatCard({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  // once:true -> conta uma unica vez; amount:0.4 -> 40% visivel para disparar.
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const value = useCountUp(stat.value, inView);

  return (
    <div
      ref={ref}
      className="group rounded-2xl border border-line/10 bg-surface/40 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30"
    >
      <div className="flex items-center justify-between">
        <stat.icon className="h-5 w-5 text-accent" />
        <span className="font-display text-3xl font-bold tabular-nums">
          {value}
          {stat.suffix}
        </span>
      </div>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted">
        {stat.label}
      </p>
    </div>
  );
}
