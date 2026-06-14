// =============================================================================
// config/assets.ts  —  MAPA CENTRAL DE IMAGENS (FONTE UNICA DE VERDADE)
// -----------------------------------------------------------------------------
// COMO TROCAR IMAGENS:
//   1) Coloque seu arquivo em /public/assets/... (ex.: /public/assets/me.jpg).
//   2) Atualize o caminho aqui (ex.: profile: "/assets/me.jpg").
//   Pronto — todos os componentes leem destes caminhos, entao nada quebra.
//
// POR QUE caminhos em /public e nao import: imagens em /public sao servidas
// "como estao" na raiz ("/assets/..."), o que facilita trocar o arquivo sem
// recompilar e sem mexer no codigo. URLs remotas (https://...) tambem servem.
// =============================================================================

export const assets = {
  /** Foto do cartao de ID (lanyard) no hero. Retrato vertical fica melhor. */
  profile: "/assets/profile1.jpeg",

  /** Retrato da secao About (com vinheta circular). */
  about: "/assets/about.svg",

  /** Thumbnails dos projetos. */
  projects: {
    portfolio: "/assets/projects/port.png",
    dashboard: "/assets/projects/Flash.png",
    landing: "/assets/projects/lumina.png",
  },
} as const;
