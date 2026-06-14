// =============================================================================
// data/projects.ts  —  ABA "PROJECTS"
// -----------------------------------------------------------------------------
// Cada objeto vira um card. Para adicionar um projeto, copie um item e ajuste.
// As imagens vem do mapa central em config/assets.ts (troca facil).
// =============================================================================
import { assets } from "@/config/assets";
import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "portfolio",
    title: "Project Portfolio",
    description:
      "Portfolio adalah kumpulan dokumen, karya, proyek, atau pencapaian terbaik seseorang yang disusun secara terstruktur untuk menunjukkan kemampuan.",
    image: assets.projects.portfolio,
    link: null, // null => mostra "No Link"
    tags: ["React", "Tailwind", "Framer Motion"],
  },
  {
    id: "dashboard",
    title: "Dark Kitchen",
    description:
      "O Flash Food é uma plataforma de gestão para dark kitchens que centraliza pedidos, cardápios e operações de delivery em uma interface moderna, e eficiente.",
    image: assets.projects.dashboard,
    link: "https://flashfood-5956a-4f1e8.web.app/",
    tags: ["TypeScript", "React", "Charts"],
  },
  {
    id: "landing",
    title: "Lúmina - Em Desenvolvimento",
    description:
      "Lúmina é um aplicativo de desenvolvimento pessoal que ajuda usuários a criar hábitos, acompanhar seu progresso e manter a consistência.",
    image: assets.projects.landing,
    link: "https://example.com",
    tags: ["Dart.js", "Flutter"],
  },
];
