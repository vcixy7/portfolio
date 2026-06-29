// =============================================================================
// data/navigation.ts  —  LINKS DA NAVBAR
// -----------------------------------------------------------------------------
// Para adicionar/remover um item do menu, edite a lista abaixo. O `href` deve
// bater com o `id` da <section> correspondente (usado no scroll-spy e no
// scroll suave ao clicar).
// =============================================================================
import type { NavLink } from "@/types";

export const navLinks: NavLink[] = [
  { label: "Inicio", href: "#home" },
  { label: "Sobre", href: "#about" },
  { label: "Projetos", href: "#portfolio" },
  { label: "Contato", href: "#contact" },
];
