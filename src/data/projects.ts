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
    // Texto longo do modal — EDITE para contar a historia do projeto.
    details:
      "Este portfolio foi desenvolvido do zero como projeto de estudo, recriando um layout premium a partir de engenharia reversa de um video de referencia. Construido com React, TypeScript, Tailwind e Framer Motion, com foco em componentizacao, performance, responsividade e codigo limpo. Aqui voce ve abas (Projetos / Servicos / Tecnologias), animacoes suaves e dados separados em arquivos de configuracao para facilitar a manutencao.",
    image: assets.projects.portfolio,
    link: null, // null => mostra "No Link"
    tags: ["React", "Tailwind", "Framer Motion"],
  },
  {
    id: "dashboard",
    title: "Dark Kitchen",
    description:
      "O Flash Food é uma plataforma de gestão para dark kitchens que centraliza pedidos, cardápios e operações de delivery em uma interface moderna, e eficiente.",
    details:
      "O Flash Food é uma plataforma de gestão para dark kitchens (cozinhas focadas em delivery). Ele centraliza, em um painel único, os pedidos em tempo real, o cardápio, as entregas ativas e os indicadores de vendas. O objetivo é dar ao operador uma visão completa da cozinha sem trocar de tela: acompanhar o crescimento de vendas, o tempo médio de preparo e o volume diário de pedidos. Feito com React, TypeScript e gráficos interativos.",
    image: assets.projects.dashboard,
    link: "https://flashfood-5956a-4f1e8.web.app/",
    tags: ["TypeScript", "React", "Charts"],
  },
  {
    id: "landing",
    title: "Lúmina - Em Desenvolvimento",
    description:
      "Lúmina é um aplicativo de desenvolvimento pessoal que ajuda usuários a criar hábitos, acompanhar seu progresso e manter a consistência.",
    details:
      "Lúmina é um aplicativo mobile (em desenvolvimento) de desenvolvimento pessoal. A proposta é ajudar a pessoa a criar e manter hábitos saudáveis: definir metas, marcar o progresso diário e visualizar a constância ao longo do tempo, com lembretes e uma interface acolhedora. Está sendo construído com Flutter (Dart), com foco em uma experiência fluida e motivadora no celular.",
    image: assets.projects.landing,
    link: "https://lumina-c9f8e.web.app/",
    tags: ["Dart.js", "Flutter"],
  },
];
