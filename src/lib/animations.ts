// =============================================================================
// lib/animations.ts  —  BIBLIOTECA DE ANIMACOES (variants do Framer Motion)
// -----------------------------------------------------------------------------
// O QUE FAZ: centraliza as "receitas" de animacao reutilizadas pelo site.
// POR QUE: manter os variants num so lugar garante consistencia (mesmo easing,
//          mesma duracao) e facilita ajustar o "ritmo" do site inteiro.
// COMO USAR: <motion.div variants={fadeUp} initial="hidden" animate="show" />
//
// Os tempos vem de site.config.ts para ficarem faceis de ajustar.
// =============================================================================
import type { Variants } from "framer-motion";
import { siteConfig } from "@/config/site.config";

const { durationS, distance, staggerS } = siteConfig.reveal;

/** Easing "premium" (saida suave). Igual ao usado no CSS (--ease-out-soft).
 *  Tipado como tupla mutavel para casar com o tipo `ease` do Framer Motion. */
export const EASE_OUT_SOFT: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Entrada padrao: sobe + aparece. Base de quase todos os reveals. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: distance },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: durationS, ease: EASE_OUT_SOFT },
  },
};

/** Igual ao fadeUp, mas com leve zoom (para imagens/cards de destaque). */
export const fadeScale: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: durationS, ease: EASE_OUT_SOFT },
  },
};

/** Container que escalona (stagger) a entrada dos filhos. */
export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: staggerS, delayChildren: 0.05 },
  },
};

/** Entrada vinda da esquerda (usada na coluna de texto do hero/about). */
export const fadeRight: Variants = {
  hidden: { opacity: 0, x: -distance },
  show: { opacity: 1, x: 0, transition: { duration: durationS, ease: EASE_OUT_SOFT } },
};
