// =============================================================================
// components/ui/Reveal.tsx  —  ENVOLUCRO DE ANIMACAO AO ROLAR (scroll reveal)
// -----------------------------------------------------------------------------
// O QUE FAZ: anima seu conteudo (fade + subir) quando ele entra na viewport.
// GATILHO: a propria viewport (Framer Motion usa IntersectionObserver por baixo
//          via `whileInView`) — por isso e leve e so anima quando aparece.
// COMO USAR:
//   <Reveal>            -> um elemento que sobe e aparece
//   <Reveal stagger>    -> container que escalona os <Reveal.Item> filhos
//   <Reveal.Item>       -> filho de um container com stagger
// POR QUE: evita repetir initial/whileInView/variants em dezenas de lugares.
//
// NOTA DE TIPAGEM: usamos Object.assign para anexar `Item` a `Reveal` de forma
//   type-safe (padrao "compound component").
// =============================================================================
import type { FC } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { siteConfig } from "@/config/site.config";

type RevealProps = HTMLMotionProps<"div"> & {
  /** Quando true, vira um container que escalona a entrada dos filhos. */
  stagger?: boolean;
};

// Componente base: anima ao entrar na viewport.
const RevealBase: FC<RevealProps> = ({ stagger = false, children, ...rest }) => (
  <motion.div
    initial="hidden"
    whileInView="show"
    // `once: true` anima so na primeira vez (nao re-anima ao rolar de volta).
    viewport={{ once: true, amount: siteConfig.reveal.threshold }}
    variants={stagger ? staggerContainer : fadeUp}
    {...rest}
  >
    {children}
  </motion.div>
);

// Item para usar DENTRO de um <Reveal stagger>. Herda o timing escalonado do pai.
const RevealItem: FC<HTMLMotionProps<"div">> = ({ children, ...rest }) => (
  <motion.div variants={fadeUp} {...rest}>
    {children}
  </motion.div>
);

// Anexa Item ao Reveal -> permite a sintaxe <Reveal.Item>.
export const Reveal = Object.assign(RevealBase, { Item: RevealItem });
