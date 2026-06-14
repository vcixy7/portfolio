// =============================================================================
// components/layout/Navbar.tsx  —  BARRA DE NAVEGACAO FIXA
// -----------------------------------------------------------------------------
// O QUE FAZ:
//   - Mostra o logo + links (Home/About/Portfolio/Contact).
//   - Sublinha o link da secao atual (scroll-spy via useActiveSection).
//   - Fica translucida e ganha borda inferior depois de rolar um pouco.
//   - Em telas pequenas, vira um menu "hamburguer" (responsividade).
//
// INTERACOES:
//   - Clique num link: rolagem suave ate a secao (graças a scroll-smooth no CSS
//     e aos hrefs "#id"). No mobile, tambem fecha o menu.
//   - O indicador ativo (linha animada) usa layoutId do Framer Motion para
//     "deslizar" suavemente de um link para o outro.
// =============================================================================
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { content } from "@/data/content";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";

// ids das secoes (derivados dos hrefs "#home" -> "home") p/ o scroll-spy.
const sectionIds = navLinks.map((l) => l.href.replace("#", ""));

export function Navbar() {
  const active = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false); // navbar "condensa" ao rolar
  const [menuOpen, setMenuOpen] = useState(false); // menu mobile aberto?

  // Observa o scroll para alternar o fundo da navbar (passivo = performatico).
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      // Entra deslizando de cima quando o site aparece (apos o preloader).
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled ? "glass border-b border-line/10" : "bg-transparent",
      )}
    >
      <nav className="container-page flex h-16 items-center justify-between">
        {/* LOGO — vem de content.brand.name (editavel) */}
        <a href="#home" className="font-mono text-sm tracking-tight text-foreground">
          {content.brand.name.split(".")[0]}
          <span className="text-accent">.{content.brand.name.split(".")[1]}</span>
        </a>

        {/* LINKS (desktop) */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const id = link.href.replace("#", "");
            const isActive = active === id;
            return (
              <li key={link.href} className="relative">
                <a
                  href={link.href}
                  className={cn(
                    "relative px-3 py-2 font-mono text-xs uppercase tracking-widest transition-colors",
                    isActive ? "text-foreground" : "text-muted hover:text-foreground",
                  )}
                >
                  {link.label}
                  {/* Indicador ativo: a mesma layoutId em todos faz a linha
                      "deslizar" entre os links (animacao automatica do Framer). */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-2 -bottom-0.5 h-px bg-accent"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* BOTAO do menu (mobile) */}
        <button
          className="text-foreground md:hidden"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* MENU MOBILE (abre/fecha com animacao de altura) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="glass overflow-hidden border-t border-line/10 md:hidden"
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)} // fecha ao navegar
                  className="block px-6 py-3 font-mono text-sm uppercase tracking-widest text-muted hover:bg-line/5 hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
