// =============================================================================
// data/content.ts  —  TODOS OS TEXTOS DO SITE (FONTE UNICA DE VERDADE)
// -----------------------------------------------------------------------------
// COMO ALTERAR TEXTOS: edite as strings aqui. Nenhum componente tem texto
// "chumbado" — todos leem deste arquivo. Assim voce muda o conteudo sem nunca
// mexer na logica/JSX.
// =============================================================================

export const content = {
  // -- Identidade / marca ----------------------------------------------------
  brand: {
    name: "vincius-araujo.dev", // aparece como logo na navbar
    /** URL exibida na pilula do preloader. */
    url: "www.Vincius-araujo.dev",
  },

  // -- PRELOADER -------------------------------------------------------------
  preloader: {
    line1: "Bem Vindo ao Meu", // o destaque amarelo cai sobre esta linha
    line2: "Portfolio", // o destaque amarelo cai sobre esta linha
  },

  // -- HERO ------------------------------------------------------------------
  hero: {
    eyebrow: "Com todo prazer",
    titleTop: "Frontend",
    titleBottom: "Developer",
    /** Papeis que giram no efeito de digitacao (subtitulo). */
    roles: [
      "Estudante de programação",
      "Programação Mobile",
      "Full Stack",
      "engenheiro de software",
    ],
    description:
      "Desenvolvedor Front-End em formação, especializado na criação de interfaces modernas, responsivas e focadas na experiência do usuário utilizando React, JavaScript e TypeScript. Possuo experiência no desenvolvimento de aplicações web dinâmicas, integração com APIs, gerenciamento de dados e criação de soluções escaláveis. Também tenho interesse em desenvolvimento mobile e na construção de produtos digitais completos, transformando ideias em experiências intuitivas, funcionais e de alto desempenho.",
    tags: ["Typescript", "React js", "Tailwind"],
    bullets: ["explore meus trabalhos", "Aberto a novas oportunidades"],
    scrollHint: "scroll",
  },

  // -- ABOUT -----------------------------------------------------------------
  about: {
    eyebrow: "ABOUT ME",
    name: ["Vinicius", "Araújo"], // cada palavra em uma linha
    paragraph:
      "Olá! Sou Vinícius Araújo, desenvolvedor Front-End em formação, apaixonado por tecnologia e pela criação de experiências digitais modernas. Tenho experiência no desenvolvimento de aplicações web com React, JavaScript e TypeScript, sempre focando em desempenho, usabilidade e boas práticas. Busco oportunidades para crescer profissionalmente, contribuir com soluções inovadoras e transformar ideias em produtos digitais de qualidade.",
    quote:
      "Transformando ideias em experiências digitais modernas, intuitivas e em constante evolução.",
    cvHref: "#", // troque pelo link do seu CV (PDF)
    primaryCta: "Download CV",
    secondaryCta: "Meus Projetos",
  },

  // -- PORTFOLIO SHOWCASE ----------------------------------------------------
  showcase: {
    title: "Meu Projetos",
    subtitle:
      "Explore minha trajetória através de projetos, serviços e conhecimentos técnicos.",
    tabs: {
      projects: "Projetos",
      services: "Serviços",
      tech: "Tecnologias",
    },
  },

  // -- CONTACT ---------------------------------------------------------------
  contact: {
    sectionTitle: "Contact Me",
    formTitle: "Entre em Contato",
    formSubtitle:
      "Fique à vontade para entrar em contato se quiser colaborar, discutir ideias ou simplesmente dizer olá.",
    fields: {
      name: "Seu Nome",
      email: "Seu Email",
      message: "Sua Mensagem",
    },
    submit: "Enviar Mensagem",
    connectTitle: "Conecte-se Comigo",
    comments: {
      title: "Comentários",
      subtitle: "Deixe suas ideias aqui",
      name: "Seu Nome",
      message: "Sua Comentário",
      upload: "Upload Image",
      submit: "Postar Comentário",
      empty: "Seja o primeiro a deixar um comentário!",
    },
  },

  // -- FOOTER ----------------------------------------------------------------
  footer: {
    text: "Criado com React, Tailwind e Framer Motion.",
    // {year} e substituido pelo ano atual em tempo de execucao.
    copyright: "© {year} Vinicius Araújo. Todos os direitos reservados.",
  },
} as const;
