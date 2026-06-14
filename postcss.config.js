// =============================================================================
// CONFIGURACAO DO POSTCSS
// O QUE FAZ: encadeia plugins de CSS que rodam no build.
// POR QUE: o Tailwind e um plugin PostCSS; o autoprefixer adiciona prefixos de
//          fabricante (-webkit-, etc.) automaticamente para compatibilidade.
// =============================================================================
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
