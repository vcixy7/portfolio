// =============================================================================
// components/lanyard/Lanyard.tsx  —  CORDAO + CARTAO (junta visual + fisica)
// -----------------------------------------------------------------------------
// O QUE FAZ: monta o conjunto pendurado. A FISICA vem de useLanyardPhysics
//   (que escreve direto no DOM via refs). Aqui so declaramos os elementos:
//     - um SVG com o caminho do cordao (atualizado pela fisica)
//     - o texto "ID CARD ..." que segue a curva do cordao (textPath)
//     - o pino fixo no topo
//     - o cartao (IdCard), arrastavel
//
// INTERACAO: pressionar o cartao inicia o arrasto; soltar deixa-o balancar ate
//   parar (gravidade + amortecimento). `touch-none` evita rolar a pagina ao
//   arrastar no celular.
// =============================================================================
import { useLanyardPhysics } from "@/hooks/useLanyardPhysics";
import { IdCard } from "@/components/lanyard/IdCard";
import { content } from "@/data/content";
import { cn } from "@/lib/cn";

export function Lanyard() {
  const { containerRef, bandRef, cardRef, onPointerDown, isDragging } =
    useLanyardPhysics();

  // Texto repetido que percorre o cordao (efeito da fita do crachá).
  const strapText = ` ${content.brand.name} • ID CARD •`.repeat(8);

  return (
    <div
      ref={containerRef}
      className="relative h-[460px] w-full select-none sm:h-[540px]"
    >
      {/* PINO fixo no topo (onde o cordao "prende"). */}
      <div className="absolute left-1/2 top-1 z-20 h-2 w-16 -translate-x-1/2 rounded-full bg-line/20" />

      {/* SVG do cordao: ocupa todo o container; a fisica atualiza o "d" do path. */}
      <svg className="absolute inset-0 h-full w-full overflow-visible">
        {/* (a) A FITA: traco grosso escuro = o tecido do cordao.
            O `id` e essencial: o <textPath> abaixo referencia este path. */}
        <path
          id="lanyard-band"
          ref={bandRef}
          fill="none"
          stroke="rgb(15 15 17)"
          strokeWidth={16}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* (b) TEXTO que segue a curva do cordao. */}
        <text className="fill-white/70 font-mono" style={{ fontSize: 8, letterSpacing: 1 }}>
          {/* href referencia o id do path da fita; o texto acompanha a curva. */}
          <textPath href="#lanyard-band" startOffset="6%">
            {strapText}
          </textPath>
        </text>
      </svg>

      {/* O CARTAO: a fisica define seu transform (posicao + rotacao) via cardRef.
          transform-origin no topo-centro = ponto onde o cordao o segura. */}
      <div
        ref={cardRef}
        onPointerDown={onPointerDown}
        className={cn(
          // `touch-none` SO no cartao: arrastar o cracha nao rola a pagina, mas
          // tocar em qualquer outro lugar da area (em volta) rola normalmente.
          "absolute left-0 top-0 z-10 origin-top touch-none",
          isDragging ? "cursor-grabbing" : "cursor-grab",
        )}
        style={{ willChange: "transform" }}
      >
        <IdCard />
      </div>
    </div>
  );
}
