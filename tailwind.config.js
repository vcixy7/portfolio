/** @type {import('tailwindcss').Config} */
// =============================================================================
// CONFIGURACAO DO TAILWIND CSS
// -----------------------------------------------------------------------------
// O QUE FAZ: estende o tema do Tailwind com as cores, fontes, sombras e
//            animacoes deste projeto.
//
// POR QUE / COMO MEXER NAS CORES:
//   As cores NAO sao escritas aqui em hexadecimal. Elas apontam para
//   "variaveis CSS" definidas em src/index.css (ex.: var(--color-accent)).
//   => Para retematizar o site inteiro voce so edita src/index.css.
//   O padrao "rgb(var(--x) / <alpha-value>)" permite usar opacidade do Tailwind
//   normalmente (ex.: bg-accent/20, text-foreground/70).
// =============================================================================
export default {
  // Onde o Tailwind procura classes para gerar apenas o CSS usado (performance).
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Fundo principal do site (quase preto)
        background: "rgb(var(--color-background) / <alpha-value>)",
        // Superficie dos cards/paineis (um tom acima do fundo)
        surface: "rgb(var(--color-surface) / <alpha-value>)",
        // Texto principal
        foreground: "rgb(var(--color-foreground) / <alpha-value>)",
        // Texto secundario / legendas
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        // Cor de destaque (o amarelo da marca)
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        // Cor das bordas finas
        line: "rgb(var(--color-line) / <alpha-value>)",
      },
      fontFamily: {
        // Fonte de interface/corpo (sans geometrica)
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        // Fonte de titulos/nome (display marcante)
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
        // Fonte monoespacada (rotulos [ ... ] e bullets >)
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      // (O grid de fundo e definido como a classe utilitaria `.grid-bg` em
      //  src/index.css, evitando conflito de nomes entre background-image e
      //  background-size no Tailwind.)
      boxShadow: {
        // Brilho amarelo suave para estados de destaque/hover.
        glow: "0 0 0 1px rgb(var(--color-accent) / 0.4), 0 8px 40px -8px rgb(var(--color-accent) / 0.25)",
        // Sombra de elevacao dos cards.
        card: "0 20px 60px -20px rgb(0 0 0 / 0.6)",
      },
      keyframes: {
        // Cursor piscando do efeito de digitacao.
        blink: { "0%,100%": { opacity: "1" }, "50%": { opacity: "0" } },
        // Brilho que "respira" no fundo do hero.
        pulseGlow: {
          "0%,100%": { opacity: "0.35" },
          "50%": { opacity: "0.6" },
        },
        // Bounce sutil para o indicador de scroll.
        bounceSoft: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(6px)" },
        },
      },
      animation: {
        blink: "blink 1s step-end infinite",
        pulseGlow: "pulseGlow 6s ease-in-out infinite",
        bounceSoft: "bounceSoft 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
