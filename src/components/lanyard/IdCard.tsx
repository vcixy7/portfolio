// =============================================================================
// components/lanyard/IdCard.tsx  —  O CARTAO DE IDENTIFICACAO (visual)
// -----------------------------------------------------------------------------
// O QUE FAZ: apenas a APARENCIA do cartao (foto + nome + cargo). Quem o move/
//   rotaciona e a fisica (useLanyardPhysics) atraves do ref do componente pai.
// POR QUE separado: separa "como parece" (aqui) de "como se move" (no hook) —
//   principio de responsabilidade unica. Trocar a foto = trocar assets.profile.
// =============================================================================
import { content } from "@/data/content";
import { assets } from "@/config/assets";

export function IdCard() {
  return (
    <div className="w-[150px] select-none sm:w-[176px]">
      {/* Furo/presilha no topo (por onde o cordao "passa"). */}
      <div className="mx-auto mb-[-6px] h-3 w-10 rounded-full border border-black/20 bg-white/90 shadow" />

      {/* Corpo do cartao */}
      <div className="overflow-hidden rounded-2xl bg-white p-2.5 shadow-card ring-1 ring-black/5">
        {/* Cabecalho do cartao: mini-marca + "ID CARD" */}
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="font-mono text-[9px] uppercase tracking-widest text-black/50">
            {content.brand.name}
          </span>
          <span className="rounded bg-accent px-1.5 py-0.5 font-mono text-[8px] font-semibold uppercase tracking-widest text-black">
            ID
          </span>
        </div>

        {/* FOTO (em cores). Trocavel via assets.profile.
            Dica: para voltar ao visual P&B do video, acrescente "grayscale". */}
        <div className="overflow-hidden rounded-lg">
          <img
            src={assets.profile}
            alt="Profile"
            // pointer-events-none evita o "arrastar imagem" nativo do navegador
            // durante o drag do cracha.
            className="pointer-events-none h-[200px] w-full object-cover sm:h-[230px]"
            draggable={false}
            loading="eager"
          />
        </div>

        {/* Nome + cargo no rodape do cartao */}
        <div className="px-1 pb-0.5 pt-2 text-center">
          <p className="font-display text-xs font-bold leading-tight text-black">
            {content.about.name.join(" ")}
          </p>
          <p className="font-mono text-[9px] uppercase tracking-widest text-black/50">
            {content.hero.roles[0]}
          </p>
        </div>
      </div>
    </div>
  );
}
