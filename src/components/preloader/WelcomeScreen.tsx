// =============================================================================
// components/preloader/WelcomeScreen.tsx  —  TELA DE BOAS-VINDAS (PRELOADER)
// -----------------------------------------------------------------------------
// O QUE FAZ: a intro que aparece ao abrir o site — tela preta com 3 icones,
//   o texto "Welcome to my Portfolio Website" se montando, e a pilula com a URL.
//   Depois de `siteConfig.preloader.durationMs`, sai deslizando p/ cima e revela
//   o site (o App cuida de remove-la via AnimatePresence).
//
// ANIMACOES (todas com Framer Motion):
//   - Icones: entram com fade + scale, escalonados (staggerChildren).
//   - Palavras do titulo: sobem (y) e aparecem, uma apos a outra.
//   - Pilula da URL: aparece por ultimo.
//   - Saida: a tela inteira sobe (y: -100%) com fade -> sensacao de "cortina".
//
// QUANDO RODA: uma vez, no carregamento.
//
// POR QUE NAO TRAVAMOS O SCROLL AQUI: esta tela e `fixed inset-0` e cobre tudo,
//   entao ja impede a interacao com o site atras. Travar o <body> com
//   overflow:hidden causava TELA CONGELADA no iOS 16+ (iPhone) quando o lock nao
//   era liberado a tempo. Sem o lock, o scroll nunca fica preso.
// =============================================================================
import { useEffect } from "react";
import { motion, type Variants } from "framer-motion";
import { Code2, User, Sparkles } from "lucide-react";
import { content } from "@/data/content";
import { siteConfig } from "@/config/site.config";

// Container que escalona a entrada dos filhos.
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};
// Cada elemento sobe e aparece.
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};
// Icones entram com leve "pop".
const iconItem: Variants = {
  hidden: { opacity: 0, scale: 0.4 },
  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 260, damping: 18 } },
};

const ICONS = [Code2, User, Sparkles];

export function WelcomeScreen({ onFinish }: { onFinish: () => void }) {
  // Agenda o fim da intro. O cleanup evita disparo duplicado (StrictMode).
  useEffect(() => {
    const t = setTimeout(onFinish, siteConfig.preloader.durationMs);
    return () => clearTimeout(t);
  }, [onFinish]);

  return (
    <motion.div
      // `exit` e disparado pelo <AnimatePresence> do App ao desmontar.
      initial={{ opacity: 1 }}
      exit={{ y: "-100%", opacity: 0.6, transition: { duration: 0.9, ease: [0.7, 0, 0.3, 1] } }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col items-center gap-8 px-6 text-center"
      >
        {/* 3 ICONES no topo */}
        <motion.div variants={item} className="flex items-center gap-4">
          {ICONS.map((Icon, i) => (
            <motion.span
              key={i}
              variants={iconItem}
              className="grid h-11 w-11 place-items-center rounded-xl border border-line/10 bg-surface/60"
            >
              <Icon className="h-5 w-5 text-accent" />
            </motion.span>
          ))}
        </motion.div>

        {/* TITULO em duas linhas (a 2a com destaque amarelo) */}
        <div className="space-y-1">
          <motion.h1
            variants={item}
            className="text-3xl font-bold tracking-tight sm:text-5xl"
          >
            {content.preloader.line1}
          </motion.h1>
          <motion.h1
            variants={item}
            className="text-3xl font-bold tracking-tight text-accent sm:text-5xl"
          >
            {content.preloader.line2}
          </motion.h1>
        </div>

        {/* PILULA com a URL do site (entra por ultimo) */}
        <motion.span
          variants={item}
          className="rounded-full border border-line/10 bg-surface/60 px-4 py-1.5 font-mono text-xs text-muted"
        >
          {content.brand.url}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
