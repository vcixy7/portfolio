// =============================================================================
// sections/Hero/Hero.tsx  —  SECAO INICIAL (HOME)
// -----------------------------------------------------------------------------
// ESTRUTURA: 2 colunas no desktop -> (esquerda) texto de apresentacao;
//   (direita) o cordao/cartao arrastavel (Lanyard). No mobile, empilha.
//
// ANIMACOES:
//   - Entrada escalonada do bloco de texto (variants fadeRight/staggerContainer).
//   - Subtitulo com efeito de digitacao (useTypingEffect) + cursor piscando.
//   - Indicador "scroll": some suavemente ao rolar a pagina (useScroll) e fica
//     escondido no celular (onde a secao e muito mais alta que a tela).
//
// RESPONSIVO: no mobile o TEXTO vem primeiro (seu nome/cargo aparece de cara) e
//   o cracha fica abaixo; no desktop voltam a ficar lado a lado (texto | cracha).
//
// CONTEUDO: 100% vindo de content.hero (textos) e dos dados — nada chumbado.
// =============================================================================
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ChevronRight } from "lucide-react";
import { content } from "@/data/content";
import { useTypingEffect } from "@/hooks/useTypingEffect";
import { staggerContainer, fadeRight } from "@/lib/animations";
import { GridBackground } from "@/components/ui/GridBackground";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Tag } from "@/components/ui/Tag";
import { Lanyard } from "@/components/lanyard/Lanyard";

export function Hero() {
  const { hero } = content;
  // Texto que "digita" os papeis em loop (Junior Programmer, Fresh Graduate...).
  const typedRole = useTypingEffect(hero.roles);

  // Opacidade do indicador "scroll": 1 no topo -> 0 apos rolar ~140px.
  // Assim ele "some ao descer" em vez de ficar parado/atrapalhando.
  const { scrollY } = useScroll();
  const scrollHintOpacity = useTransform(scrollY, [0, 140], [1, 0]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <GridBackground />

      <div className="container-page grid items-center gap-10 lg:grid-cols-2">
        {/* ----------------------- COLUNA ESQUERDA (texto) -------------------
            Sem classes de "order": no DOM o texto vem antes do cracha, entao no
            mobile (1 coluna) ele aparece primeiro; no desktop a grid de 2 colunas
            o mantem a esquerda naturalmente. */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={fadeRight}>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </motion.div>

          {/* Titulo gigante: 1a linha solida, 2a so com contorno (text-stroke).
              Tamanho cresce por breakpoint (mobile -> ultrawide) para nunca
              estourar a largura em telas pequenas. */}
          <motion.h1
            variants={fadeRight}
            className="mt-4 font-display text-[2.5rem] font-extrabold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl"
          >
            <span className="block">{hero.titleTop}</span>
            <span className="block text-stroke">{hero.titleBottom}</span>
          </motion.h1>

          {/* Subtitulo com efeito de digitacao + cursor piscante */}
          <motion.p
            variants={fadeRight}
            className="mt-5 font-mono text-lg text-accent sm:text-xl"
          >
            {typedRole}
            <span className="ml-0.5 inline-block animate-blink">|</span>
          </motion.p>

          <motion.p
            variants={fadeRight}
            className="mt-5 max-w-md text-sm leading-relaxed text-muted"
          >
            {hero.description}
          </motion.p>

          {/* Tags de tecnologia */}
          <motion.div variants={fadeRight} className="mt-6 flex flex-wrap gap-2">
            {hero.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </motion.div>

          {/* Bullets com ">" */}
          <motion.ul variants={fadeRight} className="mt-6 space-y-1.5">
            {hero.bullets.map((b) => (
              <li key={b} className="flex items-center gap-2 font-mono text-xs text-muted">
                <ChevronRight className="h-3.5 w-3.5 text-accent" />
                {b}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* ----------------------- COLUNA DIREITA (lanyard) ------------------ */}
        <div>
          <Lanyard />
        </div>
      </div>

      {/* Indicador de scroll: escondido no celular (hidden) e visivel a partir
          do tablet (sm:flex). A opacidade cai conforme a pagina desce -> ele
          some ao rolar, sem ficar parado na tela. */}
      <motion.a
        href="#about"
        style={{ opacity: scrollHintOpacity }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-muted transition-colors hover:text-accent sm:flex"
      >
        {content.hero.scrollHint}
        <ArrowDown className="h-4 w-4 animate-bounceSoft" />
      </motion.a>
    </section>
  );
}
